import { randomBytes, randomInt } from "node:crypto";
import type { Config } from "@netlify/functions";
import { ablage, fehler, gleich, hash, lies, text } from "../lib/ablage.mts";
import { austeilen, B, type Hand, ladeRegeln, NS, rechner, type Rechner, type System, system, THEMEN, type Vorschlag, type Wahl } from "../lib/reizen.mts";

// Partner-Training: zwei Personen reizen dasselbe Blatt von zwei Geräten aus, die Gegner reizt der Rechner.
// Jeder sieht nur das eigene Blatt, bis die Reizung vorbei ist. Wer am Tisch sitzt, weist sich mit einem
// zufälligen Schlüssel aus, den nur der eigene Browser kennt.
type Platz = 0 | 1; // 0 sitzt Nord, 1 sitzt Süd
interface Note extends Vorschlag { tipp?: boolean }
interface Blatt {
  nr: number; gegner: boolean; haende: Hand[]; teiler: number; gefahr: string;
  reizung: string[]; noten: Note[]; tipp: number; bereit: [boolean, boolean];
  system?: string[]; // so hätte der Rechner auf allen Plätzen gereizt
}
interface Raum {
  v: number; sys: System; wahl: Wahl;
  plaetze: [Sitz | null, Sitz | null];
  blatt: Blatt | null;
  stand: { blaetter: number; gebote: number; passend: number };
}
interface Sitz { name: string; schluessel: string }

const ZEICHEN = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // ohne I, O, 0 und 1
const TAGE = 30;
const speicher = () => ablage("raeume");
const bis = () => ({ metadata: { bis: Date.now() + TAGE * 86_400_000 } });
const wahl = (x: any): Wahl => {
  const thema = Object.hasOwn(THEMEN, x?.thema) ? (x.thema as string) : "alle";
  return { thema, gegner: thema === "gegen" || x?.gegner === true };
};
const vorbei = (b: Blatt) => B.auctionOver(b.reizung) as boolean;
const dran = (b: Blatt) => (b.teiler + b.reizung.length) & 3;
const sitz = (p: Platz) => p * 2;

const rufDerGegner = (b: Blatt, reizung: string[], rechne: Rechner): Vorschlag =>
  b.gegner ? rechne(reizung, b.teiler, b.haende[(b.teiler + reizung.length) & 3], b.gefahr) : { bid: "P", expl: "Die Gegner passen bei euch immer.", refs: [] };
function systemReizung(b: Blatt, rechne: Rechner) {
  const a: string[] = [];
  while (!B.auctionOver(a) && a.length < 40) {
    const s = (b.teiler + a.length) & 3;
    a.push((NS(s) ? rechne(a, b.teiler, b.haende[s], b.gefahr) : rufDerGegner(b, a, rechne)).bid);
  }
  return a;
}

// Gegner reizen, bis jemand vom Paar dran oder die Reizung vorbei ist
function gegnerReizen(r: Raum, rechne: Rechner) {
  const b = r.blatt!;
  while (!vorbei(b) && !NS(dran(b))) {
    const x = rufDerGegner(b, b.reizung, rechne);
    b.noten.push(x);
    b.reizung.push(x.bid);
  }
}
function neuesBlatt(r: Raum, rechne: Rechner) {
  const nr = (r.blatt?.nr ?? randomInt(16)) + 1;
  r.blatt = { nr, gegner: r.wahl.gegner, ...austeilen(r.wahl, nr, rechne), reizung: [], noten: [], tipp: -1, bereit: [false, false] };
  gegnerReizen(r, rechne);
}
const passt = (b: Blatt, i: number) => b.noten[i].bid === b.reizung[i];

function sicht(r: Raum, code: string, p: Platz) {
  const b = r.blatt, ende = !!b && vorbei(b), i = b?.reizung.length ?? 0;
  return {
    v: r.v, code, ich: sitz(p), namen: r.plaetze.map((x) => x?.name ?? null), wahl: r.wahl, stand: r.stand,
    blatt: b && {
      nr: b.nr, gegner: b.gegner, teiler: b.teiler, gefahr: b.gefahr, reizung: b.reizung, vorbei: ende, dran: ende ? null : dran(b),
      hand: b.haende[sitz(p)],
      tipp: !ende && dran(b) === sitz(p) && b.tipp === i ? b.noten[i] : null,
      zurueck: !ende && letztes(b, p) >= 0,
      bereit: b.bereit,
      ...(ende ? { haende: b.haende, noten: b.noten, system: b.system } : {}),
    },
  };
}
// Das eigene letzte Gebot, solange der Partner danach noch nicht gereizt hat
function letztes(b: Blatt, p: Platz) {
  for (let i = b.reizung.length - 1; i >= 0; i--) {
    const s = (b.teiler + i) & 3;
    if (s === sitz(p)) return i;
    if (NS(s)) return -1;
  }
  return -1;
}

const schluessel = () => randomBytes(24).toString("base64url");
const raumcode = () => Array.from({ length: 6 }, () => ZEICHEN[randomInt(ZEICHEN.length)]).join("");
const codeVon = (x: unknown) => { const c = text(x, 20).toUpperCase().replace(/[^A-Z0-9]/g, ""); return c.length === 6 ? c : ""; };
const nameVon = (x: unknown) => text(x, 200).replace(/\s+/g, " ").trim().slice(0, 24);

// Laden, ändern, nur speichern, wenn niemand dazwischenkam; sonst mit dem neuen Stand noch einmal.
// `tu` gibt eine Fehlermeldung zurück oder nichts; "gleich" heißt: nichts zu speichern.
async function aendern(code: string, tu: (r: Raum) => Response | "gleich" | void): Promise<Raum | Response> {
  for (let versuch = 0; versuch < 6; versuch++) {
    const x = await speicher().getWithMetadata(code, { type: "json" });
    if (!x) return fehler(404, "Diesen Raum gibt es nicht");
    const r = x.data as Raum, e = tu(r);
    if (e === "gleich") return r;
    if (e) return e;
    r.v++;
    const { modified } = await speicher().setJSON(code, r, { ...bis(), onlyIfMatch: x.etag! });
    if (modified) return r;
  }
  return fehler(409, "Bitte noch einmal versuchen");
}

const platzVon = (r: Raum, s: string): Platz | null => {
  for (const p of [0, 1] as const) if (s && r.plaetze[p] && gleich(hash(s), r.plaetze[p]!.schluessel)) return p;
  return null;
};
const antwort = (daten: unknown) => Response.json(daten, { headers: { "cache-control": "no-store" } });

export default async (req: Request) => {
  const s = /^Bearer (.{20,100})$/.exec(req.headers.get("authorization") ?? "")?.[1] ?? "";

  if (req.method === "GET") {
    const q = new URL(req.url).searchParams, code = codeVon(q.get("code"));
    const r = code ? ((await speicher().get(code, { type: "json" })) as Raum | null) : null;
    if (!r) return fehler(404, "Diesen Raum gibt es nicht");
    const p = platzVon(r, s);
    if (p === null) return fehler(403, "Du sitzt nicht in diesem Raum");
    return q.get("v") === String(r.v) ? new Response(null, { status: 204 }) : antwort(sicht(r, code, p));
  }

  const d = await lies(req, 4000);
  if (!d) return fehler(400, "Unvollständig");

  if (d.was === "neu") {
    const name = nameVon(d.name), geheim = schluessel();
    if (!name) return fehler(400, "Der Name fehlt");
    const r: Raum = {
      v: 1, sys: system(d.system), wahl: wahl(d.wahl), plaetze: [null, { name, schluessel: hash(geheim) }],
      blatt: null, stand: { blaetter: 0, gebote: 0, passend: 0 },
    };
    for (let i = 0; i < 5; i++) {
      const code = raumcode();
      if ((await speicher().setJSON(code, r, { ...bis(), onlyIfNew: true })).modified) return antwort({ geheim, raum: sicht(r, code, 1) });
    }
    return fehler(503, "Bitte noch einmal versuchen");
  }

  const code = codeVon(d.code);
  if (!code) return fehler(404, "Diesen Raum gibt es nicht");
  const regeln = await ladeRegeln();
  const rechne = (r: Raum) => rechner(r.sys, regeln);

  if (d.was === "beitreten") {
    const name = nameVon(d.name), geheim = schluessel();
    if (!name) return fehler(400, "Der Name fehlt");
    let p: Platz = 0;
    const r = await aendern(code, (r) => {
      if (r.plaetze[0] && r.plaetze[1]) return fehler(409, "In diesem Raum sitzen schon zwei");
      p = r.plaetze[0] ? 1 : 0;
      r.plaetze[p] = { name, schluessel: hash(geheim) };
      if (!r.blatt && r.plaetze[0] && r.plaetze[1]) neuesBlatt(r, rechne(r));
    });
    return r instanceof Response ? r : antwort({ geheim, raum: sicht(r, code, p) });
  }

  let ich: Platz = 0;
  const r = await aendern(code, (r) => {
    const p = platzVon(r, s), b = r.blatt;
    if (p === null) return fehler(403, "Du sitzt nicht in diesem Raum");
    ich = p;
    const meins = !!b && d.nr === b.nr && !vorbei(b) && dran(b) === sitz(p);

    if (d.was === "gebot") {
      if (!b || !meins || d.i !== b.reizung.length) return "gleich"; // veraltet oder doppelt geschickt
      if (!B.legalBids(b.reizung, b.teiler).includes(d.gebot)) return fehler(400, "Dieses Gebot ist hier nicht erlaubt");
      const i = b.reizung.length, note: Note = { ...rechne(r)(b.reizung, b.teiler, b.haende[sitz(p)], b.gefahr) };
      if (b.tipp === i) note.tipp = true;
      b.noten[i] = note;
      b.reizung.push(d.gebot);
      gegnerReizen(r, rechne(r));
      if (vorbei(b)) {
        b.system = systemReizung(b, rechne(r));
        r.stand.blaetter++;
        b.reizung.forEach((_, k) => {
          if (!NS((b.teiler + k) & 3)) return;
          r.stand.gebote++;
          if (passt(b, k) && !b.noten[k].tipp) r.stand.passend++;
        });
      }
      return;
    }
    if (d.was === "tipp") {
      if (!b || !meins || b.tipp === b.reizung.length) return "gleich";
      b.tipp = b.reizung.length;
      b.noten[b.tipp] = rechne(r)(b.reizung, b.teiler, b.haende[sitz(p)], b.gefahr);
      return;
    }
    if (d.was === "zurueck") {
      const i = b && d.nr === b.nr && !vorbei(b) ? letztes(b, p) : -1;
      if (!b || i < 0) return "gleich";
      b.tipp = b.noten[i].tipp ? i : -1;
      b.reizung.length = i;
      b.noten.length = b.tipp === i ? i + 1 : i;
      return;
    }
    if (d.was === "weiter") {
      if (!b || d.nr !== b.nr || !vorbei(b) || b.bereit[p]) return "gleich";
      b.bereit[p] = true;
      if (b.bereit[0] && b.bereit[1]) neuesBlatt(r, rechne(r));
      return;
    }
    if (d.was === "wahl") { r.wahl = { ...wahl(d.wahl) }; return; }
    if (d.was === "platzfrei") { // Partner kommt von einem anderen Gerät oder ist gegangen
      const a = (1 - p) as Platz;
      if (!r.plaetze[a]) return "gleich";
      r.plaetze[a] = null;
      if (b) b.bereit[a] = false;
      return;
    }
    if (d.was === "gehen") {
      r.plaetze[p] = null;
      if (b) b.bereit[p] = false;
      return;
    }
    return fehler(400, "Unbekannt");
  });
  if (r instanceof Response) return r;
  if (d.was === "gehen" && !r.plaetze[0] && !r.plaetze[1]) await speicher().delete(code);
  return antwort(d.was === "gehen" ? { ok: true } : { raum: sicht(r, code, ich) });
};

export const config: Config = { path: "/api/raum", method: ["GET", "POST"] };

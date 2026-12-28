import { fehler } from "./ablage.mts";

// Verbindung zur Ergebnisseite des Deutschen Bridge-Verbands. Es wird nur diese eine Adresse angesprochen.
// Benutzernummer und Passwort werden einmal durchgereicht und nirgends gespeichert oder protokolliert.
const DBV = process.env.DBV_TESTADRESSE ?? "https://ergebnisse.bridge-verband.de";

export class DbvFehler extends Error {}

export async function dbv(weg: string, sitzung: string | null, felder?: Record<string, string>) {
  const headers: Record<string, string> = { accept: "application/json" };
  if (sitzung) headers.cookie = `PHPSESSID=${sitzung}`;
  let antwort: Response, text: string;
  try {
    antwort = await fetch(`${DBV}/${weg}`, {
      method: felder ? "POST" : "GET",
      headers,
      body: felder ? new URLSearchParams(felder) : undefined,
      redirect: "manual",
      signal: AbortSignal.timeout(20_000),
    });
    text = await antwort.text();
  } catch {
    throw new DbvFehler("nicht erreichbar");
  }
  let daten: any;
  try {
    daten = JSON.parse(text);
  } catch {
    throw new DbvFehler("unlesbar");
  }
  const neu = antwort.headers
    .getSetCookie()
    .map((c) => /^PHPSESSID=([A-Za-z0-9,-]{10,200})(?:;|$)/.exec(c)?.[1])
    .filter(Boolean)
    .at(-1);
  return { daten, sitzung: neu ?? sitzung };
}

// Die Sitzung liegt als Cookie beim Besucher, für Skripte unlesbar, und endet mit dem Browser.
export const sitzungAus = (req: Request) =>
  /(?:^|;\s*)dbv=([A-Za-z0-9,-]{10,200})(?:;|$)/.exec(req.headers.get("cookie") ?? "")?.[1] ?? null;

export const alsCookie = (sitzung: string | null) =>
  `dbv=${sitzung ?? ""}; Path=/api/dbv; HttpOnly; Secure; SameSite=Strict${sitzung ? "" : "; Max-Age=0"}`;

export const nichtErreichbar = () => fehler(502, "Die DBV-Seite antwortet gerade nicht. Versuch es später noch einmal.");

const GEFAHR = ["None", "NS", "EW", "All"];

function hand(v: unknown) {
  if (typeof v !== "string") return null;
  const f = v.toUpperCase().replace(/10/g, "T").replace(/D/g, "Q").replace(/B/g, "J").replace(/[-\s]/g, "").split(".");
  return f.length === 4 && f.every((x) => /^[AKQJT2-9]*$/.test(x)) && f.join("").length === 13 ? f.join(".") : null;
}

const sitz = (s: string) => "NESW".indexOf(s === "O" ? "E" : s);
const farbe = (s: string) => (s === "SA" || s === "NT" || s === "N" ? 4 : "SHDC".indexOf(s));

// "S: 4 !H X -1" → Kontrakt und Stiche
function kontrakt(v: unknown) {
  if (typeof v !== "string") return null;
  if (/^\s*pass/i.test(v)) return { passe: true };
  const m = /^\s*([NOESW])(?:\/[NOESW])?\s*:\s*([1-7])\s*!?(SA|NT|[SHDCN])\s*(X{0,2})\s*([+=-]?)\s*(\d*)/.exec(v.toUpperCase());
  if (!m) return null;
  const stiche = m[5] === "=" ? Number(m[2]) + 6 : m[5] && m[6] ? Number(m[2]) + 6 + (m[5] === "-" ? -1 : 1) * Number(m[6]) : null;
  return { level: Number(m[2]), strain: farbe(m[3]), declarer: sitz(m[1]), dbl: m[4], stiche };
}

function karte(v: unknown) {
  const m = typeof v === "string" ? /!?([SHDC])\s*(10|[AKQJTDB2-9])\s*$/.exec(v.replace(/^[AW]+(?=!)/, "").toUpperCase()) : null;
  return m ? m[1] + m[2].replace("10", "T").replace("D", "Q").replace("B", "J") : null;
}

// Die Spalten der Reizung sind West, Nord, Ost, Süd; "-" steht vor dem Teiler.
function reizung(zeilen: unknown) {
  if (!Array.isArray(zeilen)) return null;
  const gebote = zeilen.flatMap((z) => String(z?.Bidding ?? "").split(";")).map((g) => g.replace(/\([AZ]\)/g, "").trim().toUpperCase());
  const erg: string[] = [];
  for (const g of gebote) {
    if (g === "-" || g === "") continue;
    const m = /^([1-7])\s*!?(SA|NT|[SHDCN])$/.exec(g);
    if (/^PASS/.test(g)) erg.push("P");
    else if (g === "X" || g === "XX") erg.push(g);
    else if (m) erg.push(m[1] + "SHDCN"[farbe(m[2])]);
    else return null;
  }
  return erg.length >= 4 && erg.length < 100 ? erg : null;
}

// Karten je Stich in der Reihenfolge Nord, Ost, Süd, West
function abspiel(zeilen: unknown) {
  if (!Array.isArray(zeilen)) return null;
  const erg: string[] = [];
  for (const z of zeilen.slice(0, 13)) {
    const k = String(z?.Play ?? "").split(",").map(karte);
    if (k.length !== 4 || k.some((x) => !x)) break;
    erg.push(k[1]!, k[2]!, k[3]!, k[0]!);
  }
  return erg.length ? erg : null;
}

const zahl = (v: unknown) => (v !== "" && v != null && Number.isFinite(Number(v)) ? Number(v) : null);

// Teamkämpfe haben je Kampf und Abschnitt einen Sitzplan: H/V für Heim und Gast, die Zahl ist die Stelle im Team.
// Ergebnis für ein Board: Namen auf Nord, Ost, Süd, West (null, wo nichts hinterlegt ist).
function sitzplan(d: any, namen: (nr: number) => string[]) {
  const plan = (Array.isArray(d?.Matches) ? d.Matches : []).flatMap((m: any) => {
    const teile = Array.isArray(m?.Segmente) ? m.Segmente : [];
    return teile.flatMap((s: any) =>
      ["H", "V"].map((x) => ({
        von: teile.length > 1 ? Number(s[`Board1`]) : 0,
        bis: teile.length > 1 ? Number(s[`Board1`]) + Number(s[`AnzBoards`]) : Infinity,
        ns: Number(s[`${x}_PNrNS`]),
        ow: Number(s[`${x}_PNrOW`]),
        wer: Object.fromEntries(["N", "O", "S", "W"].map((p) => [p, Number(s[`${x}_${p}`])])),
      })),
    );
  });
  const wer = (nr: number, stelle?: number) => (stelle && namen(Math.floor(nr / 100))[stelle - 1]) || null;
  return (board: unknown, ns: number, ow: number) => {
    const da = plan.filter((p: any) => Number(board) >= p.von && Number(board) < p.bis);
    const a = da.find((p: any) => p.ns === ns)?.wer, b = da.find((p: any) => p.ow === ow)?.wer;
    return [wer(ns, a?.N), wer(ow, b?.O), wer(ns, a?.S), wer(ow, b?.W)];
  };
}

// Boards, Spielpaare und die Ergebnisse aller Tische. dbvNr: Nummer des Angemeldeten, damit sein Paar vorgewählt ist;
// Nummern der Spieler gehen nicht an den Browser.
export function auswerten(turnier: any, dbvNr: string | null) {
  type Tisch = Record<string, unknown>;
  type Gruppe = { namen: string[]; ich: string | null; paare: Map<string, { id: string; nr: number; name: string; spieler?: string[] }>; boards: { nr: number; dealer: number; vul: string; deal: string; tische: Tisch[] }[] };
  const gruppen = new Map<string, Gruppe>();
  const klassen = Array.isArray(turnier?.Klassen) ? turnier.Klassen : [];
  klassen.forEach((k: any, ki: number) => {
    const einheiten = new Map<number, any>((Array.isArray(k?.Spieler) ? k.Spieler : []).map((e: any) => [Number(e?.Startnr), e]));
    const team = k?.Art === "T" || turnier.Typ === "T";
    const leute = (e: any) => (Array.isArray(e?.Spieler) ? e.Spieler : []);
    const namen = (nr: number): string[] => leute(einheiten.get(nr)).map((s: any) => String(s?.Name ?? "").trim().slice(0, 60));
    const name = (nr: number) => {
      if (team) {
        const e = einheiten.get(Math.floor(nr / 100));
        return `${String(e?.Teamname || `Team ${Math.floor(nr / 100)}`).slice(0, 60)}, Paar ${nr % 100}`;
      }
      return namen(nr).filter(Boolean).join(" – ") || `Paar ${nr}`;
    };
    // Bei Paaren kennt der DBV nur die beiden Namen, nicht wer von ihnen auf welchem Platz saß.
    const paar = (nr: number) => {
      const n = team || k?.Art === "I" ? [] : namen(nr);
      return { id: `${ki}-${nr}`, nr, name: name(nr), ...(n.length === 2 && n.every(Boolean) ? { spieler: n } : {}) };
    };
    const runden = Array.isArray(k?.Durchgaenge) ? k.Durchgaenge : [];
    for (const d of runden) {
      const boards: Gruppe["boards"] = [], paare: Gruppe["paare"] = new Map(), sitze = sitzplan(d, namen);
      for (const b of Array.isArray(d?.Boards) ? d.Boards : []) {
        const h = Array.isArray(b?.Verteilungen) ? b.Verteilungen.map(hand) : [], nr = Number(b?.Nr);
        if (h.length !== 4 || h.some((x: string | null) => !x) || !Number.isInteger(nr) || nr < 1) continue;
        const dealer = [0, 1, 2, 3].includes(b.Teiler) ? b.Teiler : (nr - 1) % 4;
        const vul = GEFAHR[b.Gefahr] ?? GEFAHR[[0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1, 3, 0, 1, 2][(nr - 1) % 16]];
        const tische: Tisch[] = [];
        for (const r of Array.isArray(b.Results) ? b.Results : []) {
          const ns = Number(r?.PNrN), ow = Number(r?.PNrO);
          if (!(ns > 0) || !(ow > 0)) continue;
          for (const p of [ns, ow]) if (!paare.has(`${ki}-${p}`)) paare.set(`${ki}-${p}`, paar(p));
          const mn = zahl(r.NSMP), mo = zahl(r.OWMP), k0 = kontrakt(r.Contract);
          const t: Tisch = { ns: `${ki}-${ns}`, ow: `${ki}-${ow}`, kontrakt: k0, ausspiel: karte(r.Lead), punkte: k0 && (!r.Scoretype) ? zahl(r.Score) : null };
          if (k.Scoreart === 0 && !team && mn != null && mo != null && mn + mo > 0) t.prozent = Math.round((1000 * mn) / (mn + mo)) / 10;
          const rz = reizung(r.Reizungen), ab = abspiel(r.Abspiele);
          const platz = team ? sitze(b.ID, ns, ow) : k?.Art === "I" ? [ns, ow, Number(r.PNrS), Number(r.PNrW)].map((n) => namen(n)[0] || null) : null;
          if (platz?.some(Boolean)) t.leute = platz;
          if (rz) t.reizung = rz;
          if (ab) t.spiel = ab;
          tische.push(t);
        }
        boards.push({ nr, dealer, vul, deal: `N:${h.join(" ")}`, tische });
      }
      if (!boards.length) continue;
      const teile = [klassen.length > 1 && String(k.Bezeichnung ?? "").slice(0, 40), runden.length > 1 && `Durchgang ${Number(d.Nr) || 1}`].filter(Boolean).join(", ") || "Alle Boards";
      const ich = dbvNr && !team ? [...paare.values()].find((p) => leute(einheiten.get(p.nr)).some((s: any) => String(s?.DBVNr) === dbvNr))?.id ?? null : null;
      // Mehrere Gruppen spielen oft dieselben Blätter: dann gehören ihre Ergebnisse zusammen
      const schluessel = boards.map((b) => `${b.nr} ${b.dealer} ${b.vul} ${b.deal}`).join("|"), da = gruppen.get(schluessel);
      if (da) {
        da.namen.push(teile);
        da.ich ??= ich;
        paare.forEach((p, id) => da.paare.set(id, p));
        boards.forEach((b, i) => da.boards[i].tische.push(...b.tische));
      } else gruppen.set(schluessel, { namen: [teile], ich, paare, boards });
    }
  });
  return [...gruppen.values()].map((g) => ({ name: [...new Set(g.namen)].join(" und "), ich: g.ich, paare: [...g.paare.values()].sort((a, b) => a.name.localeCompare(b.name, "de")), boards: g.boards }));
}

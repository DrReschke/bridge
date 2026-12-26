// Derselbe Reizrechner wie auf der Seite; die Skripte legen B und Bidder an globalThis ab.
import "../../bridge/js/core.js";
import "../../bridge/js/bidder.js";
import { alle } from "./ablage.mts";

const G = globalThis as any;
export const B = G.B;
const Bidder = G.Bidder;

export type Hand = number[];
export interface Vorschlag { bid: string; expl: string; refs: string[] }
export interface Wahl { thema: string; gegner: boolean }
export type System = Record<string, string | boolean>;

export const NS = (sitz: number) => (sitz & 1) === 0;

// Einstellungen kommen vom Browser: nur bekannte Schlüssel mit passendem Typ übernehmen
export function system(x: any): System {
  const s: System = { ...Bidder.DEFAULTS };
  for (const k of Object.keys(s)) if (typeof x?.[k] === typeof s[k] && String(x[k]).length < 20) s[k] = x[k];
  return s;
}

// Reizregeln, die der Meister freigegeben hat, gelten auch hier (geschrieben hat sie nur er, siehe daten.mts)
export async function ladeRegeln() {
  const docs = (await alle("korrekturen")).sort((a, b) => String(a.doc.created).localeCompare(String(b.doc.created)));
  const liste = docs.flatMap((x) => { try { return [{ id: x.id, d: JSON.parse(x.doc.daten) }]; } catch { return []; } });
  const weg = new Set(liste.filter((x) => x.d.art === "zurueck").map((x) => x.d.id));
  return liste.filter((x) => x.d.art === "reizregel" && !weg.has(x.id)).map((x) => x.d);
}

export type Rechner = (reizung: string[], teiler: number, hand: Hand, gefahr: string) => Vorschlag;
export const rechner = (sys: System, regeln: any[]): Rechner => (reizung, teiler, hand, gefahr) => {
  const r = Bidder.suggest(reizung, teiler, hand, sys, gefahr);
  const k = Bidder.ausRegeln(regeln, reizung, hand);
  const x = k && B.legalBids(reizung, teiler).includes(k.bid) ? { ...k, refs: [] } : r;
  return { bid: x.bid, expl: x.expl ?? "", refs: x.refs ?? [] };
};

const F = (h: Hand[], s: number) => B.hcp(h[s]) as number;
const paar = (h: Hand[]) => F(h, 0) + F(h, 2);
const einer = (h: Hand[], t: (x: Hand) => boolean) => t(h[0]) || t(h[2]);

type Pruefe = (h: Hand[], eroeffnung: () => { sitz: number; bid: string } | null) => boolean;
const wir = (re: RegExp, vor: (h: Hand[]) => boolean): Pruefe => (h, e) => {
  if (!vor(h)) return false;
  const x = e();
  return !!x && NS(x.sitz) && re.test(x.bid);
};
export const THEMEN: Record<string, Pruefe> = {
  alle: () => true,
  punkte: (h) => paar(h) >= 22,
  partie: (h) => paar(h) >= 22 && paar(h) <= 27,
  sa: wir(/^[12]N$/, (h) => paar(h) >= 20 && einer(h, (x) => B.isBalanced(x) && B.hcp(x) >= 15)),
  fit: (h) => paar(h) >= 20 && [0, 1].some((s) => B.popcnt(h[0][s]) + B.popcnt(h[2][s]) >= 8),
  schwach: wir(/^(2[HS]|[34][CDHS])$/, (h) => einer(h, (x) => B.hcp(x) <= 11 && Math.max(...B.lens(x)) >= 6)),
  stark: wir(/^2[CD]$/, (h) => einer(h, (x) => B.fl(x) >= 17)),
  schlemm: (h) => paar(h) >= 31,
  gegen: (h, e) => {
    if (paar(h) < 16) return false;
    const x = e();
    return !!x && !NS(x.sitz);
  },
};

export function austeilen(wahl: Wahl, nr: number, r: Rechner) {
  const teiler = B.dealerOf(nr) as number, gefahr = B.vulOf(nr) as string, pruefe = THEMEN[wahl.thema];
  let h: Hand[] = B.randomDeal();
  for (let i = 0; i < 20_000; i++) {
    const eroeffnung = () => {
      const a: string[] = [];
      for (let k = 0; k < 4; k++) {
        const sitz = (teiler + k) & 3, bid = NS(sitz) || wahl.gegner ? r(a, teiler, h[sitz], gefahr).bid : "P";
        if (bid !== "P") return { sitz, bid };
        a.push("P");
      }
      return null;
    };
    if (pruefe(h, eroeffnung)) break;
    h = B.randomDeal();
  }
  return { haende: h, teiler, gefahr };
}

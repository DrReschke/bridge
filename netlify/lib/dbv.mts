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

const RICHTUNG = ["N", "E", "S", "W"], GEFAHR = ["None", "NS", "EW", "All"];

function hand(v: unknown) {
  if (typeof v !== "string") return null;
  const f = v.toUpperCase().replace(/10/g, "T").replace(/D/g, "Q").replace(/B/g, "J").replace(/[-\s]/g, "").split(".");
  return f.length === 4 && f.every((x) => /^[AKQJT2-9]*$/.test(x)) && f.join("").length === 13 ? f.join(".") : null;
}

// Aus dem Turnier werden nur die Verteilungen übernommen, keine Namen und keine Ergebnisse.
export function verteilungen(turnier: any) {
  const gruppen: { name: string; anzahl: number; pbn: string }[] = [], bekannt = new Set<string>();
  const klassen = Array.isArray(turnier?.Klassen) ? turnier.Klassen : [];
  for (const k of klassen) {
    const runden = Array.isArray(k?.Durchgaenge) ? k.Durchgaenge : [];
    for (const d of runden) {
      const blaetter: string[] = [];
      for (const b of Array.isArray(d?.Boards) ? d.Boards : []) {
        const h = Array.isArray(b?.Verteilungen) ? b.Verteilungen.map(hand) : [];
        const nr = Number(b?.Nr);
        if (h.length !== 4 || h.some((x: string | null) => !x) || !Number.isInteger(nr) || nr < 1) continue;
        const t = RICHTUNG[b.Teiler], g = GEFAHR[b.Gefahr];
        blaetter.push(`[Board "${nr}"]\n${t ? `[Dealer "${t}"]\n` : ""}${g ? `[Vulnerable "${g}"]\n` : ""}[Deal "N:${h.join(" ")}"]\n`);
      }
      const pbn = blaetter.join("\n");
      if (!pbn || bekannt.has(pbn)) continue; // mehrere Gruppen spielen oft dieselben Blätter
      bekannt.add(pbn);
      const teile = [klassen.length > 1 && String(k.Bezeichnung ?? "").slice(0, 40), runden.length > 1 && `Durchgang ${Number(d.Nr) || gruppen.length + 1}`].filter(Boolean);
      gruppen.push({ name: teile.join(", ") || "Alle Boards", anzahl: blaetter.length, pbn });
    }
  }
  return gruppen;
}

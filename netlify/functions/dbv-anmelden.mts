import type { Config } from "@netlify/functions";
import { fehler, lies, text } from "../lib/ablage.mts";
import { alsCookie, dbv, DbvFehler, nichtErreichbar } from "../lib/dbv.mts";

// Anmeldung bei der Ergebnisseite des DBV mit den eigenen Zugangsdaten des Besuchers.
export default async (req: Request) => {
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return fehler(415, "Unvollständig");
  const d = await lies(req, 2_000);
  const nr = text(d?.nr, 40).trim(), pw = text(d?.pw, 200);
  if (!nr || !pw) return fehler(400, "Trag bitte DBV-Nummer und Passwort ein.");
  try {
    const start = await dbv("login.php", null);
    const r = await dbv("login.php", start.sitzung, { type: "login", dbv: nr, pw });
    if (!r.daten?.login || !r.sitzung) return fehler(401, "DBV-Nummer oder Passwort stimmt nicht.");
    return Response.json({ name: text(r.daten.name, 80) }, { headers: { "set-cookie": alsCookie(r.sitzung), "cache-control": "no-store" } });
  } catch (e) {
    if (e instanceof DbvFehler) return nichtErreichbar();
    throw e;
  }
};

export const config: Config = {
  path: "/api/dbv/anmelden",
  method: "POST",
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

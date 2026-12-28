import type { Config } from "@netlify/functions";
import { fehler, lies, text } from "../lib/ablage.mts";
import { ausweis, COOKIE, passt, TAGE } from "../lib/tuer.ts";

// Anmeldung an der Seite: ein gemeinsames Passwort für alle, ohne Benutzername.
export default async (req: Request) => {
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return fehler(415, "Unvollständig");
  const d = await lies(req, 2_000);
  if (!(await passt(text(d?.passwort, 200)))) return fehler(401, "Das Passwort stimmt nicht");
  return Response.json(
    { ok: true },
    { headers: { "cache-control": "no-store", "set-cookie": `${COOKIE}=${await ausweis()}; Path=/; Max-Age=${TAGE * 86_400}; HttpOnly; Secure; SameSite=Lax` } },
  );
};

export const config: Config = {
  path: "/api/tuer",
  method: "POST",
  rateLimit: { windowLimit: 15, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

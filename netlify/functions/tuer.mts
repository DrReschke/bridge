import { pbkdf2 } from "node:crypto";
import { promisify } from "node:util";
import type { Config } from "@netlify/functions";
import { fehler, gleich, hash, lies, meister, text } from "../lib/ablage.mts";
import { ausweis, COOKIE, passt, TAGE } from "../lib/tuer.ts";

const ableiten = promisify(pbkdf2);

// Anmeldung an der Seite. Das Passwort entscheidet: Seitenpasswort = Schüler, Bridge-Mate-Passwort = Admin.
// DELETE meldet wieder ab.
export default async (req: Request) => {
  const keks = (wert: string, sek: number) => ({
    "cache-control": "no-store",
    "set-cookie": `${COOKIE}=${wert}; Path=/; Max-Age=${sek}; HttpOnly; Secure; SameSite=Lax`,
  });
  if (req.method === "DELETE") return Response.json({ ok: true }, { headers: keks("", 0) });
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return fehler(415, "Unvollständig");
  const wort = text((await lies(req, 2_000))?.passwort, 200);
  if (await passt(wort)) return Response.json({ rolle: "schueler" }, { headers: keks(await ausweis(), TAGE * 86_400) });

  // Derselbe Nachweis, den sonst der Browser ableitet (js/korrektur.js)
  const m = wort.length >= 8 ? await meister() : null;
  if (m) {
    const salz = Buffer.concat([Buffer.from(m.salt, "base64"), Buffer.from([1])]);
    const nachweis = (await ableiten(wort, salz, 310_000, 32, "sha256")).toString("base64");
    if (gleich(hash(nachweis), m.nachweisHash)) {
      return Response.json({ rolle: "admin", nachweis, salt: m.salt, geheim: m.geheim, iv: m.iv }, { headers: keks(await ausweis(), TAGE * 86_400) });
    }
  }
  return fehler(401, "Das Passwort stimmt nicht");
};

export const config: Config = {
  path: "/api/tuer",
  method: ["POST", "DELETE"],
  rateLimit: { windowLimit: 15, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

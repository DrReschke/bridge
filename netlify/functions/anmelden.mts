import type { Config } from "@netlify/functions";
import { ablage, fehler, gleich, hash, lies, meister, text } from "../lib/ablage.mts";

// Passwort festlegen (mit Einrichtungscode, der nur einmal gilt) und anmelden.
// Das Passwort selbst verlässt den Browser nie; hier kommt nur ein daraus abgeleiteter Nachweis an.
export default async (req: Request) => {
  const d = await lies(req, 20_000);
  const nachweis = text(d?.nachweis, 200);
  if (nachweis.length < 20) return fehler(400, "Unvollständig");
  const alt = await meister();

  if (new URL(req.url).pathname.endsWith("/anmelden")) {
    if (!alt || !gleich(hash(nachweis), alt.nachweisHash)) return fehler(401, "Das Passwort stimmt nicht");
    return Response.json({ geheim: alt.geheim, iv: alt.iv });
  }

  const soll = Netlify.env.get("EINRICHTUNGSCODE") ?? "";
  const code = text(d.code, 200);
  if (soll.length < 16 || !gleich(code, soll) || alt?.codeHash === hash(soll)) return fehler(401, "Der Einrichtungscode gilt nicht");
  const x = d.doc ?? {};
  if (![x.pub, x.geheim, x.salt, x.iv].every((v) => typeof v === "string" && v && v.length < 4000)) return fehler(400, "Unvollständig");
  await ablage("meister").setJSON("schluessel", {
    pub: x.pub,
    geheim: x.geheim,
    salt: x.salt,
    iv: x.iv,
    created: new Date().toISOString(),
    nachweisHash: hash(nachweis),
    codeHash: hash(soll),
  });
  return Response.json({ ok: true });
};

export const config: Config = {
  path: ["/api/anmelden", "/api/einrichten"],
  method: "POST",
  rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

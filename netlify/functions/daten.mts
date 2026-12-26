import type { Config } from "@netlify/functions";
import { ablage, alle, fehler, istMeister, lies, meister, text } from "../lib/ablage.mts";

// Lesen: Meister-Schlüssel (nur der öffentliche Teil), Korrekturen für alle, Meldungen nur für den Meister.
// Schreiben: Korrekturen nur der Meister; sie sind zusätzlich unterschrieben, das prüft jeder Browser selbst.
export default async (req: Request) => {
  const was = new URL(req.url).pathname.split("/").pop();
  if (req.method === "GET") {
    if (was === "meister") {
      const m = await meister();
      return Response.json(m && { pub: m.pub, salt: m.salt, created: m.created });
    }
    if (was === "korrekturen") return Response.json(await alle("korrekturen"));
    if (!(await istMeister(req))) return fehler(401, "Nur für den Meister");
    return Response.json(await alle("feedback"));
  }
  if (was !== "korrekturen") return fehler(405, "Hier nicht möglich");
  if (!(await istMeister(req))) return fehler(401, "Nur für den Meister");
  const d = await lies(req, 60_000);
  if (!d?.doc || !/^k[a-z0-9]{6,40}$/.test(d.id) || !d.doc.daten || !d.doc.sig) return fehler(400, "Unvollständig");
  await ablage("korrekturen").setJSON(d.id, {
    daten: text(d.doc.daten, 20_000),
    sig: text(d.doc.sig, 200),
    created: text(d.doc.created, 40),
    name: text(d.doc.name, 60),
  });
  return Response.json({ ok: true });
};

export const config: Config = {
  path: ["/api/meister", "/api/korrekturen", "/api/feedback"],
  method: ["GET", "POST"],
  rateLimit: { windowLimit: 120, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

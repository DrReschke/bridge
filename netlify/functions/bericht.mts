import type { Config } from "@netlify/functions";
import { ablage, alle, fehler, gleich, lies, text } from "../lib/ablage.mts";

// Wochenbericht: Claude liest hier Meldungen und Änderungen und hakt erledigte Meldungen ab.
// Zugang nur mit dem BERICHTSCHLUESSEL (Umgebungsvariable bei Netlify), nicht mit einem der beiden Passwörter.
export default async (req: Request) => {
  const soll = Netlify.env.get("BERICHTSCHLUESSEL") ?? "";
  const ist = /^Bearer (.{20,200})$/.exec(req.headers.get("authorization") ?? "")?.[1] ?? "";
  if (soll.length < 32 || !gleich(ist, soll)) return fehler(401, "Kein Zugang");
  if (req.method === "GET") {
    const [korrekturen, feedback] = await Promise.all([alle("korrekturen"), alle("feedback")]);
    return Response.json(
      { stand: new Date().toISOString(), korrekturen: korrekturen.map(({ id, doc }) => ({ id, d: JSON.parse(doc.daten), created: doc.created, name: doc.name ?? "", auftrag: doc.auftrag ?? "" })), feedback },
      { headers: { "cache-control": "no-store" } },
    );
  }
  const d = await lies(req, 20_000);
  const ids: string[] = Array.isArray(d?.erledigt) ? d.erledigt.slice(0, 50) : [];
  let n = 0;
  for (const id of ids) {
    const alt = /^m[a-z0-9]{6,40}$/.test(id) ? ((await ablage("feedback").get(id, { type: "json" })) as any) : null;
    if (!alt) continue;
    await ablage("feedback").setJSON(id, { ...alt, status: "erledigt", antwort: text(d.antwort, 1000) || alt.antwort, bearbeitetVon: "Claude", bearbeitetAm: new Date().toISOString() });
    n++;
  }
  return Response.json({ ok: true, erledigt: n });
};

export const config: Config = {
  path: "/api/bericht",
  method: ["GET", "POST"],
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

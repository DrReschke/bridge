import type { Config } from "@netlify/functions";
import { ablage, alle, fehler, istMeister, lies, meister, text } from "../lib/ablage.mts";

// Lesen: Meister-Schlüssel (nur der öffentliche Teil), Korrekturen für alle, Namen und Meldungen nur für Angemeldete.
// Schreiben: nur Angemeldete, immer mit Namen. Korrekturen sind zusätzlich unterschrieben, das prüft jeder Browser selbst.
// Sie sind zugleich das Logbuch: Ein Eintrag wird nie geändert oder gelöscht, auch das Zurücknehmen ist ein neuer Eintrag.
export default async (req: Request) => {
  const was = new URL(req.url).pathname.split("/").pop();
  if (req.method === "GET") {
    if (was === "meister") {
      const m = await meister();
      return Response.json(m && { pub: m.pub, salt: m.salt, created: m.created });
    }
    const darf = await istMeister(req);
    if (was === "korrekturen") {
      const l = await alle("korrekturen");
      return Response.json(darf ? l : l.map(({ id, doc }) => ({ id, doc: { daten: doc.daten, sig: doc.sig, created: doc.created } })));
    }
    if (!darf) return fehler(401, "Nur für den Meister");
    return Response.json(await alle("feedback"));
  }
  if (was !== "korrekturen" && was !== "feedback") return fehler(405, "Hier nicht möglich");
  if (!(await istMeister(req))) return fehler(401, "Nur für den Meister");
  const d = await lies(req, 60_000);
  const name = text(d?.doc?.name, 60).trim();
  if (was === "feedback") {
    // Eine Meldung abhaken oder wieder öffnen; ihr Inhalt bleibt, wie er war
    const alt = /^m[a-z0-9]{6,40}$/.test(d?.id) ? ((await ablage("feedback").get(d.id, { type: "json" })) as any) : null;
    if (!alt || text(d.doc.bearbeitetVon, 60).trim().length < 2) return fehler(400, "Unvollständig");
    const status = d.doc.status === "erledigt" ? "erledigt" : "offen";
    await ablage("feedback").setJSON(d.id, { ...alt, status, bearbeitetVon: text(d.doc.bearbeitetVon, 60).trim(), bearbeitetAm: new Date().toISOString() });
    return Response.json({ ok: true });
  }
  if (!d?.doc || !/^k[a-z0-9]{6,40}$/.test(d.id) || !d.doc.daten || !d.doc.sig) return fehler(400, "Unvollständig");
  const daten = text(d.doc.daten, 20_000), sig = text(d.doc.sig, 200);
  const alt = (await ablage("korrekturen").get(d.id, { type: "json" })) as any;
  if (alt) {
    // Nur neu unterschreiben (nach einem neuen Passwort), der Eintrag selbst bleibt
    if (alt.daten !== daten) return fehler(409, "Gibt es schon");
    await ablage("korrekturen").setJSON(d.id, { ...alt, sig });
    return Response.json({ ok: true });
  }
  if (name.length < 2) return fehler(400, "Der Name fehlt");
  await ablage("korrekturen").setJSON(d.id, { daten, sig, name, auftrag: text(d.doc.auftrag, 2000), created: new Date().toISOString() }, { onlyIfNew: true });
  return Response.json({ ok: true });
};

export const config: Config = {
  path: ["/api/meister", "/api/korrekturen", "/api/feedback"],
  method: ["GET", "POST"],
  rateLimit: { windowLimit: 120, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

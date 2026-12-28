import type { Config } from "@netlify/functions";
import { ablage, fehler, istMeister, lies, text } from "../lib/ablage.mts";

// Meldungen aus dem Bridge-Mate: nur für Angemeldete und immer mit Namen.
export default async (req: Request) => {
  if (!(await istMeister(req))) return fehler(401, "Bitte zuerst anmelden");
  const d = await lies(req, 40_000);
  if (!d?.doc || !/^m[a-z0-9]{6,40}$/.test(d.id) || !text(d.doc.text, 5000).trim() || text(d.doc.name, 60).trim().length < 2) return fehler(400, "Unvollständig");
  const x = d.doc;
  const { modified } = await ablage("feedback").setJSON(
    d.id,
    {
      created: new Date().toISOString(),
      seite: text(x.seite, 60),
      hash: text(x.hash, 200),
      ort: text(x.ort, 200),
      link: /^#[\w/%.-]*$/.test(text(x.link, 200)) ? x.link : "",
      kategorie: text(x.kategorie, 40),
      text: text(x.text, 5000),
      was: text(x.was, 1000),
      name: text(x.name, 60),
      status: "offen",
      antwort: "",
      mate: text(x.mate, 3000),
      kontext: text(x.kontext, 3000),
      version: text(String(x.version ?? ""), 20),
    },
    { onlyIfNew: true },
  );
  return modified ? Response.json({ ok: true }) : fehler(409, "Gibt es schon");
};

export const config: Config = {
  path: "/api/melden",
  method: "POST",
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

import type { Config } from "@netlify/functions";
import { fehler, lies, text } from "../lib/ablage.mts";
import { alsCookie, dbv, DbvFehler, nichtErreichbar, sitzungAus, auswerten } from "../lib/dbv.mts";

// Turnierlisten und Boards von der Ergebnisseite des DBV holen.
export default async (req: Request) => {
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return fehler(415, "Unvollständig");
  const d = await lies(req, 2_000), sitzung = sitzungAus(req);
  const kopf = { "cache-control": "no-store" };
  try {
    if (d?.was === "stand") {
      if (!sitzung) return Response.json({ name: null }, { headers: kopf });
      const { daten } = await dbv("login.php", sitzung);
      if (!daten?.login) return Response.json({ name: null }, { headers: { ...kopf, "set-cookie": alsCookie(null) } });
      return Response.json({ name: text(daten.name, 80) || "DBV" }, { headers: kopf });
    }
    if (d?.was === "abmelden") {
      if (sitzung) await dbv("login.php", sitzung, { type: "logout" }).catch(() => null);
      return Response.json({ ok: true }, { headers: { ...kopf, "set-cookie": alsCookie(null) } });
    }
    if (d?.was === "liste" && ["club", "own", "int"].includes(d.art)) {
      if (d.art !== "int" && !sitzung) return fehler(401, "Melde dich bitte zuerst an.");
      const { daten } = await dbv("auswahl.php", sitzung, { type: "turlist", turs: d.art, ...(d.art === "club" ? { clubs: "" } : {}) });
      const liste = (Array.isArray(daten) ? daten : [])
        .filter((t) => Number.isInteger(Number(t?.ID)))
        .slice(0, 60)
        .map((t) => ({ id: Number(t.ID), name: text(t.Name, 120), datum: text(t.Datum, 10) }));
      return Response.json(liste, { headers: kopf });
    }
    if (d?.was === "boards" && Number.isInteger(d.id) && d.id > 0 && d.id < 1e9) {
      const { daten } = await dbv(`gettur.php?turid=${d.id}`, sitzung);
      if (daten?.Status === 2) return fehler(sitzung ? 403 : 401, sitzung ? "Dieses Turnier ist nur für Clubmitglieder oder Mitspieler freigegeben." : "Dieses Turnier ist geschützt. Melde dich bitte zuerst an.");
      if (daten?.Status === 5 || daten?.Status === 6) return fehler(403, "Dieses Turnier ist für dich nicht freigegeben.");
      if (daten?.Status !== 0) return fehler(404, "Dieses Turnier ließ sich nicht öffnen.");
      const wer = sitzung ? await dbv("login.php", sitzung).catch(() => null) : null;
      const nr = String(wer?.daten?.login ?? "");
      return Response.json({ name: text(daten.Name, 120), datum: text(daten.Datum, 10), gruppen: auswerten(daten, /^[1-9]\d*$/.test(nr) ? nr : null) }, { headers: kopf });
    }
    return fehler(400, "Unvollständig");
  } catch (e) {
    if (e instanceof DbvFehler) return nichtErreichbar();
    throw e;
  }
};

export const config: Config = {
  path: "/api/dbv",
  method: "POST",
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

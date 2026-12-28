import type { Config } from "@netlify/edge-functions";
import { istOffen } from "../lib/tuer.ts";
import { SEITE } from "../lib/anmeldeseite.ts";

// Steht vor allem, was die Seite ausliefert: Seiten, Skripte, Videos und Schnittstellen.
// Frei bleiben nur die Schriften, die Anmeldung selbst und der Wochenbericht, der einen eigenen Schlüssel verlangt.
export default async (req: Request) => {
  if (await istOffen(req)) return;
  const kopf = { "cache-control": "no-store", "x-robots-tag": "noindex", "x-frame-options": "SAMEORIGIN", "x-content-type-options": "nosniff" };
  if (new URL(req.url).pathname.startsWith("/api/")) return Response.json({ fehler: "Bitte zuerst anmelden" }, { status: 401, headers: kopf });
  if (!(req.headers.get("accept") ?? "").includes("text/html")) return new Response("Bitte zuerst anmelden", { status: 401, headers: kopf });
  return new Response(SEITE, { status: 401, headers: { ...kopf, "content-type": "text/html; charset=utf-8" } });
};

export const config: Config = { path: "/*", excludedPath: ["/api/tuer", "/api/bericht", "/schrift/*"] };

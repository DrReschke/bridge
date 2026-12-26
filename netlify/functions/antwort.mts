import type { Config } from "@netlify/functions";
import Anthropic from "@anthropic-ai/sdk";
import { fehler, istMeister, lies } from "../lib/ablage.mts";

// Antworten des Bridge-Mate und Lesen von Bildern, über Netlifys AI Gateway (kostet Netlify-Guthaben).
// Deshalb nur für den angemeldeten Meister.
const MODELL = "claude-opus-5-6";
const BILDTYPEN = ["image/jpeg", "image/png", "image/webp", "image/gif"] as const;

export default async (req: Request) => {
  if (!(await istMeister(req))) return fehler(401, "Nur für den Meister");
  if (!Netlify.env.get("ANTHROPIC_BASE_URL") && !Netlify.env.get("ANTHROPIC_API_KEY")) return fehler(503, "Antworten sind nicht eingerichtet");
  const d = await lies(req, 5_500_000);
  const gespraech: unknown = d?.gespraech;
  if (!Array.isArray(gespraech) || !gespraech.length || gespraech.length > 20) return fehler(400, "Unvollständig");

  const messages: Anthropic.MessageParam[] = gespraech.map((m) => ({
    role: m?.role === "assistant" ? "assistant" : "user",
    content: String(m?.content ?? "").slice(0, 60_000),
  }));
  const bilder: Anthropic.ImageBlockParam[] = (Array.isArray(d.bilder) ? d.bilder : [])
    .slice(0, 4)
    .filter((b: any) => BILDTYPEN.includes(b?.typ) && typeof b.daten === "string")
    .map((b: any) => ({ type: "image", source: { type: "base64", media_type: b.typ, data: b.daten } }));
  if (bilder.length) {
    const letzte = messages[messages.length - 1];
    letzte.content = [...bilder, { type: "text", text: letzte.content as string }];
  }

  const strom = new Anthropic().messages.stream({
    model: MODELL,
    max_tokens: 16_000,
    output_config: { effort: bilder.length ? "medium" : "low" },
    messages,
  });
  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(aus) {
      try {
        strom.on("text", (t) => aus.enqueue(enc.encode(t)));
        const ende = await strom.finalMessage();
        // Ein Nullzeichen sagt dem Browser: Antwort unvollständig
        if (ende.stop_reason !== "end_turn") aus.enqueue(enc.encode("\u0000"));
      } catch (e) {
        console.error(e instanceof Anthropic.APIError ? `Antwort fehlgeschlagen: ${e.status} ${e.message}` : e);
        aus.enqueue(enc.encode("\u0000"));
      }
      aus.close();
    },
    cancel() {
      strom.abort();
    },
  });
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
};

export const config: Config = {
  path: "/api/antwort",
  method: "POST",
  rateLimit: { windowLimit: 15, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

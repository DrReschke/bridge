import { createHash, timingSafeEqual } from "node:crypto";
import { getStore } from "@netlify/blobs";

// Ablage in Frankfurt; die Region muss bei jedem Zugriff gleich sein.
export const ablage = (name: "meister" | "korrekturen" | "feedback" | "raeume") =>
  getStore({ name, region: "eu-central-1", consistency: "strong" });

export const hash = (text: string) => createHash("sha256").update(text).digest("hex");

export function gleich(a: string, b: string) {
  const x = Buffer.from(hash(a)), y = Buffer.from(hash(b));
  return timingSafeEqual(x, y);
}

export interface Meister {
  pub: string;
  salt: string;
  geheim: string;
  iv: string;
  created: string;
  nachweisHash: string;
  codeHash: string;
}

export const meister = () => ablage("meister").get("schluessel", { type: "json" }) as Promise<Meister | null>;

export async function istMeister(req: Request) {
  const nachweis = /^Bearer (.{20,200})$/.exec(req.headers.get("authorization") ?? "")?.[1];
  const m = nachweis ? await meister() : null;
  return !!(nachweis && m && gleich(hash(nachweis), m.nachweisHash));
}

export const text = (x: unknown, max: number) => (typeof x === "string" ? x.slice(0, max) : "");

export const fehler = (status: number, grund: string) => Response.json({ fehler: grund }, { status });

export async function lies(req: Request, max: number): Promise<any> {
  const roh = await req.text();
  if (roh.length > max) return null;
  try {
    const d = JSON.parse(roh);
    return d && typeof d === "object" ? d : null;
  } catch {
    return null;
  }
}

export async function alle(name: "korrekturen" | "feedback") {
  const s = ablage(name);
  const { blobs } = await s.list();
  const docs = await Promise.all(blobs.map(async (b) => ({ id: b.key, doc: await s.get(b.key, { type: "json" }) })));
  return docs.filter((d) => d.doc);
}

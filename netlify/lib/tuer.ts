// Passwortschutz der ganzen Seite: Wer das Seitenpasswort eingibt, ist Schüler, mit dem Admin-Passwort Admin (functions/tuer.mts). Läuft im Edge (Deno) und in Funktionen (Node), deshalb nur Web-Bausteine.
// SEITENPASSWORT und SEITENSCHLUESSEL sind Umgebungsvariablen bei Netlify und stehen nirgends im Code.
export const COOKIE = "bridge_tuer";
export const TAGE = 180;

const enc = new TextEncoder();
const umgebung = (name: string) => Netlify.env.get(name) ?? "";

async function siegel(text: string) {
  const schluessel = umgebung("SEITENSCHLUESSEL");
  if (schluessel.length < 32 || !umgebung("SEITENPASSWORT")) throw new Error("Der Passwortschutz ist nicht eingerichtet");
  const k = await crypto.subtle.importKey("raw", enc.encode(schluessel), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(text)))].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Beide Siegel sind gleich lang; der Vergleich dauert immer gleich lange
function gleich(a: string, b: string) {
  let d = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) d |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return d === 0;
}

export async function passt(passwort: string) {
  return gleich(await siegel("wort|" + passwort), await siegel("wort|" + umgebung("SEITENPASSWORT")));
}

// Das Passwort steckt im Siegel: Wird es geändert, müssen sich alle neu anmelden.
export async function ausweis() {
  const bis = String(Date.now() + TAGE * 86_400_000);
  return `${bis}.${await siegel(`offen2|${bis}|${umgebung("SEITENPASSWORT")}`)}`;
}

export async function istOffen(req: Request) {
  const wert = new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d{13})\\.([0-9a-f]{64})(?:;|$)`).exec(req.headers.get("cookie") ?? "");
  if (!wert || Number(wert[1]) < Date.now()) return false;
  return gleich(wert[2], await siegel(`offen2|${wert[1]}|${umgebung("SEITENPASSWORT")}`));
}

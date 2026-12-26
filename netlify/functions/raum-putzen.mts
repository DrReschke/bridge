import type { Config } from "@netlify/functions";
import { ablage } from "../lib/ablage.mts";

// Räume des Partner-Trainings, die 30 Tage niemand benutzt hat, werden gelöscht (samt Namen).
export default async () => {
  const s = ablage("raeume");
  const { blobs } = await s.list();
  for (const { key } of blobs) {
    const m = await s.getMetadata(key);
    if (m && Number(m.metadata.bis) < Date.now()) await s.delete(key);
  }
};

export const config: Config = { schedule: "@daily" };

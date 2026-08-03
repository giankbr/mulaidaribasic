import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./paths";

export const ENV_KEYS = [
  "ZAI_CODING_API_KEY",
  "KIE_API_KEY",
  "GEMINI_API_KEY",
  "IMAGE_PROVIDER",
  "UPLOAD_POST_API_KEY",
  "UPLOAD_POST_PROFILE",
  "APIFY_API_TOKEN",
  "TTS_VOICE",
];

// Scripts load .env from REPO_ROOT themselves at spawn time (see pipeline/scripts/lib/env.mjs),
// independent of this dashboard process — read it directly instead of process.env.
export function readRootEnvKeys(): Record<string, boolean> {
  const envPath = join(REPO_ROOT, ".env");
  const values: Record<string, string> = {};
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf-8").split("\n")) {
      const m = line.match(/^([^#=]+)=(.*)$/);
      if (m) values[m[1].trim()] = m[2].trim();
    }
  }
  return Object.fromEntries(
    ENV_KEYS.map((k) => [k, Boolean(values[k]) && !values[k].startsWith("your-")]),
  );
}

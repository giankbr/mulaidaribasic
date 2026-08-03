#!/usr/bin/env node
/**
 * Generate minimalist IT illustration via KIE.ai or Gemini.
 *
 * Usage:
 *   node pipeline/scripts/generate-asset.mjs "HTTP request response concept"
 *   node pipeline/scripts/generate-asset.mjs "Git branch merge concept" --slug git-branch
 *   IMAGE_PROVIDER=gemini node pipeline/scripts/generate-asset.mjs "DNS concept"
 *
 * Output: data/assets/generated/<slug>.png
 * Requires: KIE_API_KEY (default) or GEMINI_API_KEY
 */

import { join } from "node:path";
import { loadEnv, ROOT } from "./lib/env.mjs";
import {
  buildImagePrompt,
  generateImage,
  resolveImageApiKey,
  resolveImageProvider,
  toVisualMetaphor,
} from "./lib/image-provider.mjs";

loadEnv();

const args = process.argv.slice(2);
const slugFlag = args.indexOf("--slug");
const slugOverride = slugFlag >= 0 ? args[slugFlag + 1] : undefined;
const aspectFlag = args.indexOf("--aspect");
const aspectRatio = aspectFlag >= 0 ? args[aspectFlag + 1] : "9:16";
const topic = args.find(
  (a, i) =>
    a !== "--slug" &&
    i !== slugFlag + 1 &&
    a !== "--aspect" &&
    i !== aspectFlag + 1
);

if (!topic) {
  console.error(
    'Usage: node pipeline/scripts/generate-asset.mjs "topic description" [--slug custom-slug] [--aspect 9:16]'
  );
  process.exit(1);
}

const provider = resolveImageProvider();
const apiKey = resolveImageApiKey(provider);
if (!apiKey) {
  console.error(
    `✗ Missing API key for provider "${provider}". Set ${
      provider === "kie" ? "KIE_API_KEY" : "GEMINI_API_KEY"
    } in .env`
  );
  process.exit(1);
}

const slug =
  slugOverride ??
  topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

const outPath = join(ROOT, "data", "assets", "generated", `${slug}.png`);
const imagePrompt = buildImagePrompt(
  toVisualMetaphor({ headline: topic, subtitle: topic })
);

console.log(`→ provider=${provider} aspect=${aspectRatio}`);

try {
  await generateImage(apiKey, imagePrompt, outPath, { aspectRatio });
  console.log(`✓ Asset saved: data/assets/generated/${slug}.png`);
} catch (err) {
  console.error("✗", err.message);
  process.exit(1);
}

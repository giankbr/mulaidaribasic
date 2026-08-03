/**
 * Image provider router for microblog/reel illustrations.
 *
 * IMAGE_PROVIDER=kie|gemini  (default: kie when KIE_API_KEY set, else gemini)
 */

import { generateGeminiImage } from "./gemini-image.mjs";
import { generateKieImage } from "./kie-image.mjs";
import { buildImagePrompt } from "./image-prompt.mjs";

export { buildImagePrompt } from "./image-prompt.mjs";
export { toVisualMetaphor } from "./image-prompt.mjs";

export function resolveImageProvider() {
  const explicit = (process.env.IMAGE_PROVIDER || "").trim().toLowerCase();
  if (explicit === "kie" || explicit === "gemini") return explicit;

  const kie = process.env.KIE_API_KEY;
  if (kie && !kie.startsWith("your-")) return "kie";

  return "gemini";
}

export function resolveImageApiKey(provider = resolveImageProvider()) {
  if (provider === "kie") {
    const key = process.env.KIE_API_KEY;
    if (!key || key.startsWith("your-")) return null;
    return key;
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key || key.startsWith("your-")) return null;
  return key;
}

/**
 * Generate illustration PNG to outPath.
 * Same signature as generateGeminiImage for drop-in use.
 */
export async function generateImage(apiKey, prompt, outPath, opts = {}) {
  const provider = resolveImageProvider();
  const finalPrompt = opts.scene ? buildImagePrompt(opts.scene) : prompt;
  if (provider === "kie") {
    return generateKieImage(apiKey, finalPrompt, outPath, opts);
  }
  return generateGeminiImage(apiKey, finalPrompt, outPath, opts);
}

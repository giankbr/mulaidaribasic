/**
 * Shared brand prompt for MulaiDariBasic AI illustrations.
 * Used by Gemini + KIE providers.
 */

export function buildImagePrompt(sceneDescription) {
  return [
    "Create ONE abstract educational illustration only.",
    `Subject: ${sceneDescription}.`,
    "Mulai Dari Basic brand look: minimalist flat vector sticker, soft shadow, calm beginner-friendly IT education.",
    "Colors ONLY: #EFF6FF background, #3B82F6 primary shapes, #DBEAFE light fills, #FFFFFF highlights.",
    "Centered composition, lots of empty soft space, no UI chrome, no device screenshots, no mockups.",
    "CRITICAL NEGATIVE CONSTRAINTS: no text, no letters, no numbers, no words, no brand name,",
    "no Latin alphabet shapes, no letter K, no letter C, no logo, no watermark, no typography.",
    "Shapes must be pure geometry or abstract objects, never readable characters.",
  ].join(" ");
}

/** Turn slide copy into a text-free visual metaphor for image models. */
export function toVisualMetaphor({ headline = "", subtitle = "", visual = "" } = {}) {
  const text = `${headline} ${subtitle} ${visual}`.toLowerCase();

  if (/json|key.?value|kurung|object|array|bersarang|nest/.test(text)) {
    if (/key|value|pasangan|label/.test(text)) {
      return "two soft connected shapes: a small blue tag linked to a larger rounded data card, symbolizing label and content, no writing";
    }
    if (/nest|bersarang|array|list/.test(text)) {
      return "nested rounded containers inside larger containers, soft blue layers suggesting hierarchical data, no writing";
    }
    if (/api|response|request/.test(text)) {
      return "soft blue data packets traveling across a gentle bridge between two abstract app blocks, no writing";
    }
    if (/kotak|simpan|box|grid/.test(text)) {
      return "neat stack of soft rounded cards and boxes arranged tidily like organized digital storage, no writing";
    }
    return "abstract curly-brace shaped geometric forms floating with soft blue bubbles of data, educational metaphor, no writing";
  }

  if (/api|request|response|endpoint|http/.test(text)) {
    return "client block, central hub, and server block connected by soft arrows of light, abstract API bridge, no writing";
  }
  if (/git|commit|branch|pipeline|deploy/.test(text)) {
    return "clean branching paths merging into one path, soft blue nodes like a gentle version tree, no writing";
  }
  if (/database|sql|table|grid/.test(text)) {
    return "soft grid of rounded cells like a calm database table abstraction, no writing";
  }
  if (/cloud|integrasi|third.?party/.test(text)) {
    return "soft cloud shapes linked to small app blocks with light connection lines, no writing";
  }
  if (/layer|frontend|backend|pelayan|waiter/.test(text)) {
    return "three soft stacked layers representing user, middleman, and kitchen/system, abstract restaurant-tech metaphor, no writing";
  }

  return `abstract educational IT metaphor for: ${sceneDescriptionClean(headline, subtitle)}, geometric soft blue shapes only, no writing`;
}

function sceneDescriptionClean(headline, subtitle) {
  return [headline, subtitle]
    .filter(Boolean)
    .join(" ")
    .replace(/\*\*/g, "")
    .replace(/\|/g, " ")
    .slice(0, 160);
}

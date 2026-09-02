/**
 * Shared brand prompt for MulaiDariBasic AI illustrations.
 * Used by Gemini + KIE providers.
 */

export function buildImagePrompt(sceneDescription) {
  return [
    "Create ONE premium editorial photomontage for a social media education campaign.",
    `Subject: ${sceneDescription}.`,
    "Mulai Dari Basic brand look: sophisticated magazine collage, photoreal objects and people, tactile paper cutouts, crisp studio shadows, refined and calm.",
    "Palette: deep emerald #003D34, muted teal #0F6A5B, pale sage #DDEBE6, warm ivory #F2F3EE, restrained white highlights.",
    "Centered single-subject composition designed for a circular crop, clear silhouette, editorial negative space, subtle botanical or paper fragments only when relevant.",
    "Use real photographic texture, natural skin and material detail. Avoid glossy 3D icons, clay render, flat vector sticker, cartoon, generic tech illustration, UI chrome, and device mockup framing.",
    "CRITICAL NEGATIVE CONSTRAINTS: no text, no letters, no numbers, no words, no brand name,",
    "no logo, no watermark, no typography, no captions, no interface labels.",
  ].join(" ");
}

/** Turn slide copy into a text-free visual metaphor for image models. */
export function toVisualMetaphor({ headline = "", subtitle = "", visual = "" } = {}) {
  const text = `${headline} ${subtitle} ${visual}`.toLowerCase();

  if (/json|key.?value|kurung|object|array|bersarang|nest/.test(text)) {
    if (/key|value|pasangan|label/.test(text)) {
      return "two realistic hands pairing a small emerald paper token with a larger ivory card that has a matching cutout, no writing";
    }
    if (/nest|bersarang|array|list/.test(text)) {
      return "concentric nested paper trays in emerald, sage, and ivory, arranged by a realistic hand, no writing";
    }
    if (/api|response|request/.test(text)) {
      return "translucent emerald glass spheres traveling over an ivory paper bridge between two abstract terminals, no writing";
    }
    if (/kotak|simpan|box|grid/.test(text)) {
      return "neat stack of soft rounded cards and boxes arranged tidily like organized digital storage, no writing";
    }
    return "realistic hands organizing ivory and sage paper data cards around one translucent emerald glass sphere, no writing";
  }

  if (/api|request|response|endpoint|http/.test(text)) {
    return "client block, central hub, and server block connected by soft arrows of light, abstract API bridge, no writing";
  }
  if (/git|commit|branch|pipeline|deploy/.test(text)) {
    return "tactile emerald and ivory paper paths branching and merging, arranged as a premium editorial still life, no writing";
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

  return `premium editorial photomontage metaphor for: ${sceneDescriptionClean(headline, subtitle)}, realistic objects and hands, emerald and ivory paper-cut geometry, no writing`;
}

function sceneDescriptionClean(headline, subtitle) {
  return [headline, subtitle]
    .filter(Boolean)
    .join(" ")
    .replace(/\*\*/g, "")
    .replace(/\|/g, " ")
    .slice(0, 160);
}

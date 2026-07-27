import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./paths";

const CONSTANTS_PATH = join(REPO_ROOT, "apps", "remotion", "src", "lib", "constants.ts");

export interface BrandTokens {
  colors: { name: string; value: string }[];
  handle: string | null;
  tagline: string | null;
  website: string | null;
  feedWidth: number | null;
  feedHeight: number | null;
}

function extractBlock(source: string, startMarker: string): string | null {
  const start = source.indexOf(startMarker);
  if (start === -1) return null;
  const end = source.indexOf("}", start);
  if (end === -1) return null;
  return source.slice(start, end + 1);
}

export function loadBrandTokens(): BrandTokens {
  if (!existsSync(CONSTANTS_PATH)) {
    return { colors: [], handle: null, tagline: null, website: null, feedWidth: null, feedHeight: null };
  }

  const source = readFileSync(CONSTANTS_PATH, "utf-8");
  const brandBlock = extractBlock(source, "export const BRAND = {") ?? "";

  const colors: { name: string; value: string }[] = [];
  for (const match of brandBlock.matchAll(/^\s*(\w+):\s*"(#[0-9A-Fa-f]{3,8})"/gm)) {
    colors.push({ name: match[1], value: match[2] });
  }

  const handle = source.match(/export const BRAND_HANDLE = "([^"]+)"/)?.[1] ?? null;
  const tagline = source.match(/export const BRAND_TAGLINE = "([^"]+)"/)?.[1] ?? null;
  const website = source.match(/export const BRAND_WEBSITE = "([^"]+)"/)?.[1] ?? null;
  const feedWidth = Number(source.match(/export const FEED_WIDTH = (\d+)/)?.[1]) || null;
  const feedHeight = Number(source.match(/export const FEED_HEIGHT = (\d+)/)?.[1]) || null;

  return { colors, handle, tagline, website, feedWidth, feedHeight };
}

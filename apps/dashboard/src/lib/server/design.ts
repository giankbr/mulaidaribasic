import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./paths";

const CONSTANTS_PATH = join(REPO_ROOT, "apps", "remotion", "src", "lib", "constants.ts");

export interface SceneTiming {
  id: string;
  fromFrame: number;
  durationFrames: number;
}

export interface Composition {
  id: string;
  width: number;
  height: number;
  fps: number;
  aspectRatio: string;
}

// Mirrors apps/remotion/src/Root.tsx — update here if compositions change.
export const COMPOSITIONS: Composition[] = [
  { id: "BasicReel", width: 1080, height: 1920, fps: 30, aspectRatio: "9:16" },
  { id: "MicroblogSlide", width: 1080, height: 1350, fps: 30, aspectRatio: "4:5" },
];

export function loadSceneTimings(): SceneTiming[] {
  if (!existsSync(CONSTANTS_PATH)) return [];
  const source = readFileSync(CONSTANTS_PATH, "utf-8");
  const start = source.indexOf("export const SCENES = {");
  if (start === -1) return [];
  const end = source.indexOf("} as const", start);
  const block = source.slice(start, end === -1 ? undefined : end);

  const scenes: SceneTiming[] = [];
  for (const match of block.matchAll(/(\w+):\s*{\s*from:\s*(\d+),\s*duration:\s*(\d+)\s*}/g)) {
    scenes.push({ id: match[1], fromFrame: Number(match[2]), durationFrames: Number(match[3]) });
  }
  return scenes;
}

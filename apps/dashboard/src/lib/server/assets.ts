import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./paths";

export const REELS_DIR = join(REPO_ROOT, "data", "output", "reels");
export const MICROBLOG_DIR = join(REPO_ROOT, "data", "output", "microblog");

export interface ReelAsset {
  filename: string;
  slug: string;
  sizeBytes: number;
  renderedAt: string;
}

export interface MicroblogAsset {
  slug: string;
  slideCount: number;
  hasCaption: boolean;
  renderedAt: string;
}

export function listReelAssets(): ReelAsset[] {
  if (!existsSync(REELS_DIR)) return [];
  return readdirSync(REELS_DIR)
    .filter((f) => f.endsWith(".mp4"))
    .map((filename) => {
      const stat = statSync(join(REELS_DIR, filename));
      return {
        filename,
        slug: filename.replace(/\.mp4$/, ""),
        sizeBytes: stat.size,
        renderedAt: stat.mtime.toISOString(),
      };
    })
    .sort((a, b) => b.renderedAt.localeCompare(a.renderedAt));
}

export function listMicroblogAssets(): MicroblogAsset[] {
  if (!existsSync(MICROBLOG_DIR)) return [];
  return readdirSync(MICROBLOG_DIR)
    .filter((slug) => statSync(join(MICROBLOG_DIR, slug)).isDirectory())
    .map((slug) => {
      const dir = join(MICROBLOG_DIR, slug);
      const files = readdirSync(dir);
      const stat = statSync(dir);
      return {
        slug,
        slideCount: files.filter((f) => /^\d+\.png$/.test(f)).length,
        hasCaption: files.includes("caption.txt"),
        renderedAt: stat.mtime.toISOString(),
      };
    })
    .sort((a, b) => b.renderedAt.localeCompare(a.renderedAt));
}

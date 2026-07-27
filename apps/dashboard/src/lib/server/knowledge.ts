import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./paths";

export type KnowledgeType = "reel" | "carousel";

export interface KnowledgeItem {
  type: KnowledgeType;
  slug: string;
  filename: string;
  title: string;
  date: string;
  pillar: string;
  status: string;
  relPath: string;
}

const SOURCES: { type: KnowledgeType; dir: string }[] = [
  { type: "reel", dir: "content/reels" },
  { type: "carousel", dir: "content/microblog" },
];

function field(md: string, key: string): string {
  const m = md.match(new RegExp(`\\*\\*${key}:\\*\\*\\s*(.+)`, "i"));
  return m?.[1]?.trim() ?? "";
}

function titleFrom(md: string, filename: string): string {
  const h1 = md.match(/^#\s+(?:Script|IG Microblog):\s*(.+)$/m);
  if (h1) return h1[1].trim();
  return filename.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/-/g, " ");
}

function parseFile(type: KnowledgeType, dir: string, filename: string): KnowledgeItem | null {
  if (!filename.endsWith(".md") || filename.startsWith(".")) return null;
  const abs = join(REPO_ROOT, dir, filename);
  const md = readFileSync(abs, "utf-8");
  const slug = filename.replace(/\.md$/, "");
  return {
    type,
    slug,
    filename,
    title: titleFrom(md, filename),
    date: field(md, "Date") || slug.slice(0, 10),
    pillar: field(md, "Pillar") || "-",
    status: field(md, "Status") || "-",
    relPath: `${dir}/${filename}`,
  };
}

export function listKnowledge(): KnowledgeItem[] {
  const items: KnowledgeItem[] = [];
  for (const { type, dir } of SOURCES) {
    const abs = join(REPO_ROOT, dir);
    if (!existsSync(abs)) continue;
    for (const name of readdirSync(abs)) {
      const item = parseFile(type, dir, name);
      if (item) items.push(item);
    }
  }
  return items.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getKnowledge(type: KnowledgeType, slug: string): { item: KnowledgeItem; body: string } | null {
  const dir = type === "reel" ? "content/reels" : "content/microblog";
  const filename = `${slug}.md`;
  const abs = join(REPO_ROOT, dir, filename);
  if (!existsSync(abs)) return null;
  const body = readFileSync(abs, "utf-8");
  const item = parseFile(type, dir, filename);
  if (!item) return null;
  return { item, body };
}

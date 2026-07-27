import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";
import { REPO_ROOT } from "./paths";
import type { IdeaFormat, IdeaRecord } from "@/types/idea";

const IDEAS_PATH = join(REPO_ROOT, "data", "ideas.json");

function readAll(): IdeaRecord[] {
  if (!existsSync(IDEAS_PATH)) return [];
  try {
    return JSON.parse(readFileSync(IDEAS_PATH, "utf-8"));
  } catch {
    return [];
  }
}

function writeAll(ideas: IdeaRecord[]) {
  mkdirSync(dirname(IDEAS_PATH), { recursive: true });
  writeFileSync(IDEAS_PATH, JSON.stringify(ideas, null, 2));
}

export function listIdeas(): IdeaRecord[] {
  return readAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createIdea(text: string, format: IdeaFormat, pillar: string | null, tags: string[]): IdeaRecord {
  const idea: IdeaRecord = {
    id: randomUUID(),
    text,
    pillar,
    format,
    tags,
    status: "new",
    createdAt: new Date().toISOString(),
    usedAt: null,
  };
  const ideas = readAll();
  ideas.push(idea);
  writeAll(ideas);
  return idea;
}

export function markIdeaUsed(id: string) {
  const ideas = readAll();
  const idx = ideas.findIndex((i) => i.id === id);
  if (idx === -1) return;
  ideas[idx].status = "used";
  ideas[idx].usedAt = new Date().toISOString();
  writeAll(ideas);
}

export function deleteIdea(id: string) {
  writeAll(readAll().filter((i) => i.id !== id));
}

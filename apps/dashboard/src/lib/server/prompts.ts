import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";
import { REPO_ROOT } from "./paths";
import type { PromptRecord } from "@/types/prompt";

const PROMPTS_PATH = join(REPO_ROOT, "data", "prompts.json");

function readAll(): PromptRecord[] {
  if (!existsSync(PROMPTS_PATH)) return [];
  try {
    return JSON.parse(readFileSync(PROMPTS_PATH, "utf-8"));
  } catch {
    return [];
  }
}

function writeAll(prompts: PromptRecord[]) {
  mkdirSync(dirname(PROMPTS_PATH), { recursive: true });
  writeFileSync(PROMPTS_PATH, JSON.stringify(prompts, null, 2));
}

export function listPrompts(): PromptRecord[] {
  return readAll().sort((a, b) => a.name.localeCompare(b.name));
}

export function createPrompt(name: string, template: string, category: string | null): PromptRecord {
  const prompt: PromptRecord = {
    id: randomUUID(),
    name,
    template,
    category,
    createdAt: new Date().toISOString(),
  };
  const prompts = readAll();
  prompts.push(prompt);
  writeAll(prompts);
  return prompt;
}

export function deletePrompt(id: string) {
  writeAll(readAll().filter((p) => p.id !== id));
}

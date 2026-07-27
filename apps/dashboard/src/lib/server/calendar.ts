import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./paths";

export interface Topic {
  rank: number;
  topic: string;
  pillar: string;
  engagement: number;
  score: number;
  source: string;
  suggested_format: "reel" | "carousel";
}

export interface ScheduleSlot {
  day: string;
  time: string;
}

export interface Schedule {
  timezone: string;
  default_platforms: string[];
  slots: Record<string, ScheduleSlot[]>;
  video: Record<string, unknown>;
}

function readJson<T>(path: string): T | null {
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, "utf-8")) as T;
  } catch {
    return null;
  }
}

export function loadNextTopics(): { topics: Topic[]; generatedAt: string | null } {
  const data = readJson<{ topics: Topic[]; generated_at?: string }>(
    join(REPO_ROOT, "pipeline", "calendar", "next-topics.json"),
  );
  return { topics: data?.topics ?? [], generatedAt: data?.generated_at ?? null };
}

export function loadTopics(): Topic[] {
  return loadNextTopics().topics;
}

export function loadSchedule(): Schedule | null {
  return readJson<Schedule>(join(REPO_ROOT, "pipeline", "config", "schedule.json"));
}

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { randomUUID } from "node:crypto";
import { RUNS_LOG_PATH } from "./paths";
import type { RunRecord, RunType } from "@/types/run";

function readAll(): RunRecord[] {
  if (!existsSync(RUNS_LOG_PATH)) return [];
  try {
    return JSON.parse(readFileSync(RUNS_LOG_PATH, "utf-8"));
  } catch {
    return [];
  }
}

function writeAll(runs: RunRecord[]) {
  mkdirSync(dirname(RUNS_LOG_PATH), { recursive: true });
  writeFileSync(RUNS_LOG_PATH, JSON.stringify(runs, null, 2));
}

export function listRuns(): RunRecord[] {
  return readAll().sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

export function getRun(id: string): RunRecord | undefined {
  return readAll().find((r) => r.id === id);
}

export function createRun(type: RunType, topic: string | null, args: string[]): RunRecord {
  const run: RunRecord = {
    id: randomUUID(),
    type,
    topic,
    args,
    status: "running",
    startedAt: new Date().toISOString(),
    finishedAt: null,
    exitCode: null,
    log: "",
  };
  const runs = readAll();
  runs.push(run);
  writeAll(runs);
  return run;
}

export function updateRun(id: string, patch: Partial<RunRecord>) {
  const runs = readAll();
  const idx = runs.findIndex((r) => r.id === id);
  if (idx === -1) return;
  runs[idx] = { ...runs[idx], ...patch };
  writeAll(runs);
}

export function appendLog(id: string, chunk: string) {
  const runs = readAll();
  const idx = runs.findIndex((r) => r.id === id);
  if (idx === -1) return;
  runs[idx].log += chunk;
  writeAll(runs);
}

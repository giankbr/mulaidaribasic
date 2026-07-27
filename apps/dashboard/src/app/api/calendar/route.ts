import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { REPO_ROOT } from "@/lib/server/paths";

function readJson(path: string) {
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, "utf-8"));
  } catch {
    return null;
  }
}

export async function GET() {
  const topics = readJson(join(REPO_ROOT, "pipeline", "calendar", "next-topics.json"));
  const schedule = readJson(join(REPO_ROOT, "pipeline", "config", "schedule.json"));
  return NextResponse.json({ topics, schedule });
}

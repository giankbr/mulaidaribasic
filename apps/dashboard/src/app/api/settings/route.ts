import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { REPO_ROOT } from "@/lib/server/paths";
import { readRootEnvKeys } from "@/lib/server/env-status";

const SCHEDULE_PATH = join(REPO_ROOT, "pipeline", "config", "schedule.json");

export async function GET() {
  const schedule = existsSync(SCHEDULE_PATH) ? JSON.parse(readFileSync(SCHEDULE_PATH, "utf-8")) : null;
  return NextResponse.json({ schedule, envStatus: readRootEnvKeys() });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }
  writeFileSync(SCHEDULE_PATH, JSON.stringify(body, null, 2));
  return NextResponse.json({ ok: true });
}

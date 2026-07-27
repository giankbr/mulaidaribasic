import { NextRequest, NextResponse } from "next/server";
import { listRuns } from "@/lib/server/runs";
import { buildArgs, startScriptRun } from "@/lib/server/run-script";
import type { RunType } from "@/types/run";

const VALID_TYPES: RunType[] = ["reel", "carousel", "research"];

export async function GET() {
  return NextResponse.json({ runs: listRuns() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { type, topic, queue } = body as { type: RunType; topic: string; queue?: boolean };

  if (!VALID_TYPES.includes(type)) {
    return NextResponse.json({ error: "invalid type" }, { status: 400 });
  }
  if (!topic || typeof topic !== "string" || !topic.trim()) {
    return NextResponse.json({ error: "topic required" }, { status: 400 });
  }

  const args = buildArgs(type, topic.trim(), Boolean(queue));
  const run = startScriptRun(type, topic.trim(), args);
  return NextResponse.json({ run }, { status: 201 });
}

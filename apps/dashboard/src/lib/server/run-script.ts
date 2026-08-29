import { spawn } from "node:child_process";
import { REPO_ROOT } from "./paths";
import { appendLog, createRun, flushRunLog, updateRun } from "./runs";
import type { RunType } from "@/types/run";

export function startScriptRun(type: RunType, topic: string | null, scriptArgs: string[]) {
  const run = createRun(type, topic, scriptArgs);

  const child = spawn("node", scriptArgs, {
    cwd: REPO_ROOT,
    env: process.env,
  });

  child.stdout.on("data", (chunk) => appendLog(run.id, chunk.toString()));
  child.stderr.on("data", (chunk) => appendLog(run.id, chunk.toString()));

  child.on("close", (code) => {
    flushRunLog(run.id);
    updateRun(run.id, {
      status: code === 0 ? "success" : "error",
      exitCode: code,
      finishedAt: new Date().toISOString(),
    });
  });

  child.on("error", (err) => {
    appendLog(run.id, `\n[spawn error] ${err.message}\n`);
    flushRunLog(run.id);
    updateRun(run.id, { status: "error", finishedAt: new Date().toISOString() });
  });

  return run;
}

export function buildArgs(type: RunType, topic: string, queue: boolean): string[] {
  const script =
    type === "reel"
      ? "pipeline/scripts/pipeline-reel.mjs"
      : type === "carousel"
        ? "pipeline/scripts/pipeline-carousel.mjs"
        : "pipeline/scripts/research-topics.mjs";
  const args = [script, topic];
  if (queue && type !== "research") args.push("--queue");
  return args;
}

export type RunType = "reel" | "carousel" | "research";
export type RunStatus = "running" | "success" | "error";

export interface RunRecord {
  id: string;
  type: RunType;
  topic: string | null;
  args: string[];
  status: RunStatus;
  startedAt: string;
  finishedAt: string | null;
  exitCode: number | null;
  log: string;
}

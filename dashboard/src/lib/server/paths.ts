import { join } from "node:path";

// dashboard/ lives one level inside the pipeline repo; scripts run from repo root.
export const REPO_ROOT = process.env.REPO_ROOT ?? join(process.cwd(), "..");
export const RUNS_LOG_PATH = join(REPO_ROOT, "output", "dashboard-runs.json");

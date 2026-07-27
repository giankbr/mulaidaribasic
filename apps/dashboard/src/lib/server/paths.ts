import { join } from "node:path";

// apps/dashboard → monorepo root. Override with REPO_ROOT if the layout moves.
export const REPO_ROOT = process.env.REPO_ROOT ?? join(process.cwd(), "..", "..");
export const RUNS_LOG_PATH = join(REPO_ROOT, "data", "output", "dashboard-runs.json");

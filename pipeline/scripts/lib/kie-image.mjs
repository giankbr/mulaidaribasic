/**
 * Generate a PNG illustration via KIE.ai Market API (async createTask + poll).
 * Docs: https://docs.kie.ai/
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const KIE_BASE = "https://api.kie.ai";
const DEFAULT_MODEL = "z-image";

/** KIE Market models commonly support these ratios (no native 4:5). */
const ASPECT_MAP = {
  "9:16": "9:16",
  "16:9": "16:9",
  "1:1": "1:1",
  "4:3": "4:3",
  "3:4": "3:4",
  "4:5": "3:4",
  "3:2": "3:2",
  "2:3": "2:3",
};

function authHeaders(apiKey) {
  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
}

function mapAspectRatio(aspectRatio) {
  return ASPECT_MAP[aspectRatio] ?? "9:16";
}

function buildTaskBody(model, prompt, aspectRatio) {
  const ratio = mapAspectRatio(aspectRatio);
  const input = {
    prompt: prompt.slice(0, model.startsWith("z-image") ? 1000 : 5000),
    aspect_ratio: ratio,
  };

  // Flux-2 family requires resolution
  if (model.startsWith("flux-2/")) {
    input.resolution = process.env.KIE_IMAGE_RESOLUTION || "1K";
  }

  return { model, input };
}

async function createTask(apiKey, body) {
  const res = await fetch(`${KIE_BASE}/api/v1/jobs/createTask`, {
    method: "POST",
    headers: authHeaders(apiKey),
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.code !== 200) {
    throw new Error(
      `KIE createTask ${res.status}: ${data.msg || JSON.stringify(data).slice(0, 300)}`
    );
  }

  const taskId = data.data?.taskId;
  if (!taskId) throw new Error("KIE createTask: missing taskId");
  return taskId;
}

async function getTaskRecord(apiKey, taskId) {
  const url = `${KIE_BASE}/api/v1/jobs/recordInfo?taskId=${encodeURIComponent(taskId)}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${apiKey}` } });
  const data = await res.json().catch(() => ({}));

  // Prefer task payload when present; some responses may vary on `code`
  if (data.data?.state) return data.data;

  if (!res.ok || data.code !== 200) {
    throw new Error(
      `KIE recordInfo ${res.status}: ${data.msg || JSON.stringify(data).slice(0, 300)}`
    );
  }

  return data.data;
}

function parseResultUrls(resultJson) {
  if (!resultJson) return [];
  try {
    const parsed = typeof resultJson === "string" ? JSON.parse(resultJson) : resultJson;
    if (Array.isArray(parsed?.resultUrls)) return parsed.resultUrls.filter(Boolean);
    if (typeof parsed?.resultUrls === "string") return [parsed.resultUrls];
  } catch {
    /* ignore */
  }
  return [];
}

async function waitForImageUrl(apiKey, taskId, { timeoutMs = 300_000, intervalMs = 2500 } = {}) {
  const started = Date.now();
  let delay = intervalMs;

  while (Date.now() - started < timeoutMs) {
    const record = await getTaskRecord(apiKey, taskId);
    const state = record?.state;

    if (state === "success") {
      const urls = parseResultUrls(record.resultJson);
      if (!urls[0]) throw new Error("KIE task success but no resultUrls");
      return urls[0];
    }

    if (state === "fail") {
      throw new Error(`KIE generation failed: ${record.failMsg || record.failCode || "unknown"}`);
    }

    await new Promise((r) => setTimeout(r, delay));
    delay = Math.min(delay * 1.25, 8000);
  }

  throw new Error(`KIE task timed out after ${Math.round(timeoutMs / 1000)}s (${taskId})`);
}

async function downloadToFile(url, outPath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`KIE download ${res.status}: ${url.slice(0, 120)}`);
  const buf = Buffer.from(await res.arrayBuffer());
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, buf);
}

/**
 * @param {string} apiKey
 * @param {string} prompt
 * @param {string} outPath
 * @param {{ model?: string, aspectRatio?: string }} [opts]
 */
export async function generateKieImage(apiKey, prompt, outPath, { model, aspectRatio = "9:16" } = {}) {
  const modelId = model || process.env.KIE_IMAGE_MODEL || DEFAULT_MODEL;
  const body = buildTaskBody(modelId, prompt, aspectRatio);
  const taskId = await createTask(apiKey, body);
  console.log(`    kie task ${taskId} (${modelId}, ${mapAspectRatio(aspectRatio)})`);
  const imageUrl = await waitForImageUrl(apiKey, taskId);
  await downloadToFile(imageUrl, outPath);
  return outPath;
}

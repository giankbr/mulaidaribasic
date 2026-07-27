"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RunLogDialog } from "@/components/runs/run-log-dialog";
import { RunStatusBadge } from "@/components/runs/run-status-badge";
import { cn } from "@/lib/utils";
import { ArrowUp, Layers, Loader2, Search, Video } from "lucide-react";
import type { RunRecord, RunType } from "@/types/run";

type Suggestion = {
  rank: number;
  topic: string;
  pillar: string;
  suggested_format: "reel" | "carousel";
  engagement: number;
};

const MODES: { type: RunType; label: string; icon: typeof Video; hint: string }[] = [
  { type: "reel", label: "Reel", icon: Video, hint: "Video TikTok" },
  { type: "carousel", label: "Carousel", icon: Layers, hint: "Slide microblog" },
  { type: "research", label: "Research", icon: Search, hint: "Scan tren" },
];

function formatEngagement(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}jt`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}rb`;
  return String(n);
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AssistantChat({
  initialRuns,
  suggestions,
}: {
  initialRuns: RunRecord[];
  suggestions: Suggestion[];
}) {
  const [runs, setRuns] = useState(initialRuns);
  const [type, setType] = useState<RunType>("reel");
  const [topic, setTopic] = useState("");
  const [queue, setQueue] = useState(true);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const thread = [...runs].reverse(); // oldest → newest for chat

  useEffect(() => {
    const hasRunning = runs.some((r) => r.status === "running");
    const id = setInterval(async () => {
      const res = await fetch("/api/runs");
      if (!res.ok) return;
      const data = await res.json();
      setRuns(data.runs);
    }, hasRunning ? 2000 : 12000);
    return () => clearInterval(id);
  }, [runs]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [runs.length, loading]);

  async function submit(override?: { topic: string; type: RunType }) {
    const nextTopic = (override?.topic ?? topic).trim();
    const nextType = override?.type ?? type;
    if (!nextTopic) {
      toast.error("Tulis topik dulu");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: nextType,
          topic: nextTopic,
          queue: nextType === "research" ? false : queue,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal jalanin pipeline");
      setRuns((prev) => [data.run, ...prev]);
      setTopic("");
      toast.success(`${nextType} dimulai`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal jalanin pipeline");
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void submit();
    }
  }

  return (
    <div className="flex h-[calc(100dvh-8.5rem)] min-h-[28rem] flex-col overflow-hidden rounded-2xl border border-border/60 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_rgba(16,24,40,0.04)]">
      {/* Thread */}
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5">
        {thread.length === 0 && (
          <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-10 text-center">
            <p className="text-sm text-muted-foreground">
              Ketik topik, pilih mode, kirim. Pipeline jalanin generate → render → upload.
            </p>
            {suggestions.length > 0 && (
              <div className="flex w-full flex-col gap-2">
                <p className="text-xs font-medium text-muted-foreground">Coba dari research</p>
                {suggestions.map((s) => (
                  <button
                    key={s.rank}
                    type="button"
                    disabled={loading}
                    onClick={() => submit({ topic: s.topic, type: s.suggested_format })}
                    className="rounded-xl border px-3.5 py-2.5 text-left transition-[background-color,transform] duration-150 ease-out hover:bg-muted/50 active:scale-[0.99] disabled:opacity-60"
                  >
                    <p className="text-sm font-medium">{s.topic}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground capitalize">
                      {s.suggested_format} · {s.pillar} · {formatEngagement(s.engagement)} eng
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {thread.map((run) => (
          <div key={run.id} className="space-y-2">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-sm text-primary-foreground">
                <p className="whitespace-pre-wrap">{run.topic ?? "(tanpa topik)"}</p>
                <p className="mt-1 text-[11px] opacity-70">{formatTime(run.startedAt)}</p>
              </div>
            </div>
            <div className="flex justify-start">
              <div className="max-w-[85%] space-y-2 rounded-2xl rounded-bl-md border bg-muted/30 px-3.5 py-2.5 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="capitalize font-medium">{run.type}</span>
                  <RunStatusBadge status={run.status} />
                </div>
                <p className="text-xs text-muted-foreground">
                  {run.status === "running" && "Pipeline sedang jalan…"}
                  {run.status === "success" && "Selesai. Cek log atau Asset Manager."}
                  {run.status === "error" && "Gagal. Buka log buat detail."}
                </p>
                <RunLogDialog run={run} />
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="size-3.5 animate-spin" />
            Mengirim…
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <div className="border-t bg-background p-3 sm:p-4">
        <div
          role="tablist"
          aria-label="Mode"
          className="mb-2.5 flex flex-wrap gap-1"
        >
          {MODES.map((m) => {
            const active = type === m.type;
            return (
              <button
                key={m.type}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setType(m.type)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.97]",
                  active
                    ? "border-foreground/20 bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <m.icon className="size-3" />
                {m.label}
              </button>
            );
          })}
          {type !== "research" && (
            <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground select-none">
              <input
                type="checkbox"
                checked={queue}
                onChange={(e) => setQueue(e.target.checked)}
                className="size-3.5 rounded border-input"
              />
              Queue
            </label>
          )}
        </div>

        <div className="flex items-end gap-2 rounded-xl border bg-muted/20 p-2 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
          <Textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={
              type === "research"
                ? "cth: pipeline/calendar/raw-trends.json"
                : `Topik ${type}…`
            }
            rows={1}
            className="min-h-[40px] flex-1 resize-none border-0 bg-transparent px-2 py-2 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <Button
            size="icon"
            disabled={loading || !topic.trim()}
            onClick={() => submit()}
            className="size-9 shrink-0 rounded-lg active:scale-[0.97]"
            aria-label="Kirim"
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : <ArrowUp className="size-4" />}
          </Button>
        </div>
        <p className="mt-1.5 text-[11px] text-muted-foreground">
          {MODES.find((m) => m.type === type)?.hint} · Enter kirim · Shift+Enter baris baru
        </p>
      </div>
    </div>
  );
}

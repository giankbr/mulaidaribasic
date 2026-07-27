"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Loader2, Play } from "lucide-react";
import type { RunRecord, RunType } from "@/types/run";

const TYPE_LABEL: Record<RunType, string> = {
  reel: "Reel",
  carousel: "Carousel",
  research: "Research",
};

const TYPE_HINT: Record<RunType, string> = {
  reel: "Video TikTok — script → render → upload",
  carousel: "Slide microblog — generate → render → queue",
  research: "Scan tren, isi Content Calendar",
};

const TOPIC_PLACEHOLDER: Record<RunType, string> = {
  reel: "cth: Apa itu REST API",
  carousel: "cth: 3 error HTTP yang sering ketemu pemula",
  research: "cth: pipeline/calendar/raw-trends.json",
};

export function RunLauncher({
  allowedTypes,
  defaultType,
  onCreated,
}: {
  allowedTypes: RunType[];
  defaultType: RunType;
  onCreated?: (run: RunRecord) => void;
}) {
  const [type, setType] = useState<RunType>(defaultType);
  const [topic, setTopic] = useState("");
  const [queue, setQueue] = useState(true);
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!topic.trim()) {
      toast.error("Topik wajib diisi");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, topic, queue }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal jalanin pipeline");
      toast.success(`${TYPE_LABEL[type]} dimulai`, { description: topic });
      setTopic("");
      onCreated?.(data.run);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal jalanin pipeline");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      {allowedTypes.length > 1 ? (
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Mode</Label>
          <div
            role="tablist"
            aria-label="Tipe pipeline"
            className="flex flex-wrap gap-1 rounded-xl border border-border/60 bg-muted/40 p-1"
          >
            {allowedTypes.map((t) => {
              const active = type === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setType(t)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.97]",
                    active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {TYPE_LABEL[t]}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground">{TYPE_HINT[type]}</p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">{TYPE_HINT[type]}</p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1.5">
          <Label className="text-xs text-muted-foreground">
            {type === "research" ? "Sumber / path" : "Topik"}
          </Label>
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={TOPIC_PLACEHOLDER[type]}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            className="h-10"
          />
        </div>
        {type !== "research" && (
          <label className="flex cursor-pointer items-center gap-2 pb-2.5 text-sm text-muted-foreground select-none">
            <input
              type="checkbox"
              checked={queue}
              onChange={(e) => setQueue(e.target.checked)}
              className="size-4 rounded border-input"
            />
            Queue upload
          </label>
        )}
        <Button onClick={submit} disabled={loading} className="h-10 active:scale-[0.97]">
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}
          Jalankan
        </Button>
      </div>
    </div>
  );
}

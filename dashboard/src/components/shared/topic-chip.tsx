"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import type { RunType } from "@/types/run";

export function TopicChip({ topic, format }: { topic: string; format: RunType }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function run() {
    setLoading(true);
    try {
      const res = await fetch("/api/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: format, topic, queue: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal jalanin pipeline");
      toast.success(`${format} dimulai`, { description: topic });
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal jalanin pipeline");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={run}
      disabled={loading}
      className="flex items-center gap-1.5 rounded-full border bg-muted/40 px-3 py-1 text-xs text-muted-foreground transition hover:bg-muted disabled:opacity-60"
    >
      {loading && <Loader2 className="size-3 animate-spin" />}
      {topic} · <span className="capitalize">{format}</span>
    </button>
  );
}

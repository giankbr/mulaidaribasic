"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RunType } from "@/types/run";

const FORMAT_TONE: Record<RunType, string> = {
  reel: "bg-[#e8f4f8] text-[#1e6e7a] ring-[#c5e0e8] hover:bg-[#d9eef4]",
  carousel: "bg-[#fef3e8] text-[#b45309] ring-[#f5d9b8] hover:bg-[#fce8d4]",
  research: "bg-[#eef2ff] text-[#4338ca] ring-[#d4daf7] hover:bg-[#e0e7ff]",
};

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
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium ring-1 transition-[background-color,transform,opacity] duration-150 ease-out active:scale-[0.97] disabled:opacity-60",
        FORMAT_TONE[format],
      )}
    >
      {loading && <Loader2 className="size-3 shrink-0 animate-spin" />}
      <span className="truncate">{topic}</span>
      <span className="shrink-0 opacity-60 capitalize">· {format}</span>
    </button>
  );
}

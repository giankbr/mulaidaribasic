"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Play } from "lucide-react";
import type { RunRecord, RunType } from "@/types/run";

const TYPE_LABEL: Record<RunType, string> = {
  reel: "Reel (TikTok video)",
  carousel: "Carousel (microblog)",
  research: "Research topik trending",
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
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      {allowedTypes.length > 1 && (
        <div className="w-full space-y-1.5 sm:w-56">
          <Label className="text-xs text-muted-foreground">Tipe</Label>
          <Select value={type} onValueChange={(v) => setType(v as RunType)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {allowedTypes.map((t) => (
                <SelectItem key={t} value={t}>
                  {TYPE_LABEL[t]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      <div className="flex-1 space-y-1.5">
        <Label className="text-xs text-muted-foreground">Topik</Label>
        <Input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={TOPIC_PLACEHOLDER[type]}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
      </div>
      {type !== "research" && (
        <label className="flex items-center gap-2 pb-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={queue}
            onChange={(e) => setQueue(e.target.checked)}
            className="size-4 rounded border-input"
          />
          Queue upload
        </label>
      )}
      <Button onClick={submit} disabled={loading}>
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}
        Jalankan
      </Button>
    </div>
  );
}

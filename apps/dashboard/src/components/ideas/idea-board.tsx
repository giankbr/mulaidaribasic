"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Layers, Loader2, Play, Plus, Trash2, Video } from "lucide-react";
import type { IdeaFormat, IdeaRecord, IdeaStatus } from "@/types/idea";

type Filter = "all" | IdeaStatus;

const FORMATS: { value: IdeaFormat; label: string; icon: typeof Video }[] = [
  { value: "reel", label: "Reel", icon: Video },
  { value: "carousel", label: "Carousel", icon: Layers },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function IdeaBoard({ initialIdeas }: { initialIdeas: IdeaRecord[] }) {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [text, setText] = useState("");
  const [format, setFormat] = useState<IdeaFormat>("reel");
  const [pillar, setPillar] = useState("");
  const [tags, setTags] = useState("");
  const [saving, setSaving] = useState(false);
  const [runningId, setRunningId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const visible = ideas.filter((i) => (filter === "all" ? true : i.status === filter));

  async function addIdea() {
    if (!text.trim()) {
      toast.error("Ide wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: text.trim(),
          format,
          pillar: pillar.trim() || undefined,
          tags: tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal simpan ide");
      setIdeas((prev) => [data.idea, ...prev]);
      setText("");
      setPillar("");
      setTags("");
      toast.success("Ide tersimpan");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal simpan ide");
    } finally {
      setSaving(false);
    }
  }

  async function runIdea(idea: IdeaRecord) {
    setRunningId(idea.id);
    try {
      const res = await fetch("/api/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: idea.format, topic: idea.text, queue: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal jalanin pipeline");
      await fetch(`/api/ideas/${idea.id}`, { method: "PATCH" });
      setIdeas((prev) =>
        prev.map((i) =>
          i.id === idea.id ? { ...i, status: "used", usedAt: new Date().toISOString() } : i,
        ),
      );
      toast.success(`${idea.format} dimulai`, { description: idea.text });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal jalanin pipeline");
    } finally {
      setRunningId(null);
    }
  }

  async function removeIdea(id: string) {
    setIdeas((prev) => prev.filter((i) => i.id !== id));
    await fetch(`/api/ideas/${id}`, { method: "DELETE" });
  }

  return (
    <div className="space-y-8">
      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="text-sm font-medium">Ide baru</h2>
          <p className="text-xs text-muted-foreground">Enter di textarea = baris baru</p>
        </div>

        <div className="space-y-4 rounded-2xl border border-border/60 p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_rgba(16,24,40,0.04)] sm:p-5">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Ide</Label>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="cth: Kenapa localhost pakai port 3000?"
              rows={2}
              className="min-h-[64px] resize-none"
            />
          </div>

          <div className="flex flex-wrap gap-1">
            {FORMATS.map((f) => {
              const active = format === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFormat(f.value)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.97]",
                    active
                      ? "border-foreground/20 bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <f.icon className="size-3" />
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="w-full space-y-1.5 sm:w-48">
              <Label className="text-xs text-muted-foreground">Pillar</Label>
              <Input
                value={pillar}
                onChange={(e) => setPillar(e.target.value)}
                placeholder="opsional, cth: Web Basic"
              />
            </div>
            <div className="w-full flex-1 space-y-1.5">
              <Label className="text-xs text-muted-foreground">Tags</Label>
              <Input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="pisah koma, cth: pemula, http"
              />
            </div>
            <Button onClick={addIdea} disabled={saving} className="active:scale-[0.97]">
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
              Simpan
            </Button>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-sm font-medium">Vault</h2>
          <div
            role="tablist"
            aria-label="Filter ide"
            className="flex gap-1 rounded-xl border border-border/60 bg-muted/40 p-1"
          >
            {(
              [
                ["all", "Semua"],
                ["new", "Baru"],
                ["used", "Dipakai"],
              ] as const
            ).map(([value, label]) => {
              const active = filter === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(value)}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.97]",
                    active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/80 px-4 py-12 text-center text-sm text-muted-foreground">
            {ideas.length === 0
              ? "Belum ada ide. Tulis di atas, lalu simpan."
              : "Tidak ada ide di filter ini."}
          </div>
        ) : (
          <ol className="divide-y divide-border/60 rounded-2xl border border-border/60">
            {visible.map((idea, index) => {
              const FormatIcon = idea.format === "reel" ? Video : Layers;
              return (
                <li
                  key={idea.id}
                  className={cn(
                    "flex flex-col gap-3 px-4 py-4 transition-colors duration-150 hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between",
                    idea.status === "used" && "opacity-60",
                  )}
                >
                  <div className="flex min-w-0 flex-1 gap-3 sm:gap-4">
                    <span className="w-8 shrink-0 font-mono text-2xl font-semibold tabular-nums tracking-tight text-muted-foreground/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <p className="text-[15px] leading-snug font-medium">{idea.text}</p>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1 capitalize">
                          <FormatIcon className="size-3" />
                          {idea.format}
                        </span>
                        {idea.pillar && <span>{idea.pillar}</span>}
                        {idea.tags.map((t) => (
                          <span key={t}>#{t}</span>
                        ))}
                        {idea.status === "used" && <span>Sudah dipakai</span>}
                        <span className="font-mono tabular-nums">{formatDate(idea.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1.5 pl-11 sm:pl-0">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={runningId === idea.id}
                      onClick={() => runIdea(idea)}
                      className="active:scale-[0.97]"
                    >
                      {runningId === idea.id ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <Play className="size-3.5" />
                      )}
                      Jalankan
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeIdea(idea.id)}
                      aria-label="Hapus ide"
                      className="active:scale-[0.97]"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}

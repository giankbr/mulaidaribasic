"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Play, Plus, Trash2 } from "lucide-react";
import type { IdeaFormat, IdeaRecord } from "@/types/idea";

export function IdeaBoard({ initialIdeas }: { initialIdeas: IdeaRecord[] }) {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [text, setText] = useState("");
  const [format, setFormat] = useState<IdeaFormat>("reel");
  const [pillar, setPillar] = useState("");
  const [tags, setTags] = useState("");
  const [saving, setSaving] = useState(false);
  const [runningId, setRunningId] = useState<string | null>(null);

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
        prev.map((i) => (i.id === idea.id ? { ...i, status: "used", usedAt: new Date().toISOString() } : i)),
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
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Ide baru</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Ide</Label>
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="cth: Kenapa localhost pakai port 3000?"
              onKeyDown={(e) => e.key === "Enter" && addIdea()}
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="w-full space-y-1.5 sm:w-44">
              <Label className="text-xs text-muted-foreground">Format</Label>
              <Select value={format} onValueChange={(v) => setFormat(v as IdeaFormat)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="reel">Reel</SelectItem>
                  <SelectItem value="carousel">Carousel</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full space-y-1.5 sm:w-56">
              <Label className="text-xs text-muted-foreground">Pillar (opsional)</Label>
              <Input value={pillar} onChange={(e) => setPillar(e.target.value)} placeholder="cth: Web Basic" />
            </div>
            <div className="w-full flex-1 space-y-1.5">
              <Label className="text-xs text-muted-foreground">Tags (pisah koma)</Label>
              <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="pemula, http" />
            </div>
          </div>
          <Button onClick={addIdea} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
            Simpan ide
          </Button>
        </CardContent>
      </Card>

      {ideas.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Belum ada ide tersimpan.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {ideas.map((idea) => (
            <Card key={idea.id} className={idea.status === "used" ? "opacity-60" : undefined}>
              <CardContent className="flex items-start justify-between gap-4 py-4">
                <div className="space-y-1.5">
                  <p className="font-medium">{idea.text}</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="outline" className="capitalize">
                      {idea.format}
                    </Badge>
                    {idea.pillar && <Badge variant="secondary">{idea.pillar}</Badge>}
                    {idea.tags.map((t) => (
                      <Badge key={t} variant="secondary" className="text-muted-foreground">
                        #{t}
                      </Badge>
                    ))}
                    {idea.status === "used" && <Badge variant="outline">Sudah dipakai</Badge>}
                  </div>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={runningId === idea.id}
                    onClick={() => runIdea(idea)}
                  >
                    {runningId === idea.id ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Play className="size-4" />
                    )}
                    Jalankan
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => removeIdea(idea.id)}>
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

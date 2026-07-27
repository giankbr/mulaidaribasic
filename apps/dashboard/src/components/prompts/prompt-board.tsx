"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Copy, Loader2, Plus, Trash2 } from "lucide-react";
import type { PromptRecord } from "@/types/prompt";

export function PromptBoard({ initialPrompts }: { initialPrompts: PromptRecord[] }) {
  const [prompts, setPrompts] = useState(initialPrompts);
  const [name, setName] = useState("");
  const [template, setTemplate] = useState("");
  const [category, setCategory] = useState("");
  const [saving, setSaving] = useState(false);

  async function addPrompt() {
    if (!name.trim() || !template.trim()) {
      toast.error("Nama dan template wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), template: template.trim(), category: category.trim() || undefined }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal simpan prompt");
      setPrompts((prev) => [...prev, data.prompt].sort((a, b) => a.name.localeCompare(b.name)));
      setName("");
      setTemplate("");
      setCategory("");
      toast.success("Prompt tersimpan");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal simpan prompt");
    } finally {
      setSaving(false);
    }
  }

  async function copyPrompt(template: string) {
    await navigator.clipboard.writeText(template);
    toast.success("Disalin ke clipboard");
  }

  async function removePrompt(id: string) {
    setPrompts((prev) => prev.filter((p) => p.id !== id));
    await fetch(`/api/prompts/${id}`, { method: "DELETE" });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Prompt baru</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="w-full space-y-1.5 sm:w-64">
              <Label className="text-xs text-muted-foreground">Nama</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="cth: Hook analogi sehari-hari" />
            </div>
            <div className="w-full flex-1 space-y-1.5">
              <Label className="text-xs text-muted-foreground">Kategori (opsional)</Label>
              <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="cth: hook, cta" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Template</Label>
            <Textarea
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              rows={4}
              placeholder="cth: Jelasin [topik] pakai analogi kehidupan sehari-hari yang gampang dibayangin pemula."
            />
          </div>
          <Button onClick={addPrompt} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
            Simpan prompt
          </Button>
        </CardContent>
      </Card>

      {prompts.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Belum ada prompt tersimpan.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {prompts.map((prompt) => (
            <Card key={prompt.id}>
              <CardContent className="flex items-start justify-between gap-4 py-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <p className="font-medium">{prompt.name}</p>
                    {prompt.category && <Badge variant="secondary">{prompt.category}</Badge>}
                  </div>
                  <p className="whitespace-pre-wrap text-sm text-muted-foreground">{prompt.template}</p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <Button size="sm" variant="ghost" onClick={() => copyPrompt(prompt.template)}>
                    <Copy className="size-4" />
                    Copy
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => removePrompt(prompt.id)}>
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

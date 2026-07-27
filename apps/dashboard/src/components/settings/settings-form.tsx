"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Save, Loader2 } from "lucide-react";

export function SettingsForm({
  schedule,
  envStatus,
}: {
  schedule: unknown;
  envStatus: Record<string, boolean>;
}) {
  const [text, setText] = useState(JSON.stringify(schedule, null, 2));
  const [saving, setSaving] = useState(false);

  async function save() {
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      toast.error("JSON tidak valid");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      if (!res.ok) throw new Error("Gagal simpan");
      toast.success("Schedule tersimpan");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal simpan");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-base">pipeline/config/schedule.json</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={18}
            className="font-mono text-xs"
          />
          <Button onClick={save} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Simpan
          </Button>
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="text-base">Env keys (.env di root repo)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {Object.entries(envStatus).map(([key, ok]) => (
            <div key={key} className="flex items-center justify-between text-sm">
              <span className="font-mono text-xs text-muted-foreground">{key}</span>
              <Badge variant={ok ? "default" : "outline"} className={ok ? "bg-emerald-600 hover:bg-emerald-600" : ""}>
                {ok ? "Configured" : "Missing"}
              </Badge>
            </div>
          ))}
          <p className="pt-2 text-xs text-muted-foreground">
            Edit langsung di file <code>.env</code> di root repo — tidak diedit lewat dashboard.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

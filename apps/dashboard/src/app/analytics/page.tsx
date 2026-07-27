import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { listRuns } from "@/lib/server/runs";
import { listKnowledge } from "@/lib/server/knowledge";
import { listMicroblogAssets, listReelAssets } from "@/lib/server/assets";
import { CheckCircle2, Layers, Video, XCircle } from "lucide-react";

export default function AnalyticsPage() {
  const runs = listRuns();
  const knowledge = listKnowledge();
  const reels = listReelAssets();
  const carousels = listMicroblogAssets();

  const successRuns = runs.filter((r) => r.status === "success").length;
  const errorRuns = runs.filter((r) => r.status === "error").length;
  const successRate = runs.length > 0 ? Math.round((successRuns / runs.length) * 100) : 0;

  const runsByType = (["reel", "carousel", "research"] as const).map((type) => ({
    type,
    count: runs.filter((r) => r.type === type).length,
  }));

  const pillarCounts = new Map<string, number>();
  for (const item of knowledge) {
    pillarCounts.set(item.pillar, (pillarCounts.get(item.pillar) ?? 0) + 1);
  }
  const pillars = [...pillarCounts.entries()].sort((a, b) => b[1] - a[1]);

  const stats = [
    { label: "Total run", value: runs.length, icon: CheckCircle2 },
    { label: "Success rate", value: `${successRate}%`, icon: CheckCircle2 },
    { label: "Reel di-render", value: reels.length, icon: Video },
    { label: "Carousel di-render", value: carousels.length, icon: Layers },
  ];

  return (
    <>
      <PageHeader
        title="Analytics"
        description="Statistik produksi konten. Belum ada data performa TikTok (views/engagement), karena upload-post belum kirim balik metrik ke pipeline."
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center justify-between pt-1">
              <div>
                <p className="text-2xl font-semibold tabular-nums">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
              <s.icon className="size-5 text-muted-foreground" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mb-6">
        <ActivityChart runs={runs} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Run per tipe</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {runsByType.map(({ type, count }) => (
              <div key={type} className="flex items-center justify-between text-sm">
                <span className="capitalize">{type}</span>
                <Badge variant="secondary" className="rounded-full">
                  {count}
                </Badge>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-border/60 pt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-success" />
                Success
              </span>
              <span className="tabular-nums">{successRuns}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <XCircle className="size-3.5 text-destructive" />
                Error
              </span>
              <span className="tabular-nums">{errorRuns}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Konten per pillar</CardTitle>
          </CardHeader>
          <CardContent>
            {pillars.length === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada konten dengan pillar tercatat.</p>
            ) : (
              <div className="space-y-2">
                {pillars.map(([pillar, count]) => (
                  <div key={pillar} className="flex items-center justify-between text-sm">
                    <span>{pillar}</span>
                    <Badge variant="secondary" className="rounded-full">
                      {count}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

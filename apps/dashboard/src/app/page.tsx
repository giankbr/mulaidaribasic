import { PageHeader } from "@/components/layout/page-header";
import { RunsPanel } from "@/components/runs/runs-panel";
import { listRuns } from "@/lib/server/runs";
import { loadTopics } from "@/lib/server/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopicChip } from "@/components/shared/topic-chip";
import { Video, Layers, Search, CheckCircle2 } from "lucide-react";

export default function DashboardPage() {
  const runs = listRuns();
  const topics = loadTopics().slice(0, 3);

  const total = runs.length;
  const running = runs.filter((r) => r.status === "running").length;
  const reels = runs.filter((r) => r.type === "reel").length;
  const carousels = runs.filter((r) => r.type === "carousel").length;

  const stats = [
    { label: "Total run", value: total, icon: CheckCircle2 },
    { label: "Sedang jalan", value: running, icon: Search },
    { label: "Reel dibuat", value: reels, icon: Video },
    { label: "Carousel dibuat", value: carousels, icon: Layers },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Overview pipeline @mulaidaribasic — semua by prompting, tanpa CLI."
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center justify-between pt-6">
              <div>
                <p className="text-2xl font-semibold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
              <s.icon className="size-5 text-muted-foreground" />
            </CardContent>
          </Card>
        ))}
      </div>

      {topics.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Rekomendasi minggu ini</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <TopicChip key={t.rank} topic={t.topic} format={t.suggested_format} />
            ))}
          </CardContent>
        </Card>
      )}

      <RunsPanel
        initialRuns={runs}
        allowedTypes={["reel", "carousel", "research"]}
        defaultType="reel"
        limit={6}
      />

      {total === 0 && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          {`Belum ada run yang pernah jalan. Mulai dari "Jalankan pipeline" di atas.`}
        </p>
      )}
    </>
  );
}

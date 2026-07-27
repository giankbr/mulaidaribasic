import { PageHeader } from "@/components/layout/page-header";
import { RunsPanel } from "@/components/runs/runs-panel";
import { listRuns } from "@/lib/server/runs";
import { loadTopics } from "@/lib/server/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { TopicChip } from "@/components/shared/topic-chip";

export default function AssistantPage() {
  const runs = listRuns();
  const topics = loadTopics().slice(0, 5);

  return (
    <>
      <PageHeader
        title="AI Assistant"
        description="Ketik topik yang mau dibuat — assistant jalanin generate, render, sampai upload. Gak perlu buka terminal."
      />

      {topics.length > 0 && (
        <Card className="mb-4">
          <CardContent className="flex flex-wrap items-center gap-2 pt-6">
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="size-3.5" />
              Ide dari research — klik buat langsung jalanin:
            </span>
            {topics.map((t) => (
              <TopicChip key={t.topic} topic={t.topic} format={t.suggested_format} />
            ))}
          </CardContent>
        </Card>
      )}

      <RunsPanel
        initialRuns={runs}
        allowedTypes={["reel", "carousel", "research"]}
        defaultType="reel"
        limit={8}
      />
    </>
  );
}

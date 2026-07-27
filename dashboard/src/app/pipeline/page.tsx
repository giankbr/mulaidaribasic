import { PageHeader } from "@/components/layout/page-header";
import { RunsPanel } from "@/components/runs/runs-panel";
import { listRuns } from "@/lib/server/runs";

export default function PipelinePage() {
  const runs = listRuns();

  return (
    <>
      <PageHeader
        title="Content Pipeline"
        description="Jalankan dan pantau pipeline generate → render → upload."
      />
      <RunsPanel
        initialRuns={runs}
        allowedTypes={["reel", "carousel", "research"]}
        defaultType="reel"
      />
    </>
  );
}

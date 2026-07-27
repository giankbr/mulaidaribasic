import { PageHeader } from "@/components/layout/page-header";
import { RunsPanel } from "@/components/runs/runs-panel";
import { listRuns } from "@/lib/server/runs";

export default function HistoryPage() {
  const runs = listRuns();

  return (
    <>
      <PageHeader title="History" description="Semua pipeline run yang pernah dijalankan." />
      <RunsPanel
        initialRuns={runs}
        allowedTypes={["reel", "carousel", "research"]}
        defaultType="reel"
        showLauncher={false}
      />
    </>
  );
}

import { PageHeader } from "@/components/layout/page-header";
import { RunsPanel } from "@/components/runs/runs-panel";
import { listRuns } from "@/lib/server/runs";

export default function CreateCarouselPage() {
  const runs = listRuns().filter((r) => r.type === "carousel");

  return (
    <>
      <PageHeader
        title="Create Carousel"
        description="Ketik topik, sistem generate microblog → render slide → upload/queue ke TikTok. Ganti CLI dengan prompt."
      />
      <RunsPanel
        initialRuns={runs}
        allowedTypes={["carousel"]}
        defaultType="carousel"
        filterTypes={["carousel"]}
      />
    </>
  );
}

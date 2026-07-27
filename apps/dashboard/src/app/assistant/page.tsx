import { PageHeader } from "@/components/layout/page-header";
import { AssistantChat } from "@/components/assistant/assistant-chat";
import { loadNextTopics } from "@/lib/server/calendar";
import { listRuns } from "@/lib/server/runs";

export default function AssistantPage() {
  const runs = listRuns().slice(0, 40);
  const suggestions = loadNextTopics().topics.slice(0, 4);

  return (
    <>
      <PageHeader
        title="Assistant"
        description="Chat buat jalanin reel, carousel, atau research — tanpa CLI."
      />
      <AssistantChat initialRuns={runs} suggestions={suggestions} />
    </>
  );
}

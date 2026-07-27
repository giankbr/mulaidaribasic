import { PageHeader } from "@/components/layout/page-header";
import { IdeaBoard } from "@/components/ideas/idea-board";
import { listIdeas } from "@/lib/server/ideas";

export default function IdeaVaultPage() {
  const ideas = listIdeas();

  return (
    <>
      <PageHeader title="Idea Vault" description="Simpan dan tag ide konten sebelum masuk ke calendar." />
      <IdeaBoard initialIdeas={ideas} />
    </>
  );
}

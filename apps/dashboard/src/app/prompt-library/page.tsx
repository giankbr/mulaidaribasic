import { PageHeader } from "@/components/layout/page-header";
import { PromptBoard } from "@/components/prompts/prompt-board";
import { listPrompts } from "@/lib/server/prompts";

export default function PromptLibraryPage() {
  const prompts = listPrompts();

  return (
    <>
      <PageHeader
        title="Prompt Library"
        description="Simpan template prompt yang sering dipakai untuk generate script/microblog."
      />
      <PromptBoard initialPrompts={prompts} />
    </>
  );
}

import { ComingSoon } from "@/components/shared/coming-soon";
import { Bookmark } from "lucide-react";

export default function PromptLibraryPage() {
  return (
    <ComingSoon
      title="Prompt Library"
      description="Simpan template prompt yang sering dipakai untuk generate script/microblog."
      icon={Bookmark}
      note="Prompt Library belum terhubung ke pipeline. Rencana: simpan preset topic/pillar yang sering dipakai di AI Assistant."
    />
  );
}

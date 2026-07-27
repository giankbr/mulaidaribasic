import { ComingSoon } from "@/components/shared/coming-soon";
import { BookOpen } from "lucide-react";

export default function KnowledgeHubPage() {
  return (
    <ComingSoon
      title="Knowledge Hub"
      description="Referensi materi & sumber untuk konten edukasi IT."
      icon={BookOpen}
      note="Knowledge Hub belum terhubung ke pipeline. Rencana: index dari scripts/ dan microblog/ yang sudah pernah dibuat."
    />
  );
}

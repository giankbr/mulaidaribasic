import { ComingSoon } from "@/components/shared/coming-soon";
import { Lightbulb } from "lucide-react";

export default function IdeaVaultPage() {
  return (
    <ComingSoon
      title="Idea Vault"
      description="Simpan dan tag ide konten sebelum masuk ke calendar."
      icon={Lightbulb}
      note="Idea Vault belum terhubung ke pipeline. Untuk sekarang, ide baru muncul lewat Content Calendar (hasil Research)."
    />
  );
}

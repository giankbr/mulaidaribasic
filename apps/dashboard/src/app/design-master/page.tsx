import { ComingSoon } from "@/components/shared/coming-soon";
import { Wand2 } from "lucide-react";

export default function DesignMasterPage() {
  return (
    <ComingSoon
      title="Design Master"
      description="Edit template layout reel & carousel secara visual."
      icon={Wand2}
      note="Design Master belum terhubung ke pipeline. Template layout saat ini ada di apps/remotion/src (Remotion Studio: npm run studio)."
    />
  );
}

import { ComingSoon } from "@/components/shared/coming-soon";
import { Palette } from "lucide-react";

export default function BrandStudioPage() {
  return (
    <ComingSoon
      title="Brand Studio"
      description="Kelola warna, font, dan gaya visual brand @mulaidaribasic."
      icon={Palette}
      note="Brand Studio belum terhubung ke pipeline. Style visual saat ini diatur langsung di apps/remotion/src."
    />
  );
}

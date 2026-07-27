import { ComingSoon } from "@/components/shared/coming-soon";
import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <ComingSoon
      title="Analytics"
      description="Performa konten yang sudah di-upload — views, engagement, best pillar."
      icon={BarChart3}
      note="Analytics belum terhubung ke pipeline. Butuh integrasi TikTok/Upload-Post API untuk tarik metrik performa."
    />
  );
}

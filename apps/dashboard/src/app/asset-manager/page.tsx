import { ComingSoon } from "@/components/shared/coming-soon";
import { FolderOpen } from "lucide-react";

export default function AssetManagerPage() {
  return (
    <ComingSoon
      title="Asset Manager"
      description="Browse hasil render — reel (.mp4) dan microblog carousel."
      icon={FolderOpen}
      note="Asset Manager belum terhubung ke pipeline. Rencana: file browser untuk folder data/output/reels dan data/output/microblog."
    />
  );
}

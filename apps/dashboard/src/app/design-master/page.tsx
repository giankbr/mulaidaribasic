import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CopyCommand } from "@/components/shared/copy-command";
import { COMPOSITIONS, loadSceneTimings } from "@/lib/server/design";

function framesToSec(frames: number, fps = 30) {
  return (frames / fps).toFixed(1);
}

export default function DesignMasterPage() {
  const scenes = loadSceneTimings();

  return (
    <>
      <PageHeader
        title="Design Master"
        description="Layout & timing template reel/carousel. Edit visual langsung di Remotion Studio — halaman ini referensi read-only."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Compositions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {COMPOSITIONS.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="text-sm font-medium">{c.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {c.width}×{c.height} · {c.fps}fps
                  </p>
                </div>
                <Badge variant="outline">{c.aspectRatio}</Badge>
              </div>
            ))}
            <CopyCommand command="cd apps/remotion && npm run studio" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Reel scene timeline</CardTitle>
          </CardHeader>
          <CardContent>
            {scenes.length === 0 ? (
              <p className="text-sm text-muted-foreground">constants.ts tidak ditemukan.</p>
            ) : (
              <div className="space-y-2">
                {scenes.map((s) => (
                  <div key={s.id} className="flex items-center justify-between text-sm">
                    <span className="font-medium capitalize">{s.id}</span>
                    <span className="text-muted-foreground">
                      {framesToSec(s.fromFrame)}s – {framesToSec(s.fromFrame + s.durationFrames)}s
                      <span className="ml-1.5 text-xs">({s.durationFrames}f)</span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

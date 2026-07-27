import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { listMicroblogAssets, listReelAssets } from "@/lib/server/assets";

function formatSize(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

export default function AssetManagerPage() {
  const reels = listReelAssets();
  const carousels = listMicroblogAssets();

  return (
    <>
      <PageHeader
        title="Asset Manager"
        description="Browse hasil render: reel (.mp4) dan microblog carousel."
      />

      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Reels ({reels.length})</h2>
          {reels.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                Belum ada reel yang di-render.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reels.map((reel) => (
                <Card key={reel.filename} className="overflow-hidden">
                  <video
                    controls
                    preload="metadata"
                    className="aspect-9/16 w-full bg-black"
                    src={`/api/media/reels/${encodeURIComponent(reel.filename)}`}
                  />
                  <CardHeader className="py-3">
                    <CardTitle className="truncate text-sm font-medium">{reel.slug}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center gap-2 pb-3 pt-0 text-xs text-muted-foreground">
                    <Badge variant="secondary" className="rounded-full">
                      {formatSize(reel.sizeBytes)}
                    </Badge>
                    <span>{formatDate(reel.renderedAt)}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Carousel ({carousels.length})</h2>
          {carousels.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                Belum ada carousel yang di-render.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {carousels.map((c) => (
                <Card key={c.slug} className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/media/microblog/${encodeURIComponent(c.slug)}/01.png`}
                    alt={c.slug}
                    className="aspect-4/5 w-full object-cover"
                  />
                  <CardHeader className="py-3">
                    <CardTitle className="truncate text-sm font-medium">{c.slug}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center gap-2 pb-3 pt-0 text-xs text-muted-foreground">
                    <Badge variant="secondary" className="rounded-full">
                      {c.slideCount} slide
                    </Badge>
                    {c.hasCaption && <Badge variant="secondary">caption</Badge>}
                    <span>{formatDate(c.renderedAt)}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

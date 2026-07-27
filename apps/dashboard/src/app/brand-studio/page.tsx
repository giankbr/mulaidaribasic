import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { loadBrandTokens } from "@/lib/server/brand";

export default function BrandStudioPage() {
  const tokens = loadBrandTokens();

  return (
    <>
      <PageHeader
        title="Brand Studio"
        description="Referensi warna, font, dan identitas brand @mulaidaribasic — sumber: apps/remotion/src/lib/constants.ts (read-only)."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Warna</CardTitle>
          </CardHeader>
          <CardContent>
            {tokens.colors.length === 0 ? (
              <p className="text-sm text-muted-foreground">constants.ts tidak ditemukan.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {tokens.colors.map((c) => (
                  <div key={c.name} className="flex items-center gap-2.5 rounded-lg border p-2.5">
                    <div
                      className="size-8 shrink-0 rounded-md border"
                      style={{ backgroundColor: c.value }}
                    />
                    <div className="overflow-hidden">
                      <p className="truncate text-sm font-medium">{c.name}</p>
                      <p className="truncate font-mono text-xs text-muted-foreground">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Identitas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Handle</p>
              <p className="font-medium">{tokens.handle ?? "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Tagline</p>
              <p className="font-medium">{tokens.tagline ?? "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Website</p>
              <p className="font-medium">{tokens.website ?? "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Reel dimensions</p>
              <p className="font-medium">
                {tokens.feedWidth && tokens.feedHeight ? `${tokens.feedWidth}×${tokens.feedHeight}` : "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Font</p>
              <p className="font-medium">Plus Jakarta Sans</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

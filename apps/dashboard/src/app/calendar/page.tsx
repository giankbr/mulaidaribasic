import { PageHeader } from "@/components/layout/page-header";
import { loadSchedule, loadTopics } from "@/lib/server/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TopicChip } from "@/components/shared/topic-chip";
import { TrendingUp } from "lucide-react";

const DAY_LABEL: Record<string, string> = {
  monday: "Senin",
  tuesday: "Selasa",
  wednesday: "Rabu",
  thursday: "Kamis",
  friday: "Jumat",
  saturday: "Sabtu",
  sunday: "Minggu",
};

export default function CalendarPage() {
  const topics = loadTopics();
  const schedule = loadSchedule();

  return (
    <>
      <PageHeader
        title="Content Calendar"
        description="Topik hasil research minggu ini, siap dieksekusi jadi reel/carousel."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {topics.length === 0 && (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                Belum ada topik. Jalankan Research dari AI Assistant / Content Pipeline dulu.
              </CardContent>
            </Card>
          )}
          {topics.map((t) => (
            <Card key={t.rank}>
              <CardContent className="flex items-start justify-between gap-4 py-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">#{t.rank}</Badge>
                    <p className="font-medium">{t.topic}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{t.pillar}</span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="size-3" />
                      {t.engagement.toLocaleString("id-ID")} engagement
                    </span>
                  </div>
                </div>
                <TopicChip topic={t.topic} format={t.suggested_format} />
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Jadwal posting</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!schedule && <p className="text-sm text-muted-foreground">pipeline/config/schedule.json tidak ditemukan.</p>}
            {schedule &&
              Object.entries(schedule.slots).map(([platform, slots]) => (
                <div key={platform} className="space-y-1.5">
                  <p className="text-xs font-medium capitalize text-muted-foreground">{platform}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {slots.map((s) => (
                      <Badge key={`${s.day}-${s.time}`} variant="secondary">
                        {DAY_LABEL[s.day] ?? s.day} {s.time}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            {schedule && (
              <p className="pt-1 text-xs text-muted-foreground">Timezone: {schedule.timezone}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

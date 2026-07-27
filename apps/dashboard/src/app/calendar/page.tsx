import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { loadNextTopics, loadSchedule, type ScheduleSlot, type Topic } from "@/lib/server/calendar";
import { TopicChip } from "@/components/shared/topic-chip";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ExternalLink, Layers, Video } from "lucide-react";

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

const DAY_LABEL: Record<(typeof DAYS)[number], string> = {
  monday: "Sen",
  tuesday: "Sel",
  wednesday: "Rab",
  thursday: "Kam",
  friday: "Jum",
  saturday: "Sab",
  sunday: "Min",
};

const DAY_FULL: Record<(typeof DAYS)[number], string> = {
  monday: "Senin",
  tuesday: "Selasa",
  wednesday: "Rabu",
  thursday: "Kamis",
  friday: "Jumat",
  saturday: "Sabtu",
  sunday: "Minggu",
};

type DaySlot = ScheduleSlot & { platform: string; topic?: Topic };

function formatEngagement(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}jt`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}rb`;
  return String(n);
}

function formatGeneratedAt(iso: string | null) {
  if (!iso) return null;
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Jakarta",
    }).format(new Date(iso));
  } catch {
    return null;
  }
}

function todayKey(timezone: string): (typeof DAYS)[number] {
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: timezone,
  })
    .format(new Date())
    .toLowerCase();
  return (DAYS.find((d) => d === weekday) ?? "monday") as (typeof DAYS)[number];
}

function buildWeek(slots: Record<string, ScheduleSlot[]> | undefined, topics: Topic[]): DaySlot[] {
  if (!slots) return [];
  const flat: DaySlot[] = [];
  for (const [platform, list] of Object.entries(slots)) {
    for (const s of list) flat.push({ ...s, platform });
  }
  flat.sort((a, b) => {
    const di = DAYS.indexOf(a.day as (typeof DAYS)[number]) - DAYS.indexOf(b.day as (typeof DAYS)[number]);
    if (di !== 0) return di;
    return a.time.localeCompare(b.time);
  });
  return flat.map((slot, i) => ({ ...slot, topic: topics[i] }));
}

export default function CalendarPage() {
  const { topics, generatedAt } = loadNextTopics();
  const schedule = loadSchedule();
  const timezone = schedule?.timezone ?? "Asia/Jakarta";
  const today = todayKey(timezone);
  const weekSlots = buildWeek(schedule?.slots, topics);
  const maxEngagement = Math.max(...topics.map((t) => t.engagement), 1);
  const researched = formatGeneratedAt(generatedAt);
  const paired = Math.min(topics.length, weekSlots.length);

  return (
    <>
      <PageHeader
        title="Calendar"
        description="Rencana posting minggu ini. Topik research dipasangkan ke slot."
        action={
          <Link href="/settings" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            Edit jadwal
          </Link>
        }
      />

      <div className="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span>
          <span className="font-medium text-foreground">{topics.length}</span> topik
        </span>
        <span aria-hidden>·</span>
        <span>
          <span className="font-medium text-foreground">{weekSlots.length}</span> slot
        </span>
        <span aria-hidden>·</span>
        <span>{timezone}</span>
        {researched && (
          <>
            <span aria-hidden>·</span>
            <span>Research {researched}</span>
          </>
        )}
      </div>

      <section className="mb-10" aria-label="Jadwal minggu ini">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="text-sm font-medium">Minggu ini</h2>
          {paired > 0 && (
            <p className="text-xs text-muted-foreground">
              {paired} topik dipasangkan ke slot
            </p>
          )}
        </div>

        {!schedule ? (
          <div className="rounded-2xl border border-dashed border-border/80 px-4 py-10 text-center text-sm text-muted-foreground">
            Jadwal belum ada.{" "}
            <Link href="/settings" className="underline underline-offset-2 hover:text-foreground">
              Atur di Settings
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border/60 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_rgba(16,24,40,0.04)]">
            <div className="grid grid-cols-7 border-b border-border/60 bg-muted/40">
              {DAYS.map((day) => {
                const isToday = day === today;
                return (
                  <div
                    key={day}
                    className={cn(
                      "px-2 py-2.5 text-center text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
                      isToday && "bg-foreground text-background",
                    )}
                  >
                    {DAY_LABEL[day]}
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-7 divide-x divide-border/60">
              {DAYS.map((day) => {
                const daySlots = weekSlots.filter((s) => s.day === day);
                const isToday = day === today;
                return (
                  <div
                    key={day}
                    className={cn(
                      "flex min-h-[160px] flex-col gap-2 p-2.5 sm:p-3",
                      isToday && "bg-muted/30",
                    )}
                  >
                    {daySlots.length === 0 ? (
                      <span className="mt-1 text-[11px] text-muted-foreground/50">Libur</span>
                    ) : (
                      daySlots.map((slot) => (
                        <div
                          key={`${slot.platform}-${slot.time}`}
                          className="rounded-xl border border-border/60 bg-card p-2 shadow-none"
                        >
                          <div className="flex items-center justify-between gap-1 text-[11px]">
                            <span className="font-mono font-medium tabular-nums">{slot.time}</span>
                            <span className="truncate capitalize text-muted-foreground">
                              {slot.platform}
                            </span>
                          </div>
                          {slot.topic ? (
                            <div className="mt-1.5 space-y-1">
                              <p className="line-clamp-3 text-[12px] leading-snug font-medium">
                                {slot.topic.topic}
                              </p>
                              <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground capitalize">
                                {slot.topic.suggested_format === "reel" ? (
                                  <Video className="size-2.5" />
                                ) : (
                                  <Layers className="size-2.5" />
                                )}
                                #{slot.topic.rank} {slot.topic.suggested_format}
                              </span>
                            </div>
                          ) : (
                            <p className="mt-1.5 text-[11px] text-muted-foreground">Kosong</p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <section aria-label="Antrian topik">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="text-sm font-medium">Antrian research</h2>
          <Link
            href="/assistant"
            className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          >
            {topics.length === 0 ? "Jalankan research" : "Buka assistant"}
          </Link>
        </div>

        {topics.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/80 px-4 py-12 text-center text-sm text-muted-foreground">
            Belum ada topik. Jalankan research dari Assistant.
          </div>
        ) : (
          <ol className="divide-y divide-border/60 rounded-2xl border border-border/60 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_rgba(16,24,40,0.04)]">
            {topics.map((t) => {
              const width = Math.max(4, Math.round((t.engagement / maxEngagement) * 100));
              const assigned = weekSlots.find((s) => s.topic?.rank === t.rank);
              return (
                <li
                  key={t.rank}
                  className="flex flex-col gap-3 px-4 py-4 transition-colors duration-150 hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 flex-1 gap-3 sm:gap-4">
                    <span className="w-8 shrink-0 font-mono text-2xl font-semibold tabular-nums tracking-tight text-muted-foreground/70">
                      {String(t.rank).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="space-y-0.5">
                        <p className="text-[15px] leading-snug font-medium">{t.topic}</p>
                        {assigned && (
                          <p className="text-xs text-muted-foreground">
                            Jadwal {DAY_FULL[assigned.day as (typeof DAYS)[number]] ?? assigned.day}{" "}
                            {assigned.time}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        <span>{t.pillar}</span>
                        <span className="font-mono tabular-nums">
                          {formatEngagement(t.engagement)} eng
                        </span>
                        <span className="font-mono tabular-nums">score {t.score}</span>
                        {t.source?.startsWith("http") && (
                          <a
                            href={t.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 hover:text-foreground"
                          >
                            sumber
                            <ExternalLink className="size-3" />
                          </a>
                        )}
                      </div>
                      <div className="h-1 max-w-xs overflow-hidden rounded-full bg-muted" aria-hidden>
                        <div
                          className="h-full rounded-full bg-foreground/25 transition-[width] duration-300 ease-out"
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 pl-11 sm:pl-0">
                    <TopicChip topic={t.topic} format={t.suggested_format} />
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </>
  );
}

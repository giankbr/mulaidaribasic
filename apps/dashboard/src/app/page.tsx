import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Files,
  Layers3,
  Loader2,
  Play,
  Sparkles,
  Video,
  XCircle,
  Zap,
} from "lucide-react";
import { listRuns } from "@/lib/server/runs";
import { loadTopics } from "@/lib/server/calendar";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { RunsPanel } from "@/components/runs/runs-panel";
import { RunStatusBadge } from "@/components/runs/run-status-badge";

function OverviewCard({
  label,
  value,
  hint,
  icon: Icon,
  detailHref,
  detailLabel = "Lihat detail",
}: {
  label: string;
  value: string | number;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  detailHref: string;
  detailLabel?: string;
}) {
  return (
    <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/15">
          <Icon className="size-4" />
        </span>
        <span className="text-[11px] font-medium text-muted-foreground">{hint}</span>
      </div>
      <p className="mt-5 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">{label}</p>
        <Link href={detailHref} className="shrink-0 text-[11px] font-medium text-primary hover:underline">
          {detailLabel}
        </Link>
      </div>
    </div>
  );
}

function QuickStartCard({ href, label, description, icon: Icon }: {
  href: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-2.5 rounded-2xl border border-blue-100/80 bg-white/70 p-3.5 transition-colors hover:border-blue-200 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" />
      </span>
      <span className="block text-[13px] font-semibold text-foreground">{label}</span>
      <span className="block text-xs leading-5 text-muted-foreground">{description}</span>
    </Link>
  );
}

function TodayStat({ icon: Icon, value, label }: {
  icon: React.ComponentType<{ className?: string }>;
  value: string | number;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border/80 bg-card p-3">
      <div>
        <p className="text-xl font-semibold tabular-nums text-foreground">{value}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
      </div>
      <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-4" />
      </span>
    </div>
  );
}

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return `${mins}m lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}j lalu`;
  const days = Math.floor(hours / 24);
  return `${days}h lalu`;
}

const TYPE_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  reel: Video,
  carousel: Layers3,
  research: Sparkles,
};

export default function DashboardPage() {
  const runs = listRuns();
  const topics = loadTopics().slice(0, 4);

  const total = runs.length;
  const success = runs.filter((run) => run.status === "success").length;
  const reels = runs.filter((run) => run.type === "reel").length;
  const carousels = runs.filter((run) => run.type === "carousel").length;
  const rate = total ? `${Math.round((success / total) * 100)}%` : "—";

  const todayKey = new Date().toISOString().slice(0, 10);
  const todaysRuns = runs.filter((r) => r.startedAt.slice(0, 10) === todayKey);
  const todaySuccess = todaysRuns.filter((r) => r.status === "success").length;
  const todayError = todaysRuns.filter((r) => r.status === "error").length;
  const todayRunning = runs.filter((r) => r.status === "running").length;

  const recentRuns = runs.slice(0, 3);

  return (
    <div className="w-full space-y-7">
      <section className="border-b border-border/80 pb-6">
        <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase dark:text-blue-400">Content control center</p>
        <h1 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Good morning, Mulai Dari Basic.</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Pantau ide, produksi, dan distribusi konten edukasi IT dari satu tempat.</p>
      </section>

      {/* Welcome banner + quick start */}
      <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-4">
          <h2 className="text-sm font-semibold">Selamat datang balik 👋</h2>
          <p className="mt-1 text-xs text-muted-foreground">Aksi yang paling sering dipakai buat mulai produksi konten</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <QuickStartCard href="/assistant" label="Create content" description="Generate reel atau carousel baru dari satu topik" icon={Play} />
          <QuickStartCard href="/calendar" label="Content Calendar" description="Lihat antrean topik minggu ini" icon={CalendarDays} />
          <QuickStartCard href="/pipeline" label="Content Pipeline" description="Pantau render dan upload berjalan" icon={Zap} />
          <QuickStartCard href="/analytics" label="Analytics" description="Cek performa konten yang udah tayang" icon={CheckCircle2} />
        </div>
      </section>

      {/* Production overview */}
      <section>
        <div className="mb-3">
          <h2 className="text-sm font-semibold">Production overview</h2>
          <p className="mt-1 text-xs text-muted-foreground">Ringkasan seluruh run pipeline, all time</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <OverviewCard label="Total run" value={total} hint="All time" icon={Zap} detailHref="/pipeline" />
          <OverviewCard label="Success rate" value={rate} hint="Pipeline" icon={CheckCircle2} detailHref="/pipeline" />
          <OverviewCard label="Reel diproduksi" value={reels} hint="Video" icon={Video} detailHref="/pipeline" />
          <OverviewCard label="Carousel diproduksi" value={carousels} hint="Slides" icon={Layers3} detailHref="/pipeline" />
        </div>
      </section>

      {topics.length > 0 && (
        <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">Topik berikutnya</h2>
              <p className="mt-1 text-xs text-muted-foreground">Dari hasil research terakhir</p>
            </div>
            <Link href="/calendar" className="text-xs font-medium text-blue-600 hover:underline">Lihat semua</Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Link key={topic.rank} href="/calendar" className="rounded-xl border border-blue-100 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-card dark:text-foreground">
                <span className="mr-1.5 font-mono text-blue-600">0{topic.rank}</span>{topic.topic}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Latest activity: today stats + recent runs */}
      <section>
        <div className="mb-3">
          <h2 className="text-sm font-semibold">Latest activity</h2>
          <p className="mt-1 text-xs text-muted-foreground">Apa yang jalan hari ini</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <p className="mb-2 text-xs font-medium text-muted-foreground">Hari ini</p>
            <div className="grid grid-cols-2 gap-2.5">
              <TodayStat icon={Files} value={todaysRuns.length} label="Run hari ini" />
              <TodayStat icon={Loader2} value={todayRunning} label="Sedang jalan" />
              <TodayStat icon={CheckCircle2} value={todaySuccess} label="Sukses hari ini" />
              <TodayStat icon={XCircle} value={todayError} label="Error hari ini" />
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">Run terbaru</p>
              <Link href="/pipeline" className="text-[11px] font-medium text-primary hover:underline">Lihat semua</Link>
            </div>
            {recentRuns.length === 0 ? (
              <div className="flex h-24 items-center justify-center rounded-xl bg-muted/40 text-sm text-muted-foreground">
                Belum ada run.
              </div>
            ) : (
              <ul className="space-y-1">
                {recentRuns.map((run) => {
                  const Icon = TYPE_ICON[run.type] ?? Files;
                  return (
                    <li key={run.id}>
                      <Link
                        href="/pipeline"
                        className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted/60"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                          <Icon className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-foreground">
                            {run.topic ?? run.type}
                          </span>
                          <span className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                            <Clock className="size-3" /> {timeAgo(run.startedAt)}
                          </span>
                        </span>
                        <RunStatusBadge status={run.status} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>

      <ActivityChart runs={runs} />

      <RunsPanel initialRuns={runs} allowedTypes={["reel", "carousel", "research"]} defaultType="reel" limit={8} compact historyTitle="Recent activity" />
    </div>
  );
}

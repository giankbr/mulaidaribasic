import { listRuns } from "@/lib/server/runs";
import { loadTopics } from "@/lib/server/calendar";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { RunsPanel } from "@/components/runs/runs-panel";
import { TopicChip } from "@/components/shared/topic-chip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { AlertCircle, ShieldCheck, Sparkles } from "lucide-react";

function relativeTime(iso: string | null) {
  if (!iso) return null;
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return `${mins} mnt lalu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} jam lalu`;
  const days = Math.floor(hrs / 24);
  return `${days} hari lalu`;
}

/** Prody-style mini score + vertical gauge */
function MetricGauge({
  label,
  score,
  tone,
}: {
  label: string;
  score: number | null;
  tone: string;
}) {
  const pct = score == null ? 0 : Math.min(100, Math.max(0, (score / 10) * 100));
  return (
    <div className="flex items-end gap-2.5">
      <div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span className={cn("size-1.5 rounded-full", tone)} />
          {label}
        </div>
        <p className="mt-0.5 text-[17px] font-semibold tabular-nums tracking-tight">
          {score == null ? "—" : score.toFixed(1)}
          <span className="text-[13px] font-normal text-muted-foreground">/10</span>
        </p>
      </div>
      <div className="flex h-9 w-1.5 flex-col-reverse overflow-hidden rounded-full bg-[#efefec] dark:bg-muted">
        <div className={cn("w-full rounded-full transition-[height] duration-300", tone)} style={{ height: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const runs = listRuns();
  const topics = loadTopics().slice(0, 4);

  const total = runs.length;
  const success = runs.filter((r) => r.status === "success").length;
  const errors = runs.filter((r) => r.status === "error").length;
  const running = runs.filter((r) => r.status === "running");
  const reels = runs.filter((r) => r.type === "reel").length;
  const carousels = runs.filter((r) => r.type === "carousel").length;

  // Map DESIGN.md metrics (sales/profit/customer) → pipeline health
  const successScore = total > 0 ? (success / total) * 10 : null;
  const outputScore = total > 0 ? Math.min(10, ((reels + carousels) / Math.max(total, 1)) * 10) : null;
  const healthScore =
    total > 0 ? Math.min(10, Math.max(0, ((success - errors) / total) * 10 + 5)) : null;

  const lastRun = runs[0]?.startedAt ?? null;
  const edited = relativeTime(lastRun);

  return (
    <div className="space-y-5">
      {running.length > 0 && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#f3ebe0] bg-[#fff8f0] px-4 py-3 text-[13px] text-[#8a6a3d] dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="size-4 shrink-0" />
          <span>
            <span className="font-semibold">{running.length} run</span> sedang jalan
            {running[0]?.topic ? ` — ${running[0].topic}` : ""}
          </span>
        </div>
      )}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="flex size-[52px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#1a1a1a] to-[#3d3d3a] text-white shadow-sm">
            <Sparkles className="size-5" />
          </div>
          <div className="min-w-0 pt-0.5">
            <h1 className="text-[26px] leading-tight font-semibold tracking-tight">@mulaidaribasic</h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f3ebe0] px-2 py-0.5 text-[12px] font-medium text-[#8a6a3d]">
                <ShieldCheck className="size-3.5" />
                Local
              </span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Avatar className="size-5">
                  <AvatarFallback className="bg-muted text-[9px]">M</AvatarFallback>
                </Avatar>
                MDB Studio
              </span>
              {edited && <span className="text-muted-foreground">Edited {edited}</span>}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 gap-6 sm:gap-8 lg:pt-1">
          <MetricGauge label="Success" score={successScore} tone="bg-primary" />
          <MetricGauge label="Output" score={outputScore} tone="bg-[#e4574b]" />
          <MetricGauge label="Health" score={healthScore} tone="bg-[#1e6e7a]" />
        </div>
      </div>

      {topics.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <TopicChip key={t.rank} topic={t.topic} format={t.suggested_format} />
          ))}
        </div>
      )}

      <ActivityChart runs={runs} />

      <RunsPanel
        initialRuns={runs}
        allowedTypes={["reel", "carousel", "research"]}
        defaultType="reel"
        limit={8}
        compact
        historyTitle="Semua run"
      />

      {total === 0 && (
        <p className="text-center text-xs text-muted-foreground">
          Belum ada run. Klik &quot;+ Jalankan&quot; di atas untuk mulai.
        </p>
      )}
    </div>
  );
}

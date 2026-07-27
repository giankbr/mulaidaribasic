"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Briefcase,
  CheckCircle2,
  DollarSign,
  Lock,
  Maximize2,
  MoreHorizontal,
  Rocket,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { RunRecord } from "@/types/run";

type Range = "D" | "M" | "Y" | "All";

type Point = {
  key: string;
  label: string;
  success: number;
  error: number;
};

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

function monthKey(d: Date) {
  return d.toISOString().slice(0, 7);
}

function yearKey(d: Date) {
  return String(d.getFullYear());
}

function formatDayLabel(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function formatMonthLabel(ym: string) {
  const d = new Date(ym + "-01T12:00:00");
  return d.toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
}

function aggregate(runs: RunRecord[], range: Range): Point[] {
  const now = new Date();
  const map = new Map<string, { success: number; error: number; sort: string }>();

  const cutoff = (() => {
    if (range === "D") return new Date(now.getTime() - 14 * 86400000);
    if (range === "M") return new Date(now.getFullYear(), now.getMonth() - 11, 1);
    if (range === "Y") return new Date(now.getFullYear() - 4, 0, 1);
    return null;
  })();

  for (const run of runs) {
    const d = new Date(run.startedAt);
    if (cutoff && d < cutoff) continue;
    if (run.status === "running") continue;

    let key: string;
    let sort: string;
    if (range === "Y") {
      key = yearKey(d);
      sort = key;
    } else if (range === "M") {
      key = monthKey(d);
      sort = key;
    } else {
      key = dayKey(d);
      sort = key;
    }

    const row = map.get(key) ?? { success: 0, error: 0, sort };
    if (run.status === "success") row.success += 1;
    else if (run.status === "error") row.error += 1;
    map.set(key, row);
  }

  if (range === "D") {
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      const k = dayKey(d);
      if (!map.has(k)) map.set(k, { success: 0, error: 0, sort: k });
    }
  } else if (range === "M") {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const k = monthKey(d);
      if (!map.has(k)) map.set(k, { success: 0, error: 0, sort: k });
    }
  }

  return [...map.entries()]
    .sort((a, b) => a[1].sort.localeCompare(b[1].sort))
    .map(([key, v]) => ({
      key,
      label: range === "Y" ? key : range === "M" ? formatMonthLabel(key) : formatDayLabel(key),
      success: v.success,
      error: v.error,
    }));
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ dataKey?: string; value?: number; color?: string; payload?: Point }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const success = payload.find((p) => p.dataKey === "success")?.value ?? 0;
  const error = payload.find((p) => p.dataKey === "error")?.value ?? 0;
  const net = success - error;

  return (
    <div className="min-w-[180px] rounded-2xl border border-border bg-card px-4 py-3 shadow-[0_8px_30px_rgba(26,26,26,0.1)]">
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
            net >= 0 ? "bg-emerald-50 text-success" : "bg-rose-50 text-chart-2",
          )}
        >
          {net >= 0 ? "+" : ""}
          {net}
        </span>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex items-baseline justify-between gap-6">
          <span className="flex items-center gap-2 text-muted-foreground">
            <span className="h-0.5 w-3 rounded-full bg-chart-1" />
            Success
          </span>
          <span className="text-lg font-semibold tabular-nums text-chart-1">{success}</span>
        </div>
        <div className="flex items-baseline justify-between gap-6">
          <span className="flex items-center gap-2 text-muted-foreground">
            <span className="h-0.5 w-3 rounded-full bg-chart-2" />
            Error
          </span>
          <span className="text-lg font-semibold tabular-nums text-chart-2">{error}</span>
        </div>
      </div>
    </div>
  );
}

const RANGES: Range[] = ["D", "M", "Y", "All"];

const MILESTONES = [
  { icon: CheckCircle2, className: "text-muted-foreground", label: "Start" },
  { icon: DollarSign, className: "text-success", label: "First render" },
  { icon: Rocket, className: "text-amber-600", label: "Ship" },
  { icon: Briefcase, className: "text-amber-800", label: "Batch" },
  { icon: Lock, className: "text-muted-foreground", label: "Est." },
];

export function ActivityChart({ runs, className }: { runs: RunRecord[]; className?: string }) {
  const [range, setRange] = useState<Range>("All");
  const data = useMemo(() => aggregate(runs, range), [runs, range]);
  const empty = data.every((d) => d.success === 0 && d.error === 0);

  const startLabel = data[0]?.label ?? "—";
  const endLabel = data[data.length - 1]?.label ?? "—";

  return (
    <Card className={cn("overflow-visible", className)}>
      <CardHeader className="items-start gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <CardTitle className="text-lg">Production performance</CardTitle>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded-full bg-chart-1" />
              Success
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded-full bg-chart-2" />
              Errors
            </span>
          </div>
        </div>
        <CardAction className="static! col-auto! row-auto! flex items-center gap-1 self-start sm:self-center">
          <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label="Expand">
            <Maximize2 />
          </Button>
          <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label="More">
            <MoreHorizontal />
          </Button>
          <div
            role="tablist"
            aria-label="Rentang waktu"
            className="ml-1 flex rounded-xl bg-muted p-0.5"
          >
            {RANGES.map((r) => {
              const active = range === r;
              return (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRange(r)}
                  className={cn(
                    "rounded-[10px] px-2.5 py-1 text-xs font-medium transition-[color,background-color,box-shadow] duration-150",
                    active
                      ? "bg-card text-foreground shadow-sm ring-1 ring-border/80"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </CardAction>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="h-[240px] w-full sm:h-[280px]">
          {empty ? (
            <div className="flex h-full items-center justify-center rounded-xl bg-muted/40 text-sm text-muted-foreground">
              Belum ada data run untuk chart.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillSuccess" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fillError" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.14} />
                    <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 6" vertical={false} stroke="var(--border)" />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  dy={8}
                  interval="preserveStartEnd"
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  width={36}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: "var(--border)", strokeDasharray: "4 4" }} />
                <Area
                  type="monotone"
                  dataKey="success"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fill="url(#fillSuccess)"
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
                <Area
                  type="monotone"
                  dataKey="error"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  fill="url(#fillError)"
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="mt-4 border-t border-border pt-4">
          <div className="relative flex items-center justify-between px-1">
            <div className="absolute top-1/2 right-2 left-2 h-px -translate-y-1/2 bg-border" aria-hidden />
            {MILESTONES.map((m, i) => {
              const Icon = m.icon;
              const isToday = i === 2;
              return (
                <div key={m.label} className="relative z-10 flex flex-col items-center gap-1.5">
                  <span
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full bg-card ring-1 ring-border",
                      isToday && "ring-2 ring-foreground",
                      m.className,
                    )}
                  >
                    {isToday ? (
                      <span className="size-2 rounded-full bg-foreground" />
                    ) : (
                      <Icon className="size-3.5" />
                    )}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-muted-foreground">
            <span>{startLabel}</span>
            <span className="font-medium text-foreground">Today</span>
            <span>Est. {endLabel}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownUp,
  ChevronDown,
  Download,
  Filter,
  Plus,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { RunLauncher } from "@/components/runs/run-launcher";
import { RunTable } from "@/components/runs/run-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { RunRecord, RunType } from "@/types/run";

type TypeFilter = "all" | RunType;
type SortKey = "newest" | "oldest" | "status";

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "Semua run" },
  { value: "reel", label: "Reel" },
  { value: "carousel", label: "Carousel" },
  { value: "research", label: "Research" },
];

export function RunsPanel({
  initialRuns,
  allowedTypes,
  defaultType,
  limit,
  showLauncher = true,
  filterTypes,
  launcherTitle = "Jalankan pipeline",
  launcherHint,
  historyTitle = "Semua run",
  compact = false,
}: {
  initialRuns: RunRecord[];
  allowedTypes: RunType[];
  defaultType: RunType;
  limit?: number;
  showLauncher?: boolean;
  filterTypes?: RunType[];
  launcherTitle?: string;
  launcherHint?: string;
  historyTitle?: string;
  compact?: boolean;
}) {
  const [runs, setRuns] = useState(initialRuns);
  const [launcherOpen, setLauncherOpen] = useState(!compact && showLauncher);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("newest");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const hasRunning = runs.some((r) => r.status === "running");
    const id = setInterval(
      async () => {
        const res = await fetch("/api/runs");
        if (res.ok) {
          const data = await res.json();
          const fetched: RunRecord[] = data.runs;
          setRuns(filterTypes ? fetched.filter((r) => filterTypes.includes(r.type)) : fetched);
        }
      },
      hasRunning ? 2000 : 10000,
    );
    return () => clearInterval(id);
  }, [runs, filterTypes]);

  const filtered = useMemo(() => {
    let list = runs;
    if (typeFilter !== "all") list = list.filter((r) => r.type === typeFilter);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (r) =>
          (r.topic ?? "").toLowerCase().includes(q) ||
          r.type.toLowerCase().includes(q) ||
          r.status.toLowerCase().includes(q),
      );
    }
    list = [...list].sort((a, b) => {
      if (sortKey === "oldest") return a.startedAt.localeCompare(b.startedAt);
      if (sortKey === "status") return a.status.localeCompare(b.status) || b.startedAt.localeCompare(a.startedAt);
      return b.startedAt.localeCompare(a.startedAt);
    });
    return limit ? list.slice(0, limit) : list;
  }, [runs, typeFilter, query, sortKey, limit]);

  const typeLabel = TYPE_OPTIONS.find((o) => o.value === typeFilter)?.label ?? historyTitle;

  return (
    <div className="space-y-4">
      {showLauncher && launcherOpen && (
        <section className="rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgba(26,26,26,0.03),0_8px_24px_rgba(26,26,26,0.04)] ring-1 ring-border sm:p-5">
          <div className="mb-3 flex items-end justify-between gap-3">
            <h2 className="text-sm font-semibold">{launcherTitle}</h2>
            {launcherHint && <p className="text-xs text-muted-foreground">{launcherHint}</p>}
          </div>
          <RunLauncher
            allowedTypes={allowedTypes}
            defaultType={defaultType}
            onCreated={(run) => {
              if (filterTypes && !filterTypes.includes(run.type)) return;
              setRuns((prev) => [run, ...prev]);
            }}
          />
        </section>
      )}

        <section className="rounded-2xl bg-card shadow-[0_1px_2px_rgba(26,26,26,0.03),0_8px_24px_rgba(26,26,26,0.04)] ring-1 ring-border">
        <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3 sm:px-5">
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "inline-flex h-9 items-center gap-1 rounded-xl px-2 text-sm font-semibold hover:bg-muted",
              )}
            >
              {typeLabel}
              <ChevronDown className="size-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-40">
              {TYPE_OPTIONS.map((opt) => (
                <DropdownMenuItem key={opt.value} onClick={() => setTypeFilter(opt.value)}>
                  {opt.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="ml-auto flex flex-wrap items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
                    <Filter data-icon="inline-start" />
                    Filter
                  </Button>
                }
              />
              <DropdownMenuContent align="end">
                {TYPE_OPTIONS.map((opt) => (
                  <DropdownMenuItem key={opt.value} onClick={() => setTypeFilter(opt.value)}>
                    {opt.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
                    <ArrowDownUp data-icon="inline-start" />
                    Sort
                  </Button>
                }
              />
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSortKey("newest")}>Terbaru</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortKey("oldest")}>Terlama</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortKey("status")}>Status</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {searchOpen ? (
              <Input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onBlur={() => {
                  if (!query) setSearchOpen(false);
                }}
                placeholder="Cari topik…"
                className="h-8 w-40 rounded-xl sm:w-52"
              />
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
                onClick={() => setSearchOpen(true)}
              >
                <Search data-icon="inline-start" />
                Search
              </Button>
            )}

            <Button
              variant="outline"
              size="sm"
              className="text-muted-foreground"
              onClick={() => {
                const rows = [
                  ["id", "type", "topic", "status", "startedAt", "finishedAt"].join(","),
                  ...filtered.map((r) =>
                    [r.id, r.type, JSON.stringify(r.topic ?? ""), r.status, r.startedAt, r.finishedAt ?? ""].join(
                      ",",
                    ),
                  ),
                ].join("\n");
                void navigator.clipboard.writeText(rows).then(
                  () => toast.success("CSV disalin ke clipboard"),
                  () => toast.error("Gagal copy"),
                );
              }}
            >
              <Download data-icon="inline-start" />
              Export
            </Button>

            {showLauncher && (
              <Button
                size="sm"
                className="ml-1"
                onClick={() => setLauncherOpen((v) => !v)}
              >
                <Plus data-icon="inline-start" />
                Jalankan
              </Button>
            )}
          </div>
        </div>

        <div className="p-1 sm:p-2">
          <RunTable runs={filtered} />
        </div>
      </section>
    </div>
  );
}

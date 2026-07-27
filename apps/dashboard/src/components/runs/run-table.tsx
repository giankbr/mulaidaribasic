import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RunStatusBadge } from "@/components/runs/run-status-badge";
import { RunLogDialog } from "@/components/runs/run-log-dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { RunRecord, RunType } from "@/types/run";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function duration(run: RunRecord) {
  if (!run.finishedAt) return "-";
  const ms = new Date(run.finishedAt).getTime() - new Date(run.startedAt).getTime();
  return `${Math.round(ms / 1000)}s`;
}

const TYPE_PILL: Record<RunType, string> = {
  reel: "bg-[#e8f4f8] text-[#1e6e7a] dark:bg-sky-950/50 dark:text-sky-300",
  carousel: "bg-[#fef3e8] text-[#b45309] dark:bg-amber-950/50 dark:text-amber-300",
  research: "bg-[#eef2ff] text-[#4338ca] dark:bg-violet-950/50 dark:text-violet-300",
};

export function RunTable({ runs }: { runs: RunRecord[] }) {
  if (runs.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-muted-foreground">
        Belum ada run. Jalankan pipeline dulu.
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border/60 hover:bg-transparent">
          <TableHead className="h-11 w-10 pl-3">
            <span className="sr-only">Select</span>
          </TableHead>
          <TableHead className="h-11 text-[12px] font-medium text-muted-foreground">ID</TableHead>
          <TableHead className="h-11 text-[12px] font-medium text-muted-foreground">Tipe</TableHead>
          <TableHead className="h-11 text-[12px] font-medium text-muted-foreground">Topik</TableHead>
          <TableHead className="h-11 text-[12px] font-medium text-muted-foreground">Status</TableHead>
          <TableHead className="h-11 text-[12px] font-medium text-muted-foreground">Mulai</TableHead>
          <TableHead className="h-11 text-[12px] font-medium text-muted-foreground">Durasi</TableHead>
          <TableHead className="h-11 pr-3 text-right text-[12px] font-medium text-muted-foreground">
            Log
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {runs.map((run) => (
          <TableRow key={run.id} className="h-14 border-border/50">
            <TableCell className="pl-3">
              <input
                type="checkbox"
                className="size-4 rounded border-border accent-primary"
                aria-label={`Select ${run.id.slice(0, 8)}`}
              />
            </TableCell>
            <TableCell className="font-mono text-[12px] text-muted-foreground tabular-nums">
              {run.id.slice(0, 8)}
            </TableCell>
            <TableCell>
              <Badge
                variant="secondary"
                className={cn("rounded-full border-0 capitalize", TYPE_PILL[run.type])}
              >
                {run.type}
              </Badge>
            </TableCell>
            <TableCell className="max-w-[220px] truncate text-[13px] font-medium sm:max-w-xs">
              {run.topic ?? "—"}
            </TableCell>
            <TableCell>
              <RunStatusBadge status={run.status} />
            </TableCell>
            <TableCell className="text-[13px] text-muted-foreground">{formatTime(run.startedAt)}</TableCell>
            <TableCell className="text-[13px] text-muted-foreground tabular-nums">
              {duration(run)}
            </TableCell>
            <TableCell className="pr-3 text-right">
              <RunLogDialog run={run} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

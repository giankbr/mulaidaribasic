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
import type { RunRecord } from "@/types/run";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function duration(run: RunRecord) {
  if (!run.finishedAt) return "—";
  const ms = new Date(run.finishedAt).getTime() - new Date(run.startedAt).getTime();
  return `${Math.round(ms / 1000)}s`;
}

export function RunTable({ runs }: { runs: RunRecord[] }) {
  if (runs.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Belum ada run. Jalankan pipeline dulu.
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Tipe</TableHead>
          <TableHead>Topik</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Mulai</TableHead>
          <TableHead>Durasi</TableHead>
          <TableHead className="text-right">Log</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {runs.map((run) => (
          <TableRow key={run.id}>
            <TableCell className="capitalize">{run.type}</TableCell>
            <TableCell className="max-w-xs truncate">{run.topic}</TableCell>
            <TableCell>
              <RunStatusBadge status={run.status} />
            </TableCell>
            <TableCell className="text-muted-foreground">{formatTime(run.startedAt)}</TableCell>
            <TableCell className="text-muted-foreground">{duration(run)}</TableCell>
            <TableCell className="text-right">
              <RunLogDialog run={run} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

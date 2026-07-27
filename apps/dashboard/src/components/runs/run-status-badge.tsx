import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import type { RunStatus } from "@/types/run";

export function RunStatusBadge({ status }: { status: RunStatus }) {
  if (status === "running") {
    return (
      <Badge variant="secondary" className="gap-1 rounded-full">
        <Loader2 className="size-3 animate-spin" />
        Running
      </Badge>
    );
  }
  if (status === "success") {
    return (
      <Badge className="gap-1 rounded-full border-0 bg-emerald-50 text-success hover:bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-300">
        <CheckCircle2 className="size-3" />
        Success
      </Badge>
    );
  }
  return (
    <Badge className="gap-1 rounded-full border-0 bg-rose-50 text-rose-700 hover:bg-rose-50 dark:bg-rose-950/40 dark:text-rose-300">
      <XCircle className="size-3" />
      Error
    </Badge>
  );
}

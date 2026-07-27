"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ScrollText } from "lucide-react";
import type { RunRecord } from "@/types/run";

export function RunLogDialog({ run }: { run: RunRecord }) {
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(run);

  useEffect(() => {
    if (!open || run.status !== "running") return;
    const id = setInterval(async () => {
      const res = await fetch(`/api/runs/${run.id}`);
      if (res.ok) {
        const data = await res.json();
        setLive(data.run);
      }
    }, 1500);
    return () => clearInterval(id);
  }, [open, run.id, run.status]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="ghost" size="sm" />}>
        <ScrollText className="size-4" />
        Log
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {live.type} — {live.topic}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-96 w-full rounded-md border bg-muted/30 p-3">
          <pre className="whitespace-pre-wrap font-mono text-xs">
            {live.log || "Belum ada output..."}
          </pre>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

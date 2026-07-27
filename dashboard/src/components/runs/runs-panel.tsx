"use client";

import { useEffect, useState } from "react";
import { RunLauncher } from "@/components/runs/run-launcher";
import { RunTable } from "@/components/runs/run-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RunRecord, RunType } from "@/types/run";

export function RunsPanel({
  initialRuns,
  allowedTypes,
  defaultType,
  limit,
  showLauncher = true,
  filterTypes,
}: {
  initialRuns: RunRecord[];
  allowedTypes: RunType[];
  defaultType: RunType;
  limit?: number;
  showLauncher?: boolean;
  filterTypes?: RunType[];
}) {
  const [runs, setRuns] = useState(initialRuns);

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

  const visible = limit ? runs.slice(0, limit) : runs;

  return (
    <div className="space-y-4">
      {showLauncher && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Jalankan pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <RunLauncher
              allowedTypes={allowedTypes}
              defaultType={defaultType}
              onCreated={(run) => {
                if (filterTypes && !filterTypes.includes(run.type)) return;
                setRuns((prev) => [run, ...prev]);
              }}
            />
          </CardContent>
        </Card>
      )}
      <Card>
        <CardContent className="pt-6">
          <RunTable runs={visible} />
        </CardContent>
      </Card>
    </div>
  );
}

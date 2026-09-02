"use client";

import { Keyboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Shortcut = { label: string; keys: string[] };
type Group = { title: string; items: Shortcut[] };

const GROUPS: Group[] = [
  {
    title: "Navigation",
    items: [
      { label: "Go to Dashboard", keys: ["G", "D"] },
      { label: "Go to Calendar", keys: ["G", "C"] },
      { label: "Go to Pipeline", keys: ["G", "P"] },
      { label: "Go to Analytics", keys: ["G", "A"] },
    ],
  },
  {
    title: "Search & Focus",
    items: [
      { label: "Focus sidebar search", keys: ["⌘", "F"] },
      { label: "Search runs table", keys: ["/"] },
      { label: "Close dialog / sheet", keys: ["Esc"] },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "Create content", keys: ["N"] },
      { label: "Jalankan pipeline", keys: ["⌘", "↵"] },
      { label: "Export run log (CSV)", keys: ["⌘", "E"] },
    ],
  },
  {
    title: "Utilities",
    items: [
      { label: "Toggle sidebar", keys: ["⌘", "\\"] },
      { label: "Toggle dark mode", keys: ["⌘", "⇧", "D"] },
      { label: "Open this help", keys: ["?"] },
    ],
  },
];

function Keycap({ children }: { children: string }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border bg-muted px-1.5 font-mono text-[10.5px] font-medium text-foreground">
      {children}
    </kbd>
  );
}

export function KeyboardShortcutsDialog() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label="Keyboard shortcuts" />
        }
      >
        <Keyboard />
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcut</DialogTitle>
        </DialogHeader>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {GROUPS.map((group) => (
            <div key={group.title} className="space-y-2.5">
              <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                {group.title}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="text-foreground/90">{item.label}</span>
                    <span className="flex shrink-0 items-center gap-1">
                      {item.keys.map((k) => (
                        <Keycap key={k}>{k}</Keycap>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

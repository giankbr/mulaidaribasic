"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronRight, PanelLeft, Search, Sparkles } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { KeyboardShortcutsDialog } from "@/components/layout/keyboard-shortcuts-dialog";
import { useShell } from "@/components/layout/app-shell";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const LABELS: Record<string, string> = {
  "": "Dashboard",
  calendar: "Content Calendar",
  assistant: "Assistant",
  "idea-vault": "Idea Vault",
  "knowledge-hub": "Knowledge Hub",
  pipeline: "Content Pipeline",
  "prompt-library": "Prompt Library",
  "asset-manager": "Asset Manager",
  "brand-studio": "Brand Studio",
  "design-master": "Design Master",
  history: "History",
  analytics: "Analytics",
  settings: "Settings",
  carousel: "Carousel",
};

function crumbLabel(segment: string) {
  return LABELS[segment] ?? decodeURIComponent(segment).replace(/-/g, " ");
}

export function SiteHeader() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { setMobileOpen, toggleCollapsed, collapsed } = useShell();
  const segments = pathname.split("/").filter(Boolean);

  const crumbs =
    segments.length === 0
      ? [{ href: "/", label: "Dashboard" }]
      : [
          { href: "/", label: "Workspace" },
          ...segments.map((seg, i) => ({
            href: "/" + segments.slice(0, i + 1).join("/"),
            label: crumbLabel(seg),
          })),
        ];

  return (
    <header className="flex h-[60px] shrink-0 items-center gap-2 border-b border-border/80 bg-card px-4 sm:px-6">
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => (isMobile ? setMobileOpen(true) : toggleCollapsed())}
        aria-label={isMobile ? "Open menu" : collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <PanelLeft />
      </Button>

      <nav aria-label="Breadcrumb" className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden text-[13px]">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <span key={crumb.href} className="flex min-w-0 items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/60" />}
              {last ? (
                <span className="truncate font-semibold text-foreground">{crumb.label}</span>
              ) : (
                <Link
                  href={crumb.href}
                  className="truncate text-muted-foreground transition-colors hover:text-foreground"
                >
                  {crumb.label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground"
          aria-label="Search"
          onClick={() => {
            const el = document.getElementById("sidebar-nav-search") as HTMLInputElement | null;
            el?.focus();
          }}
        >
          <Search />
        </Button>
        <Link
          href="/pipeline"
          aria-label="Activity"
          className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "text-muted-foreground")}
        >
          <Bell />
        </Link>
        <KeyboardShortcutsDialog />
        <ModeToggle />

        <Link href="/assistant" className={cn(buttonVariants({ size: "sm" }), "ml-1.5")}>
          <Sparkles data-icon="inline-start" />
          <span className="hidden sm:inline">Buat konten baru</span>
        </Link>
      </div>
    </header>
  );
}

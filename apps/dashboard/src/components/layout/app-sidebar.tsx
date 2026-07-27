"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  LayoutGrid,
  CalendarDays,
  Lightbulb,
  BookOpen,
  GalleryHorizontal,
  Bookmark,
  FolderOpen,
  Palette,
  Wand2,
  History,
  BarChart3,
  SlidersHorizontal,
  Search,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type NavItem = {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
};

type NavSection = {
  label: string;
  items: NavItem[];
};

const SECTIONS: NavSection[] = [
  {
    label: "Workspace",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutGrid },
      { title: "Calendar", url: "/calendar", icon: CalendarDays },
      { title: "Assistant", url: "/assistant", icon: Sparkles },
      { title: "Pipeline", url: "/pipeline", icon: GalleryHorizontal },
      { title: "Analytics", url: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Library",
    items: [
      { title: "Idea Vault", url: "/idea-vault", icon: Lightbulb },
      { title: "Knowledge", url: "/knowledge-hub", icon: BookOpen },
      { title: "Prompts", url: "/prompt-library", icon: Bookmark },
      { title: "Assets", url: "/asset-manager", icon: FolderOpen },
    ],
  },
  {
    label: "Studio",
    items: [
      { title: "Brand", url: "/brand-studio", icon: Palette },
      { title: "Design", url: "/design-master", icon: Wand2 },
    ],
  },
  {
    label: "System",
    items: [
      { title: "History", url: "/history", icon: History },
      { title: "Settings", url: "/settings", icon: SlidersHorizontal },
    ],
  },
];

const ALL = SECTIONS.flatMap((s) => s.items);

function isActive(pathname: string, url: string) {
  if (url === "/") return pathname === "/";
  return pathname === url || pathname.startsWith(`${url}/`);
}

function NavLink({
  item,
  active,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.url}
      onClick={onNavigate}
      title={collapsed ? item.title : undefined}
      className={cn(
        "group/nav relative flex h-9 items-center gap-2.5 rounded-xl border text-[13px] transition-[background-color,color,box-shadow,border-color] duration-150",
        collapsed ? "justify-center px-0" : "px-2.5",
        active
          ? "border-border/90 bg-card font-semibold text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_0_0_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-[#2a2a27] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_0_0_rgba(0,0,0,0.45)]"
          : "border-transparent font-medium text-muted-foreground hover:border-border/80 hover:bg-card hover:text-foreground hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_0_0_rgba(0,0,0,0.06)] dark:hover:border-white/10 dark:hover:bg-[#2a2a27] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_0_0_rgba(0,0,0,0.45)]",
      )}
    >
      <item.icon
        className={cn(
          "size-[18px] shrink-0 transition-opacity",
          active ? "opacity-100" : "opacity-70 group-hover/nav:opacity-100",
        )}
        strokeWidth={active ? 2 : 1.6}
      />
      {!collapsed && <span className="flex-1 truncate">{item.title}</span>}
    </Link>
  );
}

export function AppSidebar({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void;
  collapsed?: boolean;
}) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (collapsed) return;
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f") {
        const el = document.getElementById("sidebar-nav-search") as HTMLInputElement | null;
        if (el) {
          e.preventDefault();
          el.focus();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [collapsed]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return ALL.filter((i) => i.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className={cn("shrink-0", collapsed ? "px-2 pt-3 pb-2" : "px-3.5 pt-4 pb-3")}>
        <Link
          href="/"
          onClick={onNavigate}
          title={collapsed ? "MDB Studio" : undefined}
          className={cn(
            "flex items-center gap-2.5 rounded-xl transition-opacity hover:opacity-90",
            collapsed ? "justify-center" : "px-0.5",
          )}
        >
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-white">
            <Sparkles className="size-3.5" strokeWidth={2} />
          </div>
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[14px] font-semibold tracking-tight">MDB Studio</p>
              <p className="truncate text-[11px] text-muted-foreground">Content pipeline</p>
            </div>
          )}
        </Link>

        {!collapsed && (
          <div className="relative mt-3.5">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="sidebar-nav-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="h-9 rounded-lg border border-transparent bg-muted/80 pl-8 pr-11 text-[13px] shadow-none placeholder:text-muted-foreground/70 focus-visible:border-border focus-visible:bg-background"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-md bg-background/80 px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted-foreground ring-1 ring-border/80">
              ⌘F
            </kbd>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className={cn("flex-1 overflow-y-auto pb-3", collapsed ? "px-2" : "px-2.5")}>
        {filtered && !collapsed ? (
          <div className="space-y-0.5 px-0.5">
            <p className="mb-1.5 px-2 text-[10px] font-medium tracking-wider text-muted-foreground/80 uppercase">
              Results
            </p>
            {filtered.map((item) => (
              <NavLink
                key={item.url}
                item={item}
                active={isActive(pathname, item.url)}
                collapsed={collapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ) : (
          <div className={cn(collapsed ? "space-y-3" : "space-y-4")}>
            {SECTIONS.map((section, i) => (
              <div key={section.label} className="space-y-0.5">
                {!collapsed && (
                  <p
                    className={cn(
                      "mb-1 px-2.5 text-[10px] font-medium tracking-wider text-muted-foreground/70 uppercase",
                      i > 0 && "mt-1",
                    )}
                  >
                    {section.label}
                  </p>
                )}
                {collapsed && i > 0 && <div className="mx-auto mb-2 h-px w-5 bg-border" />}
                {section.items.map((item) => (
                  <NavLink
                    key={item.url}
                    item={item}
                    active={isActive(pathname, item.url)}
                    collapsed={collapsed}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* Profile */}
      <div className={cn("shrink-0 border-t border-border/60", collapsed ? "p-2" : "p-2.5")}>
        <Link
          href="/settings"
          onClick={onNavigate}
          title={collapsed ? "@mulaidaribasic" : undefined}
          className={cn(
            "flex items-center gap-2.5 rounded-xl border border-transparent transition-[background-color,box-shadow,border-color] duration-150 hover:border-border/80 hover:bg-card hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_0_0_rgba(0,0,0,0.06)] dark:hover:border-white/10 dark:hover:bg-[#2a2a27] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_0_0_rgba(0,0,0,0.45)]",
            collapsed ? "justify-center p-1.5" : "px-2 py-2",
          )}
        >
          <Avatar className="size-8 ring-1 ring-border/60">
            <AvatarFallback className="bg-primary/10 text-[11px] font-semibold text-primary">
              M
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium leading-tight">@mulaidaribasic</p>
              <p className="truncate text-[11px] text-muted-foreground leading-tight">Local studio</p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}

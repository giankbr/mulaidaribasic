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
  Bell,
  CircleHelp,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type NavItem = {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: string;
  badgeTone?: "muted" | "new" | "alert";
};

const PRIMARY: NavItem[] = [
  { title: "Dashboard", url: "/", icon: LayoutGrid },
  { title: "Calendar", url: "/calendar", icon: CalendarDays },
  { title: "Assistant", url: "/assistant", icon: Sparkles },
  { title: "Pipeline", url: "/pipeline", icon: GalleryHorizontal },
  { title: "Analytics", url: "/analytics", icon: BarChart3, badge: "New", badgeTone: "new" },
];

const SECONDARY: NavItem[] = [
  { title: "Idea Vault", url: "/idea-vault", icon: Lightbulb },
  { title: "Knowledge", url: "/knowledge-hub", icon: BookOpen },
  { title: "Prompts", url: "/prompt-library", icon: Bookmark },
  { title: "Assets", url: "/asset-manager", icon: FolderOpen },
  { title: "Brand", url: "/brand-studio", icon: Palette },
  { title: "Design", url: "/design-master", icon: Wand2 },
  { title: "History", url: "/history", icon: History },
  { title: "Settings", url: "/settings", icon: SlidersHorizontal },
];

const ALL = [...PRIMARY, ...SECONDARY];

function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.url}
      onClick={onNavigate}
      className={cn(
        "flex h-9 items-center gap-2.5 rounded-xl px-2.5 text-[13px] font-medium transition-colors",
        active
          ? "bg-muted text-foreground"
          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
      )}
    >
      <item.icon className="size-[18px] shrink-0 opacity-80" strokeWidth={1.6} />
      <span className="flex-1 truncate">{item.title}</span>
      {item.badge && (
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
            item.badgeTone === "alert"
              ? "bg-primary text-primary-foreground"
              : "bg-white text-muted-foreground ring-1 ring-border dark:bg-muted",
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function AppSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");

  useEffect(() => {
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
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return ALL.filter((i) => i.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-3 p-4 pb-2">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-2.5 px-0.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-white shadow-sm">
            <Sparkles className="size-4" />
          </div>
          <span className="text-[15px] font-semibold tracking-tight">MDB Studio</span>
        </Link>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="sidebar-nav-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="h-9 rounded-xl border-0 bg-muted pl-8 pr-12 text-sm shadow-none"
          />
          <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-md bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground ring-1 ring-border">
            ⌘F
          </kbd>
        </div>
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-2">
        {filtered ? (
          <div className="space-y-0.5">
            {filtered.map((item) => (
              <NavLink
                key={item.url}
                item={item}
                active={pathname === item.url}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ) : (
          <>
            <div className="space-y-0.5">
              {PRIMARY.map((item) => (
                <NavLink
                  key={item.url}
                  item={item}
                  active={pathname === item.url}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
            <div className="space-y-0.5 border-t border-border/70 pt-3">
              {SECONDARY.map((item) => (
                <NavLink
                  key={item.url}
                  item={item}
                  active={pathname === item.url}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </>
        )}
      </nav>

      <div className="mt-auto space-y-1 border-t border-border/70 p-3">
        <button
          type="button"
          className="flex h-9 w-full items-center gap-2.5 rounded-xl px-2.5 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <CircleHelp className="size-[18px] opacity-80" strokeWidth={1.6} />
          Help center
        </button>
        <button
          type="button"
          className="relative flex h-9 w-full items-center gap-2.5 rounded-xl px-2.5 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <Bell className="size-[18px] opacity-80" strokeWidth={1.6} />
          Notifications
          <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
            3
          </span>
        </button>

        <div className="flex items-center gap-2.5 px-2 py-2">
          <Avatar className="size-8">
            <AvatarFallback className="bg-[#1a1a1a] text-[11px] text-white">M</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium leading-tight">@mulaidaribasic</p>
          </div>
        </div>
      </div>
    </div>
  );
}

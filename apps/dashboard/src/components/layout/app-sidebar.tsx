"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  LayoutGrid,
  CalendarDays,
  Lightbulb,
  GalleryHorizontal,
  Bookmark,
  FolderOpen,
  BarChart3,
  SlidersHorizontal,
  Search,
  ChevronsUpDown,
} from "lucide-react";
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

// Scope sengaja diperkecil: cuma tools yang kepake buat siklus
// ide -> generate -> render -> pantau -> analisis. Halaman lain
// (Knowledge Hub, Brand, Design Master, History) tetap ada di /url,
// cuma gak dipasang di nav biar menu gak melebar dari goal utama.
const SECTIONS: NavSection[] = [
  {
    label: "Produksi",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutGrid },
      { title: "Assistant", url: "/assistant", icon: Sparkles },
      { title: "Calendar", url: "/calendar", icon: CalendarDays },
      { title: "Pipeline", url: "/pipeline", icon: GalleryHorizontal },
      { title: "Analytics", url: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Konten",
    items: [
      { title: "Idea Vault", url: "/idea-vault", icon: Lightbulb },
      { title: "Prompts", url: "/prompt-library", icon: Bookmark },
      { title: "Assets", url: "/asset-manager", icon: FolderOpen },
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
        "group/nav relative flex h-9 items-center gap-2.5 rounded-xl text-[13px] transition-[background-color,color] duration-150",
        collapsed ? "justify-center px-0" : "px-2.5",
        active
          ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground shadow-sm"
          : "font-medium text-sidebar-foreground/75 hover:bg-white/[0.06] hover:text-sidebar-foreground",
      )}
    >
      <item.icon
        className={cn("size-[18px] shrink-0 transition-opacity", active ? "opacity-100" : "opacity-80 group-hover/nav:opacity-100")}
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
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Brand */}
      <div className={cn("shrink-0", collapsed ? "px-2 pt-3.5 pb-2" : "px-3 pt-4 pb-3")}>
        <Link
          href="/"
          onClick={onNavigate}
          title={collapsed ? "MDB Studio" : undefined}
          className={cn(
            "flex items-center gap-2.5 rounded-xl transition-opacity hover:opacity-90",
            collapsed ? "justify-center" : "px-0.5",
          )}
        >
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-sidebar-primary text-sidebar-primary-foreground">
            <Sparkles className="size-3.5" strokeWidth={2} />
          </div>
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[14px] font-semibold tracking-tight text-white">MDB Studio</p>
              <p className="truncate text-[11px] text-sidebar-foreground/60">Content pipeline</p>
            </div>
          )}
        </Link>

        {/* Workspace switcher pill */}
        {!collapsed && (
          <Link
            href="/settings"
            onClick={onNavigate}
            className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 text-left transition-colors hover:bg-white/[0.09]"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary/20 text-[11px] font-semibold text-sidebar-primary">
              M
            </span>
            <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-white">@mulaidaribasic</span>
            <ChevronsUpDown className="size-3.5 shrink-0 text-sidebar-foreground/50" />
          </Link>
        )}

        {!collapsed && (
          <div className="relative mt-2.5">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-sidebar-foreground/50" />
            <Input
              id="sidebar-nav-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="h-9 rounded-lg border-white/10 bg-white/[0.05] pl-8 pr-11 text-[13px] text-white shadow-none placeholder:text-sidebar-foreground/45 focus-visible:border-white/20 focus-visible:bg-white/[0.08] focus-visible:ring-sidebar-primary/40"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-md bg-black/20 px-1.5 py-0.5 font-sans text-[10px] font-medium text-sidebar-foreground/60 ring-1 ring-white/10">
              ⌘F
            </kbd>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className={cn("flex-1 overflow-y-auto pb-3", collapsed ? "px-2" : "px-2.5")}>
        {filtered && !collapsed ? (
          <div className="space-y-0.5 px-0.5">
            <p className="mb-1.5 px-2 text-[10px] font-medium tracking-wider text-sidebar-foreground/50 uppercase">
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
                      "mb-1 px-2.5 text-[10px] font-medium tracking-wider text-sidebar-foreground/45 uppercase",
                      i > 0 && "mt-1",
                    )}
                  >
                    {section.label}
                  </p>
                )}
                {collapsed && i > 0 && <div className="mx-auto mb-2 h-px w-5 bg-white/10" />}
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

      {/* Account setting */}
      <div className={cn("shrink-0 border-t border-white/10", collapsed ? "p-2" : "p-2.5")}>
        <NavLink
          item={{ title: "Account Setting", url: "/settings", icon: SlidersHorizontal }}
          active={isActive(pathname, "/settings")}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

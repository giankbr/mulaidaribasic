"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  LayoutGrid,
  CalendarDays,
  Layers,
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
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const WORKSPACE = [
  { title: "Dashboard", url: "/", icon: LayoutGrid },
  { title: "Content Calendar", url: "/calendar", icon: CalendarDays },
  { title: "Create Carousel", url: "/carousel", icon: Layers },
  { title: "AI Assistant", url: "/assistant", icon: Sparkles },
];

const LIBRARY = [
  { title: "Idea Vault", url: "/idea-vault", icon: Lightbulb },
  { title: "Knowledge Hub", url: "/knowledge-hub", icon: BookOpen },
  { title: "Content Pipeline", url: "/pipeline", icon: GalleryHorizontal },
  { title: "Prompt Library", url: "/prompt-library", icon: Bookmark },
  { title: "Asset Manager", url: "/asset-manager", icon: FolderOpen },
];

const STUDIO = [
  { title: "Brand Studio", url: "/brand-studio", icon: Palette },
  { title: "Design Master", url: "/design-master", icon: Wand2 },
];

const SYSTEM = [
  { title: "History", url: "/history", icon: History },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: SlidersHorizontal },
];

function NavGroup({ label, items, pathname }: { label: string; items: typeof WORKSPACE; pathname: string }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.url}>
              <SidebarMenuButton
                isActive={pathname === item.url}
                tooltip={item.title}
                render={<Link href={item.url} />}
              >
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 flex-row items-center border-b group-data-[collapsible=icon]:justify-center">
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden group-data-[collapsible=icon]:flex-none"
        >
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </div>
          <div className="grid min-w-0 flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-semibold">MDB Studio</span>
            <span className="truncate text-xs text-muted-foreground">AI pipeline</span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavGroup label="Workspace" items={WORKSPACE} pathname={pathname} />
        <NavGroup label="Library" items={LIBRARY} pathname={pathname} />
        <NavGroup label="Studio" items={STUDIO} pathname={pathname} />
        <NavGroup label="System" items={SYSTEM} pathname={pathname} />
      </SidebarContent>
      <SidebarFooter className="border-t group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2 px-2 py-1.5">
          <Avatar className="size-7">
            <AvatarFallback className="bg-primary/10 text-primary text-xs">M</AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <p className="truncate text-sm font-medium leading-tight">@mulaidaribasic</p>
            <p className="truncate text-xs text-muted-foreground leading-tight">Local pipeline</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

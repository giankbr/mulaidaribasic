"use client";

import { createContext, useContext, useState } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

type ShellCtx = {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
};

const ShellContext = createContext<ShellCtx | null>(null);

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used within AppShell");
  return ctx;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ShellContext.Provider value={{ mobileOpen, setMobileOpen }}>
      <div className="flex h-svh w-full overflow-hidden bg-background">
          <aside className="hidden w-[260px] shrink-0 flex-col border-r border-border bg-card md:flex">
            <AppSidebar onNavigate={() => setMobileOpen(false)} />
          </aside>

          <div className="flex min-w-0 flex-1 flex-col bg-background">
            <SiteHeader />
            <main className="flex-1 overflow-auto p-5 sm:p-6 lg:px-8 lg:py-7">{children}</main>
          </div>
        </div>

      {/* Mobile drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[280px] bg-card p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <AppSidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
    </ShellContext.Provider>
  );
}

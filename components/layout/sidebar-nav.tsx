"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { appIdentity, navItems } from "./nav-items";

type SidebarNavProps = {
  collapsed: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
  mobile?: boolean;
};

export function SidebarNav({ collapsed, onToggle, onNavigate, mobile = false }: SidebarNavProps) {
  const pathname = usePathname();
  const Icon = appIdentity.icon;

  return (
    <aside
      className={cn(
        "glass flex h-full flex-col border-r border-border/70 bg-card/60",
        collapsed ? "w-[84px]" : "w-[280px]",
        mobile ? "w-[280px]" : ""
      )}
    >
      <div className="flex items-center justify-between border-b border-border/70 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-teal-500/20">
            <Icon className="h-5 w-5 text-cyan-200" />
          </div>
          {!collapsed || mobile ? (
            <div>
              <p className="font-semibold">{appIdentity.title}</p>
              <p className="text-xs text-muted-foreground">{appIdentity.subtitle}</p>
            </div>
          ) : null}
        </div>

        {!mobile ? (
          <Button variant="ghost" size="icon" onClick={onToggle}>
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3 scrollbar-thin">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const ItemIcon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all",
                isActive
                  ? "bg-cyan-400/15 text-cyan-100 ring-1 ring-cyan-300/30"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <ItemIcon className={cn("h-4 w-4 shrink-0", isActive ? "text-cyan-200" : "text-muted-foreground")} />
              {!collapsed || mobile ? <span className="truncate">{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border/70 p-4">
        <div className={cn("rounded-xl border border-border/60 bg-muted/40 p-3", collapsed && !mobile ? "text-center" : "") }>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">System health</p>
          <p className="mt-1 text-sm font-medium text-emerald-300">All modules stable</p>
        </div>
      </div>
    </aside>
  );
}

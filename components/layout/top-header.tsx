"use client";

import { Bell, Menu, Search, Sparkles } from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TODAY_LABEL = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
}).format(new Date());

type TopHeaderProps = {
  onMenuClick: () => void;
};

export function TopHeader({ onMenuClick }: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/70 bg-background/85 px-4 backdrop-blur md:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
        <Menu className="h-5 w-5" />
      </Button>

      <div className="hidden max-w-xl flex-1 items-center gap-2 rounded-xl border border-border/80 bg-card/50 px-3 md:flex">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search modules, tasks, notes, or run a command..."
          className="h-9 border-none bg-transparent px-0 focus-visible:ring-0"
        />
        <kbd className="rounded-md border border-border/70 px-2 py-1 text-[10px] text-muted-foreground">Ctrl K</kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-xl border border-border/70 bg-card/60 px-3 py-1.5 text-xs text-muted-foreground sm:flex">
          <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
          <span>{TODAY_LABEL}</span>
          <span className="text-emerald-300">System Online</span>
        </div>

        <Button variant="ghost" size="icon">
          <Bell className="h-4 w-4" />
        </Button>

        <Avatar name="Allan Mwenja" />
      </div>
    </header>
  );
}

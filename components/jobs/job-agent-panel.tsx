import { Bot, MailCheck, RefreshCw } from "lucide-react";

import type { JobAgentRunResult } from "@/lib/agents/job-tracker-agent";

import { StatusBadge } from "../cards/status-badge";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

type JobAgentPanelProps = {
  syncing: boolean;
  result: JobAgentRunResult | null;
  meta?: {
    mode: "live" | "mock-fallback";
    signalCount: number;
    model: string;
    sourceUsed: "current" | "gmail";
    discoveredCount: number;
    warnings: string[];
  } | null;
  sourceMode: "current" | "gmail";
  onSourceModeChange: (mode: "current" | "gmail") => void;
  onSync: () => void;
};

function formatLastRun(iso: string) {
  const date = new Date(iso);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function JobAgentPanel({ syncing, result, meta, sourceMode, onSourceModeChange, onSync }: JobAgentPanelProps) {
  return (
    <Card className="border-cyan-300/20 bg-gradient-to-r from-cyan-500/15 via-sky-500/8 to-transparent">
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="inline-flex items-center gap-2 text-lg">
              <Bot className="h-5 w-5 text-cyan-200" />
              Job Tracker Agent
            </CardTitle>
            <CardDescription>
              Scans Gmail response signals for interview invites, rejections, assessments, offers, and pending silence.
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSourceModeChange("gmail")}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                sourceMode === "gmail"
                  ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-100"
                  : "border-border/70 bg-muted/20 text-muted-foreground hover:text-foreground"
              }`}
            >
              Use Gmail applications
            </button>
            <button
              type="button"
              onClick={() => onSourceModeChange("current")}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                sourceMode === "current"
                  ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-100"
                  : "border-border/70 bg-muted/20 text-muted-foreground hover:text-foreground"
              }`}
            >
              Keep current list
            </button>

            <Button onClick={onSync} disabled={syncing} className="gap-2">
              <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
              {syncing ? "Syncing Gmail..." : "Run Gmail Sync"}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border/60 bg-background/35 p-3">
            <p className="text-xs text-muted-foreground">Reviewed jobs</p>
            <p className="mt-1 text-lg font-semibold">{result?.summary.reviewed ?? "-"}</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-background/35 p-3">
            <p className="text-xs text-muted-foreground">Status updates</p>
            <p className="mt-1 text-lg font-semibold text-cyan-200">{result?.summary.updated ?? "-"}</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-background/35 p-3">
            <p className="text-xs text-muted-foreground">Pending jobs</p>
            <p className="mt-1 text-lg font-semibold text-amber-200">{result?.summary.pending ?? "-"}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <MailCheck className="h-3.5 w-3.5 text-cyan-300" />
          {result?.summary.lastRunAt ? <span>Last scan: {formatLastRun(result.summary.lastRunAt)}</span> : <span>Not synced yet</span>}
          <Badge variant={meta?.mode === "live" ? "success" : "warning"}>
            {meta?.mode === "live" ? "Live Gmail mode" : "Mock fallback mode"}
          </Badge>
          <Badge variant="outline">{meta?.sourceUsed === "gmail" ? "Source: Gmail" : "Source: Current list"}</Badge>
          {meta?.signalCount ? <Badge variant="outline">{meta.signalCount} signals</Badge> : null}
          {meta?.discoveredCount ? <Badge variant="outline">{meta.discoveredCount} discovered apps</Badge> : null}
          {meta?.model ? <Badge variant="outline">{meta.model}</Badge> : null}
        </div>

        {meta?.warnings?.length ? (
          <div className="space-y-2">
            {meta.warnings.map((warning) => (
              <div
                key={warning}
                className="rounded-xl border border-amber-300/20 bg-amber-400/10 px-3 py-2 text-xs text-amber-100"
              >
                {warning}
              </div>
            ))}
          </div>
        ) : null}

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Latest agent actions</p>
          {result?.updates.length ? (
            result.updates.slice(0, 4).map((update) => (
              <div key={`${update.jobId}-${update.nextStatus}`} className="rounded-xl border border-border/60 bg-background/35 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{update.company}</p>
                  <StatusBadge status={update.nextStatus} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {update.previousStatus} {"->"} {update.nextStatus}. {update.reason}
                </p>
                {update.emailSubject ? <p className="mt-1 text-xs text-cyan-200">Signal: {update.emailSubject}</p> : null}
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-border/70 bg-background/30 p-3 text-sm text-muted-foreground">
              Run the sync to generate status updates from Gmail signals.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

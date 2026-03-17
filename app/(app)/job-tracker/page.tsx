"use client";

import { useEffect, useMemo, useState } from "react";
import { Filter, Plus, Search } from "lucide-react";

import { MetricCard } from "@/components/cards/metric-card";
import { JobAgentPanel } from "@/components/jobs/job-agent-panel";
import { JobDetailPanel } from "@/components/jobs/job-detail-panel";
import { JobTable } from "@/components/jobs/job-table";
import { PageHeading } from "@/components/layout/page-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { type JobApplication, jobApplications, type JobStatus } from "@/data/mock-data";
import { mockGmailSignals } from "@/data/mock-gmail";
import { runJobTrackerAgent, type JobAgentRunResult } from "@/lib/agents/job-tracker-agent";

const statusFilters: Array<JobStatus | "All"> = [
  "All",
  "Applied",
  "Pending",
  "OA",
  "Interview",
  "Offer",
  "Rejected",
  "Ghosted",
];

export default function JobTrackerPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<JobStatus | "All">("All");
  const [applications, setApplications] = useState<JobApplication[]>(jobApplications);
  const [sourceMode, setSourceMode] = useState<"current" | "gmail">("gmail");
  const [selectedId, setSelectedId] = useState(jobApplications[0]?.id ?? "");
  const [syncing, setSyncing] = useState(false);
  const [agentResult, setAgentResult] = useState<JobAgentRunResult | null>(null);
  const [syncMeta, setSyncMeta] = useState<{
    mode: "live" | "mock-fallback";
    signalCount: number;
    model: string;
    sourceUsed: "current" | "gmail";
    discoveredCount: number;
    warnings: string[];
  } | null>(null);

  useEffect(() => {
    const storedApplications = window.localStorage.getItem("lifeops.jobTracker.applications");
    const storedSourceMode = window.localStorage.getItem("lifeops.jobTracker.sourceMode");

    if (storedApplications) {
      try {
        const parsed = JSON.parse(storedApplications) as JobApplication[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setApplications(parsed);
          setSelectedId(parsed[0].id);
        }
      } catch {
        // Ignore malformed local state
      }
    }

    if (storedSourceMode === "gmail" || storedSourceMode === "current") {
      setSourceMode(storedSourceMode);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("lifeops.jobTracker.applications", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    window.localStorage.setItem("lifeops.jobTracker.sourceMode", sourceMode);
  }, [sourceMode]);

  const filtered = useMemo(() => {
    return applications.filter((job) => {
      const matchesSearch = [job.company, job.role, job.notes].join(" ").toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === "All" || job.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [applications, query, status]);

  const selected = useMemo(() => {
    return filtered.find((job) => job.id === selectedId) ?? filtered[0] ?? applications[0] ?? null;
  }, [applications, filtered, selectedId]);

  useEffect(() => {
    if (selected && selected.id !== selectedId) {
      setSelectedId(selected.id);
    }
  }, [selected, selectedId]);

  const analytics = useMemo(() => {
    const interviews = applications.filter((job) => job.status === "Interview").length;
    const rejections = applications.filter((job) => job.status === "Rejected").length;
    const offers = applications.filter((job) => job.status === "Offer").length;

    return [
      { label: "Total Applied", value: applications.length, delta: "Across active and closed roles" },
      { label: "Interviews", value: interviews, delta: `${Math.round((interviews / Math.max(applications.length, 1)) * 100)}% of funnel` },
      { label: "Rejections", value: rejections, delta: "Auto-detected from responses" },
      { label: "Offers", value: offers, delta: "Highest-leverage outcomes" },
    ];
  }, [applications]);

  async function handleRunSync() {
    try {
      setSyncing(true);

      const response = await fetch("/api/agents/job-tracker/sync", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          applications,
          sourceMode,
        }),
      });

      if (!response.ok) {
        throw new Error("Sync endpoint failed");
      }

      const payload = (await response.json()) as JobAgentRunResult & {
        meta?: {
          mode: "live" | "mock-fallback";
          signalCount: number;
          model: string;
          sourceUsed: "current" | "gmail";
          discoveredCount: number;
          warnings: string[];
        };
      };

      setApplications(payload.applications);
      setAgentResult(payload);
      setSyncMeta(payload.meta ?? null);
    } catch {
      const fallback = runJobTrackerAgent(applications, mockGmailSignals);
      setApplications(fallback.applications);
      setAgentResult(fallback);
      setSyncMeta({
        mode: "mock-fallback",
        signalCount: mockGmailSignals.length,
        model: "keyword-fallback",
        sourceUsed: "current",
        discoveredCount: 0,
        warnings: ["Live sync failed in browser context; used local mock fallback."],
      });
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeading
        title="Job Tracker"
        subtitle="Manage your full application funnel, notes, and next actions in one place."
        action={
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Application
          </Button>
        }
      />

      <JobAgentPanel
        syncing={syncing}
        result={agentResult}
        meta={syncMeta}
        sourceMode={sourceMode}
        onSourceModeChange={setSourceMode}
        onSync={handleRunSync}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analytics.map((item) => (
          <MetricCard key={item.label} label={item.label} value={item.value} delta={item.delta} trend="up" />
        ))}
      </div>

      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search company, role, notes..."
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Filter className="h-3.5 w-3.5" />
                Status filters
              </span>
              {statusFilters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setStatus(item)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    status === item
                      ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-100"
                      : "border-border/70 bg-muted/20 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <div className="overflow-hidden rounded-2xl border border-border/60">
              <JobTable data={filtered} selectedId={selected?.id} onSelect={(job) => setSelectedId(job.id)} />
            </div>
            {selected ? <JobDetailPanel job={selected} /> : null}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

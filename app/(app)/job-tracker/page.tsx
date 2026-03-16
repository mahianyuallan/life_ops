"use client";

import { useMemo, useState } from "react";
import { Filter, Plus, Search } from "lucide-react";

import { MetricCard } from "@/components/cards/metric-card";
import { StatusBadge } from "@/components/cards/status-badge";
import { JobDetailPanel } from "@/components/jobs/job-detail-panel";
import { JobTable } from "@/components/jobs/job-table";
import { PageHeading } from "@/components/layout/page-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { jobAnalytics, jobApplications, type JobApplication, type JobStatus } from "@/data/mock-data";

const statusFilters: Array<JobStatus | "All"> = ["All", "Applied", "OA", "Interview", "Offer", "Rejected", "Ghosted"];

export default function JobTrackerPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<JobStatus | "All">("All");
  const [selected, setSelected] = useState<JobApplication>(jobApplications[0]);

  const filtered = useMemo(() => {
    return jobApplications.filter((job) => {
      const matchesSearch = [job.company, job.role, job.notes].join(" ").toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === "All" || job.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [query, status]);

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

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {jobAnalytics.map((item) => (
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
                  {item === "All" ? "All" : <StatusBadge status={item} />}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <div className="overflow-hidden rounded-2xl border border-border/60">
              <JobTable data={filtered} selectedId={selected.id} onSelect={setSelected} />
            </div>
            <JobDetailPanel job={selected} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Compass, Sparkles } from "lucide-react";

import { OpportunityCard } from "@/components/jobs/opportunity-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { opportunities, opportunityGuidance } from "@/data/mock-data";

const regions = ["All", "US", "EU", "CA"];
const types = ["All", "Remote", "Hybrid"];
const salaryBands = ["All", "90k+", "110k+", "130k+"];

export default function OpportunityScannerPage() {
  const [type, setType] = useState("All");
  const [region, setRegion] = useState("All");
  const [salary, setSalary] = useState("All");
  const [remoteOnly, setRemoteOnly] = useState(true);

  const filtered = useMemo(() => {
    return opportunities.filter((item) => {
      const typeMatch = type === "All" || item.type === type;
      const remoteMatch = !remoteOnly || item.type === "Remote";
      const regionMatch =
        region === "All" ||
        item.location.includes(region) ||
        (region === "EU" && item.location.includes("Remote-EU")) ||
        (region === "US" && item.location.includes("US"));
      const salaryFloor = salary === "All" ? 0 : Number(salary.replace("k+", "")) * 1000;
      const lowRange = Number(item.salary.replace("$", "").split(" - ")[0].replace("k", "000"));
      const salaryMatch = lowRange >= salaryFloor;

      return typeMatch && remoteMatch && regionMatch && salaryMatch;
    });
  }, [type, region, salary, remoteOnly]);

  const topMatches = [...filtered].sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeading
        title="Opportunity Scanner"
        subtitle="AI-ranked opportunities curated around your skills, goals, and salary targets."
      />

      <Card className="overflow-hidden border-cyan-300/20 bg-gradient-to-r from-cyan-500/20 via-sky-500/10 to-transparent">
        <CardContent className="grid gap-6 p-6 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <Badge className="mb-3" variant="default">
              Top matches for you
            </Badge>
            <h2 className="text-2xl font-semibold leading-tight">Curated roles with the highest interview probability this week</h2>
            <p className="mt-2 text-sm text-cyan-100/80">
              Your profile currently aligns strongest with remote agent engineering roles requiring FastAPI, Docker, and evaluation workflows.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {topMatches.map((job) => (
                <Badge key={job.id} variant="outline" className="border-cyan-200/30 text-cyan-100">
                  {job.company} {job.matchScore}%
                </Badge>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-200/30 bg-slate-950/40 p-4">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-cyan-100">
              <Sparkles className="h-4 w-4" />
              Why these fit your goals
            </p>
            <div className="mt-3 space-y-2">
              {opportunityGuidance.map((reason) => (
                <p key={reason} className="text-sm text-cyan-50/80">
                  {reason}
                </p>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Filters</CardTitle>
          <CardDescription>Tune what roles surface first</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Role type</span>
            {types.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setType(item)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  type === item
                    ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-100"
                    : "border-border/70 bg-muted/20 text-muted-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Region</span>
            {regions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRegion(item)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  region === item
                    ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-100"
                    : "border-border/70 bg-muted/20 text-muted-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Salary range</span>
            {salaryBands.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSalary(item)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  salary === item
                    ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-100"
                    : "border-border/70 bg-muted/20 text-muted-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <Button
            variant={remoteOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setRemoteOnly((prev) => !prev)}
            className="ml-auto"
          >
            <Compass className="mr-1 h-4 w-4" />
            Remote only
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((opportunity) => (
          <OpportunityCard key={opportunity.id} opportunity={opportunity} />
        ))}
      </div>
    </div>
  );
}

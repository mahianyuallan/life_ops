import type { JobApplication } from "@/data/mock-data";

import { SectionCard } from "../cards/section-card";
import { StatusBadge } from "../cards/status-badge";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

type JobDetailPanelProps = {
  job: JobApplication;
};

export function JobDetailPanel({ job }: JobDetailPanelProps) {
  return (
    <SectionCard title="Application Detail" description={job.id}>
      <div className="space-y-4">
        <div>
          <p className="text-lg font-semibold">{job.role}</p>
          <p className="text-sm text-muted-foreground">{job.company}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <StatusBadge status={job.status} />
          <Badge variant="outline">{job.location}</Badge>
          <Badge variant="muted">{job.salaryRange}</Badge>
        </div>

        <div className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-4 text-sm">
          <p>
            <span className="text-muted-foreground">Applied:</span> {job.dateApplied}
          </p>
          <p>
            <span className="text-muted-foreground">Next follow-up:</span> {job.nextFollowUp}
          </p>
          <p>
            <span className="text-muted-foreground">Notes:</span> {job.notes}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary">Schedule Follow-up</Button>
          <Button variant="outline">Add Interview Notes</Button>
        </div>
      </div>
    </SectionCard>
  );
}

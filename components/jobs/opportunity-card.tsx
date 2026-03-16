import { ArrowUpRight, BadgeCheck, MapPin } from "lucide-react";

import type { Opportunity } from "@/data/mock-data";

import { StatusBadge } from "../cards/status-badge";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

type OpportunityCardProps = {
  opportunity: Opportunity;
};

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  return (
    <Card className="h-full border-border/60 bg-gradient-to-br from-card to-card/65">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-base font-semibold leading-tight">{opportunity.role}</p>
            <p className="mt-1 text-sm text-muted-foreground">{opportunity.company}</p>
          </div>
          <Badge variant="success">{opportunity.matchScore}% match</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-1">
            <MapPin className="h-3.5 w-3.5" />
            {opportunity.location}
          </span>
          <StatusBadge status={opportunity.type} />
          <Badge variant="outline">{opportunity.salary}</Badge>
        </div>

        <p className="text-sm text-muted-foreground">{opportunity.reason}</p>

        <div className="flex flex-wrap gap-2">
          {opportunity.skills.map((skill) => (
            <Badge key={skill} variant="muted">
              {skill}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-xs text-emerald-300">
            <BadgeCheck className="h-3.5 w-3.5" />
            AI fit verified
          </span>
          <Button size="sm" className="gap-1">
            Apply
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

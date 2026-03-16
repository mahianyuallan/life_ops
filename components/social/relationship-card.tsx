import { MessageCircleHeart } from "lucide-react";

import { StatusBadge } from "../cards/status-badge";
import { Card, CardContent } from "../ui/card";

type RelationshipCardProps = {
  name: string;
  type: string;
  importance: string;
  lastContact: string;
  followUpDue: string;
  notes: string;
};

export function RelationshipCard({ name, type, importance, lastContact, followUpDue, notes }: RelationshipCardProps) {
  return (
    <Card className="border-border/60 bg-card/65">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">{name}</p>
            <p className="text-xs text-muted-foreground">{type}</p>
          </div>
          <StatusBadge status={importance} />
        </div>
        <div className="space-y-1 text-xs text-muted-foreground">
          <p>Last contact: {lastContact}</p>
          <p>Follow-up due: {followUpDue}</p>
        </div>
        <p className="text-sm text-muted-foreground">{notes}</p>
        <p className="inline-flex items-center gap-1 text-xs text-cyan-300">
          <MessageCircleHeart className="h-3.5 w-3.5" />
          Relationship pulse tracking active
        </p>
      </CardContent>
    </Card>
  );
}

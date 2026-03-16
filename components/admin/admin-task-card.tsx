import { CheckCircle2 } from "lucide-react";

import { StatusBadge } from "../cards/status-badge";
import { Card, CardContent } from "../ui/card";

type AdminTaskCardProps = {
  task: string;
  bucket: string;
  priority: string;
  due: string;
};

export function AdminTaskCard({ task, bucket, priority, due }: AdminTaskCardProps) {
  return (
    <Card className="border-border/60 bg-card/65">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium">{task}</p>
            <p className="text-xs text-muted-foreground">{bucket}</p>
          </div>
          <StatusBadge status={priority} />
        </div>
        <p className="text-xs text-muted-foreground">Due: {due}</p>
        <p className="inline-flex items-center gap-1 text-xs text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Ready for scheduling
        </p>
      </CardContent>
    </Card>
  );
}

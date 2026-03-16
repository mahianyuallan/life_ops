import { Clock3 } from "lucide-react";

import { Card, CardContent } from "../ui/card";

type StudyRoadmapCardProps = {
  day: string;
  focus: string;
  duration: string;
};

export function StudyRoadmapCard({ day, focus, duration }: StudyRoadmapCardProps) {
  return (
    <Card className="border-border/60 bg-card/65">
      <CardContent className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-wide text-cyan-300">{day}</p>
        <p className="text-sm font-medium">{focus}</p>
        <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Clock3 className="h-3.5 w-3.5" />
          {duration}
        </p>
      </CardContent>
    </Card>
  );
}

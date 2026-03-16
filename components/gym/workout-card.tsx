import { CheckCircle2 } from "lucide-react";

import { Card, CardContent } from "../ui/card";

type WorkoutCardProps = {
  name: string;
  date: string;
  score: number;
};

export function WorkoutCard({ name, date, score }: WorkoutCardProps) {
  return (
    <Card className="border-border/60 bg-card/65">
      <CardContent className="space-y-2 p-4">
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{date}</p>
        <p className="inline-flex items-center gap-1 text-xs text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Session score {score}/100
        </p>
      </CardContent>
    </Card>
  );
}

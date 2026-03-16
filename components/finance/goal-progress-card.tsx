import { Progress } from "../ui/progress";
import { Card, CardContent } from "../ui/card";

type GoalProgressCardProps = {
  title: string;
  current: number;
  target: number;
  cadence: string;
};

export function GoalProgressCard({ title, current, target, cadence }: GoalProgressCardProps) {
  const value = Math.round((current / target) * 100);

  return (
    <Card className="border-border/60 bg-card/65">
      <CardContent className="space-y-3 p-4">
        <p className="text-sm font-medium">{title}</p>
        <Progress value={value} />
        <p className="text-xs text-muted-foreground">
          ${current.toLocaleString()} / ${target.toLocaleString()}
        </p>
        <p className="text-xs text-cyan-300">{cadence}</p>
      </CardContent>
    </Card>
  );
}

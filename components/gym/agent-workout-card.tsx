import type { GymWorkoutPlan } from "@/lib/agents/gym-agent";

import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type AgentWorkoutCardProps = {
  plan: GymWorkoutPlan;
};

export function AgentWorkoutCard({ plan }: AgentWorkoutCardProps) {
  return (
    <Card className="border-border/60 bg-card/70">
      <CardHeader className="space-y-2">
        <CardTitle className="text-lg">{plan.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{plan.objective}</p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{plan.duration}</Badge>
          <Badge variant="outline">{plan.intensity} intensity</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <section className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-cyan-300">Warm-up</p>
          <div className="space-y-2">
            {plan.warmup.map((item) => (
              <div key={item} className="rounded-lg border border-border/60 bg-background/40 px-3 py-2 text-sm">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-cyan-300">Main Sets</p>
          <div className="space-y-2">
            {plan.mainSets.map((set) => (
              <div key={`${set.exercise}-${set.sets}-${set.reps}`} className="rounded-lg border border-border/60 bg-background/40 p-3">
                <p className="text-sm font-medium">{set.exercise}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {set.sets} sets . {set.reps} reps . Rest {set.rest}
                </p>
                {set.notes ? <p className="mt-1 text-xs text-cyan-300">{set.notes}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-cyan-300">Finisher</p>
          <div className="space-y-2">
            {plan.finisher.map((item) => (
              <div key={item} className="rounded-lg border border-border/60 bg-background/40 px-3 py-2 text-sm">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-cyan-300">Cooldown</p>
          <div className="space-y-2">
            {plan.cooldown.map((item) => (
              <div key={item} className="rounded-lg border border-border/60 bg-background/40 px-3 py-2 text-sm">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-cyan-300">Coach Notes</p>
          <div className="space-y-2">
            {plan.coachNotes.map((item) => (
              <div key={item} className="rounded-lg border border-cyan-300/25 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-100">
                {item}
              </div>
            ))}
          </div>
        </section>
      </CardContent>
    </Card>
  );
}

"use client";

import { Flame, ShieldCheck } from "lucide-react";

import { MetricCard } from "@/components/cards/metric-card";
import { SectionCard } from "@/components/cards/section-card";
import { WorkoutCard } from "@/components/gym/workout-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import {
  completedWorkouts,
  gymMetrics,
  personalRecords,
  recoveryCard,
  todayWorkout,
  workoutOverview,
  workoutSplits,
} from "@/data/mock-data";

export default function GymPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Gym"
        subtitle="Train with consistency, track readiness, and keep physical performance aligned with career execution."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {gymMetrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} delta="Stable" trend="up" />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_1fr]">
        <SectionCard title="Weekly Workout Overview" description="Current split adherence">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {workoutOverview.map((day) => (
              <div key={day.day} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-xs text-muted-foreground">{day.day}</p>
                <p className="mt-1 text-sm font-medium">{day.type}</p>
                <Badge variant={day.done ? "success" : "muted"} className="mt-2">
                  {day.done ? "Completed" : "Pending"}
                </Badge>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Today's Workout" description="Back/Arms session plan">
          <div className="space-y-3 rounded-xl border border-border/60 bg-muted/20 p-4">
            <p className="text-lg font-semibold">{todayWorkout.title}</p>
            <p className="text-xs text-muted-foreground">
              {todayWorkout.duration} . {todayWorkout.intensity} intensity
            </p>
            <div className="space-y-2">
              {todayWorkout.exercises.map((exercise) => (
                <div key={exercise} className="rounded-lg border border-border/60 bg-background/40 px-3 py-2 text-sm">
                  {exercise}
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr_1fr]">
        <SectionCard title="Completed Workouts" description="Recent sessions and quality scores">
          <div className="grid gap-3 sm:grid-cols-2">
            {completedWorkouts.map((workout) => (
              <WorkoutCard key={`${workout.name}-${workout.date}`} {...workout} />
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Workout Splits" description="Program structure">
          <div className="space-y-2">
            {workoutSplits.map((split) => (
              <div key={split} className="rounded-xl border border-border/60 bg-muted/20 p-3 text-sm">
                {split}
              </div>
            ))}
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-orange-300/20 bg-orange-400/10 px-3 py-2 text-xs text-orange-100">
            <Flame className="h-3.5 w-3.5" />
            Training streak active: 6 weeks
          </div>
        </SectionCard>

        <SectionCard title="Recovery / Readiness" description="Daily performance readiness">
          <div className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-3 text-sm">
            <p>
              <span className="text-muted-foreground">Sleep:</span> {recoveryCard.sleep}
            </p>
            <p>
              <span className="text-muted-foreground">HRV:</span> {recoveryCard.hrv}
            </p>
            <p>
              <span className="text-muted-foreground">Stress:</span> {recoveryCard.stress}
            </p>
            <p className="text-xs text-cyan-300">{recoveryCard.recommendation}</p>
          </div>
          <div className="mt-4 space-y-2">
            {personalRecords.map((record) => (
              <div key={record.lift} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/35 px-3 py-2 text-sm">
                <span>{record.lift}</span>
                <span className="font-medium">{record.value}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 inline-flex items-center gap-1 text-xs text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            No overtraining signals detected
          </p>
        </SectionCard>
      </div>
    </div>
  );
}

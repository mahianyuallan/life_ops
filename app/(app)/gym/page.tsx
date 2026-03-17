"use client";

import { useEffect, useMemo, useState } from "react";
import { Flame, ShieldCheck } from "lucide-react";

import type { GymWorkoutPlan } from "@/lib/agents/gym-agent";
import { fallbackGymPlan } from "@/lib/agents/gym-agent";
import { MetricCard } from "@/components/cards/metric-card";
import { SectionCard } from "@/components/cards/section-card";
import { AgentWorkoutCard } from "@/components/gym/agent-workout-card";
import { GymAgentPanel } from "@/components/gym/gym-agent-panel";
import { WorkoutCard } from "@/components/gym/workout-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import {
  completedWorkouts,
  gymMetrics,
  personalRecords,
  recoveryCard,
  workoutOverview,
  workoutSplits,
} from "@/data/mock-data";

const DEFAULT_SYSTEM_PROMPT =
  "I train to build lean muscle, maintain athletic conditioning, and stay injury-free. Use progressive overload, prioritize form, keep sessions 50-70 minutes, and account for my recovery state.";

const DEFAULT_SESSION_PROMPT = "";

type GymAgentMeta = {
  mode: "live" | "fallback";
  model: string;
  warnings: string[];
};

export default function GymPage() {
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT);
  const [sessionPrompt, setSessionPrompt] = useState(DEFAULT_SESSION_PROMPT);
  const [generating, setGenerating] = useState(false);
  const [agentPlan, setAgentPlan] = useState<GymWorkoutPlan>(() => fallbackGymPlan(DEFAULT_SYSTEM_PROMPT));
  const [agentMeta, setAgentMeta] = useState<GymAgentMeta | null>(null);

  useEffect(() => {
    const savedSystemPrompt = window.localStorage.getItem("lifeops.gym.systemPrompt");
    const savedSessionPrompt = window.localStorage.getItem("lifeops.gym.sessionPrompt");
    const savedPlan = window.localStorage.getItem("lifeops.gym.plan");
    const savedMeta = window.localStorage.getItem("lifeops.gym.meta");

    if (savedSystemPrompt) {
      setSystemPrompt(savedSystemPrompt);
    }

    if (savedSessionPrompt) {
      setSessionPrompt(savedSessionPrompt);
    }

    if (savedPlan) {
      try {
        const parsed = JSON.parse(savedPlan) as GymWorkoutPlan;
        if (parsed?.title) {
          setAgentPlan(parsed);
        }
      } catch {
        // ignore malformed cache
      }
    }

    if (savedMeta) {
      try {
        const parsed = JSON.parse(savedMeta) as GymAgentMeta;
        if (parsed?.mode) {
          setAgentMeta(parsed);
        }
      } catch {
        // ignore malformed cache
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("lifeops.gym.systemPrompt", systemPrompt);
  }, [systemPrompt]);

  useEffect(() => {
    window.localStorage.setItem("lifeops.gym.sessionPrompt", sessionPrompt);
  }, [sessionPrompt]);

  useEffect(() => {
    window.localStorage.setItem("lifeops.gym.plan", JSON.stringify(agentPlan));
  }, [agentPlan]);

  useEffect(() => {
    if (!agentMeta) {
      return;
    }
    window.localStorage.setItem("lifeops.gym.meta", JSON.stringify(agentMeta));
  }, [agentMeta]);

  const todayWorkout = useMemo(() => agentPlan, [agentPlan]);

  async function handleGenerateWorkout() {
    if (!systemPrompt.trim()) {
      return;
    }

    try {
      setGenerating(true);

      const response = await fetch("/api/agents/gym/plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          systemPrompt,
          sessionPrompt,
          context: {
            readiness: `${recoveryCard.sleep} sleep, HRV ${recoveryCard.hrv}, stress ${recoveryCard.stress}`,
            streak: gymMetrics[0]?.value,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Gym agent endpoint failed.");
      }

      const payload = (await response.json()) as {
        plan: GymWorkoutPlan;
        meta: GymAgentMeta;
      };

      setAgentPlan(payload.plan);
      setAgentMeta(payload.meta);
    } catch {
      const fallback = fallbackGymPlan(sessionPrompt || systemPrompt);
      setAgentPlan(fallback);
      setAgentMeta({
        mode: "fallback",
        model: process.env.NEXT_PUBLIC_OPENAI_MODEL ?? "gpt-4.1-mini",
        warnings: ["Live gym generation failed. Fallback workout created from your system profile."],
      });
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeading
        title="Gym"
        subtitle="Train with consistency, track readiness, and keep physical performance aligned with career execution."
      />

      <GymAgentPanel
        systemPrompt={systemPrompt}
        onSystemPromptChange={setSystemPrompt}
        sessionPrompt={sessionPrompt}
        onSessionPromptChange={setSessionPrompt}
        onGenerate={handleGenerateWorkout}
        generating={generating}
        meta={agentMeta}
        plan={todayWorkout}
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

        <SectionCard title="Workout To Perform" description="Generated from your system prompt and today's context">
          <AgentWorkoutCard plan={todayWorkout} />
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
              <div
                key={record.lift}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-background/35 px-3 py-2 text-sm"
              >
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

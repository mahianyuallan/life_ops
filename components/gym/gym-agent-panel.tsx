"use client";

import { Dumbbell, Sparkles, Wand2 } from "lucide-react";

import type { GymWorkoutPlan } from "@/lib/agents/gym-agent";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Textarea } from "../ui/textarea";

type GymAgentPanelProps = {
  systemPrompt: string;
  onSystemPromptChange: (value: string) => void;
  sessionPrompt: string;
  onSessionPromptChange: (value: string) => void;
  onGenerate: () => void;
  generating: boolean;
  meta: {
    mode: "live" | "fallback";
    model: string;
    warnings: string[];
  } | null;
  plan: GymWorkoutPlan;
};

export function GymAgentPanel({
  systemPrompt,
  onSystemPromptChange,
  sessionPrompt,
  onSessionPromptChange,
  onGenerate,
  generating,
  meta,
  plan,
}: GymAgentPanelProps) {
  return (
    <Card className="border-emerald-300/20 bg-gradient-to-r from-emerald-500/15 via-cyan-500/10 to-transparent">
      <CardHeader>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle className="inline-flex items-center gap-2 text-lg">
              <Dumbbell className="h-5 w-5 text-emerald-200" />
              Gym Agent
            </CardTitle>
            <CardDescription>
              Set your long-term training system once. Generate new workouts that stay aligned with it.
            </CardDescription>
          </div>

          <Button onClick={onGenerate} disabled={generating || !systemPrompt.trim()} className="gap-2">
            <Wand2 className={`h-4 w-4 ${generating ? "animate-pulse" : ""}`} />
            {generating ? "Building Workout..." : "Generate Workout"}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-cyan-300">System Prompt (saved profile)</p>
          <Textarea
            value={systemPrompt}
            onChange={(event) => onSystemPromptChange(event.target.value)}
            placeholder="Example: I train 4x/week for lean muscle and athletic conditioning, prioritize injury prevention, progressive overload, and sessions under 70 minutes."
            className="min-h-[120px]"
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-cyan-300">Today's Focus (optional)</p>
          <Textarea
            value={sessionPrompt}
            onChange={(event) => onSessionPromptChange(event.target.value)}
            placeholder="Optional: today I want a chest/core workout with moderate intensity and minimal shoulder stress."
            className="min-h-[80px]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
          <Badge variant={meta?.mode === "live" ? "success" : "warning"}>
            {meta?.mode === "live" ? "Live AI mode" : "Fallback mode"}
          </Badge>
          <Badge variant="outline">System prompt active</Badge>
          <Badge variant="outline">{meta?.model ?? "gpt-4.1-mini"}</Badge>
          <Badge variant="outline">{plan.duration}</Badge>
          <Badge variant="outline">{plan.intensity} intensity</Badge>
        </div>

        {meta?.warnings?.length ? (
          <div className="space-y-2">
            {meta.warnings.map((warning) => (
              <div
                key={warning}
                className="rounded-xl border border-amber-300/20 bg-amber-400/10 px-3 py-2 text-xs text-amber-100"
              >
                {warning}
              </div>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

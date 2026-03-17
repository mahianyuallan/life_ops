import { NextRequest, NextResponse } from "next/server";

import { fallbackGymPlan, normalizeGymPlan, type GymWorkoutPlan } from "@/lib/agents/gym-agent";
import { getOpenAIClient } from "@/lib/server/openai-client";

export const dynamic = "force-dynamic";

type GymPlanResponse = {
  plan: GymWorkoutPlan;
  meta: {
    mode: "live" | "fallback";
    model: string;
    warnings: string[];
  };
};

function safeParseObject(input: string) {
  try {
    return JSON.parse(input) as { workoutPlan?: unknown };
  } catch {
    const objectLike = input.match(/\{[\s\S]*\}/)?.[0];
    if (!objectLike) {
      return {};
    }

    try {
      return JSON.parse(objectLike) as { workoutPlan?: unknown };
    } catch {
      return {};
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      systemPrompt?: string;
      sessionPrompt?: string;
      context?: {
        readiness?: string;
        streak?: string;
      };
    };

    const systemPrompt = (body.systemPrompt ?? "").trim();
    const sessionPrompt = (body.sessionPrompt ?? "").trim();

    if (!systemPrompt) {
      return NextResponse.json({ error: "System prompt is required." }, { status: 400 });
    }

    const workoutRequest = sessionPrompt || "Generate today's training session aligned with my system prompt.";
    const model = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";

    try {
      const client = getOpenAIClient();
      const completion = await client.chat.completions.create({
        model,
        temperature: 0.5,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You are a gym programming coach. Create a practical single-session workout plan. Return strict JSON with one key: workoutPlan. Keep guidance actionable, safe, concise, and aligned with the user's training system prompt.\n\nUser system prompt:\n" +
              systemPrompt,
          },
          {
            role: "user",
            content: JSON.stringify({
              request: workoutRequest,
              context: body.context ?? {},
              requirements: {
                outputKey: "workoutPlan",
                fields: {
                  title: "string",
                  objective: "string",
                  duration: "string",
                  intensity: "Low|Moderate|High",
                  warmup: ["string"],
                  mainSets: [
                    {
                      exercise: "string",
                      sets: "string",
                      reps: "string",
                      rest: "string",
                      notes: "optional string",
                    },
                  ],
                  finisher: ["string"],
                  cooldown: ["string"],
                  coachNotes: ["string"],
                },
                style: "Readable, realistic gym plan with progression focus",
              },
            }),
          },
        ],
      });

      const content = completion.choices[0]?.message?.content ?? "{}";
      const parsed = safeParseObject(content);
      const normalized = normalizeGymPlan(parsed.workoutPlan, workoutRequest);

      const response: GymPlanResponse = {
        plan: normalized,
        meta: {
          mode: "live",
          model,
          warnings: [],
        },
      };

      return NextResponse.json(response);
    } catch (error) {
      const fallback = fallbackGymPlan(workoutRequest || systemPrompt);
      const response: GymPlanResponse = {
        plan: fallback,
        meta: {
          mode: "fallback",
          model,
          warnings: [
            `OpenAI generation unavailable: ${error instanceof Error ? error.message : "Unknown error"}. Using fallback plan.`,
          ],
        },
      };

      return NextResponse.json(response);
    }
  } catch (error) {
    return NextResponse.json(
      {
        error: "Gym plan generation failed.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

import type { JobSignal } from "@/lib/agents/job-tracker-agent";
import type { JobStatus } from "@/data/mock-data";

import { getOpenAIClient } from "./openai-client";

type LlmClassification = {
  id: string;
  inferredStatus: JobStatus | "Ignore";
  inferredCompany: string | null;
  inferredRole: string | null;
  confidence: number;
  rationale: string;
};

type LlmResponse = {
  results: LlmClassification[];
};

const ALLOWED_STATUSES = new Set(["Applied", "OA", "Interview", "Rejected", "Offer", "Ignore"]);

function safeJsonParse(input: string) {
  try {
    return JSON.parse(input) as LlmResponse;
  } catch {
    const objectLike = input.match(/\{[\s\S]*\}/)?.[0];
    if (!objectLike) {
      return { results: [] } as LlmResponse;
    }

    try {
      return JSON.parse(objectLike) as LlmResponse;
    } catch {
      return { results: [] } as LlmResponse;
    }
  }
}

export async function classifyJobSignalsWithOpenAI(signals: JobSignal[]) {
  if (!signals.length) {
    return signals;
  }

  const client = getOpenAIClient();
  const model = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";

  const completion = await client.chat.completions.create({
    model,
    temperature: 0,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "You are a precise job inbox classifier. Return strict JSON with shape {\"results\": [ ... ]}. Classify each email into one status: Applied, OA, Interview, Offer, Rejected, Ignore. Ignore newsletters, promos, generic updates, and non-job mail. Extract likely company name and likely role title. Confidence is 0..1.",
      },
      {
        role: "user",
        content: JSON.stringify({
          task: "Classify each message by id. Keep rationale under 20 words.",
          messages: signals.map((signal) => ({
            id: signal.id,
            from: signal.from,
            subject: signal.subject,
            snippet: signal.snippet,
            receivedAt: signal.receivedAt,
          })),
          outputSchema: {
            results: [
              {
                id: "string",
                inferredStatus: "Applied | OA | Interview | Offer | Rejected | Ignore",
                inferredCompany: "string or null",
                inferredRole: "string or null",
                confidence: "number 0..1",
                rationale: "string",
              },
            ],
          },
        }),
      },
    ],
  });

  const content = completion.choices[0]?.message?.content ?? "{\"results\": []}";
  const parsed = safeJsonParse(content);

  const byId = new Map<string, LlmClassification>();

  for (const result of parsed.results ?? []) {
    if (!result?.id) {
      continue;
    }

    const safeStatus = ALLOWED_STATUSES.has(result.inferredStatus) ? result.inferredStatus : "Ignore";

    byId.set(result.id, {
      id: result.id,
      inferredStatus: safeStatus,
      inferredCompany: result.inferredCompany ?? null,
      inferredRole: result.inferredRole ?? null,
      confidence: Math.max(0, Math.min(1, Number(result.confidence) || 0)),
      rationale: result.rationale ?? "",
    });
  }

  return signals.map((signal) => {
    const classification = byId.get(signal.id);
    if (!classification) {
      return { ...signal, inferredStatus: null };
    }

    return {
      ...signal,
      inferredStatus: classification.inferredStatus,
      inferredCompany: classification.inferredCompany,
      inferredRole: classification.inferredRole,
      confidence: classification.confidence,
      rationale: classification.rationale,
    };
  });
}

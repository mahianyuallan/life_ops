import { NextRequest, NextResponse } from "next/server";

import { runJobTrackerAgent, type JobAgentRunResult } from "@/lib/agents/job-tracker-agent";
import { fetchRecentGmailSignals } from "@/lib/server/gmail-client";
import { classifyJobSignalsWithOpenAI } from "@/lib/server/job-email-classifier";
import { buildApplicationsFromSignals } from "@/lib/server/job-application-builder";
import { mockGmailSignals } from "@/data/mock-gmail";
import type { JobApplication } from "@/data/mock-data";

export const dynamic = "force-dynamic";

type SyncResponse = JobAgentRunResult & {
  meta: {
    mode: "live" | "mock-fallback";
    signalCount: number;
    model: string;
    sourceUsed: "current" | "gmail";
    discoveredCount: number;
    warnings: string[];
  };
};

function isLikelyJobApplication(value: unknown): value is JobApplication {
  if (!value || typeof value !== "object") {
    return false;
  }

  const obj = value as Record<string, unknown>;

  return (
    typeof obj.id === "string" &&
    typeof obj.company === "string" &&
    typeof obj.role === "string" &&
    typeof obj.dateApplied === "string" &&
    typeof obj.status === "string" &&
    typeof obj.salaryRange === "string" &&
    typeof obj.nextFollowUp === "string" &&
    typeof obj.notes === "string" &&
    typeof obj.location === "string"
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { applications?: unknown[]; sourceMode?: "current" | "gmail" };

    const applications = (body.applications ?? []).filter(isLikelyJobApplication);
    if (!applications.length) {
      return NextResponse.json({ error: "Invalid request body. Expected non-empty applications array." }, { status: 400 });
    }

    const warnings: string[] = [];
    let mode: "live" | "mock-fallback" = "live";
    let signals = [] as Awaited<ReturnType<typeof fetchRecentGmailSignals>>;

    try {
      const gmailSignals = await fetchRecentGmailSignals();
      signals = await classifyJobSignalsWithOpenAI(gmailSignals);

      if (!signals.length) {
        warnings.push("No Gmail messages matched the query window. No status changes from inbox this run.");
      }
    } catch (error) {
      mode = "mock-fallback";
      warnings.push(
        `Live Gmail/OpenAI sync unavailable: ${error instanceof Error ? error.message : "Unknown error"}. Using mock signals.`
      );
      signals = mockGmailSignals;
    }

    const discoveredApplications = buildApplicationsFromSignals(signals);
    const looksLikeMockSeed = applications.every((application) => /^APP-\d+$/i.test(application.id));

    const sourceUsed =
      (body.sourceMode === "gmail" || looksLikeMockSeed) && discoveredApplications.length > 0 ? "gmail" : "current";
    const baseApplications = sourceUsed === "gmail" ? discoveredApplications : applications;

    const result = runJobTrackerAgent(baseApplications, signals);

    const response: SyncResponse = {
      ...result,
      meta: {
        mode,
        signalCount: signals.length,
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        sourceUsed,
        discoveredCount: discoveredApplications.length,
        warnings,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Job tracker agent sync failed.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

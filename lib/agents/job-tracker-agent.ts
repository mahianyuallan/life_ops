import type { JobApplication, JobStatus } from "@/data/mock-data";

export type JobSignal = {
  id: string;
  from: string;
  subject: string;
  snippet: string;
  receivedAt: string;
  inferredStatus?: JobStatus | "Ignore" | null;
  inferredCompany?: string | null;
  inferredRole?: string | null;
  confidence?: number | null;
  rationale?: string;
};

export type JobAgentUpdate = {
  jobId: string;
  company: string;
  previousStatus: JobStatus;
  nextStatus: JobStatus;
  reason: string;
  signalSource: "gmail" | "pending-rule";
  emailSubject?: string;
  receivedAt?: string;
  confidence?: number | null;
};

export type JobAgentRunResult = {
  applications: JobApplication[];
  updates: JobAgentUpdate[];
  summary: {
    reviewed: number;
    updated: number;
    pending: number;
    lastRunAt: string;
  };
};

const KEYWORD_SIGNALS: Array<{ status: JobStatus; keywords: string[] }> = [
  { status: "Offer", keywords: ["offer", "compensation", "joining", "next steps"] },
  { status: "Interview", keywords: ["interview", "availability", "schedule", "meet"] },
  { status: "OA", keywords: ["assessment", "challenge", "take-home", "test"] },
  { status: "Rejected", keywords: ["not moving forward", "unfortunately", "regret", "decline"] },
  { status: "Applied", keywords: ["application received", "thank you for applying"] },
];

const ACTIONABLE_SIGNAL_STATUSES: JobStatus[] = ["OA", "Interview", "Offer", "Rejected"];

function parseDate(value: string) {
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? null : timestamp;
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function statusFromKeywords(signal: Pick<JobSignal, "subject" | "snippet">): JobStatus | null {
  const haystack = `${signal.subject} ${signal.snippet}`.toLowerCase();

  for (const entry of KEYWORD_SIGNALS) {
    if (entry.keywords.some((keyword) => haystack.includes(keyword))) {
      return entry.status;
    }
  }

  return null;
}

function resolveSignalStatus(signal: JobSignal): JobStatus | null {
  if (signal.inferredStatus && signal.inferredStatus !== "Ignore") {
    return signal.inferredStatus;
  }

  if (signal.inferredStatus === "Ignore") {
    return null;
  }

  return statusFromKeywords(signal);
}

function signalMatchesCompany(signal: JobSignal, company: string) {
  const normalizedCompany = normalize(company);
  const companyTokens = company
    .toLowerCase()
    .split(/\s+/)
    .map((token) => normalize(token))
    .filter((token) => token.length >= 4);

  const joinedSignal = [signal.inferredCompany, signal.from, signal.subject, signal.snippet]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const normalizedSignal = normalize(joinedSignal);

  if (normalizedSignal.includes(normalizedCompany)) {
    return true;
  }

  return companyTokens.some((token) => normalizedSignal.includes(token));
}

function canTransition(currentStatus: JobStatus, nextStatus: JobStatus) {
  if (currentStatus === nextStatus) {
    return false;
  }

  if (currentStatus === "Offer" || currentStatus === "Rejected") {
    return false;
  }

  if (nextStatus === "Rejected" || nextStatus === "Offer") {
    return true;
  }

  if (nextStatus === "Interview") {
    return currentStatus === "Applied" || currentStatus === "Pending" || currentStatus === "OA" || currentStatus === "Ghosted";
  }

  if (nextStatus === "OA") {
    return currentStatus === "Applied" || currentStatus === "Pending" || currentStatus === "Ghosted";
  }

  return false;
}

function appendAgentNote(notes: string, addition: string) {
  return notes.includes(addition) ? notes : `${notes} ${addition}`.trim();
}

export function runJobTrackerAgent(
  applications: JobApplication[],
  signals: JobSignal[],
  options?: { nowIso?: string; pendingAfterDays?: number }
): JobAgentRunResult {
  const nowIso = options?.nowIso ?? new Date().toISOString();
  const nowTs = parseDate(nowIso) ?? Date.now();
  const pendingAfterDays = options?.pendingAfterDays ?? 10;

  const updates: JobAgentUpdate[] = [];

  const nextApplications = applications.map((application) => {
    const relatedSignals = signals
      .filter((signal) => signalMatchesCompany(signal, application.company))
      .map((signal) => ({ ...signal, resolvedStatus: resolveSignalStatus(signal) }))
      .sort((a, b) => (parseDate(b.receivedAt) ?? 0) - (parseDate(a.receivedAt) ?? 0));

    const actionableSignal = relatedSignals.find(
      (signal) => signal.resolvedStatus && ACTIONABLE_SIGNAL_STATUSES.includes(signal.resolvedStatus)
    );

    if (actionableSignal?.resolvedStatus && canTransition(application.status, actionableSignal.resolvedStatus)) {
      const nextStatus = actionableSignal.resolvedStatus;
      const reasonSuffix = actionableSignal.rationale ? ` ${actionableSignal.rationale}` : "";

      const updatedApplication: JobApplication = {
        ...application,
        status: nextStatus,
        notes: appendAgentNote(
          application.notes,
          `[Agent] Gmail signal: ${nextStatus} (${actionableSignal.subject}).${reasonSuffix}`
        ),
        nextFollowUp: nextStatus === "Rejected" ? "-" : application.nextFollowUp,
      };

      updates.push({
        jobId: application.id,
        company: application.company,
        previousStatus: application.status,
        nextStatus,
        reason: `Detected ${nextStatus.toLowerCase()} signal in Gmail response.${reasonSuffix}`,
        signalSource: "gmail",
        emailSubject: actionableSignal.subject,
        receivedAt: actionableSignal.receivedAt,
        confidence: actionableSignal.confidence,
      });

      return updatedApplication;
    }

    const appliedTs = parseDate(application.dateApplied);
    const ageDays = appliedTs ? (nowTs - appliedTs) / (1000 * 60 * 60 * 24) : 0;
    const canBecomePending = application.status === "Applied" || application.status === "OA";

    if (canBecomePending && ageDays >= pendingAfterDays && application.status !== "Pending") {
      const updated: JobApplication = {
        ...application,
        status: "Pending",
        notes: appendAgentNote(application.notes, "[Agent] No update detected in Gmail yet; marked as pending."),
      };

      updates.push({
        jobId: application.id,
        company: application.company,
        previousStatus: application.status,
        nextStatus: "Pending",
        reason: `No actionable Gmail response after ${pendingAfterDays}+ days.`,
        signalSource: "pending-rule",
      });

      return updated;
    }

    return application;
  });

  return {
    applications: nextApplications,
    updates,
    summary: {
      reviewed: applications.length,
      updated: updates.length,
      pending: nextApplications.filter((application) => application.status === "Pending").length,
      lastRunAt: nowIso,
    },
  };
}

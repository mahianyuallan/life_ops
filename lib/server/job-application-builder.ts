import type { JobApplication } from "@/data/mock-data";
import type { JobSignal } from "@/lib/agents/job-tracker-agent";

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function safeDate(value: string) {
  const timestamp = Date.parse(value);
  if (Number.isNaN(timestamp)) {
    return new Date();
  }
  return new Date(timestamp);
}

function toIsoDate(value: Date) {
  return value.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function statusPriority(status: string) {
  switch (status) {
    case "Offer":
      return 6;
    case "Rejected":
      return 5;
    case "Interview":
      return 4;
    case "OA":
      return 3;
    case "Applied":
      return 2;
    default:
      return 1;
  }
}

function inferCompanyFromFromHeader(from: string) {
  const emailMatch = from.match(/<([^>]+)>/)?.[1] ?? from;
  const domain = emailMatch.split("@")[1] ?? "";
  const host = domain.split(".")[0] ?? "";
  if (!host) {
    return "Unknown Company";
  }
  return host
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .trim();
}

function inferRoleFromSubject(subject: string) {
  const cleaned = subject.replace(/^(re:|fwd:|fw:)\s*/i, "").trim();
  const patterns = [
    /(?:for|about|regarding)\s+([^|\-:,]{4,70})/i,
    /(?:role|position)\s*[:\-]\s*([^|\-:,]{4,70})/i,
    /interview\s+invitation\s*[:\-]\s*([^|\-:,]{4,70})/i,
  ];

  for (const pattern of patterns) {
    const value = cleaned.match(pattern)?.[1]?.trim();
    if (value) {
      return value;
    }
  }

  return "Unknown Role";
}

function statusToFollowup(status: string, referenceDate: Date) {
  if (status === "Rejected") {
    return "-";
  }
  if (status === "Offer") {
    return toIsoDate(addDays(referenceDate, 2));
  }
  if (status === "Interview") {
    return toIsoDate(addDays(referenceDate, 1));
  }
  if (status === "OA") {
    return toIsoDate(addDays(referenceDate, 2));
  }
  return toIsoDate(addDays(referenceDate, 5));
}

function hashId(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }

  return `GM-${Math.abs(hash).toString().slice(0, 8)}`;
}

export function buildApplicationsFromSignals(signals: JobSignal[]): JobApplication[] {
  const usable = signals.filter((signal) => signal.inferredStatus !== "Ignore");

  const grouped = new Map<string, JobSignal[]>();

  for (const signal of usable) {
    const company = signal.inferredCompany?.trim() || inferCompanyFromFromHeader(signal.from);
    const role = signal.inferredRole?.trim() || inferRoleFromSubject(signal.subject);

    const key = `${normalize(company)}|${normalize(role)}`;
    const enriched: JobSignal = {
      ...signal,
      inferredCompany: company,
      inferredRole: role,
    };

    const existing = grouped.get(key) ?? [];
    existing.push(enriched);
    grouped.set(key, existing);
  }

  const applications: JobApplication[] = [];

  for (const [key, items] of grouped.entries()) {
    const sortedByRecent = [...items].sort((a, b) => safeDate(b.receivedAt).getTime() - safeDate(a.receivedAt).getTime());
    const sortedByOldest = [...items].sort((a, b) => safeDate(a.receivedAt).getTime() - safeDate(b.receivedAt).getTime());

    const bestStatusSignal = [...sortedByRecent].sort((a, b) => {
      const aPriority = statusPriority(a.inferredStatus ?? "Applied");
      const bPriority = statusPriority(b.inferredStatus ?? "Applied");
      if (aPriority !== bPriority) {
        return bPriority - aPriority;
      }
      return safeDate(b.receivedAt).getTime() - safeDate(a.receivedAt).getTime();
    })[0];

    const latest = sortedByRecent[0];
    const earliest = sortedByOldest[0];

    const status = (bestStatusSignal.inferredStatus ?? "Applied") as JobApplication["status"];
    const company = latest.inferredCompany ?? inferCompanyFromFromHeader(latest.from);
    const role = latest.inferredRole ?? inferRoleFromSubject(latest.subject);
    const referenceDate = safeDate(latest.receivedAt);

    applications.push({
      id: hashId(key),
      company,
      role,
      dateApplied: toIsoDate(safeDate(earliest.receivedAt)),
      status,
      salaryRange: "TBD",
      nextFollowUp: statusToFollowup(status, referenceDate),
      notes: `Imported from Gmail. Latest signal: ${latest.subject}`,
      location: "Unknown",
    });
  }

  return applications.sort((a, b) => safeDate(b.dateApplied).getTime() - safeDate(a.dateApplied).getTime());
}

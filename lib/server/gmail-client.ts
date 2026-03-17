import { google } from "googleapis";

import type { JobSignal } from "@/lib/agents/job-tracker-agent";

type FetchGmailSignalsOptions = {
  maxResults?: number;
  query?: string;
};

function parseGmailDate(dateHeader: string | undefined, fallbackInternalDate: string | undefined) {
  const headerTimestamp = dateHeader ? Date.parse(dateHeader) : Number.NaN;
  if (!Number.isNaN(headerTimestamp)) {
    return new Date(headerTimestamp).toISOString();
  }

  if (fallbackInternalDate) {
    const internalTimestamp = Number(fallbackInternalDate);
    if (!Number.isNaN(internalTimestamp)) {
      return new Date(internalTimestamp).toISOString();
    }
  }

  return new Date().toISOString();
}

function headerValue(headers: { name?: string | null; value?: string | null }[] | undefined, target: string) {
  if (!headers) {
    return "";
  }

  return headers.find((header) => header.name?.toLowerCase() === target.toLowerCase())?.value ?? "";
}

export async function fetchRecentGmailSignals(options?: FetchGmailSignalsOptions): Promise<JobSignal[]> {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !redirectUri || !refreshToken) {
    throw new Error(
      "Missing Google OAuth env vars. Required: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI, GOOGLE_REFRESH_TOKEN."
    );
  }

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret, redirectUri);
  oauth2Client.setCredentials({ refresh_token: refreshToken });

  const gmail = google.gmail({ version: "v1", auth: oauth2Client });

  const maxResults = options?.maxResults ?? 40;
  const query =
    options?.query ??
    "newer_than:120d (subject:(application OR interview OR assessment OR recruiter OR offer OR hiring) OR from:(jobs OR careers OR recruiting OR talent))";

  const list = await gmail.users.messages.list({
    userId: "me",
    maxResults,
    q: query,
  });

  const ids = (list.data.messages ?? [])
    .map((message: { id?: string | null }) => message.id)
    .filter((id): id is string => Boolean(id));

  if (!ids.length) {
    return [];
  }

  const details = await Promise.all(
    ids.map((id: string) =>
      gmail.users.messages.get({
        userId: "me",
        id,
        format: "metadata",
        metadataHeaders: ["From", "Subject", "Date"],
      })
    )
  );

  return details.map((detail: any) => {
    const headers = detail.data.payload?.headers;

    return {
      id: detail.data.id ?? `gmail-${Math.random().toString(36).slice(2)}`,
      from: headerValue(headers, "From"),
      subject: headerValue(headers, "Subject") || "(No subject)",
      snippet: detail.data.snippet ?? "",
      receivedAt: parseGmailDate(headerValue(headers, "Date"), detail.data.internalDate),
    } satisfies JobSignal;
  });
}

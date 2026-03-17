export type MockGmailMessage = {
  id: string;
  from: string;
  subject: string;
  snippet: string;
  receivedAt: string;
};

export const mockGmailSignals: MockGmailMessage[] = [
  {
    id: "gm-001",
    from: "recruiting@novastack.ai",
    subject: "Interview invitation: AI Platform Engineer",
    snippet: "We would like to invite you for a first-round interview this Thursday.",
    receivedAt: "2026-03-16T08:40:00.000Z",
  },
  {
    id: "gm-002",
    from: "jobs@latticeflow.com",
    subject: "Online assessment for LLM Engineer role",
    snippet: "Please complete the coding assessment within 72 hours.",
    receivedAt: "2026-03-15T13:10:00.000Z",
  },
  {
    id: "gm-003",
    from: "talent@cloudpulse.io",
    subject: "Update on your application",
    snippet: "After review, we are not moving forward with your profile for this position.",
    receivedAt: "2026-03-11T16:15:00.000Z",
  },
  {
    id: "gm-004",
    from: "team@agentforge.dev",
    subject: "Offer discussion and next steps",
    snippet: "We are excited to move forward and discuss your offer details.",
    receivedAt: "2026-03-16T17:05:00.000Z",
  },
  {
    id: "gm-005",
    from: "careers@vectoralabs.com",
    subject: "Application received - Agentic Systems Developer",
    snippet: "Thank you for applying. We will review and respond soon.",
    receivedAt: "2026-03-08T09:00:00.000Z",
  },
];

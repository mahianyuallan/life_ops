# LifeOps

LifeOps is a frontend-only, production-style personal operating system dashboard built with Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI components, Recharts, Lucide icons, and Framer Motion.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui-style component architecture
- lucide-react
- Recharts
- Framer Motion

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  (app)/
    layout.tsx
    loading.tsx
    dashboard/page.tsx
    job-tracker/page.tsx
    opportunity-scanner/page.tsx
    finance/page.tsx
    knowledge/page.tsx
    learning-copilot/page.tsx
    social/page.tsx
    gym/page.tsx
    admin/page.tsx
    settings/page.tsx
components/
  layout/
  ui/
  cards/
  charts/
  jobs/
  knowledge/
  learning/
  social/
  gym/
  admin/
  finance/
data/
  mock-data.ts
  mock-gmail.ts
lib/
  agents/
    job-tracker-agent.ts
  utils.ts
```

## Current Pages (Mock / Demo Only)

Most pages are currently mock/demo only and use seeded static data from `data/mock-data.ts`:

- Dashboard
- Job Tracker
- Opportunity Scanner
- Finance
- Knowledge
- Learning Copilot
- Social / Relationships
- Gym
- Admin
- Settings

Job Tracker includes an optional live integration path (Gmail + OpenAI) when env credentials are configured.

## Job Tracker Agent v1 (Current)

The Job Tracker now includes an agent foundation that:

- Scans mock Gmail response signals (`data/mock-gmail.ts`)
- Detects status updates: `Rejected`, `Interview`, `OA`, `Offer`
- Marks stale applications as `Pending` when no response is detected after a threshold
- Updates application notes with agent reasoning
- Surfaces a synced agent panel in the Job Tracker UI (status updates + last scan + pending count)

Current mode is mock/demo data only (no real Gmail API calls yet).

## Gym Agent (Prompt-to-Workout)

Gym page now includes a promptable Gym Agent:

- Set your persistent Gym **system prompt** once (training style, constraints, goals)
- Optionally add a short daily focus prompt
- Click `Generate Workout`
- The `Workout To Perform` card updates with a structured session:
  warm-up, main sets, finisher, cooldown, and coach notes
- If OpenAI is unavailable, a smart fallback workout is generated from your prompt

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configure Job Tracker Live Agent

Create `.env.local` from `.env.example` and fill:

- `OPENAI_API_KEY`
- `OPENAI_MODEL` (optional, defaults to `gpt-4.1-mini`)
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REDIRECT_URI`
- `GOOGLE_REFRESH_TOKEN`

Then use `Run Gmail Sync` on Job Tracker:

- If env vars are valid, sync runs in **Live Gmail mode**
- If not, UI falls back to **Mock fallback mode** and shows warnings
- Use `Use Gmail applications` in the agent panel to make Gmail-discovered applications your source list
- Job Tracker state is persisted in browser local storage (`lifeops.jobTracker.*`)

## Where Backend Integration Should Be Added Later

- Replace `data/mock-data.ts` with API/DB data-fetching modules per domain.
- Replace `data/mock-gmail.ts` with real Gmail fetch + parse pipeline.
- Add OAuth2 for Google account connection and token refresh handling.
- Add a background sync job (cron/queue) for periodic inbox scanning.
- Persist agent run logs, confidence, and status transitions in a database.
- Add auth/session handling in `app/layout.tsx` and route protection in `app/(app)/layout.tsx`.
- Add server actions or API routes for mutations (applications, tasks, reminders, transactions, notes).
- Wire chart data to real analytics endpoints.
- Replace Settings toggles and integrations with persisted user preferences.
- Add an AI service layer for Knowledge and Learning Copilot retrieval/agent orchestration.

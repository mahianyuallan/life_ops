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
lib/
  utils.ts
```

## Current Pages (Mock / Demo Only)

All pages are currently mock/demo only and use seeded static data from `data/mock-data.ts`:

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

No backend, authentication, or external API integration is active yet.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Where Backend Integration Should Be Added Later

- Replace `data/mock-data.ts` with API/DB data-fetching modules per domain.
- Add auth/session handling in `app/layout.tsx` and route protection in `app/(app)/layout.tsx`.
- Add server actions or API routes for mutations (applications, tasks, reminders, transactions, notes).
- Wire chart data to real analytics endpoints.
- Replace Settings toggles and integrations with persisted user preferences.
- Add an AI service layer for Knowledge and Learning Copilot retrieval/agent orchestration.

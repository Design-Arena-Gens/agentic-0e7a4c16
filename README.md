# Agentic Ops — Social Automation Workspace

Agentic Ops is a Next.js application that centralises social media content planning, generation, scheduling, and automation. It combines a collaborative idea bank, reusable copy templates, intelligent scheduling workflows, and integration health monitoring so marketing and operations teams can launch campaigns without leaving one dashboard.

## Feature Highlights

- **Unified dashboard** — view pipeline stats, upcoming posts, drafts, and recently published content at a glance.
- **Post composer** — generate on-brand copy from saved templates, choose destinations, and schedule or save drafts in seconds.
- **Content calendar** — visualise the publishing cadence across channels, drill into any date, and fill gaps quickly.
- **Template library** — create, edit, and reuse structured copy frameworks aligned with tone and CTA guidelines.
- **Automation rules** — configure channel-specific cadences, attach templates, trigger runs on demand, and monitor next execution times.
- **Integrations centre** — toggle auto-publish per account, reconnect tokens, and log integration issues for follow-up.
- **Analytics** — track scheduled vs. published volume, performance trends, and automation contribution by channel.
- **Brand voice & idea bank** — document tone guardrails and capture campaign ideas that can be turned into scheduled posts.

All workspace state persists locally in the browser via `localStorage`, making it safe to iterate without additional infrastructure.

## Getting Started

```bash
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000). Any changes to the `src` directory hot-reload automatically.

## Production Build

```bash
npm run build
npm run start
```

## Deploying to Vercel

The project is optimised for the Vercel platform. After configuring the `VERCEL_TOKEN`, deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-0e7a4c16
```

## Tech Stack

- Next.js 14 (App Router, TypeScript)
- React 18 client components
- CSS modules via global theme file for layout and styling
- `date-fns` for scheduling utilities
- Local persistence through a lightweight context + `localStorage`

## Folder Structure

```
src/
  app/           # App Router routes
  components/    # UI modules grouped by domain
  context/       # Data provider and state management
  data/          # Seed data for first-run experience
  hooks/         # Reusable client hooks
  lib/           # Shared types
```

Feel free to customise seeds under `src/data/seed.ts` to align with your campaigns and automation rules.

# ASCEND

A gamified personal productivity / self-improvement RPG. Goals, tasks, habits, missions, XP, levels, stats, streaks, rewards, safe consequences, and an AI coach — all backed by a real database and a server-side rules + AI engine, not client-side mock state.

<p align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</p>

## Screenshots

<table>
<tr><td width="50%"><img src="docs/screenshots/01-login.png" alt="Login"/><br/><sub><b>Login</b></sub></td><td width="50%"><img src="docs/screenshots/02-dashboard.png" alt="Command center"/><br/><sub><b>Command center</b></sub></td></tr>
<tr><td width="50%"><img src="docs/screenshots/03-tasks.png" alt="Mission log"/><br/><sub><b>Mission log</b></sub></td><td width="50%"><img src="docs/screenshots/04-goals.png" alt="Objectives"/><br/><sub><b>Objectives</b></sub></td></tr>
<tr><td width="50%"><img src="docs/screenshots/05-leaderboard.png" alt="Global rankings"/><br/><sub><b>Global rankings</b></sub></td><td width="50%"><img src="docs/screenshots/06-ai-coach.png" alt="AI tactical advisor"/><br/><sub><b>AI tactical advisor</b></sub></td></tr>
</table>

<sub>Screenshots are rendered from the real UI using sample demo data.</sub>


## Architecture

**Frontend**: Vite + React + TypeScript + Tailwind + shadcn/ui, TanStack Query for server state, React Router. Lives at the repo root (`src/`).

**Backend**: Node.js + Express + TypeScript, in `server/`. Modular monolith: `routes/` → `services/` (business logic) → Prisma (data access). No separate repository layer — kept intentionally simple.

**Database**: PostgreSQL via Prisma ORM. Schema in `server/prisma/schema.prisma`. Normalized tables for users, goals, tasks, habits, missions, rewards, consequences, XP transactions, levels, stats, streaks, achievements, events, AI generations/recommendations, feedback, and admin configuration (system settings, feature flags, prompt templates, audit logs).

**Auth**: Email/password with bcrypt, short-lived JWT access tokens (sent in `Authorization: Bearer`), long-lived refresh tokens (httpOnly cookie). Role is read from the verified JWT server-side only — the frontend never gets to declare its own role. `USER` and `ADMIN` roles, plus a `Permission`/`UserPermission` table for finer-grained grants later.

**AI**: Provider-agnostic (`server/src/ai/providers`). Ships with both a Claude (`AnthropicProvider`, default) and an OpenAI implementation; swapping providers is a one-line env var change (`AI_PROVIDER=anthropic|openai`), or writing a new class implementing `AIProvider` for anything else. All AI calls flow through `aiGenerationService.runGeneration`, which enforces a per-user daily limit, pulls the active prompt from the DB-backed `prompt_templates` table (admin-editable, with a fallback baked in for a fresh install), validates the JSON response against a Zod schema, retries once on malformed output, and logs every attempt (tokens, latency, cost, success/failure) to `ai_generations`. Nothing the AI generates is written to the domain tables directly — it's stored as an `AIRecommendation` that the user must accept (optionally with edits), reject, or ignore.

**Consequences**: Deliberately constrained. The AI can only choose from admin-defined `ConsequenceRule` rows (XP penalty, recovery task, reflection prompt, delayed reward, reduced streak bonus) — it cannot invent a punishment, and severity is capped per-user (`maxConsequenceSeverity`) and globally (`consequence.enabled` system setting).

**Background jobs**: `server/src/jobs/scheduler.ts`, using `node-cron` — streak evaluation, task/habit reminders, token cleanup. Fine for a single instance; swap for BullMQ + Redis if ASCEND ever runs multiple API instances.

## Prerequisites

- Node.js 20+
- Docker (for local Postgres), or your own Postgres connection string
- An Anthropic API key (console.anthropic.com) if you want AI features to actually run (the app works without one — AI endpoints return a clear "not configured" error instead of failing silently). Set `AI_PROVIDER=openai` and `OPENAI_API_KEY` instead if you'd rather use OpenAI.

## Setup

```bash
# 1. Start Postgres
docker compose up -d

# 2. Backend
cd server
cp .env.example .env        # fill in ANTHROPIC_API_KEY, JWT secrets, etc.
npm install
npm run prisma:migrate      # creates the schema
npm run seed                # admin + sample user + starter data
npm run dev                 # http://localhost:4000

# 3. Frontend (new terminal, repo root)
cp .env.example .env.local
npm install
npm run dev                 # http://localhost:8080
```

Seeded accounts (dev only — see `server/prisma/seed.ts`):

- Admin: `admin@ascend.local` / `Admin123!`
- Sample user: `hunter@ascend.local` / `Hunter123!`

## Environment variables

Root `.env.local` (frontend):

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend base URL, e.g. `http://localhost:4000/api` |

`server/.env` (see `server/.env.example` for the full list):

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string |
| `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` | Long random secrets — never commit real values |
| `AI_PROVIDER` | `anthropic` (default) or `openai` |
| `ANTHROPIC_API_KEY` / `ANTHROPIC_DEFAULT_MODEL` | Required when `AI_PROVIDER=anthropic`. Never exposed to the browser — all AI calls happen server-side |
| `OPENAI_API_KEY` / `OPENAI_DEFAULT_MODEL` | Required when `AI_PROVIDER=openai` |
| `CORS_ORIGINS` | Comma-separated list of allowed frontend origins |
| `SMTP_*` | Optional. Without it, verification/reset links are logged to the server console instead of emailed |

## Database

Migrations live in `server/prisma/migrations`. Commands:

```bash
npm run prisma:migrate   # dev: create + apply a migration
npm run prisma:deploy    # prod: apply pending migrations
npm run prisma:studio    # browse the DB
npm run seed             # dev seed data — never run against production
```

## API overview

All routes are mounted under `/api` and (except `/api/auth/*` and `/api/health`) require a `Bearer` access token.

`/api/auth`, `/api/users`, `/api/goals`, `/api/tasks`, `/api/habits`, `/api/missions`, `/api/rewards`, `/api/consequences`, `/api/stats`, `/api/xp`, `/api/achievements`, `/api/notifications`, `/api/events`, `/api/leaderboard`, `/api/ai`, `/api/feedback`, `/api/dashboard`, `/api/admin/*` (requires `ADMIN` role).

`GET /api/dashboard` is a single aggregated call for everything the UI needs on load (profile, level, XP, stats, streak, missions, habits, tasks, goals, rewards, pending AI recommendations) instead of the frontend firing off a dozen requests.

## Admin system

Everything an admin needs to change without a deploy lives in the database, editable via `/api/admin/*`:

- `system_settings` — XP values per difficulty, streak bonus rules, AI daily generation limit, reward/consequence limits
- `feature_flags` — toggle features like `ai_coach`, `community`
- `prompt_templates` — versioned AI prompts (system + user templates, model, temperature, max tokens)
- `stat_definitions` / `stat_effect_rules` — what stats exist and what completing a task/habit/mission/goal does to them
- `level_definitions` — XP required per level
- `consequence_rules` — the only consequences the system is allowed to hand out
- `/api/admin/analytics/*` — DAU/WAU, completion rates, reward effectiveness, AI generation/failure counts
- `/api/admin/audit-logs` — who changed what

There's no admin frontend UI yet (see `PROGRESS.md`) — the API is fully built and this is the next logical increment.

## Testing

```bash
cd server && npm test   # backend: auth, XP/level math, streaks, AI output validation
npm test                # frontend, from repo root
```

## Known limitation in this environment

Prisma's query engine binaries are fetched from `binaries.prisma.sh` at `npm install` / `prisma generate` time. That domain isn't reachable from the sandboxed environment this project was built in, so the backend could not be fully compiled or test-run here. It will work normally on a machine with standard internet access — run `npm install && npm run prisma:generate` in `server/` to confirm. See `PROGRESS.md` for the full state of the project and what to verify first.

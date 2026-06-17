# TaskForge AI

A production-quality full-stack crypto task marketplace where businesses post paid tasks, workers complete them, AI reviews submissions, and businesses manually release on-chain payment.

## Architecture

```
taskforge-ai/
├── apps/
│   ├── web/          # Next.js 16 + React 19 + Frosted UI
│   └── ai-service/   # Express + OpenAI + Supabase (service role)
├── packages/
│   └── shared/       # Shared Zod schemas and TypeScript types
└── supabase/         # SQL schema, RLS policies, seed data
```

## Features

- **Privy wallet login** — social + wallet auth with embedded wallets
- **Crypto escrow** — fund tasks on-chain, manual payment release
- **AI submission review** — quality score, fraud score, checklist, recommendations
- **AI task builder** — generate polished tasks from rough ideas
- **Skill DNA** — worker skill radar charts updated after completions
- **Trust scores** — reputation from completion rate and AI scores
- **Live activity feed** — Supabase realtime on task events
- **Dispute mode** — AI-generated dispute summaries

## Prerequisites

- Node.js 20+
- pnpm 9+
- Supabase project
- Privy app ([dashboard.privy.io](https://dashboard.privy.io))
- OpenAI API key (optional — mock responses used when missing)

## Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Supabase

Run in the Supabase SQL Editor:

1. `supabase/schema.sql` — tables + RLS policies
2. `supabase/seed.sql` — demo businesses, workers, tasks

### 3. Environment variables

**apps/web** — copy `.env.example` to `.env.local`:

```bash
cp apps/web/.env.example apps/web/.env.local
```

**apps/ai-service** — copy `.env.example` to `.env`:

```bash
cp apps/ai-service/.env.example apps/ai-service/.env
```

Fill in:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server only) |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Privy app ID |
| `PRIVY_APP_SECRET` | Privy app secret |
| `AI_SERVICE_URL` | `http://localhost:4001` |
| `AI_SERVICE_SECRET` | Shared secret for AI service auth |
| `OPENAI_API_KEY` | OpenAI key for AI service |
| `NEXT_PUBLIC_ESCROW_WALLET_ADDRESS` | Base wallet that receives USDC escrow deposits |
| `BASE_RPC_URL` | Base RPC endpoint for on-chain escrow verification (optional) |
| `ESCROW_MIN_CONFIRMATIONS` | Minimum block confirmations before accepting escrow funding (default `1`) |

### 4. Run development

```bash
# Both apps in parallel
pnpm dev

# Or individually
pnpm dev:web    # http://localhost:3000
pnpm dev:ai     # http://localhost:4001
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with live task feed |
| `/marketplace` | Browse and filter open tasks |
| `/tasks/new` | AI-assisted task creation (business) |
| `/tasks/[id]` | Task detail, timeline, submit, review, release |
| `/dashboard/business` | Posted tasks, escrow, analytics |
| `/dashboard/worker` | Accepted tasks, earnings, Skill DNA |
| `/profile/[id]` | Public profile with trust score |

## API Routes (Web)

All routes require `Authorization: Bearer <privy_token>`.

- `POST /api/auth/sync-profile`
- `POST /api/tasks`
- `POST /api/tasks/:id/fund`
- `POST /api/tasks/:id/accept`
- `POST /api/tasks/:id/submit`
- `POST /api/tasks/:id/request-ai-review`
- `POST /api/tasks/:id/release-payment`
- `POST /api/tasks/:id/dispute`
- `POST /api/ai/task-builder`

## AI Service Endpoints

Require header `x-ai-service-secret`.

- `POST /review-submission`
- `POST /generate-task`
- `POST /score-worker-skills`
- `POST /dispute-summary`

## Deploy on Vercel

This monorepo uses **two separate Vercel projects** (web + AI service). Deploy the AI service first so you have its production URL for the web app.

### Prerequisites

1. [Vercel account](https://vercel.com) linked to your GitHub repo
2. CLI login: `npx vercel login`
3. In each Vercel project → **Settings → General**, enable **Include source files outside of the Root Directory in the Build Step** (required for `@taskforge/shared`)

### 1. Deploy AI service

```bash
cd apps/ai-service
npx vercel link          # Root Directory: apps/ai-service
npx vercel --prod
```

Note the deployment URL (e.g. `https://taskforge-ai-service.vercel.app`). Test with `GET /health`.

**Environment variables** (Vercel → Project → Settings → Environment Variables):

| Variable | Environments | Notes |
|----------|--------------|-------|
| `OPENAI_API_KEY` | Production, Preview | OpenAI API key |
| `SUPABASE_URL` | Production, Preview | Same as `NEXT_PUBLIC_SUPABASE_URL` |
| `SUPABASE_SERVICE_ROLE_KEY` | Production, Preview | Server-only |
| `AI_SERVICE_SECRET` | Production, Preview | Strong random string; must match web app |

### 2. Deploy web app

```bash
cd apps/web
npx vercel link          # Root Directory: apps/web
npx vercel --prod
```

**Environment variables** (Vercel → Project → Settings → Environment Variables):

| Variable | Environments | Notes |
|----------|--------------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Production, Preview, Development | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production, Preview, Development | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Production, Preview | Server-only |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Production, Preview, Development | Privy app ID |
| `PRIVY_APP_SECRET` | Production, Preview | Privy app secret |
| `AI_SERVICE_URL` | Production, Preview | AI service URL from step 1 (no trailing slash) |
| `AI_SERVICE_SECRET` | Production, Preview | Same value as AI service project |
| `NEXT_PUBLIC_CHAIN_ID` | Production, Preview, Development | `8453` for Base mainnet |
| `NEXT_PUBLIC_USDC_CONTRACT_ADDRESS` | Production, Preview, Development | Base USDC contract |
| `NEXT_PUBLIC_ESCROW_WALLET_ADDRESS` | Production, Preview, Development | Escrow wallet address |
| `BASE_RPC_URL` | Production, Preview | Optional; defaults to `https://mainnet.base.org` |
| `ESCROW_MIN_CONFIRMATIONS` | Production, Preview | Optional; default `1` |

### 3. Post-deploy checklist

- **Privy dashboard**: add your Vercel web URL to allowed origins / redirect URLs
- **Supabase**: confirm RLS policies and that the project allows your production domain if restricted
- **Shared secret**: generate one `AI_SERVICE_SECRET` (e.g. `openssl rand -hex 32`) and set it on **both** projects
- Redeploy web after setting `AI_SERVICE_URL` to the live AI service URL

### Git-based deploys (recommended)

Import the repo twice in Vercel:

| Project | Root Directory | Framework |
|---------|----------------|-----------|
| `taskforge-web` | `apps/web` | Next.js |
| `taskforge-ai-service` | `apps/ai-service` | Other |

`vercel.json` in each app configures monorepo install/build commands automatically.


- Service role key never exposed to the browser
- Profile IDs derived from verified Privy tokens server-side
- All inputs validated with Zod
- RLS enabled on all Supabase tables
- Payment release requires business ownership verification

## Tech Stack

- **Frontend:** Next.js 16, React 19.2, TypeScript, Tailwind, Frosted UI, Zustand, TanStack Query, Framer Motion, Recharts, Privy, Supabase
- **AI Service:** Node.js, Express, OpenAI SDK, Zod, Supabase service role
- **Monorepo:** pnpm workspaces

## License

MIT

# Lumora V2 — Installation & Setup Guide

Complete local setup and production deployment guide for **Lumora V2** (AI Learning Operating System).

---

## 1. Prerequisites

| Software | Required Version | Notes |
| --- | --- | --- |
| **Node.js** | `>= 20.0.0` (recommended: `22.x` LTS) | Used by API, Web, and monorepo scripts |
| **pnpm** | `11.17.0` (`>= 9.0.0`) | Enabled via `corepack` (`packageManager` in root `package.json`) |
| **Git** | Latest | Clone repository and version control |
| **Supabase** | Hosted project (or local stack) | PostgreSQL (`pgvector`) + Authentication |
| **Redis / Valkey** | Hosted (Render Key Value / Upstash) or local | Optional for local dev (fails open); required for caching/queues |
| **External API Keys** | Gemini / OpenRouter, Resend, YouTube Data API v3 | Server-side env vars validated at API startup |

---

## 2. Clone the Repository

```bash
git clone https://github.com/monishreddy666-web/LUMORA.git
cd LUMORA
```

---

## 3. Enable `pnpm` and Install Dependencies

```bash
corepack enable
corepack prepare pnpm@11.17.0 --activate
pnpm install --frozen-lockfile
```

Installs dependencies across all workspace packages:
- `apps/api` — NestJS backend API & Prisma ORM
- `apps/web` — React 19 / Vite frontend
- `packages/types` — Shared Zod schemas & domain contracts
- `packages/sdk` — Shared typed API client SDK
- `packages/ui` — Shared UI component library & design tokens
- `packages/config` — Shared ESLint / TypeScript configs

---

## 4. Configure Environment Variables

Copy the template at the **repository root** and fill in your credentials (never commit `.env`):

```bash
# macOS / Linux / Git Bash
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Required variable groups in `.env`:

- **Core URLs:** `NODE_ENV`, `API_PORT` (default `3001`), `WEB_URL` (`http://localhost:5173`), `API_URL` (`http://localhost:3001`)
- **Database:** `DATABASE_URL` (pooled port `6543` for runtime), `DIRECT_URL` (direct port `5432` for Prisma CLI migrations)
- **Supabase Auth:** `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`
- **AI Providers:** `AI_PROVIDER` (default `gemini`), `OPENROUTER_API_KEY`, `GEMINI_API_KEY`, `AI_MONTHLY_BUDGET_USD` (default `100`)
- **Redis & Email:** `REDIS_URL`, `RESEND_API_KEY`, `EMAIL_FROM`
- **Content (optional):** `YOUTUBE_API_KEY`
- **Frontend (public browser keys only):** `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

> Never prefix server secrets with `VITE_`. `env.config.ts` refuses to start if a secret key wears a `VITE_` prefix.

---

## 5. Set Up Database & Prisma Client

```bash
# Build shared workspace types first
pnpm --filter @lumora/types build

# Generate Prisma Client
pnpm --filter @lumora/api db:generate

# Apply database migrations (uses DIRECT_URL)
pnpm --filter @lumora/api db:deploy

# (Optional) Seed sample data
pnpm db:seed
```

> **Existing non-empty database (`P3005`):** If your PostgreSQL database already matches `apps/api/prisma/schema.prisma` without `_prisma_migrations` entries, baseline existing migrations once after confirming zero drift with `prisma migrate diff`:
>
> ```bash
> cd apps/api
> prisma migrate resolve --applied <migration_name>
> ```

---

## 6. Build & Run Locally

```bash
# Start API + Web in development mode via Turborepo
pnpm dev
```

Or run each process separately:

```bash
# Terminal 1 — Backend API (http://localhost:3001)
pnpm --filter @lumora/api dev

# Terminal 2 — Background Worker (optional; requires Redis)
pnpm --filter @lumora/api dev:worker

# Terminal 3 — Frontend Web (http://localhost:5173)
pnpm --filter @lumora/web dev
```

Local URLs:

- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:3001/api/v1`
- **Health Checks:** `http://localhost:3001/health` and `http://localhost:3001/health/ready`
- **Swagger Docs (dev only):** `http://localhost:3001/api/docs`

---

## 7. Verify Installation

```bash
pnpm check
```

Runs:
- TypeScript strict typecheck (`turbo run typecheck`)
- ESLint (`turbo run lint`)
- Unit tests (`Vitest`) across `apps/*` and `packages/*`
- Design token compliance (`pnpm ui:tokens`)
- WCAG color contrast validation (`pnpm ui:contrast`)

For the full list of automated test cases, see [`TEST_CASES.md`](../TEST_CASES.md).

---

## 8. Production Deployment (Render — Free Tier)

1. **Supabase (PostgreSQL + Auth):**
   - Set **Authentication → URL Configuration → Site URL** to your production frontend URL.
   - Add `<frontend-url>/**` (and `http://localhost:5173/**` for local dev) under **Redirect URLs**.
2. **Redis / Valkey (`lumora-redis`):**
   - Free Render Key Value instance (`oregon`, `noeviction` for BullMQ compatibility).
   - Connect via internal URL `redis://<instance-id>:6379`.
3. **Backend API (`LUMORA`):**
   - Docker Web Service using `apps/api/Dockerfile` (`CMD ["node", "dist/main.js"]`).
   - Listens on `0.0.0.0:${PORT ?? API_PORT}`; health check path `/health`; readiness probe `/health/ready` (verifies DB, Redis, and Supabase `/auth/v1/health`).
4. **Frontend (`lumora-web`):**
   - Render Static Site publishing `apps/web/dist`.
   - Build command:
     ```bash
     corepack enable && corepack prepare pnpm@11.17.0 --activate && pnpm install --frozen-lockfile --prod=false && pnpm --filter @lumora/types build && pnpm --filter @lumora/sdk build && pnpm --filter @lumora/ui build && pnpm --filter @lumora/web build
     ```
   - Set `NODE_VERSION=22`, `SKIP_INSTALL_DEPS=true`, `VITE_API_URL`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_ANON_KEY`.
   - Add SPA Rewrite rule in **Redirects/Rewrites**: `/*` → `/index.html` (`Rewrite`).

**Live Production URLs:**
- Website: https://lumora-web-xnql.onrender.com
- Backend API: https://lumora-nnjq.onrender.com
- Readiness Check: https://lumora-nnjq.onrender.com/health/ready

# Lumora V2 — Complete Test Cases Inventory

> Auto-extracted directly from the repository test suites (`*.spec.ts`, `*.spec.tsx`, `*.test.ts`). Every test case below corresponds to a real automated test in the codebase.

**Generated:** 2026-12-30  
**Total Test Files:** 73  
**Total Automated Test Cases (`it`/`test` blocks):** 605  
**Test Frameworks:** Vitest (`v3.2.4`), NestJS Testing, React Testing Library, `axe-core`, custom verification scripts  

---

## 1. Summary by Workspace

| Workspace | Test Files | Automated Test Cases | Scope |
|---|---:|---:|---|
| `apps/api` | 59 | 416 | Backend NestJS API (auth, AI, curriculum, content, tutor, knowledge, workspace, analytics, infra, config) |
| `apps/web` | 8 | 65 | Frontend React/Vite app (onboarding, auth, settings, layout, theme, utilities) |
| `packages/ui` | 4 | 96 | Shared UI component library & design-system accessibility/interaction tests |
| `packages/sdk` | 1 | 18 | Shared typed API client SDK tests |
| `packages/types` | 1 | 10 | Shared Zod schemas & domain contract tests |
| **Total** | **73** | **605** | **Full monorepo automated test suite** |

---

## 2. Summary by Module

| Module | Files | Test Cases |
|---|---:|---:|
| `api / ai` | 8 | 26 |
| `api / analytics` | 3 | 14 |
| `api / audit` | 1 | 14 |
| `api / auth` | 6 | 52 |
| `api / common (errors)` | 1 | 14 |
| `api / common (filters)` | 1 | 23 |
| `api / common (guards)` | 2 | 22 |
| `api / common (pipes)` | 1 | 15 |
| `api / config` | 1 | 12 |
| `api / content` | 7 | 40 |
| `api / curriculum` | 9 | 53 |
| `api / health` | 2 | 23 |
| `api / infra (email)` | 1 | 7 |
| `api / infra (prisma)` | 1 | 4 |
| `api / infra (queue)` | 1 | 19 |
| `api / infra (redis)` | 1 | 18 |
| `api / infra (storage)` | 1 | 20 |
| `api / knowledge` | 5 | 13 |
| `api / tutor` | 5 | 10 |
| `api / workers` | 1 | 14 |
| `api / workspace` | 1 | 3 |
| `packages/sdk` | 1 | 18 |
| `packages/types` | 1 | 10 |
| `packages/ui` | 4 | 96 |
| `web / a11y.spec.tsx` | 1 | 11 |
| `web / app` | 1 | 6 |
| `web / auth` | 1 | 10 |
| `web / components` | 1 | 6 |
| `web / curriculum` | 1 | 8 |
| `web / lib` | 1 | 7 |
| `web / onboarding` | 1 | 13 |
| `web / utils` | 1 | 4 |

---

## 3. Additional Verification & Live Smoke Scripts

| ID | Verification Check / Script | Path / Target | Type | Verified Result |
|---|---|---|---|---|
| VS-01 | Live API end-to-end test script | `test-live-api.mjs` | Integration script | N/A |
| VS-02 | AI curriculum generation verification | `apps/api/src/verify-generation.ts` | Integration script | N/A |
| VS-03 | Accessibility audit (axe-core CLI) | `apps/web/scripts/audit-axe-cli.mjs` | A11y audit | Present in repo |
| VS-04 | Design token compliance check | `scripts/check-tokens.mjs` (`pnpm ui:tokens`) | Static check | Passed |
| VS-05 | WCAG color contrast check (42 pairings) | `scripts/check-contrast.mjs` (`pnpm ui:contrast`) | A11y check | Passed (42/42) |
| VS-06 | TypeScript strict typecheck (API & Web) | `tsc --noEmit -p tsconfig.json` | Build/type check | Passed (0 errors) |
| VS-07 | Web production Vite build | `apps/web` `vite build` | Build check | Passed (2,258 modules, 17.84s) |
| VS-08 | Production frontend reachability | `GET https://lumora-web-xnql.onrender.com` | Live smoke test | HTTP 200 (83–133 ms warm CDN) |
| VS-09 | Production API liveness probe | `GET https://lumora-nnjq.onrender.com/health` | Live smoke test | HTTP 200 (`status: ok`) |
| VS-10 | Production API CORS header verification | `Origin: https://lumora-web-xnql.onrender.com` | Security/CORS check | Pass (`Access-Control-Allow-Origin` matches) |
| VS-11 | Production API readiness probe | `GET https://lumora-nnjq.onrender.com/health/ready` | Live smoke test | DB `ok` · Redis `ok` · Supabase probe URL fix pending |
| VS-12 | Prisma schema & migration sync check | `prisma migrate status` / `migrate diff` | DB integrity check | Database schema is up to date (2 migrations baselined, 0 drift) |

---

## 4. Detailed Automated Test Cases

### api / ai (26 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-001 | runs a template through the configured mock provider and records usage | AiService | `apps/api/src/modules/ai/ai.service.spec.ts` |
| TC-002 | serves deterministic calls from cache and still writes a usage trail | AiService | `apps/api/src/modules/ai/ai.service.spec.ts` |
| TC-003 | validates structured output against a schema | AiService | `apps/api/src/modules/ai/ai.service.spec.ts` |
| TC-004 | executes admin testTask endpoint with task routing | AiService | `apps/api/src/modules/ai/ai.service.spec.ts` |
| TC-005 | assembles context prioritizing system prompt and current question | ConversationBudgeterService | `apps/api/src/modules/ai/conversation/conversation-budgeter.service.spec.ts` |
| TC-006 | flags summarizeNeeded when conversation exceeds 20 messages | ConversationBudgeterService | `apps/api/src/modules/ai/conversation/conversation-budgeter.service.spec.ts` |
| TC-007 | truncates safely without cutting mid-sentence | ConversationBudgeterService | `apps/api/src/modules/ai/conversation/conversation-budgeter.service.spec.ts` |
| TC-008 | routes utility tasks to Haiku primary model | ModelRouterService | `apps/api/src/modules/ai/model-router/model-router.service.spec.ts` |
| TC-009 | routes tutor tasks to Sonnet primary model | ModelRouterService | `apps/api/src/modules/ai/model-router/model-router.service.spec.ts` |
| TC-010 | escalates to Opus model when escalate flag is true | ModelRouterService | `apps/api/src/modules/ai/model-router/model-router.service.spec.ts` |
| TC-011 | provides a complete fallback chain for execution | ModelRouterService | `apps/api/src/modules/ai/model-router/model-router.service.spec.ts` |
| TC-012 | resolves a provider by name without importing a vendor SDK at the call site | LlmProviderRegistry | `apps/api/src/modules/ai/providers/provider-registry.service.spec.ts` |
| TC-013 | allows safe input prompts | AiSafetyService | `apps/api/src/modules/ai/safety/ai-safety.service.spec.ts` |
| TC-014 | rejects prompt injection attempts | AiSafetyService | `apps/api/src/modules/ai/safety/ai-safety.service.spec.ts` |
| TC-015 | rejects inputs exceeding 30k token cap | AiSafetyService | `apps/api/src/modules/ai/safety/ai-safety.service.spec.ts` |
| TC-016 | sanitizes leaked API keys from model output | AiSafetyService | `apps/api/src/modules/ai/safety/ai-safety.service.spec.ts` |
| TC-017 | redirects off-topic dangerous requests | AiSafetyService | `apps/api/src/modules/ai/safety/ai-safety.service.spec.ts` |
| TC-018 | wraps context in untrusted markers | AiSafetyService | `apps/api/src/modules/ai/safety/ai-safety.service.spec.ts` |
| TC-019 | renders a versioned template with validated variables | PromptTemplateService | `apps/api/src/modules/ai/templates/prompt-template.service.spec.ts` |
| TC-020 | rejects variables that do not match the template schema | PromptTemplateService | `apps/api/src/modules/ai/templates/prompt-template.service.spec.ts` |
| TC-021 | keeps checked-in templates free of unresolved variables | PromptTemplateService | `apps/api/src/modules/ai/templates/prompt-template.service.spec.ts` |
| TC-022 | catches variables referenced by a template but not declared by its schema | PromptTemplateService | `apps/api/src/modules/ai/templates/prompt-template.service.spec.ts` |
| TC-023 | lists registered tools | ToolRegistryService | `apps/api/src/modules/ai/tools/tool-registry.service.spec.ts` |
| TC-024 | executes a tool with valid arguments and injects trusted ctx.userId | ToolRegistryService | `apps/api/src/modules/ai/tools/tool-registry.service.spec.ts` |
| TC-025 | rejects invalid arguments with ValidationError | ToolRegistryService | `apps/api/src/modules/ai/tools/tool-registry.service.spec.ts` |
| TC-026 | isolates similarity search by tenant and namespace | VectorStoreService | `apps/api/src/modules/ai/vector/vector-store.service.spec.ts` |

### api / analytics (14 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-027 | upserts daily stat for today with study minutes and xp | DailyStatsService › recordActivity | `apps/api/src/modules/analytics/services/daily-stats.service.spec.ts` |
| TC-028 | generates an intensity-scaled calendar array for the requested number of days | DailyStatsService › recordActivity | `apps/api/src/modules/analytics/services/daily-stats.service.spec.ts` |
| TC-029 | accurately calculates streaks and total study hours | DailyStatsService › recordActivity | `apps/api/src/modules/analytics/services/daily-stats.service.spec.ts` |
| TC-030 | computes velocity and realistic completion date from actual pace | PredictionsService › getVelocity & getProjectedCompletion | `apps/api/src/modules/analytics/services/predictions.service.spec.ts` |
| TC-031 | flags HIGH risk if user has been inactive for more than 14 days | PredictionsService › getVelocity & getProjectedCompletion | `apps/api/src/modules/analytics/services/predictions.service.spec.ts` |
| TC-032 | identifies peak performance window from historical session distribution | PredictionsService › getVelocity & getProjectedCompletion | `apps/api/src/modules/analytics/services/predictions.service.spec.ts` |
| TC-033 | calculates 100% score for full evidence with recent practice (MASTERED) | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |
| TC-034 | calculates correct weighted score according to Step 10.1 weights (20/40/25/15) | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |
| TC-035 | decays recency by roughly 2% per week without practice | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |
| TC-036 | returns NOT_STARTED when all metrics are 0 and no practice has occurred | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |
| TC-037 | maps boundaries accurately to proficiency tiers | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |
| TC-038 | creates mastery record and append-only snapshot on new evidence | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |
| TC-039 | TEST E — Slug evidence update: searches by slug without UUID casting error | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |
| TC-040 | TEST F — UUID evidence update: searches by id when input is a valid UUID | SkillMasteryService › computeMastery | `apps/api/src/modules/analytics/services/skill-mastery.service.spec.ts` |

### api / audit (14 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-041 | extracts IP address from request.ip | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-042 | extracts user-agent from the header | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-043 | returns null for ipAddress when request.ip is undefined | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-044 | returns null for userAgent when the header is absent | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-045 | returns null for userAgent when the header is an empty string | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-046 | truncates user-agent to 512 characters | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-047 | writes a row with all provided fields | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-048 | omits optional fields when undefined | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-049 | accepts null userId for actions against deleted accounts | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-050 | resolves successfully even when Prisma throws | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-051 | logs an error when Prisma throws | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-052 | logs the userId in the error message when present | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-053 | logs "unknown" when userId is null and Prisma throws | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |
| TC-054 | includes the action name in the error log | AuditService › actorFrom() | `apps/api/src/modules/audit/audit.service.spec.ts` |

### api / auth (52 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-055 | carries the shared schema where the validation pipe looks for it | UpdateProfileDto | `apps/api/src/modules/auth/auth.contract.spec.ts` |
| TC-056 | resolves a schema with the three fields it is supposed to have | UpdateProfileDto | `apps/api/src/modules/auth/auth.contract.spec.ts` |
| TC-057 | declares exactly the fields the schema parses | UpdateProfileDto | `apps/api/src/modules/auth/auth.contract.spec.ts` |
| TC-058 | returns an existing live user without writing anything | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-059 | reports a soft-deleted user as deleted rather than returning them | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-060 | creates the row with the Supabase id and a settings row | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-061 | refuses an identity with no email instead of inventing one | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-062 | recovers from losing an insert race | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-063 | copies a changed email down from the token and audits it | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-064 | leaves a locally edited name and avatar alone | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-065 | keeps the stored email when the new one collides with another account | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-066 | returns the wire shape and nothing else | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-067 | says so rather than inventing defaults when the settings row is gone | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-068 | writes exactly the three fields the contract allows | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-069 | ignores fields the caller was not invited to set | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-070 | stores a cleared bio as null, not as an empty string | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-071 | audits the logout and revokes every session at Supabase | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-072 | still succeeds when Supabase refuses | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-073 | soft-deletes the row and clears every personal field on it | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-074 | completes the local deletion even when Supabase cannot be reached | AuthService.syncFromToken › the first authenticated request | `apps/api/src/modules/auth/auth.service.spec.ts` |
| TC-075 | rejects `name = 12345` with a 400 that names `name` | acceptance #8 — a bad value returns 400 naming the exact field | `apps/api/src/modules/auth/auth.validation.spec.ts` |
| TC-076 | never reaches the handler | acceptance #8 — a bad value returns 400 naming the exact field | `apps/api/src/modules/auth/auth.validation.spec.ts` |
| TC-077 | names every bad field at once, so a form can show them together | acceptance #8 — a bad value returns 400 naming the exact field | `apps/api/src/modules/auth/auth.validation.spec.ts` |
| TC-078 | carries the request id, in the body and the header | acceptance #8 — a bad value returns 400 naming the exact field | `apps/api/src/modules/auth/auth.validation.spec.ts` |
| TC-079 | shows a summary message that is safe to display verbatim | acceptance #8 — a bad value returns 400 naming the exact field | `apps/api/src/modules/auth/auth.validation.spec.ts` |
| TC-080 | lets a valid body through to the handler | acceptance #8 — a bad value returns 400 naming the exact field | `apps/api/src/modules/auth/auth.validation.spec.ts` |
| TC-081 | allows a route with no @Roles() through for any authenticated user | RolesGuard | `apps/api/src/modules/auth/roles.guard.spec.ts` |
| TC-082 | allows the named role | RolesGuard | `apps/api/src/modules/auth/roles.guard.spec.ts` |
| TC-083 | allows any of several named roles | RolesGuard | `apps/api/src/modules/auth/roles.guard.spec.ts` |
| TC-084 | refuses when no user is attached at all | RolesGuard | `apps/api/src/modules/auth/roles.guard.spec.ts` |
| TC-085* | *(1 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | RolesGuard | `apps/api/src/modules/auth/roles.guard.spec.ts` |
| TC-085 | lets a public route through without looking at the Authorization header | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-086 | refuses a route on the same controller that did not opt out | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-087 | passes the token on, without the scheme | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-088 | attaches the user and the raw token to the request | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-089 | turns a verification failure into a 401, not a 500 | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-090 | lets an unexpected failure escape as itself | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-091 | refuses a genuine token belonging to a deleted account | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-092 | says the same thing however the request failed | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-093* | *(1 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | SupabaseAuthGuard › @Public() | `apps/api/src/modules/auth/supabase-auth.guard.spec.ts` |
| TC-093 | returns the identity a Supabase email signup produces | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-094 | reads the field names an OAuth provider uses instead | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-095 | treats a missing or blank display name as absent, not as an empty string | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-096 | accepts a token with no email — the caller decides what to do about it | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-097 | rejects a token signed with a different secret | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-098 | rejects an expired token and says so | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-099 | rejects a token issued by a different project | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-100 | rejects a token whose audience is not `authenticated` | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-101 | rejects HS512 even though the signature is genuine | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-102 | rejects an unsigned token | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-103 | rejects a well-signed token whose subject is not a user id | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-104 | rejects a string that is not a token at all | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-105 | verifies the same tokens | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |
| TC-106 | verifies a valid ES256 token signed by the project JWKS key | SupabaseTokenService › a token we should accept | `apps/api/src/modules/auth/supabase-token.service.spec.ts` |

### api / common (errors) (14 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-107 | exposes the four fields the filter reads | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-108 | uses the user message as the Error's own message | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-109 | leaves details undefined when none was given | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-110 | is a real Error, so a stack survives to the log | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-111 | reports the subclass name, not "Error" | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-112 | separates a rate limit from an exhausted AI budget, despite both being 429s | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-113 | says the same thing regardless of why the session failed | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-114 | has no way to attach a reason that could reach the caller | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-115 | names the kind of thing that was missing | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-116 | carries the field map as a typed field, not a hand-built response body | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-117 | defaults to the summary the SDK falls back to | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-118 | accepts an overriding summary | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-119 | puts the vendor and the cause in details, for the log | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-120 | never puts the underlying error text in the user message | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |
| TC-121* | *(1 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | AppError › the subclass code and status pairings | `apps/api/src/common/errors/app-error.spec.ts` |

### api / common (filters) (23 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-121 | wraps a 4xx in the Part 4.2 envelope | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-122 | omits `details` entirely when the thrower supplied none | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-123 | forwards `details` when the thrower supplied some | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-124 | keeps the code it declared, rather than one derived from its status | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-125 | publishes its user message verbatim for a 4xx | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-126 | forwards its details for a 4xx | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-127 | is stripped to a generic 5xx when its status is a server error | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-128 | is published under `fields`, where the SDK reads it | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-129 | is absent when the thrower supplied none | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-130 | is not forwarded from a 5xx | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-131 | is UNAUTHENTICATED for the error the guards throw | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-132 | is UNAUTHENTICATED even for Nest's own 401 | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-133 | collapses an unmapped 4xx onto VALIDATION_FAILED | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-134 | replaces the message so nothing internal reaches the browser | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-135 | ignores a code the exception tried to name for itself | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-136 | logs the stack rather than returning it | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-137 | still answers when something that is not an Error is thrown | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-138 | reports a 5xx, with the request id the response carries | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-139 | does not report a 4xx | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-140 | reports the original exception, not the sanitised envelope | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-141 | still returns the envelope when the reporter throws | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-142 | formats a 5xx normally when no reporter was given | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-143 | says `unknown` rather than failing when no request id was attached | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |
| TC-144* | *(4 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | HttpExceptionFilter › an AppError | `apps/api/src/common/filters/http-exception.filter.spec.ts` |

### api / common (guards) (22 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-144 | skips rate limiting for queue job contexts | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-145 | skips rate limiting entirely | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-146 | uses anonymous tier + client IP when no user is attached | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-147 | uses authenticated tier + user id when a user is present | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-148 | @RateLimit("ai") uses AI tier + user id | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-149 | @RateLimit("ai") falls back to IP when no user is present | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-150 | @RateLimit("auth") always uses IP, even when authenticated | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-151 | @RateLimit("upload") uses upload tier + user id | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-152 | @RateLimit("upload") falls back to IP when no user is present | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-153 | returns true | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-154 | throws RateLimitError | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-155 | sets the Retry-After header before throwing | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-156 | does not set Retry-After when retryAfterSeconds is null (fail-open path) | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-157 | throws with the standard 429 code | RateLimitGuard › non-HTTP contexts | `apps/api/src/common/guards/rate-limit.guard.spec.ts` |
| TC-158 | allows requests up to exactly the limit | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |
| TC-159 | blocks the request that exceeds the limit | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |
| TC-160 | returns a positive retryAfterSeconds when blocked | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |
| TC-161 | falls back to windowSeconds when ttl() returns null (race) | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |
| TC-162 | counts different identifiers independently | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |
| TC-163 | counts different tiers independently | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |
| TC-164 | fails open when increment() returns null | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |
| TC-165 | logs a warning on the fail-open path | check() — within limit › check() — at and over limit | `apps/api/src/common/guards/rate-limit.service.spec.ts` |

### api / common (pipes) (15 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-166 | passes a plain class through untouched | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-167 | passes a primitive metatype through untouched | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-168 | returns Zod's parsed output, not the input | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-169 | drops keys the schema does not declare | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-170 | throws a 400 whose code is the one the browser switches on | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-171 | names the exact field that was wrong | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-172 | names every wrong field at once, not just the first | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-173 | keys a nested field by its path | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-174 | keys an array element by its index | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-175 | reports one message per field | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-176 | keys a body that is not an object at all under a root key | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-177 | carries a summary message that is safe to show verbatim | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-178 | lets a crash inside the schema itself escape as a crash | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-179 | is empty for no issues, rather than throwing | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-180 | keeps the first message for a field and ignores later ones | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |
| TC-181* | *(1 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | ZodValidationPipe › when the metatype carries no schema | `apps/api/src/common/pipes/zod-validation.pipe.spec.ts` |

### api / config (12 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-181 | accepts a complete environment | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-182 | applies defaults for variables that have one | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-183 | coerces numeric variables out of their string form | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-184 | refuses a missing OPENROUTER_API_KEY and names it | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-185 | names every problem at once rather than one per restart | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-186 | rejects a variable that is present but empty | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-187 | rejects a database URL that is not a postgres connection string | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-188 | rejects a port that is not a port | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-189 | catches the anon key pasted into the service-role slot | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-190 | refuses to start when a secret has been given a VITE_ twin | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-191 | leaves later slices’ variables optional | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-192 | tells the reader where to get the values | parseEnv | `apps/api/src/config/env.config.spec.ts` |
| TC-193* | *(1 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | parseEnv | `apps/api/src/config/env.config.spec.ts` |

### api / content (40 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-193 | selects single candidate immediately with high confidence | AiTranscriptRankerService | `apps/api/src/modules/content/ranking/ai-transcript-ranker.service.spec.ts` |
| TC-194 | falls back to deterministic ranking when LLM is unavailable | AiTranscriptRankerService | `apps/api/src/modules/content/ranking/ai-transcript-ranker.service.spec.ts` |
| TC-195 | uses LLM when provider is available and returns structured winner | AiTranscriptRankerService | `apps/api/src/modules/content/ranking/ai-transcript-ranker.service.spec.ts` |
| TC-196 | calculates domain volatility half-life correctly | ResourceRankingService | `apps/api/src/modules/content/ranking/resource-ranking.service.spec.ts` |
| TC-197 | ranks candidate resources giving higher score to authorized channels and transcript availability | ResourceRankingService | `apps/api/src/modules/content/ranking/resource-ranking.service.spec.ts` |
| TC-198 | selects best candidate and persists score and readable reason | ResourceRankingService | `apps/api/src/modules/content/ranking/resource-ranking.service.spec.ts` |
| TC-199 | extracts structured learning intent from natural language prompt | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-200 | extracts language preference and difficulty if specified | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-201 | scores high relevance for core focus tutorial and penalizes passing mentions | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-202 | accurately identifies covered and missing concepts | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-203 | prefers beginner tutorial for beginner learner over advanced tutorial | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-204 | prefers a video matching current curriculum stage over future advanced module | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-205 | penalizes both overly rushed 2-minute clips and bloated 4-hour recordings for a 30m lesson | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-206 | applies steeper age decay to fast-moving ecosystems (React/AI) than stable fundamentals (SQL) | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-207 | marks and heavily downranks already watched/completed videos | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-208 | ranks best educational match at top and produces clear explainable justification | VideoSelectionAnalysisService › 1. Intent Extraction | `apps/api/src/modules/content/ranking/video-selection-analysis.service.spec.ts` |
| TC-209 | should dynamically retrieve and adaptively rank videos for: "${testCase.goal}" without code changes | Generic Domain-Agnostic Video Retrieval Engine › Acceptance Test 1: Unseen Arbitrary Real-World Goals | `apps/api/src/modules/content/retrieval/generic-video-retrieval.spec.ts` |
| TC-210 | should automatically change queries, candidate pool, and transcript relevance when goal changes | Generic Domain-Agnostic Video Retrieval Engine › Acceptance Test 1: Unseen Arbitrary Real-World Goals | `apps/api/src/modules/content/retrieval/generic-video-retrieval.spec.ts` |
| TC-211 | should adjust ranking, difficulty fit, and prerequisite fit when learner profile differs | Generic Domain-Agnostic Video Retrieval Engine › Acceptance Test 1: Unseen Arbitrary Real-World Goals | `apps/api/src/modules/content/retrieval/generic-video-retrieval.spec.ts` |
| TC-212 | should produce different query plans and prioritize practical vs conceptual videos | Generic Domain-Agnostic Video Retrieval Engine › Acceptance Test 1: Unseen Arbitrary Real-World Goals | `apps/api/src/modules/content/retrieval/generic-video-retrieval.spec.ts` |
| TC-213 | should generate a comparative report proving improvements in relevance, coverage, and learner fit | Generic Domain-Agnostic Video Retrieval Engine › Acceptance Test 1: Unseen Arbitrary Real-World Goals | `apps/api/src/modules/content/retrieval/generic-video-retrieval.spec.ts` |
| TC-214 | should filter out domain-mismatched, unavailable, duplicate, or irrelevant videos | Generic Domain-Agnostic Video Retrieval Engine › Acceptance Test 1: Unseen Arbitrary Real-World Goals | `apps/api/src/modules/content/retrieval/generic-video-retrieval.spec.ts` |
| TC-215 | strips filler noise, subscribe plugs, and music markers | TranscriptCompressorService | `apps/api/src/modules/content/transcript/transcript-compressor.service.spec.ts` |
| TC-216 | condenses a long transcript down within word limits | TranscriptCompressorService | `apps/api/src/modules/content/transcript/transcript-compressor.service.spec.ts` |
| TC-217 | handles empty segments safely without crashing | TranscriptCompressorService | `apps/api/src/modules/content/transcript/transcript-compressor.service.spec.ts` |
| TC-218 | returns real transcript text with status AVAILABLE | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-219 | returns UNAVAILABLE with empty text — no synthetic text generated | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-220 | returns UNAVAILABLE for "transcript is disabled" error | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-221 | handles network failure safely — no crash, no synthetic text | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-222 | handles missing resource gracefully | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-223 | returns cached transcript without calling YouTube API | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-224 | returns UNAVAILABLE for synthetic ID: ${id} | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-225 | NEVER generates "Welcome to this tutorial..." text | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-226 | NEVER generates "First, let us examine the core concept" text | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-227 | NEVER generates "step 1 is to observe the baseline parameters" text | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-228 | fullText is always empty string (not null/undefined) when unavailable | TranscriptService › TEST 1: Real transcript from YouTube | `apps/api/src/modules/content/transcript/transcript.service.spec.ts` |
| TC-229 | searches YouTube videos, caches search in Redis for 7 days, and saves to DB | YouTubeService | `apps/api/src/modules/content/youtube/youtube.service.spec.ts` |
| TC-230 | returns cached search results from Redis without consuming quota | YouTubeService | `apps/api/src/modules/content/youtube/youtube.service.spec.ts` |
| TC-231 | monitors daily quota and switches to cache mode at 80% threshold | YouTubeService | `apps/api/src/modules/content/youtube/youtube.service.spec.ts` |
| TC-232 | fetches and maps real YouTube API video metadata correctly | YouTubeService | `apps/api/src/modules/content/youtube/youtube.service.spec.ts` |

### api / curriculum (53 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-233 | generates questions organized from Foundation -> Intermediate -> Advanced | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-234 | attaches rich metadata to every diagnostic question | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-235 | generates domain-specific questions for diverse learning goals | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-236 | marks tested skills as WEAK, none MASTERED, breakpoint at FOUNDATION, and preserves prerequisites | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-237 | sets breakpoint to INTERMEDIATE and recommends intermediate starting point | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-238 | sets breakpoint to ADVANCED and recommends advanced starting point without skipping gaps | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-239 | marks all assessed skills MASTERED while keeping untested skills UNKNOWN | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-240 | calculates coverage strictly as tested / total skills, never extrapolating 100% score to 100% coverage | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-241 | estimates conceptual, practical, and problem-solving dimensions based on question type | DiagnosticAssessmentService - Knowledge Estimation Assessment › 1. Progressive Multi-Tier Question Generation | `apps/api/src/modules/curriculum/roadmaps/diagnostic-assessment.spec.ts` |
| TC-242 | guarantees strictly distinct video URLs across all modules in a roadmap with zero repetition | Multi-Phase Distinctness & Quality Specifications | `apps/api/src/modules/curriculum/roadmaps/multi-phase-distinctness.spec.ts` |
| TC-243 | enforces all instructional videos are strictly >= 20 minutes (1200 seconds) | Multi-Phase Distinctness & Quality Specifications | `apps/api/src/modules/curriculum/roadmaps/multi-phase-distinctness.spec.ts` |
| TC-244 | guarantees unique videos across SQL modules | Multi-Phase Distinctness & Quality Specifications | `apps/api/src/modules/curriculum/roadmaps/multi-phase-distinctness.spec.ts` |
| TC-245 | A & B — conceptualUnderstanding and practicalAbility reach SkillGapItem | Multi-Dimensional Learner Model Personalization Tests › Section 8 — Three Learner Scenarios for "Learn Python for software development" | `apps/api/src/modules/curriculum/roadmaps/multidimensional-personalization.spec.ts` |
| TC-246 | C — strugglesWith reaches planner context and system prompt | Multi-Dimensional Learner Model Personalization Tests › Section 8 — Three Learner Scenarios for "Learn Python for software development" | `apps/api/src/modules/curriculum/roadmaps/multidimensional-personalization.spec.ts` |
| TC-247 | D — globalMisconceptions reaches LLM prompt when present, and is omitted when empty | Multi-Dimensional Learner Model Personalization Tests › Section 8 — Three Learner Scenarios for "Learn Python for software development" | `apps/api/src/modules/curriculum/roadmaps/multidimensional-personalization.spec.ts` |
| TC-248 | E — decay warning appears only when decayDays >= 14, and is omitted when < 14 | Multi-Dimensional Learner Model Personalization Tests › Section 8 — Three Learner Scenarios for "Learn Python for software development" | `apps/api/src/modules/curriculum/roadmaps/multidimensional-personalization.spec.ts` |
| TC-249 | F — null dimensions and empty arrays are omitted safely without cluttering prompt | Multi-Dimensional Learner Model Personalization Tests › Section 8 — Three Learner Scenarios for "Learn Python for software development" | `apps/api/src/modules/curriculum/roadmaps/multidimensional-personalization.spec.ts` |
| TC-250 | G — existing MASTERED/DEVELOPING/WEAK/MISSING categorization behavior remains completely unchanged | Multi-Dimensional Learner Model Personalization Tests › Section 8 — Three Learner Scenarios for "Learn Python for software development" | `apps/api/src/modules/curriculum/roadmaps/multidimensional-personalization.spec.ts` |
| TC-251 | Scenario Comparison: Learner A, Learner B, Learner C receive distinct planner inputs | Multi-Dimensional Learner Model Personalization Tests › Section 8 — Three Learner Scenarios for "Learn Python for software development" | `apps/api/src/modules/curriculum/roadmaps/multidimensional-personalization.spec.ts` |
| TC-252 | A. Small goal produces appropriate compact granularity (~3-5 modules) | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-253 | B. Medium goal produces medium granularity (~6-10 modules) | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-254 | C. Large 12-week / 120-hour goal produces rich granular curriculum (10-14 modules) | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-255 | D & E & F & G. Different learners receive fundamentally distinct roadmaps | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-256 | K & L. Enforces topological prerequisite order and detects/repairs ordering inversions | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-257 | M. Detects and merges duplicate or near-duplicate module titles | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-258 | N. Under-granularity detection flags suspicious compression and rebuilds deeply decomposed plan | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-259 | O & P & Q. Strictly contains hour budget, paces weeks realistically, and guarantees completion criteria | Dynamic Granularity & Skill Decomposition › Learner Knowledge Model & Personalization Differencing | `apps/api/src/modules/curriculum/roadmaps/personalized-roadmap.spec.ts` |
| TC-260 | 1. Correctly classifies and analyzes domain for all 7 required goals | Domain-Agnostic Personalized Roadmap Generation Pipeline | `apps/api/src/modules/curriculum/roadmaps/roadmap-domain-distinctness.spec.ts` |
| TC-261 | 2. Dynamically generates domain-specific DAG graphs without generic software templates | Domain-Agnostic Personalized Roadmap Generation Pipeline | `apps/api/src/modules/curriculum/roadmaps/roadmap-domain-distinctness.spec.ts` |
| TC-262 | 3. Automatic Same-Roadmap Detection: Different goals have 0% slug overlap and distinct phases | Domain-Agnostic Personalized Roadmap Generation Pipeline | `apps/api/src/modules/curriculum/roadmaps/roadmap-domain-distinctness.spec.ts` |
| TC-263 | 4. Critical Test: SQL vs Neural Networks produce completely distinct structures | Domain-Agnostic Personalized Roadmap Generation Pipeline | `apps/api/src/modules/curriculum/roadmaps/roadmap-domain-distinctness.spec.ts` |
| TC-264 | 5. Second Critical Test: Java vs Photography produce completely distinct phase frameworks | Domain-Agnostic Personalized Roadmap Generation Pipeline | `apps/api/src/modules/curriculum/roadmaps/roadmap-domain-distinctness.spec.ts` |
| TC-265 | 6. Unseen / novel goals dynamically synthesize domain-appropriate graphs without hardcoded title branches | Domain-Agnostic Personalized Roadmap Generation Pipeline | `apps/api/src/modules/curriculum/roadmaps/roadmap-domain-distinctness.spec.ts` |
| TC-266 | 7. Learner Personalization: Two learners with different states on the same goal receive different roadmaps | Domain-Agnostic Personalized Roadmap Generation Pipeline | `apps/api/src/modules/curriculum/roadmaps/roadmap-domain-distinctness.spec.ts` |
| TC-267 | preserves completed items and cascades unlock state when AI model replaces fallback modules | Roadmap Refinement & Safe Atomic Replacement | `apps/api/src/modules/curriculum/roadmaps/roadmap-refinement.spec.ts` |
| TC-268 | triggerManualRefine schedules background refinement if roadmap is currently fallback | Roadmap Refinement & Safe Atomic Replacement | `apps/api/src/modules/curriculum/roadmaps/roadmap-refinement.spec.ts` |
| TC-269 | triggerManualRefine returns ALREADY_AI_GENERATED if roadmap is already upgraded | Roadmap Refinement & Safe Atomic Replacement | `apps/api/src/modules/curriculum/roadmaps/roadmap-refinement.spec.ts` |
| TC-270 | triggerManualRefine rejects a roadmap owned by another user | Roadmap Refinement & Safe Atomic Replacement | `apps/api/src/modules/curriculum/roadmaps/roadmap-refinement.spec.ts` |
| TC-271 | TEST A — Completely new learner: mastery=0, state=UNKNOWN, evidenceCount=0 -> category=MISSING, isRemediation=false | SkillGapAnalyzerService — Regression Tests (FIX 1: UNKNOWN MUST NOT BECOME WEAK) | `apps/api/src/modules/curriculum/roadmaps/skill-gap-analyzer.spec.ts` |
| TC-272 | TEST B — Weak learner: mastery=0.25, state=DEVELOPING, evidenceCount>0, failed attempts>0 -> category=WEAK, isRemediation=true | SkillGapAnalyzerService — Regression Tests (FIX 1: UNKNOWN MUST NOT BECOME WEAK) | `apps/api/src/modules/curriculum/roadmaps/skill-gap-analyzer.spec.ts` |
| TC-273 | TEST C — Developing learner: mastery=0.65, state=DEVELOPING, evidenceCount>0 -> category=DEVELOPING | SkillGapAnalyzerService — Regression Tests (FIX 1: UNKNOWN MUST NOT BECOME WEAK) | `apps/api/src/modules/curriculum/roadmaps/skill-gap-analyzer.spec.ts` |
| TC-274 | TEST D — Mastered learner: mastery>=0.80 (0.85), state=PROFICIENT, evidenceCount>0 -> category=MASTERED, isSkipped=true | SkillGapAnalyzerService — Regression Tests (FIX 1: UNKNOWN MUST NOT BECOME WEAK) | `apps/api/src/modules/curriculum/roadmaps/skill-gap-analyzer.spec.ts` |
| TC-275 | Empty learner with multiple untouched skills all become MISSING and foundational/medium | SkillGapAnalyzerService — Regression Tests (FIX 1: UNKNOWN MUST NOT BECOME WEAK) | `apps/api/src/modules/curriculum/roadmaps/skill-gap-analyzer.spec.ts` |
| TC-276 | validates a correct linear DAG (A -> B -> C) | DagValidatorService | `apps/api/src/modules/curriculum/skills/dag-validator.service.spec.ts` |
| TC-277 | validates a multiple-prerequisite DAG (Linear Algebra + Python -> ML -> Deep Learning) | DagValidatorService | `apps/api/src/modules/curriculum/skills/dag-validator.service.spec.ts` |
| TC-278 | detects a 3-node cycle (A -> B -> C -> A) | DagValidatorService | `apps/api/src/modules/curriculum/skills/dag-validator.service.spec.ts` |
| TC-279 | rejects self-dependencies (A -> A) | DagValidatorService | `apps/api/src/modules/curriculum/skills/dag-validator.service.spec.ts` |
| TC-280 | verifies COMPREHENSIVE_KNOWLEDGE_GRAPH_SEEDS is completely acyclic and valid | DagValidatorService | `apps/api/src/modules/curriculum/skills/dag-validator.service.spec.ts` |
| TC-281 | verifies that the seed prerequisite graph is strictly acyclic | SkillGraphService | `apps/api/src/modules/curriculum/skills/skill-graph.service.spec.ts` |
| TC-282 | performs topological sort ensuring all prerequisites come before dependents | SkillGraphService | `apps/api/src/modules/curriculum/skills/skill-graph.service.spec.ts` |
| TC-283 | returns ready skills for a learner given mastered skills | SkillGraphService | `apps/api/src/modules/curriculum/skills/skill-graph.service.spec.ts` |
| TC-284 | computes shortest path to target skill | SkillGraphService | `apps/api/src/modules/curriculum/skills/skill-graph.service.spec.ts` |
| TC-285 | fails cycle check if a circular dependency is introduced | SkillGraphService | `apps/api/src/modules/curriculum/skills/skill-graph.service.spec.ts` |

### api / health (23 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-286 | resolves its injected service | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-287 | reports the process as alive in the success envelope | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-288 | reports a non-negative uptime | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-289 | returns liveness status ok | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-290 | returns the readiness report in data | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-291 | does not touch res.status when all checks pass | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-292 | calls res.status(503) when any dependency is down | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-293 | still returns the degraded report body alongside the 503 | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-294 | returns queue depths in the report | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-295 | includes the readiness checks | HealthController › DI canary — Test.createTestingModule | `apps/api/src/modules/health/health.controller.spec.ts` |
| TC-296 | returns status ok | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-297 | returns a non-negative uptimeSeconds | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-298 | reports ok when all checks pass | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-299 | reports degraded when the database is down | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-300 | reports degraded when Redis is unreachable | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-301 | reports degraded when the Supabase health endpoint returns non-2xx | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-302 | reports degraded when the Supabase fetch throws | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-303 | includes a numeric latencyMs for each check | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-304 | hits the correct Supabase health URL | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-305 | includes all five queue names | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-306 | propagates depth numbers from QueueService | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-307 | includes the readiness checks | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |
| TC-308 | propagates degraded status from readiness | HealthService › liveness() | `apps/api/src/modules/health/health.service.spec.ts` |

### api / infra (email) (7 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-309 | rejects a relative url, which resolves against nothing in an inbox | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |
| TC-310 | names the offending field so a failed job says which value was wrong | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |
| TC-311 | appears in the weekly report | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |
| TC-312 | surfaces a rejected call as a 502 | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |
| TC-313 | treats an error in the response body as a failure, not a success | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |
| TC-314 | does not log the recipient, which is personal data | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |
| TC-315 | does not leak the api key in the user-facing message | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |
| TC-316* | *(6 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | EmailService › every template | `apps/api/src/infra/email/email.service.spec.ts` |

### api / infra (prisma) (4 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-316 | Role is the same set of values as the wire Role | the generated enums match the shared wire types › AuditAction | `apps/api/src/infra/prisma/schema-contract.spec.ts` |
| TC-317 | Theme is the same set of values as ThemePreference | the generated enums match the shared wire types › AuditAction | `apps/api/src/infra/prisma/schema-contract.spec.ts` |
| TC-318 | Density is the same set of values as the wire Density | the generated enums match the shared wire types › AuditAction | `apps/api/src/infra/prisma/schema-contract.spec.ts` |
| TC-319 | covers exactly the actions Step 3.12 requires auditing | the generated enums match the shared wire types › AuditAction | `apps/api/src/infra/prisma/schema-contract.spec.ts` |

### api / infra (queue) (19 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-320 | enqueues a valid payload on the named queue | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-321 | applies the shared retry and retention defaults to every job | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-322 | reuses one Queue instance per name rather than opening a connection per job | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-323 | does not construct a queue that is never used | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-324 | registers an error listener, without which a reconnect failure kills the process | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-325 | passes a jobId through, because that is the idempotency key | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-326 | omits absent options rather than sending undefined, which BullMQ reads as a value | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-327 | translates delayMs to BullMQ’s delay | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-328 | rejects a payload missing a required field | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-329 | rejects an id that is not a uuid | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-330 | rejects an unknown email template | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-331 | does not reach the queue at all when the payload is invalid | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-332 | fills a defaulted field so the worker never sees it absent | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-333 | throws rather than silently dropping the job | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-334 | logs the loss even though it also throws, so a catching caller cannot erase it | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-335 | reports zero depth instead of failing a health check | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-336 | reports waiting, delayed and failed counts | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-337 | closes every open queue, without which the process never exits | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |
| TC-338 | does not reject when a close fails, because shutdown has nothing left to retry with | QueueService › options | `apps/api/src/infra/queue/queue.service.spec.ts` |

### api / infra (redis) (18 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-339 | round-trips a value through JSON | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-340 | reports a miss as undefined rather than null | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-341 | passes the TTL through to the store | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-342 | refuses to store undefined | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-343 | stores null, and reads it back as null rather than as a miss | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-344 | reports a miss instead of throwing | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-345 | deletes the entry so the next reader does not pay for it again | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-346 | removes a key | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-347 | does nothing, rather than deleting everything, when given no keys | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-348 | removes every key matching a pattern | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-349 | calls the origin on a miss and caches the result | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-350 | makes one origin call when several callers miss simultaneously | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-351 | does not cache a failure, and lets the next caller retry | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-352 | propagates the origin failure rather than swallowing it | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-353 | reports a miss instead of throwing | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-354 | drops a write instead of throwing | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-355 | still answers from the origin, so the endpoint gets slower rather than failing | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |
| TC-356 | stops deduplicating, but never stops answering | get and set › when the stored value is not parseable | `apps/api/src/infra/redis/cache.service.spec.ts` |

### api / infra (storage) (20 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-357 | namespaces the object under the user id | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-358 | keeps the extension, because content type is read from it | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-359 | never produces the same path twice | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-360 | rejects an extension that is not on the allowlist | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-361 | rejects a file with no extension at all | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-362 | rejects an SVG avatar | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-363 | names the allowed extensions in the field message, so a form can say what to do | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-364 | applies a different allowlist per bucket | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-365 | returns an absolute URL and the path to persist | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-366 | authenticates with the service-role key | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-367 | fails loudly when the response carries no url | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-368 | asks for the default TTL when none is given | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-369 | resolves the signed path against the storage origin | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-370 | needs no round trip, because a public bucket has nothing to sign | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-371 | encodes each segment without destroying the separators | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-372 | makes no request at all for an empty list | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-373 | sends the paths as prefixes | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-374 | raises an ExternalServiceError whose user message names no detail | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-375 | does not leak the service-role key into the user message | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-376 | turns a network failure into the same 502 rather than an unhandled rejection | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |
| TC-377* | *(1 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | objectPathFor › StorageService | `apps/api/src/infra/storage/storage.service.spec.ts` |

### api / knowledge (13 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-377 | should generate chunks from transcript segments with startSec and endSec | ChunkingService | `apps/api/src/modules/knowledge/chunking/chunking.service.spec.ts` |
| TC-378 | should discard chunks under 50 tokens | ChunkingService | `apps/api/src/modules/knowledge/chunking/chunking.service.spec.ts` |
| TC-379 | should chunk plain text along sentence boundaries | ChunkingService | `apps/api/src/modules/knowledge/chunking/chunking.service.spec.ts` |
| TC-380 | should parse valid citations [1] and [2] correctly | CitationService | `apps/api/src/modules/knowledge/citations/citation.service.spec.ts` |
| TC-381 | should strip hallucinated citations like [4] when only 1 block was provided | CitationService | `apps/api/src/modules/knowledge/citations/citation.service.spec.ts` |
| TC-382 | should format seconds into M:SS correctly | ContextBuilderService | `apps/api/src/modules/knowledge/context/context-builder.service.spec.ts` |
| TC-383 | should assemble numbered context blocks [1], [2] and include user memories | ContextBuilderService | `apps/api/src/modules/knowledge/context/context-builder.service.spec.ts` |
| TC-384 | should generate 1536-dimensional mock vector | EmbeddingsService | `apps/api/src/modules/knowledge/embeddings/embeddings.service.spec.ts` |
| TC-385 | should throw BadRequestException if tokens exceed cost guard limit without admin override | EmbeddingsService | `apps/api/src/modules/knowledge/embeddings/embeddings.service.spec.ts` |
| TC-386 | should process chunks and skip existing content hashes (idempotency) | EmbeddingsService | `apps/api/src/modules/knowledge/embeddings/embeddings.service.spec.ts` |
| TC-387 | should calculate RRF scores combining vector and keyword rankings | HybridSearchService | `apps/api/src/modules/knowledge/search/hybrid-search.service.spec.ts` |
| TC-388 | should return relevant hybrid search results | HybridSearchService | `apps/api/src/modules/knowledge/search/hybrid-search.service.spec.ts` |
| TC-389 | should return empty array when query is empty or no matches exist | HybridSearchService | `apps/api/src/modules/knowledge/search/hybrid-search.service.spec.ts` |

### api / tutor (10 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-390 | should return graduated hint level 1 on first request and not jump to full solution | ExerciseService | `apps/api/src/modules/tutor/exercises/exercise.service.spec.ts` |
| TC-391 | should return due flashcards for user | FlashcardService | `apps/api/src/modules/tutor/flashcards/flashcard.service.spec.ts` |
| TC-392 | should update interval and easeFactor according to FSRS rating | FlashcardService | `apps/api/src/modules/tutor/flashcards/flashcard.service.spec.ts` |
| TC-393 | should record a new learning memory for user | MemoryExtractorService | `apps/api/src/modules/tutor/memory/memory-extractor.service.spec.ts` |
| TC-394 | should list user memories for Settings UI | MemoryExtractorService | `apps/api/src/modules/tutor/memory/memory-extractor.service.spec.ts` |
| TC-395 | should generate transcript-grounded quiz for resource | QuizService | `apps/api/src/modules/tutor/quiz/quiz.service.spec.ts` |
| TC-396 | should grade quiz submission and return option explanations | QuizService | `apps/api/src/modules/tutor/quiz/quiz.service.spec.ts` |
| TC-397 | should process tutor chat query and return citation-validated reply | TutorService | `apps/api/src/modules/tutor/tutor.service.spec.ts` |
| TC-398 | should reject prompt injection attempts | TutorService | `apps/api/src/modules/tutor/tutor.service.spec.ts` |
| TC-399 | should politely redirect off-topic requests | TutorService | `apps/api/src/modules/tutor/tutor.service.spec.ts` |

### api / workers (14 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-400 | spawns exactly one Worker per queue (5 total) | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-401 | passes connection options from the factory to each worker | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-402 | attaches an error listener to every spawned worker | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-403 | logs that all workers are running | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-404 | logs the error message without rethrowing | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-405 | logs a "starting" line with job id and attempt number | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-406 | logs a "finished" line after successful processing | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-407 | logs attempt+1 (not raw attemptsMade) | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-408 | uses "?" when job.id is undefined | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-409 | resolves without throwing for a successful stub job | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-410 | validates AI embedding job payloads before work starts | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-411 | closes every spawned worker | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-412 | logs that all workers are stopped | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |
| TC-413 | resolves even when no workers have been started | WorkerRunner › start() | `apps/api/src/workers/worker-runner.spec.ts` |

### api / workspace (3 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-414 | creates a note with default folder | NotesService | `apps/api/src/modules/workspace/notes/notes.service.spec.ts` |
| TC-415 | lists notes filtered by query | NotesService | `apps/api/src/modules/workspace/notes/notes.service.spec.ts` |
| TC-416 | generates AI summarize action without overwriting original content | NotesService | `apps/api/src/modules/workspace/notes/notes.service.spec.ts` |

### packages/sdk (18 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-417 | unwraps { data } and returns the payload directly | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-418 | keeps meta when the caller asks for the envelope | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-419 | throws a typed ApiError carrying code, message and field errors | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-420 | never leaks a raw status code into the user-facing message | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-421 | returns undefined for a 204 without trying to parse a body | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-422 | attaches the bearer token | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-423 | omits the token for anonymous requests | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-424 | refreshes once on 401 and retries the original request | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-425 | signs the user out only after the refresh itself fails | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-426 | does not retry a second time when the refreshed token is also rejected | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-427 | collapses concurrent 401s into a single refresh | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-428 | retries a GET on 5xx up to three attempts | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-429 | gives up after three attempts | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-430 | never retries a mutation — a POST must not fire twice | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-431 | maps a network failure to a friendly NETWORK error | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-432 | does not retry a 404 | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-433 | joins the base url and path without doubling slashes | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |
| TC-434 | serialises the query string and drops undefined values | ApiClient — envelope › ApiClient — auth | `packages/sdk/src/client.spec.ts` |

### packages/types (10 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-435 | accepts a filled-in profile | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-436 | strips fields that are not part of the contract | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-437 | trims surrounding whitespace | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-438 | refuses a name longer than 80 characters | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-439 | requires a name at all | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-440 | refuses a name that is a number, and says which field | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-441 | is optional | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-442 | accepts an empty string, which the service reads as "cleared" | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-443 | refuses a bio longer than 500 characters | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-444 | explains what a time zone should look like | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |
| TC-445* | *(3 parameterized `it.each`/`test.each` block(s) — expand additional runtime cases)* | updateProfileSchema › name | `packages/types/src/user.schema.spec.ts` |

### packages/ui (96 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-445 | defaults to system mode | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-446 | applies data-theme to <html> when the mode changes | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-447 | persists the choice to localStorage | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-448 | restores the stored choice on mount | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-449 | throws when useTheme is used outside the provider | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-450 | exports a pre-paint init script that sets data-theme | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-451 | has exactly six rungs at levels 0-5 | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-452 | content surfaces are solid, never glass (Law 1) | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-453 | nestedRadius follows outer minus padding and never goes negative | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-454 | all durations are within the 80-320ms premium band | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-455 | stagger caps at STAGGER_MAX_ITEMS | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-456 | every value sits on the 4px grid | ThemeProvider › elevation ladder | `packages/ui/src/components/foundation.spec.tsx` |
| TC-457 | renders every variant and size | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-458 | fires onClick, defaults to type=button | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-459 | loading state disables the button and announces busy | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-460 | is keyboard-typable and forwards its ref | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-461 | error state sets aria-invalid | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-462 | renders prefix and suffix | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-463 | shows a live character counter | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-464 | renders options and changes value | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-465 | renders grouped options | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-466 | checkbox toggles via label click and supports indeterminate | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-467 | radios in a group are mutually exclusive | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-468 | switch has role=switch and toggles | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-469 | disabled controls carry native disabled semantics | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-470 | wires label, helper, and control together | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-471 | error replaces helper, marks control invalid, announces via alert | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-472 | Label shows the required marker | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-473 | renders variants with dot and pill modifiers | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-474 | falls back to initials when the image fails | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-475 | renders initials directly without src, and groups stack | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-476 | spinner announces itself as status | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-477 | linear progress exposes value and clamps out-of-range | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-478 | progress ring exposes value | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-479 | progress ring renders defs when gradient is configured | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-480 | is aria-hidden and shaped | Button › Input | `packages/ui/src/components/tier1.spec.tsx` |
| TC-481 | renders header, body, footer on the raised surface | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-482 | opens as a labelled modal and locks background scroll | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-483 | Escape closes and focus returns to the opener (acceptance test 5) | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-484 | clicking the scrim closes | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-485 | slides from the requested edge and closes from its button | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-486 | opens on click and focuses the first item | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-487 | arrow keys move focus through the items | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-488 | selecting an item fires onSelect, closes, and returns focus | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-489 | Escape closes and returns focus to the trigger | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-490 | is wired via aria-describedby and shows instantly on focus | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-491 | hover waits for the delay before showing | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-492 | shows only the selected panel and switches on click | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-493 | arrow keys move focus and activate (automatic activation) | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-494 | supports the pill variant | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-495 | single mode: opening one closes the rest | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-496 | multiple mode: panels open independently | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-497 | announces politely, then auto-dismisses | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-498 | errors are assertive and toasts stack | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-499 | runs the action and can be dismissed by hand | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-500 | sortable headers cycle asc → desc → off with aria-sort | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-501 | renders the empty slot when there is no data | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-502 | collapses distant pages to ellipses and marks the current page | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-503 | disables prev on the first page and next on the last | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-504 | marks the last item as the current page | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-505 | collapses the middle beyond maxItems | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-506 | renders icon + title + description + action | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-507 | ErrorState alerts and retries | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-508 | focuses the search input and filters on keywords | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-509 | ArrowDown + Enter selects the active option and closes | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-510 | says so when nothing matches | Card › Dialog | `packages/ui/src/components/tier2.spec.tsx` |
| TC-511 | renders label and accessible name with mastery level | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-512 | applies level modifier class | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-513 | renders 4 dots with correct filled count | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-514 | level 0 has no filled dots | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-515 | renders accessible label with day count | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-516 | adds active modifier when active | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-517 | omits active modifier when inactive | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-518 | renders accessible label with level and xp | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-519 | renders a progressbar with correct value | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-520 | handles xpMax=0 without division error | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-521 | renders with accessible label | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-522 | calls onOpen with the index on click | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-523 | displays the index number | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-524 | renders text content | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-525 | shows cursor when streaming | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-526 | hides cursor when not streaming | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-527 | has aria-live polite | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-528 | renders a paragraph | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-529 | renders bold text | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-530 | renders italic text | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-531 | renders inline code | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-532 | renders a heading | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-533 | renders a fenced code block | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-534 | renders an unordered list | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-535 | renders a blockquote | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-536 | renders code content | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-537 | renders language label when provided | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-538 | omits language label when not provided | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-539 | copy button has accessible label | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |
| TC-540 | copy button label changes to Copied after click | SkillChip › StreakFlame | `packages/ui/src/components/tier3.spec.tsx` |

### web / a11y.spec.tsx (11 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-541 | audits LumoraPlayer component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-542 | audits LessonNavigation component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-543 | audits LessonHeader component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-544 | audits LessonVideoSection component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-545 | audits LessonSkillSection component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-546 | audits LessonAlternativeResources component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-547 | audits RetentionVelocityCard component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-548 | audits QuizModal component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-549 | audits LessonAITutorPanel component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-550 | audits LessonContent component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |
| TC-551 | audits StudyHeatmap component | Automated Component Accessibility Audits (axe-core) | `apps/web/src/a11y.spec.tsx` |

### web / app (6 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-552 | shows a skeleton — never the login page — while the session is checked | ProtectedRoute | `apps/web/src/app/ProtectedRoute.spec.tsx` |
| TC-553 | sends a logged-out visitor to login with the intended path attached | ProtectedRoute | `apps/web/src/app/ProtectedRoute.spec.tsx` |
| TC-554 | sends a signed-in learner who has not onboarded to the wizard | ProtectedRoute | `apps/web/src/app/ProtectedRoute.spec.tsx` |
| TC-555 | waits for the onboarding read instead of bouncing to the wizard | ProtectedRoute | `apps/web/src/app/ProtectedRoute.spec.tsx` |
| TC-556 | lets the wizard itself through without an onboarding check | ProtectedRoute | `apps/web/src/app/ProtectedRoute.spec.tsx` |
| TC-557 | renders the page for an onboarded learner | ProtectedRoute | `apps/web/src/app/ProtectedRoute.spec.tsx` |

### web / auth (10 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-558 | explains the missing configuration when there is no client | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-559 | maps known provider codes to plain language | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-560 | names the network as the cause when the request never landed | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-561 | never leaks the provider code or raw message | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-562 | rejects anything under the minimum | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-563 | accepts the minimum length | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-564 | accepts an ordinary address | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-565 | rejects addresses with no domain, no user, or whitespace | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-566 | keeps an in-app path | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |
| TC-567 | refuses to become an open redirect | authErrorMessage › validatePassword | `apps/web/src/features/auth/authErrors.spec.ts` |

### web / components (6 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-568 | extracts ID from standard watch URL | LumoraPlayer extractYouTubeId | `apps/web/src/components/LumoraPlayer.spec.ts` |
| TC-569 | extracts ID from short youtu.be URL | LumoraPlayer extractYouTubeId | `apps/web/src/components/LumoraPlayer.spec.ts` |
| TC-570 | extracts ID from embed URL | LumoraPlayer extractYouTubeId | `apps/web/src/components/LumoraPlayer.spec.ts` |
| TC-571 | extracts ID from shorts URL | LumoraPlayer extractYouTubeId | `apps/web/src/components/LumoraPlayer.spec.ts` |
| TC-572 | accepts raw 11-char ID | LumoraPlayer extractYouTubeId | `apps/web/src/components/LumoraPlayer.spec.ts` |
| TC-573 | falls back to a verified real video ID when given synthetic or missing URL | LumoraPlayer extractYouTubeId | `apps/web/src/components/LumoraPlayer.spec.ts` |

### web / curriculum (8 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-574 | converts an ApiRoadmap into a visual RoadmapTrack with snake coordinates | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |
| TC-575 | connects sequential modules with prerequisites and nextModules | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |
| TC-576 | converts a RoadmapTrack into a PersonalizedGraphPayload for DAG and Linked List views | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |
| TC-577 | manages active roadmap ID in storage | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |
| TC-578 | creates full stack curriculum dynamically when requested | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |
| TC-579 | creates comprehensive Android developer curriculum dynamically (not 6 generic modules) | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |
| TC-580 | creates comprehensive RAG developer curriculum dynamically (not 6 generic modules) | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |
| TC-581 | ensures even novel/unseen goals produce at least 10 comprehensive modules (not just 6) | roadmapAdapter › roadmapService | `apps/web/src/features/curriculum/roadmap/roadmapAdapter.spec.ts` |

### web / lib (7 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-582 | never writes the access JWT to localStorage or sessionStorage | createSplitSessionStorage | `apps/web/src/lib/authStorage.spec.ts` |
| TC-583 | persists only the opaque refresh token, in a SameSite cookie | createSplitSessionStorage | `apps/web/src/lib/authStorage.spec.ts` |
| TC-584 | serves the live session from memory while the tab is open | createSplitSessionStorage | `apps/web/src/lib/authStorage.spec.ts` |
| TC-585 | hands back an expired stub after a reload so Supabase re-exchanges | createSplitSessionStorage | `apps/web/src/lib/authStorage.spec.ts` |
| TC-586 | keeps PKCE verifiers in sessionStorage, not localStorage | createSplitSessionStorage | `apps/web/src/lib/authStorage.spec.ts` |
| TC-587 | drops the cookie when the session is removed | createSplitSessionStorage | `apps/web/src/lib/authStorage.spec.ts` |
| TC-588 | wipes every trace on sign-out | createSplitSessionStorage | `apps/web/src/lib/authStorage.spec.ts` |

### web / onboarding (13 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-589 | starts empty for a learner who has never answered | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-590 | returns a saved draft unchanged — the refresh case | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-591 | keeps learners separate | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-592 | starts over rather than crashing on corrupt storage | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-593 | survives a stored `null` and hostile field types | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-594 | clamps a step below 1 back to the first question | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-595 | forgets everything on clear | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-596 | gives every caller the same object until something writes | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-597 | tells subscribers about a save and a clear | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-598 | is why finishing the wizard does not bounce back into it | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-599 | is true only when all five answers exist | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-600 | is false while any answer is missing | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |
| TC-601 | rejects whitespace-only text answers | loadOnboarding / saveOnboarding › shared snapshot | `apps/web/src/features/onboarding/onboardingStore.spec.ts` |

### web / utils (4 tests)

| Test ID | Test Case Description | Suite(s) | Source File |
|---|---|---|---|
| TC-602 | detects standard YouTube description boilerplate | transcriptNoteSynthesizer › isYouTubeBoilerplate | `apps/web/src/utils/transcriptNoteSynthesizer.spec.ts` |
| TC-603 | detects raw timestamp chapter lists | transcriptNoteSynthesizer › isYouTubeBoilerplate | `apps/web/src/utils/transcriptNoteSynthesizer.spec.ts` |
| TC-604 | identifies genuine refined study notes as non-boilerplate | transcriptNoteSynthesizer › isYouTubeBoilerplate | `apps/web/src/utils/transcriptNoteSynthesizer.spec.ts` |
| TC-605 | synthesizes structured notes from real cybersecurity transcript chapters | transcriptNoteSynthesizer › isYouTubeBoilerplate | `apps/web/src/utils/transcriptNoteSynthesizer.spec.ts` |

---

## 5. How to Run These Tests

```bash
# Run the full monorepo check (typecheck, lint, tests, token check, contrast check)
pnpm check

# Run tests for a specific workspace
pnpm --filter @lumora/api test
pnpm --filter @lumora/web test
pnpm --filter @lumora/ui test
pnpm --filter @lumora/sdk test
pnpm --filter @lumora/types test

# Run a single spec file (example)
pnpm --filter @lumora/api exec vitest run src/config/env.config.spec.ts
```

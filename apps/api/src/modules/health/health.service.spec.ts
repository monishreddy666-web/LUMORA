import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { QUEUE } from '../../infra/queue/job-registry'

import { HealthService } from './health.service'

/* ── Env stub ─────────────────────────────────────────────────────────────── */
vi.mock('../../config/env.config', () => ({
  getEnv: () => ({
    SUPABASE_URL: 'https://test.supabase.co',
    SUPABASE_ANON_KEY: 'test-anon-key',
    NODE_ENV: 'test',
  }),
}))

/* ── Service doubles ──────────────────────────────────────────────────────── */
function makePrisma(opts: { fail?: boolean } = {}): { $queryRaw: ReturnType<typeof vi.fn> } {
  return {
    $queryRaw: opts.fail
      ? vi.fn().mockRejectedValue(new Error('connection refused'))
      : vi.fn().mockResolvedValue([{ '?column?': 1 }]),
  }
}

function makeRedis(alive = true): { ping: ReturnType<typeof vi.fn> } {
  return { ping: vi.fn().mockResolvedValue(alive) }
}

function makeQueue(
  depth: { waiting: number; delayed: number; failed: number } = {
    waiting: 0,
    delayed: 0,
    failed: 0,
  },
): { depth: ReturnType<typeof vi.fn> } {
  return { depth: vi.fn().mockResolvedValue(depth) }
}

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function makeService(
  prismaOpts: Parameters<typeof makePrisma>[0] = {},
  redisAlive = true,
  queueDepth = { waiting: 0, delayed: 0, failed: 0 },
): HealthService {
  return new HealthService(
    makePrisma(prismaOpts) as never,
    makeRedis(redisAlive) as never,
    makeQueue(queueDepth) as never,
  )
}

/* ── Tests ────────────────────────────────────────────────────────────────── */
describe('HealthService', () => {
  let fetchSpy: ReturnType<typeof vi.fn>

  beforeEach(() => {
    fetchSpy = vi.fn().mockResolvedValue(new Response(null, { status: 200 }))
    vi.stubGlobal('fetch', fetchSpy)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  // ── liveness ──────────────────────────────────────────────────────────────
  describe('liveness()', () => {
    it('returns status ok', () => {
      const svc = makeService()
      expect(svc.liveness().status).toBe('ok')
    })

    it('returns a non-negative uptimeSeconds', () => {
      const svc = makeService()
      expect(svc.liveness().uptimeSeconds).toBeGreaterThanOrEqual(0)
    })
  })

  // ── readiness ─────────────────────────────────────────────────────────────
  describe('readiness()', () => {
    it('reports ok when all checks pass', async () => {
      const report = await makeService().readiness()
      expect(report.status).toBe('ok')
      expect(report.checks.db.status).toBe('ok')
      expect(report.checks.redis.status).toBe('ok')
      expect(report.checks.supabase.status).toBe('ok')
    })

    it('reports degraded when the database is down', async () => {
      const report = await makeService({ fail: true }).readiness()
      expect(report.status).toBe('degraded')
      expect(report.checks.db.status).toBe('down')
    })

    it('reports degraded when Redis is unreachable', async () => {
      const report = await makeService({}, false).readiness()
      expect(report.status).toBe('degraded')
      expect(report.checks.redis.status).toBe('down')
    })

    it('reports degraded when the Supabase health endpoint returns non-2xx', async () => {
      fetchSpy.mockResolvedValue(new Response(null, { status: 503 }))
      const report = await makeService().readiness()
      expect(report.status).toBe('degraded')
      expect(report.checks.supabase.status).toBe('down')
    })

    it('reports degraded when the Supabase fetch throws', async () => {
      fetchSpy.mockRejectedValue(new Error('network failure'))
      const report = await makeService().readiness()
      expect(report.status).toBe('degraded')
      expect(report.checks.supabase.status).toBe('down')
    })

    it('includes a numeric latencyMs for each check', async () => {
      const report = await makeService().readiness()
      expect(typeof report.checks.db.latencyMs).toBe('number')
      expect(typeof report.checks.redis.latencyMs).toBe('number')
      expect(typeof report.checks.supabase.latencyMs).toBe('number')
    })

    it('hits the correct Supabase health URL', async () => {
      await makeService().readiness()
      expect(fetchSpy).toHaveBeenCalledWith(
        'https://test.supabase.co/auth/v1/health',
        expect.objectContaining({
          headers: { apikey: 'test-anon-key' },
          signal: expect.anything(),
        }),
      )
    })
  })

  // ── deepCheck ─────────────────────────────────────────────────────────────
  describe('deepCheck()', () => {
    it('includes all five queue names', async () => {
      const report = await makeService().deepCheck()
      for (const name of Object.values(QUEUE)) {
        expect(report.queues).toHaveProperty(name)
      }
    })

    it('propagates depth numbers from QueueService', async () => {
      const svc = makeService({}, true, { waiting: 3, delayed: 1, failed: 2 })
      const report = await svc.deepCheck()
      const firstName = Object.values(QUEUE)[0]!
      expect(report.queues[firstName]).toEqual({ waiting: 3, delayed: 1, failed: 2 })
    })

    it('includes the readiness checks', async () => {
      const report = await makeService().deepCheck()
      expect(report.checks).toHaveProperty('db')
      expect(report.checks).toHaveProperty('redis')
      expect(report.checks).toHaveProperty('supabase')
    })

    it('propagates degraded status from readiness', async () => {
      fetchSpy.mockRejectedValue(new Error('timeout'))
      const report = await makeService().deepCheck()
      expect(report.status).toBe('degraded')
    })
  })
})

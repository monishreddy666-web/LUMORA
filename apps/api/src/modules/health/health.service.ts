/**
 * Health checks — planner.md Slice 3, Step 3.11.
 *
 * Three probes at increasing depth:
 *  - `liveness()`   — is the process alive? Touches nothing external.
 *  - `readiness()`  — can it serve traffic? Checks DB, Redis, Supabase.
 *  - `deepCheck()`  — readiness + queue depths; admin-only, `/health/deep`.
 *
 * ⚠️ Every external check catches its own errors and returns `status: 'down'`
 * rather than throwing. A health endpoint that crashes is not a health endpoint.
 */

import { Injectable } from '@nestjs/common'

import { getEnv } from '../../config/env.config'
import { PrismaService } from '../../infra/prisma/prisma.service'
import { QUEUE, type QueueName } from '../../infra/queue/job-registry'
import { QueueService } from '../../infra/queue/queue.service'
import { RedisService } from '../../infra/redis/redis.service'

export interface LivenessReport {
  status: 'ok'
  uptimeSeconds: number
}

export interface CheckResult {
  status: 'ok' | 'down'
  latencyMs: number
}

export interface ReadinessReport {
  status: 'ok' | 'degraded'
  checks: {
    db: CheckResult
    redis: CheckResult
    supabase: CheckResult
  }
}

export interface DeepReport extends ReadinessReport {
  queues: Record<QueueName, { waiting: number; delayed: number; failed: number }>
}

/** How long to wait for Supabase's own health endpoint before declaring it down. */
const SUPABASE_TIMEOUT_MS = 5_000

@Injectable()
export class HealthService {
  private readonly supabaseHealthUrl: string
  private readonly supabaseAnonKey: string

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly queue: QueueService,
  ) {
    const env = getEnv()
    this.supabaseHealthUrl = `${env.SUPABASE_URL.replace(/\/+$/, '')}/auth/v1/health`
    this.supabaseAnonKey = env.SUPABASE_ANON_KEY
  }

  /** Is this process alive. Touches nothing external, so it cannot hang. */
  liveness(): LivenessReport {
    return { status: 'ok', uptimeSeconds: Math.round(process.uptime()) }
  }

  /**
   * Checks all three upstream dependencies in parallel.
   * Status is `'degraded'` if any one of them is `'down'`.
   */
  async readiness(): Promise<ReadinessReport> {
    const [db, redis, supabase] = await Promise.all([
      this.checkDb(),
      this.checkRedis(),
      this.checkSupabase(),
    ])

    const status =
      db.status === 'ok' && redis.status === 'ok' && supabase.status === 'ok' ? 'ok' : 'degraded'

    return { status, checks: { db, redis, supabase } }
  }

  /**
   * Full inspection: readiness + queue depths.
   * Runs readiness checks and queue depth queries in parallel.
   */
  async deepCheck(): Promise<DeepReport> {
    const queueNames = Object.values(QUEUE) as QueueName[]

    const readiness = await this.readiness()
    const depthResults = await Promise.all(queueNames.map((name) => this.queue.depth(name)))

    const queues = {} as Record<QueueName, { waiting: number; delayed: number; failed: number }>
    for (let i = 0; i < queueNames.length; i++) {
      const name = queueNames[i]
      const depth = depthResults[i]
      if (name !== undefined && depth !== undefined) {
        queues[name] = depth
      }
    }

    return { ...readiness, queues }
  }

  private async checkDb(): Promise<CheckResult> {
    const start = Date.now()
    try {
      await this.prisma.$queryRaw`SELECT 1`
      return { status: 'ok', latencyMs: Date.now() - start }
    } catch {
      return { status: 'down', latencyMs: Date.now() - start }
    }
  }

  private async checkRedis(): Promise<CheckResult> {
    const start = Date.now()
    const alive = await this.redis.ping()
    return { status: alive ? 'ok' : 'down', latencyMs: Date.now() - start }
  }

  private async checkSupabase(): Promise<CheckResult> {
    const start = Date.now()
    try {
      const res = await fetch(this.supabaseHealthUrl, {
        headers: { apikey: this.supabaseAnonKey },
        signal: AbortSignal.timeout(SUPABASE_TIMEOUT_MS),
      })
      return { status: res.ok ? 'ok' : 'down', latencyMs: Date.now() - start }
    } catch {
      return { status: 'down', latencyMs: Date.now() - start }
    }
  }
}

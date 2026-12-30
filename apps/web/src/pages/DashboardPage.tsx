import {
  Badge,
  Button,
  ELEVATION,
  Icon,
  Input,
  Progress,
  ProgressRing,
  Skeleton,
  SkillChip,
  XpBar,
} from '@lumora/ui'
import {
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  Database,
  Flame,
  Globe,
  Layers,
  Lock,
  Play,
  RefreshCw,
  Server,
  Sparkles,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { analyticsService, type DashboardData } from '../services/analytics.service'
import { roadmapService } from '../services/roadmap.service'

import type { ApiRoadmap } from '../features/curriculum/roadmap/roadmapAdapter'

interface ModuleInfo {
  icon: LucideIcon
  title: string
  desc: string
  progress: number
  state: 'mastered' | 'active' | 'locked'
  skills: { label: string; level: 0 | 1 | 2 | 3 | 4 }[]
}

const DASHBOARD_CACHE_KEY = 'lumora_dashboard_cache'

function getCachedDashboardData(): DashboardData | null {
  try {
    const raw = localStorage.getItem(DASHBOARD_CACHE_KEY)
    return raw ? (JSON.parse(raw) as DashboardData) : null
  } catch {
    return null
  }
}

function getInitialActiveRoadmap(): ApiRoadmap | null {
  try {
    const activeId = roadmapService.getActiveRoadmapId()
    const custom = roadmapService.getSavedCustomRoadmaps()
    if (activeId) {
      return custom.find((r) => r.id === activeId) ?? null
    }
    if (custom.length > 0) return custom[0] ?? null
  } catch {
    // Ignore unavailable localStorage
  }
  return null
}

export interface PopularSkill {
  id: string
  name: string
  category: 'ai' | 'backend' | 'frontend' | 'cloud'
  categoryLabel: string
  icon: LucideIcon
  demandScore: number
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  description: string
  associatedRole: string
  slug: string
}

const POPULAR_SKILLS: PopularSkill[] = [
  {
    id: 'skill-agentic-ai',
    name: 'Agentic Workflows & Multi-Agent AI',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    icon: Bot,
    demandScore: 99,
    level: 'Advanced',
    description:
      'Autonomous tool calling, planning loops, and multi-agent coordination with Gemini Flash.',
    associatedRole: 'AI Systems Engineer',
    slug: 'agent-workflows',
  },
  {
    id: 'skill-pgvector-rag',
    name: 'Vector Embeddings & Hybrid RAG',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    icon: Database,
    demandScore: 97,
    level: 'Advanced',
    description: 'Semantic vector retrieval, HNSW indexing, chunking, and reciprocal rank fusion.',
    associatedRole: 'RAG Specialist',
    slug: 'pgvector',
  },
  {
    id: 'skill-react-19',
    name: 'React 19 & Next.js Architecture',
    category: 'frontend',
    categoryLabel: 'Frontend & UI',
    icon: Code2,
    demandScore: 95,
    level: 'Intermediate',
    description:
      'React 19 Server Components, streaming Suspense, design tokens, and fluid web animations.',
    associatedRole: 'Full-Stack Developer',
    slug: 'react-19',
  },
  {
    id: 'skill-kafka-distributed',
    name: 'Distributed Systems & Event Streaming',
    category: 'backend',
    categoryLabel: 'Systems & Backend',
    icon: Server,
    demandScore: 96,
    level: 'Advanced',
    description:
      'High-throughput microservice messaging with Kafka, gRPC, and Redis cluster caching.',
    associatedRole: 'Backend Architect',
    slug: 'kafka',
  },
  {
    id: 'skill-postgres-internals',
    name: 'PostgreSQL Internals & Query Tuning',
    category: 'backend',
    categoryLabel: 'Systems & Backend',
    icon: Database,
    demandScore: 94,
    level: 'Advanced',
    description:
      'B-Tree & BRIN index internals, Write-Ahead Logs (WAL), MVCC concurrency, and EXPLAIN ANALYZE.',
    associatedRole: 'Database Engineer',
    slug: 'sql-indexing',
  },
  {
    id: 'skill-kubernetes-cloud',
    name: 'Cloud-Native Platform & Kubernetes',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    icon: Globe,
    demandScore: 93,
    level: 'Intermediate',
    description:
      'Resilient auto-scaling container deployments with Kubernetes, Helm, Terraform, and OpenTelemetry.',
    associatedRole: 'DevOps / Platform Engineer',
    slug: 'kubernetes',
  },
]

export interface RecommendedCourse {
  id: string
  title: string
  category: 'ai' | 'backend' | 'frontend' | 'cloud'
  categoryLabel: string
  icon: LucideIcon
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  rating: number
  learners: string
  description: string
  skills: string[]
  route: string
  featured?: boolean
}

const RECOMMENDED_COURSES: RecommendedCourse[] = [
  {
    id: 'course-ai-agentic',
    title: 'Full-Stack AI & Agentic Systems',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    icon: Bot,
    level: 'Advanced',
    duration: '32 hours',
    rating: 4.95,
    learners: '2.4k learners',
    description:
      'Architect multi-agent orchestration, pgvector hybrid RAG pipelines, and real-time Gemini Flash reasoning engines.',
    skills: ['pgvector', 'Agent Workflows', 'Gemini Flash', 'RAG Retrieval', 'NestJS'],
    route: '/learn/demo-roadmap-1',
    featured: true,
  },
  {
    id: 'course-distributed-systems',
    title: 'High-Throughput Distributed Systems',
    category: 'backend',
    categoryLabel: 'Backend & Systems',
    icon: Server,
    level: 'Advanced',
    duration: '28 hours',
    rating: 4.92,
    learners: '1.8k learners',
    description:
      'Master event-driven microservices with Kafka, gRPC protocols, distributed consensus, and Redis cluster caching.',
    skills: ['Kafka', 'gRPC', 'PostgreSQL', 'Redis', 'Distributed Locks'],
    route: '/learn',
  },
  {
    id: 'course-llm-fine-tuning',
    title: 'LLM Fine-Tuning & Evaluation',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    icon: Cpu,
    level: 'Advanced',
    duration: '36 hours',
    rating: 4.98,
    learners: '1.5k learners',
    description:
      'Explore transformer attention architectures, parameter-efficient LoRA/QLoRA fine-tuning, and automated guardrail evaluation.',
    skills: ['Transformers', 'PyTorch', 'LoRA', 'vLLM', 'Model Eval'],
    route: '/learn',
  },
  {
    id: 'course-react-design-systems',
    title: 'React 19 & High-Performance UI',
    category: 'frontend',
    categoryLabel: 'Frontend & UI',
    icon: Code2,
    level: 'Intermediate',
    duration: '24 hours',
    rating: 4.89,
    learners: '3.1k learners',
    description:
      'Build ultra-smooth interactive web applications with React 19 Server Components, canvas visualizations, and custom design tokens.',
    skills: ['React 19', 'TypeScript', 'Tailwind 4', 'Design Systems', 'Micro-interactions'],
    route: '/learn',
  },
  {
    id: 'course-cloud-kubernetes',
    title: 'Cloud-Native Platform & Kubernetes',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    icon: Globe,
    level: 'Intermediate',
    duration: '30 hours',
    rating: 4.91,
    learners: '1.2k learners',
    description:
      'Deploy resilient auto-scaling infrastructure with Kubernetes, Helm charts, Terraform IaC, and OpenTelemetry observability.',
    skills: ['Kubernetes', 'Docker', 'Terraform', 'OpenTelemetry', 'CI/CD Pipelines'],
    route: '/learn',
  },
  {
    id: 'course-database-internals',
    title: 'Database Internals & Storage Engines',
    category: 'backend',
    categoryLabel: 'Backend & Systems',
    icon: Database,
    level: 'Advanced',
    duration: '26 hours',
    rating: 4.94,
    learners: '1.4k learners',
    description:
      'Understand B-Tree indexing, Write-Ahead Logs (WAL), MVCC concurrency control, and query optimizer execution plans.',
    skills: ['B-Trees', 'WAL Internals', 'MVCC', 'Query Planning', 'LSM Trees'],
    route: '/learn',
  },
]

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Recommendations' },
  { id: 'ai', label: '🤖 AI & Machine Learning' },
  { id: 'backend', label: '⚡ Systems & Backend' },
  { id: 'frontend', label: '🎨 Frontend & UI' },
  { id: 'cloud', label: '☁️ Cloud & DevOps' },
] as const

const SKILL_CATEGORY_FILTERS = [
  { id: 'all', label: 'All In-Demand' },
  { id: 'ai', label: '🤖 AI & Agents' },
  { id: 'backend', label: '⚡ Backend & Systems' },
  { id: 'frontend', label: '🎨 UI & Frontend' },
  { id: 'cloud', label: '☁️ Cloud & DevOps' },
] as const

function Hero({ data, roadmap }: { data?: DashboardData | null; roadmap?: ApiRoadmap | null }) {
  const modules = roadmap?.modules ?? []
  const allItems = modules.flatMap((m) => m.items ?? [])
  const roadmapCompletedItems = allItems.filter((i) => i.isCompleted).length
  const roadmapTotalItems = allItems.length

  // Match course in backend analytics if present
  const courseAnalytics = data?.courses?.find(
    (c) =>
      c.id === roadmap?.id ||
      (roadmap?.title && c.title.toLowerCase() === roadmap.title.toLowerCase()),
  )

  const completedItems = Math.max(roadmapCompletedItems, courseAnalytics?.completedItems ?? 0)
  const totalItems = roadmapTotalItems > 0 ? roadmapTotalItems : (courseAnalytics?.totalItems ?? 0)

  // Real course completion percentage (0-100)
  const completion =
    totalItems > 0
      ? Math.round((completedItems / totalItems) * 100)
      : (courseAnalytics?.progressPercent ?? data?.progress.roadmapCompletion ?? 0)

  // Real mastered count & total skills
  const masteredCount = completedItems > 0 ? completedItems : (data?.progress.skillsMastered ?? 0)

  const totalSkills = totalItems > 0 ? totalItems : (data?.progress.totalSkills ?? 10)

  const rawTitle = roadmap?.title ?? 'Active Learning Path'
  const roadmapTitle = rawTitle.replace(/^personalized\s*:\s*/i, '').trim()
  const roadmapRoute = roadmap ? `/learn/${roadmap.id}` : '/learn/new'

  // Dynamic Real-Time XP & Level calculation
  const XP_PER_LEVEL = 500
  const backendXp = data?.progress.totalXpEarned
  const totalLessons = Math.max(completedItems, data?.progress.totalLessonsCompleted ?? 0)
  const totalQuizzes = data?.progress.totalQuizzesAttempted ?? 0
  const totalHours = data?.progress.totalHoursInvested ?? 0
  const todayMinutes = data?.today.todayMinutes ?? 0

  const computedXp =
    typeof backendXp === 'number' && backendXp > 0
      ? backendXp
      : Math.max(
          0,
          totalLessons * 50 +
            totalQuizzes * 75 +
            Math.round(totalHours * 60 * 1.5) +
            todayMinutes * 2,
        )

  const level = Math.max(1, Math.floor(computedXp / XP_PER_LEVEL) + 1)
  const currentLevelXp = computedXp % XP_PER_LEVEL

  return (
    <header className={`dash-hero ${ELEVATION.raised.className}`}>
      <div>
        <p className="dash-hero__eyebrow text-body-sm">Welcome back — pick up where you left off</p>
        <h1 className="dash-hero__title text-h1">{roadmapTitle}</h1>
        <div className="dash-hero__meta">
          <Badge variant="brand" pill>
            Active roadmap
          </Badge>
          <span>
            {masteredCount} of {totalSkills} skills mastered
          </span>
          <span aria-hidden>·</span>
          <span>
            {data?.progress.projectedFinishDate
              ? `Est. finish ${new Date(data.progress.projectedFinishDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`
              : 'Pace updates as you complete lessons'}
          </span>
        </div>
        <div className="dash-hero__xp">
          <XpBar level={level} xp={currentLevelXp} xpMax={XP_PER_LEVEL} />
        </div>
        <Link to={roadmapRoute}>
          <Button size="lg" iconStart={<Icon icon={Play} />}>
            Resume learning
          </Button>
        </Link>
      </div>
      <div className="dash-hero__ring">
        <div className="dash-hero__ring-circle-wrapper">
          <ProgressRing
            value={completion}
            size={104}
            strokeWidth={7}
            label="Roadmap progress"
            gradient={{
              id: 'hero-progress-gradient',
              from: 'rgb(var(--info-400))',
              to: 'rgb(var(--brand-400))',
            }}
          />
          <div className="dash-hero__ring-value-container" aria-hidden>
            <span className="dash-hero__ring-value">{completion}%</span>
          </div>
        </div>
        <span className="dash-hero__ring-caption">roadmap complete</span>
      </div>
    </header>
  )
}

function ModuleCard({ module }: { module: ModuleInfo }) {
  const locked = module.state === 'locked'
  return (
    <article className={`dash-module ${ELEVATION.raised.className}${locked ? ' is-locked' : ''}`}>
      <div className="dash-module__top">
        <span className="dash-module__icon">
          <Icon icon={module.icon} size="lg" />
        </span>
        {module.state === 'mastered' && (
          <Badge variant="success" pill>
            <Icon icon={CheckCircle2} size="sm" /> Mastered
          </Badge>
        )}
        {module.state === 'active' && (
          <Badge variant="brand" pill>
            <Icon icon={Zap} size="sm" /> In progress
          </Badge>
        )}
        {locked && (
          <Badge variant="neutral" pill>
            <Icon icon={Lock} size="sm" /> Up next
          </Badge>
        )}
      </div>
      <h3 className="dash-module__title text-h4">{module.title}</h3>
      <p className="dash-module__desc">{module.desc}</p>
      <div className="dash-module__skills">
        {module.skills.map((skill) => (
          <SkillChip key={skill.label} label={skill.label} level={skill.level} />
        ))}
      </div>
      <div className="dash-module__foot">
        <Progress
          value={module.progress}
          success={module.state === 'mastered'}
          label={`${module.title} progress`}
        />
        <span>{module.progress}%</span>
      </div>
    </article>
  )
}

function LiveWeeklyMomentum({
  data,
  isLoading,
  isRefreshing,
  lastSyncedAt,
  hasError,
  onRefresh,
}: {
  data?: DashboardData | null
  isLoading: boolean
  isRefreshing: boolean
  lastSyncedAt: Date | null
  hasError: boolean
  onRefresh: () => void
}) {
  const quizAccuracyValue = data?.weeklyReport.quizAccuracy
  const statList = [
    {
      icon: Flame,
      iconColor: 'rgb(var(--text-warning))',
      label: 'Active Streak',
      value: data ? `${String(data.today.currentStreak)} Days` : '—',
      hint: data
        ? `Personal best: ${String(data.today.longestStreak)} days`
        : hasError
          ? 'Could not reach analytics API'
          : 'Loading live streak...',
      badge: 'Daily Habit',
    },
    {
      icon: Clock,
      iconColor: 'rgb(var(--text-info))',
      label: 'Study Time Invested',
      value: data ? `${String(data.progress.totalHoursInvested)} h` : '—',
      hint: data
        ? data.today.todayMinutes > 0
          ? `${String(data.today.todayMinutes)}m logged today`
          : 'No study minutes logged today'
        : hasError
          ? 'Could not reach analytics API'
          : 'Loading study time...',
      badge: 'Verified Time',
    },
    {
      icon: Target,
      iconColor: 'rgb(var(--text-ai))',
      label: 'Cognitive Accuracy',
      value: data && typeof quizAccuracyValue === 'number' ? `${String(quizAccuracyValue)}%` : '—',
      hint: data
        ? data.progress.totalQuizzesAttempted > 0
          ? `Across ${String(data.progress.totalQuizzesAttempted)} quiz attempt${data.progress.totalQuizzesAttempted === 1 ? '' : 's'}`
          : 'Complete a quiz to measure accuracy'
        : hasError
          ? 'Could not reach analytics API'
          : 'Loading quiz accuracy...',
      badge: 'Mastery Score',
    },
    {
      icon: BookOpen,
      iconColor: 'rgb(var(--text-success))',
      label: 'Spaced Recall Queue',
      value: data ? `${String(data.today.flashcardsDueCount)} Cards` : '—',
      hint: data
        ? data.today.flashcardsDueCount > 0
          ? 'Flashcards due for review now'
          : 'All caught up on reviews'
        : hasError
          ? 'Could not reach analytics API'
          : 'Loading review queue...',
      badge: 'Active Recall',
    },
  ]

  return (
    <section aria-label="Live weekly momentum telemetry">
      <div className="dash-section__head" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '4px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '3px 10px',
                borderRadius: '9999px',
                fontSize: '0.6875rem',
                fontWeight: 600,
                backgroundColor: hasError
                  ? 'rgb(var(--bg-warning-subtle))'
                  : 'rgb(var(--bg-success-subtle))',
                color: hasError ? 'rgb(var(--text-warning))' : 'rgb(var(--text-success))',
                border: `1px solid ${
                  hasError
                    ? 'rgb(var(--border-warning-subtle))'
                    : 'rgb(var(--border-success-subtle))'
                }`,
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: hasError
                    ? 'rgb(var(--text-warning))'
                    : 'rgb(var(--text-success))',
                  display: 'inline-block',
                }}
              />
              {hasError ? 'Offline' : 'Live Telemetry'}
            </span>
            {lastSyncedAt && (
              <span
                style={{
                  fontSize: '0.75rem',
                  fontVariantNumeric: 'tabular-nums',
                  color: 'rgb(var(--text-tertiary))',
                }}
              >
                Synced{' '}
                {lastSyncedAt.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </span>
            )}
          </div>
          <h2 className="dash-section__title text-h3">Weekly Momentum</h2>
          <p className="dash-hero__eyebrow text-body-sm" style={{ marginTop: '4px' }}>
            Real-time consistency metrics, cognitive accuracy, and active retention pace
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh live dashboard data"
        >
          <Icon icon={RefreshCw} size="sm" />
          <span>{isRefreshing ? 'Syncing...' : 'Refresh'}</span>
        </Button>
      </div>

      <div className="dash-stats">
        {statList.map((stat) => (
          <div
            key={stat.label}
            className="dash-stat"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              padding: '22px 24px',
              borderRadius: '16px',
              border: '1px solid rgb(var(--border-subtle))',
              backgroundColor: 'rgb(var(--bg-surface))',
              boxShadow: '0 4px 20px rgb(var(--glass-shadow) / 0.12)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span
                className="dash-stat__label"
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <stat.icon style={{ width: 16, height: 16, color: stat.iconColor }} />
                {stat.label}
              </span>
              <span
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'rgb(var(--bg-sunken))',
                  color: 'rgb(var(--text-secondary))',
                }}
              >
                {stat.badge}
              </span>
            </div>
            <span
              className="dash-stat__value"
              style={{ fontSize: '1.75rem', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}
            >
              {isLoading && !data ? (
                <Skeleton
                  shape="rect"
                  style={{ width: '96px', height: '28px', borderRadius: '6px' }}
                />
              ) : (
                stat.value
              )}
            </span>
            <span
              className="dash-stat__hint"
              style={{ fontSize: '0.75rem', color: 'rgb(var(--text-secondary))' }}
            >
              {stat.hint}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function PopularSkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const filteredSkills =
    activeFilter === 'all'
      ? POPULAR_SKILLS
      : POPULAR_SKILLS.filter((s) => s.category === activeFilter)

  return (
    <section aria-label="Popular and in-demand skills">
      <div className="dash-section__head">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Badge variant="brand" pill>
              <Icon icon={Sparkles} size="sm" /> 2026 Industry In-Demand
            </Badge>
          </div>
          <h2 className="dash-section__title text-h3">Popular & Trending Skills</h2>
          <p className="dash-hero__eyebrow text-body-sm" style={{ marginTop: '6px' }}>
            High-leverage engineering capabilities requested across forward-looking tech teams
          </p>
        </div>

        <Link to="/skills">
          <Button variant="link" size="sm" iconEnd={<Icon icon={ArrowRight} />}>
            Open Skill Graph
          </Button>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          overflowX: 'auto',
          marginBottom: '20px',
          paddingBottom: '6px',
        }}
      >
        {SKILL_CATEGORY_FILTERS.map((cat) => {
          const isSelected = activeFilter === cat.id
          return (
            <Button
              key={cat.id}
              variant={isSelected ? 'primary' : 'secondary'}
              size="md"
              onClick={() => {
                setActiveFilter(cat.id)
              }}
            >
              {cat.label}
            </Button>
          )
        })}
      </div>

      {/* Popular Skills Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredSkills.map((skill) => (
          <article
            key={skill.id}
            style={{
              padding: '24px',
              borderRadius: '16px',
              backgroundColor: 'rgb(var(--bg-surface))',
              border: '1px solid rgb(var(--border-subtle))',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            <div>
              {/* Card Top */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  marginBottom: '14px',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    backgroundColor: 'rgb(var(--bg-info-subtle))',
                    border: '1px solid rgb(var(--border-info))',
                    color: 'rgb(var(--text-info))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <skill.icon style={{ width: 20, height: 20 }} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      backgroundColor: 'rgb(var(--bg-warning-subtle))',
                      color: 'rgb(var(--text-warning))',
                      border: '1px solid rgb(var(--border-warning-subtle))',
                    }}
                  >
                    🔥 {skill.demandScore}% In-Demand
                  </span>
                  <span
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      backgroundColor: 'rgb(var(--bg-sunken))',
                      color: 'rgb(var(--text-secondary))',
                    }}
                  >
                    {skill.level}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h3
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  color: 'rgb(var(--text-primary))',
                  margin: '0 0 8px 0',
                }}
              >
                {skill.name}
              </h3>
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'rgb(var(--text-secondary))',
                  lineHeight: 1.5,
                  margin: '0 0 14px 0',
                }}
              >
                {skill.description}
              </p>

              {/* Target Role Tag */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: 'rgb(var(--text-tertiary))',
                    fontWeight: 600,
                  }}
                >
                  Target Role:
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'rgb(var(--text-info))',
                    backgroundColor: 'rgb(var(--bg-info-subtle))',
                    padding: '2px 8px',
                    borderRadius: '6px',
                  }}
                >
                  {skill.associatedRole}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                paddingTop: '12px',
                borderTop: '1px solid rgb(var(--border-subtle))',
              }}
            >
              <Link
                to={`/tutor?skill=${encodeURIComponent(skill.slug)}&mode=STUDY`}
                style={{ flex: 1 }}
              >
                <Button
                  variant="secondary"
                  size="sm"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Practice with Tutor
                </Button>
              </Link>
              <Link to={`/learn/new?goal=${encodeURIComponent(skill.name)}`}>
                <Button
                  variant="primary"
                  size="sm"
                  iconEnd={<Icon icon={ArrowRight} />}
                  title={`Create a new learning goal for ${skill.name}`}
                >
                  Explore
                </Button>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function RecommendedSection() {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const filteredCourses =
    activeFilter === 'all'
      ? RECOMMENDED_COURSES
      : RECOMMENDED_COURSES.filter((c) => c.category === activeFilter)

  return (
    <section aria-label="Preset Recommended Courses and Paths">
      <div className="dash-section__head">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Badge variant="brand" pill>
              <Icon icon={Sparkles} size="sm" /> Curated Tracks
            </Badge>
          </div>
          <h2 className="dash-section__title text-h3">Recommended Curriculum Tracks</h2>
          <p className="dash-hero__eyebrow text-body-sm" style={{ marginTop: '6px' }}>
            Comprehensive career-track curriculum roadmaps built for production readiness
          </p>
        </div>

        <Link to="/learn">
          <Button variant="link" size="sm" iconEnd={<Icon icon={ArrowRight} />}>
            Explore all tracks
          </Button>
        </Link>
      </div>

      {/* Filter Category Chips */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          overflowX: 'auto',
          marginBottom: '24px',
          paddingBottom: '8px',
        }}
      >
        {CATEGORY_FILTERS.map((cat) => {
          const isSelected = activeFilter === cat.id
          return (
            <Button
              key={cat.id}
              variant={isSelected ? 'primary' : 'secondary'}
              size="md"
              onClick={() => {
                setActiveFilter(cat.id)
              }}
            >
              {cat.label}
            </Button>
          )
        })}
      </div>

      {/* Recommended Courses Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}
      >
        {filteredCourses.map((course) => {
          const CourseIcon = course.icon
          return (
            <article
              key={course.id}
              style={{
                padding: '28px',
                borderRadius: '16px',
                backgroundColor: 'rgb(var(--bg-surface))',
                border: '1px solid rgb(var(--border-subtle))',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
                position: 'relative',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'rgb(var(--bg-info-subtle))',
                      border: '1px solid rgb(var(--border-info))',
                      color: 'rgb(var(--text-info))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CourseIcon style={{ width: 22, height: 22 }} />
                  </div>

                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '8px',
                      backgroundColor: 'rgb(var(--bg-sunken))',
                      color: 'rgb(var(--text-secondary))',
                    }}
                  >
                    {course.duration}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: 'rgb(var(--text-primary))',
                    margin: '0 0 8px 0',
                  }}
                >
                  {course.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'rgb(var(--text-secondary))',
                    lineHeight: 1.5,
                    margin: '0 0 16px 0',
                  }}
                >
                  {course.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {course.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        fontSize: '0.6875rem',
                        fontWeight: 600,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        backgroundColor: 'rgb(var(--bg-sunken))',
                        color: 'rgb(var(--text-secondary))',
                        border: '1px solid rgb(var(--border-subtle))',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '16px',
                  borderTop: '1px solid rgb(var(--border-subtle))',
                }}
              >
                <span style={{ fontSize: '0.75rem', color: 'rgb(var(--text-tertiary))' }}>
                  {course.learners}
                </span>
                <Link to={`/learn/new?goal=${encodeURIComponent(course.title)}`}>
                  <Button
                    variant="primary"
                    size="sm"
                    iconEnd={<Icon icon={ArrowRight} />}
                    title={`Create a new learning goal for ${course.title}`}
                  >
                    Start Path
                  </Button>
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

const STARTER_GOAL_SUGGESTIONS = [
  'Full-Stack Web Development',
  'Python & Machine Learning',
  'SQL & Data Analytics',
  'System Design',
  'Data Structures & Algorithms',
]

function FirstGoalHero() {
  const navigate = useNavigate()
  const [goalInput, setGoalInput] = useState('')

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    const trimmed = goalInput.trim()
    if (trimmed.length === 0) {
      void navigate('/learn/new')
      return
    }
    void navigate(`/learn/new?goal=${encodeURIComponent(trimmed)}`)
  }

  return (
    <header className={`dash-hero ${ELEVATION.raised.className}`}>
      <div style={{ width: '100%', maxWidth: '42rem' }}>
        <p className="dash-hero__eyebrow text-body-sm">Welcome to Lumora</p>
        <h1 className="dash-hero__title text-h1">What do you want to learn?</h1>
        <p
          className="text-body"
          style={{
            margin: '8px 0 20px',
            color: 'rgb(var(--text-secondary))',
          }}
        >
          Type any subject, topic, or goal to build your personalized roadmap and start tracking
          real progress.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <div style={{ flex: '1 1 16rem', minWidth: '0' }}>
            <Input
              aria-label="Subject, topic, or learning goal"
              placeholder="e.g., Python for Data Science, System Design, UI/UX..."
              value={goalInput}
              onChange={(e) => {
                setGoalInput(e.target.value)
              }}
            />
          </div>
          <Button type="submit" size="lg" iconStart={<Icon icon={Sparkles} />}>
            Build my roadmap
          </Button>
        </form>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {STARTER_GOAL_SUGGESTIONS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                void navigate(`/learn/new?goal=${encodeURIComponent(topic)}`)
              }}
              style={{
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid rgb(var(--border-subtle))',
                background: 'rgb(var(--bg-elevated))',
                color: 'rgb(var(--text-secondary))',
                fontSize: '0.8125rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

export function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(getCachedDashboardData)
  const [activeRoadmap, setActiveRoadmap] = useState<ApiRoadmap | null>(getInitialActiveRoadmap)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null)

  const loadData = useCallback(async (overrideId?: string, manual = false) => {
    if (manual) setIsRefreshing(true)
    try {
      const userRoadmaps = await roadmapService.listUserRoadmaps().catch(() => [])
      const preferredId = overrideId ?? roadmapService.getActiveRoadmapId()
      const matchedPreferred =
        preferredId && userRoadmaps.some((r) => r.id === preferredId) ? preferredId : undefined
      const selectedId = matchedPreferred ?? userRoadmaps[0]?.id

      const [dash, rm] = await Promise.all([
        analyticsService.getDashboard(selectedId),
        selectedId
          ? roadmapService.getRoadmap(selectedId).catch(() => null)
          : Promise.resolve(null),
      ])
      setDashboardData(dash)
      setHasError(false)
      setLastSyncedAt(new Date())
      try {
        localStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify(dash))
      } catch {
        // Ignore localStorage quota/availability errors
      }
      if (rm) {
        setActiveRoadmap(rm)
        roadmapService.saveCustomRoadmap(rm, false)
      } else {
        setActiveRoadmap(null)
      }
    } catch (err) {
      console.warn('Dashboard live data fetch error:', err)
      setHasError(true)
    } finally {
      setIsLoading(false)
      if (manual) setIsRefreshing(false)
    }
  }, [])

  useEffect(() => {
    void loadData()

    const onRoadmapChangeEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ roadmapId?: string } | undefined>).detail
      const newId = detail?.roadmapId ?? roadmapService.getActiveRoadmapId() ?? undefined
      void loadData(newId)
    }
    const onLiveUpdate = () => {
      void loadData()
    }
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void loadData()
      }
    }

    const pollInterval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadData()
      }
    }, 30_000)

    window.addEventListener('lumora:active-roadmap-changed', onRoadmapChangeEvent)
    window.addEventListener('lumora:roadmap-deleted', onLiveUpdate)
    window.addEventListener('lumora:analytics-updated', onLiveUpdate)
    window.addEventListener('focus', onLiveUpdate)
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.clearInterval(pollInterval)
      window.removeEventListener('lumora:active-roadmap-changed', onRoadmapChangeEvent)
      window.removeEventListener('lumora:roadmap-deleted', onLiveUpdate)
      window.removeEventListener('lumora:analytics-updated', onLiveUpdate)
      window.removeEventListener('focus', onLiveUpdate)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [loadData])

  return (
    <div className="dash">
      {/* 1. What the user is learning now (or first-time goal prompt for new accounts) */}
      {!isLoading && !activeRoadmap ? (
        <FirstGoalHero />
      ) : (
        <Hero data={dashboardData} roadmap={activeRoadmap} />
      )}

      {/* 2. Active Curriculum Modules (Current Learning) */}
      <section aria-label="Active curriculum">
        <div className="dash-section__head">
          <div>
            <h2 className="dash-section__title text-h3">Active Curriculum</h2>
            <p className="dash-hero__eyebrow text-body-sm" style={{ marginTop: '4px' }}>
              {activeRoadmap
                ? 'Current milestone tracks and exercises in your learning path'
                : 'Your personalized modules will appear here once you create a goal'}
            </p>
          </div>
          <Link to={activeRoadmap ? `/learn/${activeRoadmap.id}` : '/learn/new'}>
            <Button variant="link" size="sm" iconEnd={<Icon icon={ArrowRight} />}>
              {activeRoadmap ? 'View full roadmap' : 'Create roadmap'}
            </Button>
          </Link>
        </div>
        <div className="dash-modules">
          {activeRoadmap?.modules && activeRoadmap.modules.length > 0 ? (
            activeRoadmap.modules.slice(0, 3).map((mod, idx) => {
              const modItems = mod.items ?? []
              const modCompleted = modItems.filter((it) => it.isCompleted).length
              const modProgress =
                modItems.length > 0
                  ? Math.round((modCompleted / modItems.length) * 100)
                  : mod.isCompleted
                    ? 100
                    : mod.isUnlocked
                      ? 40
                      : 0
              const state = mod.isCompleted
                ? ('mastered' as const)
                : mod.isUnlocked
                  ? ('active' as const)
                  : ('locked' as const)
              const icon = idx === 0 ? Database : idx === 1 ? Layers : Brain
              return (
                <ModuleCard
                  key={mod.id ?? mod.title}
                  module={{
                    icon,
                    title: mod.title,
                    desc: mod.description ?? 'Curated curriculum module and practice tasks.',
                    progress: modProgress,
                    state,
                    skills: [
                      {
                        label: mod.items?.[0]?.skillSlug ?? mod.title,
                        level: (mod.isCompleted ? 4 : mod.isUnlocked ? 2 : 0) as 0 | 1 | 2 | 3 | 4,
                      },
                    ],
                  }}
                />
              )
            })
          ) : isLoading ? (
            [0, 1, 2].map((i) => (
              <article
                key={i}
                className={`dash-module ${ELEVATION.raised.className}`}
                style={{ minHeight: '220px', justifyContent: 'space-between' }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '16px',
                    }}
                  >
                    <Skeleton shape="circle" style={{ width: '40px', height: '40px' }} />
                    <Skeleton
                      shape="rect"
                      style={{ width: '84px', height: '24px', borderRadius: '12px' }}
                    />
                  </div>
                  <Skeleton
                    shape="rect"
                    style={{ width: '80%', height: '22px', marginBottom: '10px' }}
                  />
                  <Skeleton
                    shape="text"
                    style={{ width: '95%', height: '14px', marginBottom: '8px' }}
                  />
                  <Skeleton shape="text" style={{ width: '60%', height: '14px' }} />
                </div>
                <div>
                  <Skeleton
                    shape="rect"
                    style={{ width: '100%', height: '8px', borderRadius: '4px' }}
                  />
                </div>
              </article>
            ))
          ) : (
            <div
              className={`dash-module ${ELEVATION.raised.className}`}
              style={{
                gridColumn: '1 / -1',
                padding: '36px 24px',
                textAlign: 'center',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Icon icon={Target} size="lg" />
              <p className="text-h4" style={{ margin: 0 }}>
                No roadmaps yet
              </p>
              <p
                className="text-body-sm"
                style={{ margin: 0, color: 'rgb(var(--text-secondary))' }}
              >
                Enter a subject, topic, or goal above to generate your first custom curriculum.
              </p>
              <Link to="/learn/new">
                <Button size="md" iconStart={<Icon icon={Sparkles} />}>
                  Create your first goal
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. Live Data of Weekly Momentum */}
      <LiveWeeklyMomentum
        data={dashboardData}
        isLoading={isLoading}
        isRefreshing={isRefreshing}
        lastSyncedAt={lastSyncedAt}
        hasError={hasError}
        onRefresh={() => {
          void loadData(undefined, true)
        }}
      />

      {/* 4. Popular & In-Demand Skills */}
      <PopularSkillsSection />

      {/* 5. Recommended Learning Curriculum Paths */}
      <RecommendedSection />
    </div>
  )
}

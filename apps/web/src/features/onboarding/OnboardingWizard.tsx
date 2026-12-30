import { SUGGESTED_GOALS, type LearningStyle, type Level } from '@lumora/types'
import { Button, Icon, Input, Progress, Skeleton } from '@lumora/ui'
import { ArrowLeft, BookOpen, Clock, Compass, Sparkles, Target, Wrench } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '../auth/AuthProvider'

import { useOnboarding } from './useOnboarding'

const LEVELS: { value: Level; label: string; description: string }[] = [
  {
    value: 'BEGINNER',
    label: 'Beginner',
    description: 'New to this. Start from the fundamentals.',
  },
  {
    value: 'SOME_EXPERIENCE',
    label: 'Some experience',
    description: 'I know the basics but there are gaps.',
  },
  { value: 'EXPERIENCED', label: 'Experienced', description: 'I want depth, not an introduction.' },
]

const STYLES: {
  value: LearningStyle
  label: string
  description: string
  icon: typeof BookOpen
}[] = [
  { value: 'VIDEO', label: 'Video', description: 'Watch it explained.', icon: Sparkles },
  { value: 'READING', label: 'Reading', description: 'Docs and articles.', icon: BookOpen },
  { value: 'HANDS_ON', label: 'Hands-on', description: 'Build it to learn it.', icon: Wrench },
]

const TOTAL_STEPS = 5

/**
 * The five-step first-run wizard (`planner.md` Step 2.8).
 *
 * Every answer is written to storage the moment it is given, so closing the tab
 * mid-wizard resumes exactly where the learner stopped.
 */
export function OnboardingWizard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { draft, step, isHydrated, answerAndAdvance, goToStep, complete } = useOnboarding()

  const [name, setName] = useState<string | null>(null)
  const [goal, setGoal] = useState<string | null>(null)
  const [hours, setHours] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Local edits win; otherwise fall back to the saved draft, then the account.
  const nameValue = name ?? draft.name ?? user?.name ?? ''
  const goalValue = goal ?? draft.goal ?? ''
  const hoursValue = hours ?? draft.hoursPerWeek ?? 5
  const current = Math.min(Math.max(step, 1), TOTAL_STEPS)

  if (!isHydrated) {
    return (
      <main className="onboarding">
        <Skeleton shape="rect" height="4rem" />
        <Skeleton shape="rect" height="12rem" />
      </main>
    )
  }

  const back = () => {
    setError(null)
    goToStep(current - 1)
  }

  const submitName = () => {
    if (nameValue.trim() === '') {
      setError('Tell us what to call you.')
      return
    }
    setError(null)
    answerAndAdvance({ name: nameValue.trim() }, 2)
  }

  const submitGoal = () => {
    if (goalValue.trim() === '') {
      setError('Give us something to aim at.')
      return
    }
    setError(null)
    answerAndAdvance({ goal: goalValue.trim() }, 3)
  }

  const submitLevel = (level: Level) => {
    setError(null)
    answerAndAdvance({ level }, 4)
  }

  const submitHours = () => {
    setError(null)
    answerAndAdvance({ hoursPerWeek: hoursValue }, 5)
  }

  const submitStyle = (learningStyle: LearningStyle) => {
    complete({ learningStyle })
    void navigate('/dashboard', { replace: true })
  }

  return (
    <main className="onboarding" aria-labelledby="onboarding-title">
      <header className="onboarding__head">
        <p className="onboarding__step">
          Step {current} of {TOTAL_STEPS}
        </p>
        <Progress
          value={((current - 1) / TOTAL_STEPS) * 100}
          label={`Onboarding progress: step ${String(current)} of ${String(TOTAL_STEPS)}`}
        />
      </header>

      {current > 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={back}
          iconStart={<Icon icon={ArrowLeft} size="sm" />}
        >
          Back
        </Button>
      )}

      {current === 1 && (
        <section className="onboarding__panel">
          <Icon icon={Sparkles} size="lg" />
          <h1 id="onboarding-title" className="text-h2">
            Welcome to Lumora
          </h1>
          <p>
            Lumora builds you a verified path to what you want to learn, then keeps you on it. First
            — what should we call you?
          </p>
          <Input
            aria-label="Your name"
            placeholder="Your name"
            value={nameValue}
            onChange={(e) => {
              setName(e.target.value)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitName()
            }}
            error={error !== null}
          />
          {error !== null && (
            <p className="onboarding__error" role="alert">
              {error}
            </p>
          )}
          <Button size="lg" onClick={submitName}>
            Continue
          </Button>
        </section>
      )}

      {current === 2 && (
        <section className="onboarding__panel">
          <Icon icon={Target} size="lg" />
          <h1 id="onboarding-title" className="text-h2">
            What do you want to learn?
          </h1>
          <p>
            Be as specific as you like. "Become a backend engineer" works as well as "understand
            transformers".
          </p>
          <Input
            aria-label="Your learning goal"
            placeholder="I want to…"
            value={goalValue}
            onChange={(e) => {
              setGoal(e.target.value)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitGoal()
            }}
            error={error !== null}
          />
          {error !== null && (
            <p className="onboarding__error" role="alert">
              {error}
            </p>
          )}
          <div className="onboarding__suggestions-wrap">
            <p className="onboarding__suggestions-label" id="onboarding-suggestions-label">
              Suggested goals
            </p>
            <div
              className="onboarding__suggestions"
              role="group"
              aria-labelledby="onboarding-suggestions-label"
            >
              {SUGGESTED_GOALS.map((suggestion) => {
                const selected = goalValue === suggestion
                return (
                  <button
                    key={suggestion}
                    type="button"
                    aria-pressed={selected}
                    className={`onboarding__chip${selected ? ' is-selected' : ''}`}
                    onClick={() => {
                      setGoal(suggestion)
                    }}
                  >
                    <Icon icon={Sparkles} size="sm" className="onboarding__chip-icon" />
                    <span>{suggestion}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <Button size="lg" onClick={submitGoal}>
            Continue
          </Button>
        </section>
      )}

      {current === 3 && (
        <section className="onboarding__panel">
          <Icon icon={Compass} size="lg" />
          <h1 id="onboarding-title" className="text-h2">
            What's your current level?
          </h1>
          <p>This decides where your path starts. You can change it later.</p>
          <div className="onboarding__options" role="group" aria-label="Current level">
            {LEVELS.map((level) => (
              <button
                key={level.value}
                type="button"
                className={`onboarding__option${draft.level === level.value ? ' is-selected' : ''}`}
                onClick={() => {
                  submitLevel(level.value)
                }}
              >
                <span className="onboarding__option-label">{level.label}</span>
                <span className="onboarding__option-description">{level.description}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {current === 4 && (
        <section className="onboarding__panel">
          <Icon icon={Clock} size="lg" />
          <h1 id="onboarding-title" className="text-h2">
            How much time per week?
          </h1>
          <p>An honest number beats an ambitious one — your plan is built around it.</p>
          <output className="onboarding__hours">
            {hoursValue} {hoursValue === 1 ? 'hour' : 'hours'} per week
          </output>
          <input
            className="onboarding__slider"
            type="range"
            min={1}
            max={40}
            step={1}
            value={hoursValue}
            aria-label="Hours per week"
            onChange={(e) => {
              setHours(Number(e.target.value))
            }}
          />
          <Button size="lg" onClick={submitHours}>
            Continue
          </Button>
        </section>
      )}

      {current === 5 && (
        <section className="onboarding__panel">
          <Icon icon={BookOpen} size="lg" />
          <h1 id="onboarding-title" className="text-h2">
            How do you learn best?
          </h1>
          <p>We'll weight your resources this way. Nothing is excluded.</p>
          <div className="onboarding__options" role="group" aria-label="Preferred way to learn">
            {STYLES.map((style) => (
              <button
                key={style.value}
                type="button"
                className={`onboarding__option${draft.learningStyle === style.value ? ' is-selected' : ''}`}
                onClick={() => {
                  submitStyle(style.value)
                }}
              >
                <Icon icon={style.icon} />
                <span className="onboarding__option-label">{style.label}</span>
                <span className="onboarding__option-description">{style.description}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

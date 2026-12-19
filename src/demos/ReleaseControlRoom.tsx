import { useState } from 'react'

type StageState = 'Pending' | 'Ready' | 'Passed' | 'Paused' | 'Simulated complete' | 'Blocked'

const STAGES = [
  { key: 'prep', label: 'Preparation' },
  { key: 'validation', label: 'Validation' },
  { key: 'coordination', label: 'Release coordination (Azure DevOps — illustrative)' },
  { key: 'regions', label: 'Illustrative regional deployment (Region A, Region B)' },
]

export default function ReleaseControlRoom() {
  const [scenario, setScenario] = useState<'normal' | 'failure'>('normal')
  const [resolved, setResolved] = useState(false)
  const [step, setStep] = useState(0)

  const stageState = (index: number): StageState => {
    if (index < step) return 'Simulated complete'
    if (index === step && step > 0) {
      if (scenario === 'failure' && index === 2 && !resolved) return 'Paused'
      return 'Ready'
    }
    if (scenario === 'failure' && !resolved && step >= 2 && index === 2) return 'Blocked'
    return 'Pending'
  }

  const advance = () => setStep((s) => Math.min(s + 1, STAGES.length))
  const reset = () => {
    setStep(0)
    setResolved(false)
  }
  const resolveAndRevalidate = () => {
    setResolved(true)
    setStep(3)
  }

  const blocked = scenario === 'failure' && !resolved && step >= 2

  const status = blocked
    ? { text: 'Validation failed in the simulation. No region is marked deployed. Resolve the issue and revalidate, or reset.', cls: 'demo__status--err' }
    : step >= STAGES.length
      ? { text: 'Simulation complete: illustrative regional targets reached. Fictional result only — not a real deployment.', cls: 'demo__status--ok' }
      : { text: `Scenario: ${scenario === 'normal' ? 'Normal release' : 'Example validation failure'}. Stages advance on each "Advance".`, cls: '' }

  return (
    <div className="demo" aria-label="Release Control Room demonstration">
      <div className="demo__head">
        <span className="demo__name">RELEASE CONTROL ROOM</span>
        <span className="demo__label">Interactive release illustration — fictional data, no live deployments.</span>
      </div>
      <div className="demo__body">
        <p className="muted" style={{ fontSize: 14.5 }}>
          A generic release-readiness concept with fictional release label DEMO-RELEASE. Region A and Region B are
          generic illustrative targets, not actual deployment regions or counts.
        </p>

        <div className="demo-scenarios" role="group" aria-label="Scenario selection">
          <button type="button" className="demo-scenario" aria-pressed={scenario === 'normal'} onClick={() => { setScenario('normal'); reset() }}>
            Normal release
          </button>
          <button type="button" className="demo-scenario" aria-pressed={scenario === 'failure'} onClick={() => { setScenario('failure'); reset() }}>
            Example validation failure
          </button>
        </div>

        <ol className="demo__stage-list">
          {STAGES.map((s, i) => {
            const state = stageState(i)
            return (
              <li key={s.key} style={state === 'Paused' || state === 'Blocked' ? { borderColor: '#f87171' } : state === 'Simulated complete' ? { borderColor: 'var(--devops)' } : undefined}>
                <span>
                  <strong>{i + 1}. {s.label}</strong>
                </span>
                <span
                  className={`demo__status ${
                    state === 'Simulated complete' ? 'demo__status--ok' : state === 'Pending' ? '' : state === 'Ready' ? 'demo__status--warn' : 'demo__status--err'
                  }`}
                >
                  {state}
                </span>
              </li>
            )
          })}
        </ol>

        <p className={`demo__status ${status.cls}`} role="status">{status.text}</p>

        <div className="demo-controls">
          <button type="button" className="btn btn--primary btn--small" onClick={advance} disabled={blocked || step >= STAGES.length}>
            Advance stage
          </button>
          {blocked && (
            <button type="button" className="btn btn--ghost btn--small" onClick={resolveAndRevalidate}>
              Simulate resolution &amp; revalidate
            </button>
          )}
          <button type="button" className="btn btn--ghost btn--small" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

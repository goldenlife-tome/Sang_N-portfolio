import { useState } from 'react'

type ScenarioKey = 'knowledge' | 'workflow' | 'missing'

const SCENARIOS: Record<ScenarioKey, { label: string; request: string; context: string }> = {
  knowledge: {
    label: 'Knowledge assistant',
    request: 'How do I request access to the sample workspace?',
    context: 'Workspace access requires approval from the workspace owner.',
  },
  workflow: {
    label: 'Workflow assistant',
    request: 'Prepare a maintenance inspection request for sample asset A-101.',
    context: 'Asset A-101 exists in the demonstration records.',
  },
  missing: {
    label: 'Missing information',
    request: 'Please process my request.',
    context: 'No request type or relevant details were supplied.',
  },
}

type Phase = 'idle' | 'interpreted' | 'checked' | 'prepared' | 'decided' | 'approved' | 'rejected' | 'stopped'

export default function AiAgentStudio() {
  const [scenario, setScenario] = useState<ScenarioKey>('knowledge')
  const [phase, setPhase] = useState<Phase>('idle')

  const reset = () => setPhase('idle')
  const run = () => setPhase('interpreted')
  const advance = () =>
    setPhase((p) => (p === 'interpreted' ? 'checked' : p === 'checked' ? 'prepared' : 'decided'))

  const s = SCENARIOS[scenario]

  const output =
    scenario === 'knowledge'
      ? 'Submit an access request to the workspace owner with your business justification. Access is granted only after approval. (Fictional policy, not real tenant policy.)'
      : scenario === 'workflow'
        ? 'Asset A-101; category: routine inspection; status: pending human approval.'
        : 'Required details are missing. Please provide the type of request and relevant information before any draft or action can proceed.'

  const nextAction =
    scenario === 'knowledge'
      ? 'Informational response — no approval required.'
      : scenario === 'workflow'
        ? 'Workflow action — requires human approval before anything proceeds.'
        : 'No action taken — insufficient information.'

  const stageState = (index: number) => {
    const order: Phase[] = ['interpreted', 'checked', 'prepared', 'decided', 'approved', 'rejected']
    const reached = order.indexOf(phase)
    return index <= reached && phase !== 'idle'
  }

  return (
    <div className="demo" aria-label="AI Agent Studio demonstration">
      <div className="demo__head">
        <span className="demo__name">AI AGENT STUDIO</span>
        <span className="demo__label">
          Enterprise AI workflow demonstration — fictional scenarios and predetermined outputs; no live AI calls or real
          actions.
        </span>
      </div>
      <div className="demo__body">
        <p className="muted" style={{ fontSize: 14.5 }}>
          Illustrates how an enterprise agent might distinguish an informational request, a workflow action requiring
          human approval, and a request lacking information. All outputs are predetermined and fictional; nothing is
          sent to any model or service. The reported 45% metric is separate from this demonstration.
        </p>

        <div className="demo-scenarios" role="group" aria-label="Scenario selection">
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className="demo-scenario"
              aria-pressed={scenario === key}
              onClick={() => {
                setScenario(key)
                reset()
              }}
            >
              {SCENARIOS[key].label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 10, margin: '16px 0' }}>
          <div className="panel" style={{ padding: '14px 16px' }}>
            <p className="mono muted" style={{ fontSize: 11.5, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 6px' }}>
              Sample request
            </p>
            <p style={{ margin: 0, fontSize: 15 }}>{s.request}</p>
          </div>
          <div className="panel" style={{ padding: '14px 16px' }}>
            <p className="mono muted" style={{ fontSize: 11.5, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 6px' }}>
              Available context (fictional)
            </p>
            <p className="muted" style={{ margin: 0, fontSize: 14.5 }}>{s.context}</p>
          </div>
        </div>

        {phase !== 'idle' && (
          <ol className="demo__stage-list">
            {['Interpret request', 'Check available context', 'Prepare response or draft', 'Determine next action'].map(
              (label, i) => (
                <li key={label} style={stageState(i) ? { borderColor: 'var(--ai)' } : undefined}>
                  <span>{i + 1}. {label}</span>
                  <span className={`demo__status ${stageState(i) ? 'demo__status--ok' : ''}`}>{stageState(i) ? 'Done' : 'Pending'}</span>
                </li>
              )
            )}
          </ol>
        )}

        {['prepared', 'decided', 'approved', 'rejected', 'stopped'].includes(phase) && (
          <div className="demo-json" style={{ marginBottom: 12 }}>
{`Predetermined output (fictional): ${output}
Next action: ${nextAction}`}
          </div>
        )}

        {scenario === 'workflow' && ['prepared', 'decided'].includes(phase) && (
          <div className="evidence-note" role="note" style={{ marginBottom: 12 }}>
            <span>
              <span className="evidence-note__label">Human approval required</span>
              The simulated workflow is paused pending approval. Approving changes only this local simulation state —
              nothing is transmitted, submitted, created or updated.
            </span>
          </div>
        )}

        {scenario === 'missing' && ['prepared', 'decided'].includes(phase) && (
          <p className="demo__status demo__status--err" role="status">
            Stopped: no draft or action proceeds without the missing request details.
          </p>
        )}

        {phase === 'approved' && (
          <p className="demo__status demo__status--ok" role="status">
            Simulated approval recorded — local demo state only. No record was created or updated anywhere.
          </p>
        )}
        {phase === 'rejected' && (
          <p className="demo__status demo__status--err" role="status">
            Rejected — the simulated workflow stops. Nothing was submitted.
          </p>
        )}

        <div className="demo-controls">
          <button type="button" className="btn btn--primary btn--small" onClick={run} disabled={phase !== 'idle'}>
            Run agent simulation
          </button>
          {['interpreted', 'checked'].includes(phase) && (
            <button type="button" className="btn btn--ghost btn--small" onClick={advance}>
              Advance stage
            </button>
          )}
          {scenario === 'workflow' && ['prepared', 'decided'].includes(phase) && (
            <>
              <button type="button" className="btn btn--primary btn--small" onClick={() => setPhase('approved')}>
                Simulate approval
              </button>
              <button type="button" className="btn btn--ghost btn--small" onClick={() => setPhase('rejected')}>
                Reject
              </button>
            </>
          )}
          <button type="button" className="btn btn--ghost btn--small" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

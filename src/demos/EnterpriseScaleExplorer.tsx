import { useState } from 'react'

type Phase = 'idle' | 'received' | 'processing' | 'stored' | 'paused' | 'recovered'

const STAGES = [
  { key: 'received', label: 'Example request received', desc: 'A synthetic business request enters the illustrative entry point. Actual request channels were not supplied.' },
  { key: 'processing', label: 'Power Automate — process orchestration', desc: 'The illustrative workflow coordinates processing steps. No live flow is invoked.' },
  { key: 'stored', label: 'Dataverse — structured business data', desc: 'The synthetic record is conceptually stored in structured business data. No data service is contacted.' },
]

export default function EnterpriseScaleExplorer() {
  const [scenario, setScenario] = useState<'normal' | 'failure'>('normal')
  const [phase, setPhase] = useState<Phase>('idle')
  const [population, setPopulation] = useState(1500)

  const nodeCount = population === 100 ? 6 : population === 500 ? 12 : 20

  const run = () => {
    setPhase('received')
    window.setTimeout(() => setPhase('processing'), 350)
    window.setTimeout(() => {
      if (scenario === 'failure') {
        setPhase('paused')
      } else {
        setPhase('stored')
      }
    }, 700)
  }

  const recover = () => setPhase('recovered')
  const reset = () => setPhase('idle')

  const statusText: Record<Phase, { text: string; cls: string }> = {
    idle: { text: 'Ready — choose a scenario and run the example.', cls: '' },
    received: { text: 'Stage 1 of 3: synthetic request received.', cls: 'demo__status--warn' },
    processing: { text: 'Stage 2 of 3: illustrative orchestration in progress.', cls: 'demo__status--warn' },
    stored: { text: 'Stage 3 of 3: simulated complete — synthetic record conceptually stored.', cls: 'demo__status--ok' },
    paused: { text: 'Paused at stage 2: simulated validation issue detected (synthetic). Recovery available below.', cls: 'demo__status--err' },
    recovered: { text: 'Simulated recovery applied — the example run completed.', cls: 'demo__status--ok' },
  }

  return (
    <div className="demo" aria-label="Enterprise Scale Explorer demonstration">
      <div className="demo__head">
        <span className="demo__name">ENTERPRISE SCALE EXPLORER</span>
        <span className="demo__label">Interactive conceptual demo — synthetic data; not a live system or benchmark.</span>
      </div>
      <div className="demo__body">
        <p className="muted" style={{ fontSize: 14.5 }}>
          A local illustration of how an example request moves from an entry point, through workflow orchestration, to
          structured business data. The reported outcome of 1,500+ users supported is a separate static fact and is not
          connected to this simulation.
        </p>

        <div className="demo-scenarios" role="group" aria-label="Scenario selection">
          <button type="button" className="demo-scenario" aria-pressed={scenario === 'normal'} onClick={() => { setScenario('normal'); reset() }}>
            Normal run
          </button>
          <button type="button" className="demo-scenario" aria-pressed={scenario === 'failure'} onClick={() => { setScenario('failure'); reset() }}>
            Example failure / recovery
          </button>
          <label className="mono muted" style={{ fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Illustrative population
            <select className="filter-select" style={{ padding: '5px 8px', fontSize: 13 }} value={population} onChange={(e) => setPopulation(Number(e.target.value))}>
              <option value={100}>100</option>
              <option value={500}>500</option>
              <option value={1500}>1,500</option>
            </select>
          </label>
        </div>

        <div aria-hidden="true" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '16px 0 4px', minHeight: 40 }}>
          {Array.from({ length: nodeCount }).map((_, i) => (
            <span
              key={i}
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: phase === 'idle' ? 'var(--border)' : 'rgba(167, 139, 250, 0.7)',
                transition: 'background 0.4s ease',
              }}
            />
          ))}
        </div>
        <p className="mono muted" style={{ fontSize: 12, margin: '0 0 8px' }}>
          Decorative user-node density only ({nodeCount} nodes shown). Changes no processing behavior.
        </p>

        <ol className="demo__stage-list">
          {STAGES.map((s, i) => {
            const active =
              (s.key === 'received' && phase !== 'idle') ||
              (s.key === 'processing' && ['processing', 'paused', 'recovered', 'stored'].includes(phase)) ||
              (s.key === 'stored' && ['stored', 'recovered'].includes(phase))
            const failed = s.key === 'processing' && phase === 'paused'
            return (
              <li key={s.key} style={active ? { borderColor: failed ? '#f87171' : 'var(--accent)' } : undefined}>
                <span>
                  <strong>{i + 1}. {s.label}</strong>
                  <br />
                  <span className="muted" style={{ fontSize: 13 }}>{s.desc}</span>
                </span>
                <span className={`demo__status ${failed ? 'demo__status--err' : active ? 'demo__status--ok' : ''}`}>
                  {failed ? 'Paused — issue' : active ? 'Reached' : 'Pending'}
                </span>
              </li>
            )
          })}
        </ol>

        <p className={`demo__status ${statusText[phase].cls}`} role="status">{statusText[phase].text}</p>

        <div className="demo-controls">
          <button type="button" className="btn btn--primary btn--small" onClick={run} disabled={phase === 'received' || phase === 'processing'}>
            Run example
          </button>
          {phase === 'paused' && (
            <button type="button" className="btn btn--ghost btn--small" onClick={recover}>
              Simulate recovery action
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

import { useState } from 'react'

const SYSTEMS = ['Sample ERP', 'Sample connected platform', 'Sample business application']

const INBOUND = `{
  "messageId": "DEMO-001",
  "recordType": "sample-record",
  "source": "Sample ERP",
  "data": {
    "reference": "DEMO-REF",
    "status": "ready"
  }
}`

export default function ApiMissionControl() {
  const [source, setSource] = useState(SYSTEMS[0])
  const [dest, setDest] = useState(SYSTEMS[1])
  const [scenario, setScenario] = useState<'normal' | 'failure'>('normal')
  const [stage, setStage] = useState<'idle' | 'validated' | 'mapped' | 'failed' | 'delivered' | 'retried'>('idle')

  const sameError = source === dest

  const run = () => setStage('validated')
  const map = () => setStage('mapped')
  const deliver = () => setStage(scenario === 'failure' ? 'failed' : 'delivered')
  const retry = () => setStage('retried')
  const reset = () => setStage('idle')

  const OUTBOUND = `{
  "recordReference": "DEMO-REF",
  "processingState": "ready",
  "origin": "${source}",
  "destination": "${dest}"
}`

  const status: Record<typeof stage, { text: string; cls: string }> = {
    idle: { text: 'Ready — choose distinct source and destination systems, then run the example.', cls: '' },
    validated: { text: 'Stage 1 complete: message structure validated (simulated).', cls: 'demo__status--warn' },
    mapped: { text: 'Stage 2 complete: fields mapped to the illustrative outgoing representation.', cls: 'demo__status--warn' },
    failed: { text: 'Simulated temporary delivery failure (fictional). A local retry is available.', cls: 'demo__status--err' },
    delivered: { text: 'Stage 3 complete: simulated delivery succeeded. Demo status only — not a real HTTP response.', cls: 'demo__status--ok' },
    retried: { text: 'Local retry succeeded in the simulation. Demo status only.', cls: 'demo__status--ok' },
  }

  return (
    <div className="demo" aria-label="API Mission Control demonstration">
      <div className="demo__head">
        <span className="demo__name">API MISSION CONTROL</span>
        <span className="demo__label">Interactive integration illustration — synthetic data, no live API calls.</span>
      </div>
      <div className="demo__body">
        <p className="muted" style={{ fontSize: 14.5 }}>
          Generic illustration of message validation, transformation and simulated delivery between fictional systems.
          These labels do not represent actual Oracle ERP or Stripe API routes.
        </p>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 8 }}>
          <label className="mono muted" style={{ fontSize: 12.5, display: 'grid', gap: 6 }}>
            Source
            <select className="filter-select" value={source} onChange={(e) => { setSource(e.target.value); reset() }}>
              {SYSTEMS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="mono muted" style={{ fontSize: 12.5, display: 'grid', gap: 6 }}>
            Destination
            <select className="filter-select" value={dest} onChange={(e) => { setDest(e.target.value); reset() }}>
              {SYSTEMS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <div className="demo-scenarios" role="group" aria-label="Delivery scenario" style={{ alignSelf: 'flex-end' }}>
            <button type="button" className="demo-scenario" aria-pressed={scenario === 'normal'} onClick={() => { setScenario('normal'); reset() }}>
              Normal delivery
            </button>
            <button type="button" className="demo-scenario" aria-pressed={scenario === 'failure'} onClick={() => { setScenario('failure'); reset() }}>
              Example temporary failure
            </button>
          </div>
        </div>

        {sameError && (
          <p className="demo__status demo__status--err" role="alert">
            Source and destination must be distinct systems. Please choose different values.
          </p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14, margin: '14px 0' }}>
          <div>
            <p className="mono muted" style={{ fontSize: 12, margin: '0 0 6px' }}>Fictional inbound message</p>
            <div className="demo-json">{INBOUND}</div>
          </div>
          {(stage === 'mapped' || stage === 'failed' || stage === 'delivered' || stage === 'retried') && (
            <div>
              <p className="mono muted" style={{ fontSize: 12, margin: '0 0 6px' }}>Illustrative outgoing representation</p>
              <div className="demo-json">{OUTBOUND}</div>
            </div>
          )}
        </div>

        <p className={`demo__status ${status[stage].cls}`} role="status">{status[stage].text}</p>

        <div className="demo-controls">
          <button type="button" className="btn btn--primary btn--small" onClick={run} disabled={sameError || stage !== 'idle'}>
            Run example
          </button>
          <button type="button" className="btn btn--ghost btn--small" onClick={map} disabled={stage !== 'validated'}>
            Map to outgoing format
          </button>
          <button type="button" className="btn btn--primary btn--small" onClick={deliver} disabled={stage !== 'mapped'}>
            Simulate delivery
          </button>
          {stage === 'failed' && (
            <button type="button" className="btn btn--ghost btn--small" onClick={retry}>
              Retry delivery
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

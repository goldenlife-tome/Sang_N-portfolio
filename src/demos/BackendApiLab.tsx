import { useState } from 'react'

type Result =
  | { kind: 'ok'; body: string }
  | { kind: 'notfound'; body: string }
  | { kind: 'badrequest'; body: string }

const STAGE_NAMES = ['Receive request', 'Validate input', 'Execute application logic', 'Retrieve sample record', 'Return JSON response']

export default function BackendApiLab() {
  const [value, setValue] = useState('DEMO-001')
  const [stages, setStages] = useState<string[]>([])
  const [result, setResult] = useState<Result | null>(null)

  const simulate = () => {
    const id = value.trim()
    const validFormat = /^DEMO-\d{3}$/.test(id)
    if (!validFormat) {
      setStages(['Receive request — GET /api/demo/records/' + id, 'Validate input — rejected (format invalid)', 'Application logic — skipped', 'Record retrieval — skipped', 'Return response — 400 Bad Request'])
      setResult({ kind: 'badrequest', body: '{\n  "error": "Invalid record ID",\n  "message": "Expected format: DEMO-001"\n}' })
      return
    }
    if (id === 'DEMO-001') {
      setStages(STAGE_NAMES.map((s) => `${s} — passed`))
      setResult({ kind: 'ok', body: '{\n  "id": "DEMO-001",\n  "name": "Sample business record",\n  "status": "Active"\n}' })
    } else {
      setStages([
        'Receive request — GET /api/demo/records/' + id,
        'Validate input — passed',
        'Execute application logic — passed',
        'Retrieve sample record — not found',
        'Return response — 404 Not Found',
      ])
      setResult({ kind: 'notfound', body: `{\n  "error": "Record not found",\n  "recordId": "${id}"\n}` })
    }
  }

  const reset = () => {
    setStages([])
    setResult(null)
    setValue('DEMO-001')
  }

  const statusCls = result?.kind === 'ok' ? 'demo__status--ok' : result ? 'demo__status--err' : ''

  return (
    <div className="demo" aria-label="Backend API Lab demonstration">
      <div className="demo__head">
        <span className="demo__name">BACKEND API LAB</span>
        <span className="demo__label">Interactive backend API illustration — fictional data, simulated responses, no live API calls.</span>
      </div>
      <div className="demo__body">
        <p className="muted" style={{ fontSize: 14.5 }}>
          A deterministic illustration of a conceptual request lifecycle for a fictional route{' '}
          <span className="mono">GET /api/demo/records/&#123;id&#125;</span>. This is a visual example route, not a real
          API endpoint, and your input never leaves this page. The reported 35% performance improvement is a separate
          fact and is not reproduced here.
        </p>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            className="filter-input"
            style={{ minWidth: 200 }}
            aria-label="Sample record ID (format DEMO-001)"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setStages([])
              setResult(null)
            }}
            placeholder="DEMO-001"
          />
          {['DEMO-001', 'DEMO-404', 'INVALID'].map((preset) => (
            <button
              key={preset}
              type="button"
              className="demo-scenario"
              onClick={() => {
                setValue(preset)
                setStages([])
                setResult(null)
              }}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="demo-controls">
          <button type="button" className="btn btn--primary btn--small" onClick={simulate}>
            Simulate request
          </button>
          <button type="button" className="btn btn--ghost btn--small" onClick={reset}>
            Reset
          </button>
        </div>

        {stages.length > 0 && (
          <ol className="demo__stage-list" style={{ marginTop: 16 }}>
            {stages.map((s, i) => (
              <li key={i}>
                <span>{s}</span>
                <span className={`demo__status ${s.includes('rejected') || s.includes('not found') || s.includes('skipped') || s.includes('400') || s.includes('404') ? 'demo__status--err' : 'demo__status--ok'}`}>
                  {s.includes('rejected') ? 'Rejected' : s.includes('skipped') ? 'Skipped' : s.includes('not found') ? 'Not found' : 'Passed'}
                </span>
              </li>
            ))}
          </ol>
        )}

        {result && (
          <>
            <p className={`demo__status ${statusCls}`} role="status">
              {result.kind === 'ok' && 'Simulated 200 OK'}
              {result.kind === 'notfound' && 'Simulated 404 Not Found'}
              {result.kind === 'badrequest' && 'Simulated 400 Bad Request — validation rejected'}
            </p>
            <div className="demo-json" style={{ marginTop: 8 }}>{result.body}</div>
          </>
        )}
      </div>
    </div>
  )
}

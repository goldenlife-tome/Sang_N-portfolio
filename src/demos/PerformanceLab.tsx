import { useState } from 'react'

const AREAS = [
  {
    key: 'sources',
    label: 'Data sources',
    text: 'Source queries and data retrieval can dominate refresh and render time. Inefficient source queries or excessive data retrieval are common investigation areas.',
  },
  {
    key: 'model',
    label: 'Semantic model',
    text: 'Relationships, cardinality and storage mode influence how efficiently the model answers queries. These are general modeling considerations.',
  },
  {
    key: 'calcs',
    label: 'Calculations',
    text: 'Complex measure logic can affect execution time depending on how and where evaluation occurs. A general investigation area, not a confirmed cause.',
  },
  {
    key: 'visuals',
    label: 'Report visuals',
    text: 'Rendering and interaction costs grow with visual count and complexity. Reducing visual load is a common optimization direction.',
  },
]

export default function PerformanceLab() {
  const [area, setArea] = useState<string>('sources')

  return (
    <div className="demo" aria-label="Performance Lab demonstration">
      <div className="demo__head">
        <span className="demo__name">PERFORMANCE LAB</span>
        <span className="demo__label">Interactive diagnostic illustration — synthetic data; not a live benchmark.</span>
      </div>
      <div className="demo__body">
        <p className="muted" style={{ fontSize: 14.5 }}>
          Part 1 shows the reported loading-time comparison. Part 2 offers a diagnostic explorer of general
          investigation areas — these are possible focus areas, not confirmed root causes or measured savings.
        </p>

        <h3 style={{ fontSize: 16 }}>Reported comparison</h3>
        <div style={{ display: 'grid', gap: 10, margin: '12px 0 24px' }}>
          <div>
            <div className="mono muted" style={{ fontSize: 12.5, marginBottom: 4 }}>Before: 12 seconds</div>
            <div style={{ height: 26, borderRadius: 6, background: 'linear-gradient(90deg, var(--surface-2), var(--border))', width: '100%', maxWidth: 560, border: '1px solid var(--border)' }} />
          </div>
          <div>
            <div className="mono muted" style={{ fontSize: 12.5, marginBottom: 4 }}>
              After: under 2 seconds (upper bound — exact post-optimization time not specified)
            </div>
            <div
              style={{
                height: 26,
                borderRadius: 6,
                width: `${(2 / 12) * 100}%`,
                maxWidth: 560,
                border: '1px dashed var(--ai)',
                background: 'repeating-linear-gradient(45deg, rgba(45,212,191,0.18) 0 6px, transparent 6px 12px)',
              }}
            />
          </div>
        </div>
        <p className="mono muted" style={{ fontSize: 12.5 }}>
          Over 83% reduction (calculated from the reported values). Caption: reported dashboard loading time — 12
          seconds before, under 2 seconds after. Exact post-optimization latency and benchmark methodology were not
          provided.
        </p>

        <h3 style={{ fontSize: 16 }}>Diagnostic explorer</h3>
        <div className="demo-scenarios" role="group" aria-label="Diagnostic area selection">
          {AREAS.map((a) => (
            <button
              key={a.key}
              type="button"
              className="demo-scenario"
              aria-pressed={area === a.key}
              onClick={() => setArea(a.key)}
            >
              {a.label}
            </button>
          ))}
        </div>
        <div className="panel" style={{ padding: '16px 18px', marginTop: 14 }} role="status">
          <p style={{ margin: 0, fontSize: 14.5, color: 'var(--muted)' }}>
            {AREAS.find((a) => a.key === area)?.text}
          </p>
        </div>
      </div>
    </div>
  )
}

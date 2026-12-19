import { useState } from 'react'

export default function InvoiceAutomationSimulator() {
  const [scenario, setScenario] = useState<'valid' | 'missing'>('valid')
  const [stage, setStage] = useState<'idle' | 'extracted' | 'validated' | 'exception' | 'corrected' | 'delivered'>('idle')
  const [correction, setCorrection] = useState('')

  const extractedFields =
    scenario === 'valid'
      ? { 'Invoice reference': 'DEMO-001', Supplier: 'Sample Supplier', Total: '125.00 (illustrative value only)' }
      : { 'Invoice reference': 'DEMO-001', Supplier: 'Sample Supplier', Total: '— missing —' }

  const runExtraction = () => setStage('extracted')
  const runValidation = () => setStage(scenario === 'valid' ? 'validated' : 'exception')
  const applyCorrection = () => {
    setCorrection(correction)
    setStage('corrected')
  }
  const deliver = () => setStage('delivered')
  const reset = () => {
    setStage('idle')
    setCorrection('')
  }

  const status: Record<typeof stage, { text: string; cls: string }> = {
    idle: { text: 'Ready — choose a scenario, then run extraction.', cls: '' },
    extracted: { text: 'Extraction complete (simulated). Fields shown below are predefined synthetic values.', cls: 'demo__status--warn' },
    validated: { text: 'Validation passed — simulated connector delivery available.', cls: 'demo__status--ok' },
    exception: { text: 'Validation paused: required field "Total" is missing in the synthetic invoice. Enter a synthetic value or apply the sample correction.', cls: 'demo__status--err' },
    corrected: { text: 'Sample correction applied — revalidation passed.', cls: 'demo__status--ok' },
    delivered: { text: 'Simulated delivery complete — demo status only. No data was sent to any service.', cls: 'demo__status--ok' },
  }

  return (
    <div className="demo" aria-label="Invoice Automation Simulator demonstration">
      <div className="demo__head">
        <span className="demo__name">INVOICE AUTOMATION SIMULATOR</span>
        <span className="demo__label">Interactive conceptual demo — synthetic data, no live AI or external integration.</span>
      </div>
      <div className="demo__body">
        <p className="muted" style={{ fontSize: 14.5 }}>
          Follows a fixed, fictional sample invoice (reference DEMO-001, supplier Sample Supplier, total 125.00
          illustrative) through simulated extraction, validation, exception handling and delivery. The reported 80%
          processing-time reduction is a separate fact and is not reproduced by this simulation.
        </p>

        <div className="demo-scenarios" role="group" aria-label="Scenario selection">
          <button type="button" className="demo-scenario" aria-pressed={scenario === 'valid'} onClick={() => { setScenario('valid'); reset() }}>
            Valid sample invoice
          </button>
          <button type="button" className="demo-scenario" aria-pressed={scenario === 'missing'} onClick={() => { setScenario('missing'); reset() }}>
            Missing total (exception example)
          </button>
        </div>

        <div className="demo-json" style={{ margin: '14px 0' }}>
{`Sample invoice preview (synthetic)
  Reference: DEMO-001
  Supplier:  Sample Supplier
  Total:     ${scenario === 'valid' || stage === 'corrected' ? '125.00' : '(not present)'}`}
        </div>

        {stage !== 'idle' && (
          <>
            <p className="mono muted" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
              Extracted fields (predefined)
            </p>
            <div className="demo-json">
{Object.entries(extractedFields).map(([k, v]) => `${k}: ${v}${k === 'Total' && stage === 'corrected' ? ' (corrected to 125.00)' : ''}`).join('\n')}
            </div>
          </>
        )}

        <p className={`demo__status ${status[stage].cls}`} role="status" style={{ marginTop: 14 }}>
          {status[stage].text}
        </p>

        <div className="demo-controls">
          <button type="button" className="btn btn--primary btn--small" onClick={runExtraction} disabled={stage !== 'idle'}>
            Run extraction
          </button>
          <button type="button" className="btn btn--ghost btn--small" onClick={runValidation} disabled={stage !== 'extracted'}>
            Continue to validation
          </button>
          {stage === 'exception' && (
            <>
              <input
                className="filter-input"
                style={{ minWidth: 140, padding: '7px 10px', fontSize: 13.5 }}
                placeholder="Synthetic total"
                aria-label="Enter synthetic total value"
                value={correction}
                onChange={(e) => setCorrection(e.target.value)}
              />
              <button type="button" className="btn btn--ghost btn--small" onClick={applyCorrection}>
                Apply sample correction
              </button>
            </>
          )}
          {(stage === 'validated' || stage === 'corrected') && (
            <button type="button" className="btn btn--primary btn--small" onClick={deliver}>
              Simulate connector delivery
            </button>
          )}
          <button type="button" className="btn btn--ghost btn--small" onClick={reset}>
            Reset
          </button>
        </div>

        {stage === 'delivered' && (
          <div className="demo-json" style={{ marginTop: 14 }}>
{`{"invoiceReference":"DEMO-001","supplier":"Sample Supplier","total":"125.00","status":"simulated-delivered"}`}
          </div>
        )}
      </div>
    </div>
  )
}

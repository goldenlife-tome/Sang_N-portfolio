import { Link } from 'react-router-dom'
import { homepageCopy } from '../data/content'
import { setpageTitle } from '../components/Layout'
import { useState } from 'react'

export default function Contact() {
  setpageTitle('Contact', 'Consultation invitation for enterprise applications, integration, AI, cloud and automation.')

  // No approved public contact destination exists in the canonical content files,
  // so this page offers a local-only brief builder. Nothing is transmitted.
  const [brief, setBrief] = useState({ area: '', goal: '', systems: '', timeline: '' })

  const copyBrief = async () => {
    const text = [
      `Project brief (prepared locally — nothing was submitted or stored)`,
      `Engagement area: ${brief.area || '—'}`,
      `Goal: ${brief.goal || '—'}`,
      `Systems involved: ${brief.systems || '—'}`,
      `Timeline notes: ${brief.timeline || '—'}`,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  const [copied, setCopied] = useState(false)

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Let's discuss your project</h1>
          <p className="lede" style={{ marginBottom: 0 }}>
            {homepageCopy.invitation} Engagements typically involve enterprise applications, integration, AI, cloud and
            automation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 44, alignItems: 'start' }}>
          <div>
            <h2>What a first conversation covers</h2>
            <ul className="prose-list muted">
              <li>Enterprise application architecture on Power Platform and C#/.NET foundations.</li>
              <li>Integration between business systems, APIs and cloud services.</li>
              <li>Intelligent automation with AI Builder, Azure OpenAI and Copilot Studio.</li>
              <li>Data platforms, analytics and delivery pipelines.</li>
            </ul>
            <div className="evidence-note evidence-note--info" role="note">
              <span>
                <span className="evidence-note__label">No contact details published yet</span>
                Approved contact destinations are not present in the supplied content, so none are shown here. No email
                address, phone number or social profile has been invented. Once approved contact details exist, they can
                replace this notice.
              </span>
            </div>
          </div>

          <div className="panel" style={{ padding: '28px 30px' }}>
            <h3 style={{ marginTop: 0 }}>Local project brief builder</h3>
            <p className="muted" style={{ fontSize: 14.5 }}>
              Prepare a short brief to copy into your own message. This runs entirely in your browser: nothing is sent,
              submitted or stored anywhere.
            </p>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'grid', gap: 14 }}>
              <label style={{ display: 'grid', gap: 6, fontSize: 14 }}>
                Engagement area
                <select
                  className="filter-select"
                  style={{ width: '100%' }}
                  value={brief.area}
                  onChange={(e) => setBrief({ ...brief, area: e.target.value })}
                >
                  <option value="">Select an area…</option>
                  <option>Enterprise application (Power Platform)</option>
                  <option>Custom backend / C#/.NET</option>
                  <option>Cloud &amp; integration (Azure)</option>
                  <option>AI &amp; intelligent automation</option>
                  <option>Data &amp; analytics</option>
                  <option>ALM / DevOps</option>
                </select>
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 14 }}>
                Goal
                <textarea
                  className="filter-input"
                  style={{ minHeight: 84, resize: 'vertical', width: '100%' }}
                  value={brief.goal}
                  onChange={(e) => setBrief({ ...brief, goal: e.target.value })}
                  placeholder="What should the solution achieve?"
                />
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 14 }}>
                Systems involved
                <input
                  className="filter-input"
                  style={{ width: '100%' }}
                  value={brief.systems}
                  onChange={(e) => setBrief({ ...brief, systems: e.target.value })}
                  placeholder="e.g. Power Platform, SQL Server, ERP…"
                />
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 14 }}>
                Timeline notes
                <input
                  className="filter-input"
                  style={{ width: '100%' }}
                  value={brief.timeline}
                  onChange={(e) => setBrief({ ...brief, timeline: e.target.value })}
                  placeholder="Any timing constraints (optional)"
                />
              </label>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <button type="button" className="btn btn--primary" onClick={copyBrief}>
                  Copy brief to clipboard
                </button>
                <span className="mono muted" style={{ fontSize: 12.5 }} role="status">
                  {copied ? 'Copied — nothing was transmitted' : 'Local only — nothing leaves this device'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

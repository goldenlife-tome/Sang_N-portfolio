import { Link } from 'react-router-dom'
import { profile } from '../data/content'
import { setpageTitle } from '../components/Layout'

export default function About() {
  setpageTitle('About', 'Professional summary, background and engineering approach of Sang N.')

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>Enterprise solution architecture, end to end</h1>
          <p className="lede" style={{ marginBottom: 0 }}>
            {profile.name} — {profile.location} · {profile.experience} of enterprise software delivery
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)', gap: 48 }} 
             >
          <div>
            {profile.summary.map((para, i) => (
              <p key={i} style={{ fontSize: i === 0 ? 18.5 : 16.5, color: i === 0 ? 'var(--text)' : 'var(--muted)' }}>
                {para}
              </p>
            ))}
          </div>
          <aside className="panel" style={{ padding: '26px 28px', height: 'fit-content' }}>
            <h3 style={{ marginTop: 0 }}>Professional positioning</h3>
            {profile.positioning.map((line, i) => (
              <p key={i} className="muted" style={{ fontSize: 14.5, marginBottom: 10 }}>
                {line}
              </p>
            ))}
          </aside>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <p className="eyebrow">Industries and domains</p>
          <h2>Experience across enterprise sectors</h2>
          <div className="tag-list" style={{ margin: '20px 0 40px' }}>
            {profile.industries.map((ind) => (
              <span className="tag" key={ind}>{ind}</span>
            ))}
          </div>

          <p className="eyebrow">Why work with me</p>
          <h2>How I help organizations</h2>
          <div className="grid grid--3" style={{ marginTop: 28 }}>
            {profile.whyWorkWithMe.map((item) => (
              <div className="panel" key={item.label} style={{ padding: '22px 24px' }}>
                <h3 style={{ fontSize: 17, margin: '0 0 8px' }}>{item.label}</h3>
                <p className="muted" style={{ fontSize: 14.5, margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/experience" className="btn btn--ghost">View experience timeline</Link>
            <Link to="/contact" className="btn btn--primary">Discuss Your Project</Link>
          </div>
        </div>
      </section>
    </>
  )
}

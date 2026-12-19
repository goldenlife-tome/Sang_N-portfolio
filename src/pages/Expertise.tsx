import { Link } from 'react-router-dom'
import { expertise, projects } from '../data/content'
import { setpageTitle } from '../components/Layout'
import type { ConnectingCapability, Foundation } from '../data/types'

function relatedProjects(tagNames: string[]) {
  return projects.filter((p) => p.capabilityTags.some((t) => tagNames.includes(t)) || p.technologies.some((t) => tagNames.includes(t)))
}

function CapabilityCard({
  name,
  color,
  skills,
  kind,
}: {
  name: string
  color: string
  skills: string[]
  kind: 'Foundation' | 'Connecting capability'
}) {
  const related = kind === 'Connecting capability' ? relatedProjects(skills) : []
  return (
    <div className="panel" style={{ padding: '24px 26px', borderTop: `3px solid ${color}` }}>
      <span className="tag tag--accent" style={{ '--tag-color': color } as React.CSSProperties}>
        {kind}
      </span>
      <h3 style={{ margin: '14px 0 12px' }}>{name}</h3>
      <ul className="prose-list muted" style={{ fontSize: 14.5, marginBottom: related.length ? 16 : 0 }}>
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {related.length > 0 && (
        <div>
          <p className="mono" style={{ fontSize: 11.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
            Related projects
          </p>
          <ul className="prose-list" style={{ fontSize: 14.5, marginBottom: 0 }}>
            {related.slice(0, 4).map((p) => (
              <li key={p.id}>
                <Link to={p.route}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function Expertise() {
  setpageTitle('Expertise', 'Accessible map of Power Platform, C#/.NET and complementary capabilities.')

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Expertise</p>
          <h1>{expertise.title}</h1>
          <p className="lede" style={{ marginBottom: 0 }}>{expertise.description}</p>
          <p className="evidence-note evidence-note--info" style={{ marginTop: 22, maxWidth: 760 }}>
            <span>
              <span className="evidence-note__label">Scope</span>
              {expertise.scope}
            </span>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Foundations</p>
          <h2>Two equally weighted engineering foundations</h2>
          <div className="grid grid--2" style={{ marginTop: 28 }}>
            {expertise.foundations.map((f: Foundation) => (
              <CapabilityCard key={f.id} name={f.name} color={f.color} skills={f.skills} kind="Foundation" />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="eyebrow">Connecting capabilities</p>
          <h2>Six groups that extend the foundations</h2>
          <div className="grid grid--3" style={{ marginTop: 28 }}>
            {expertise.connectingCapabilities.map((c: ConnectingCapability) => (
              <CapabilityCard key={c.id} name={c.name} color={c.color} skills={c.skills} kind="Connecting capability" />
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
          <Link to="/projects" className="btn btn--primary">See projects applying these capabilities</Link>
          <Link to="/architecture" className="btn btn--ghost">Explore the Architecture Lab</Link>
        </div>
      </section>
    </>
  )
}

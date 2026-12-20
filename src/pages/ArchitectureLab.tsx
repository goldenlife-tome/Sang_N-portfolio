import { Link } from 'react-router-dom'
import { projects } from '../data/content'
import { setpageTitle } from '../components/Layout'
import ArchFigure from '../components/ArchFigure'

export default function ArchitectureLab() {
  setpageTitle('Architecture Lab', 'Conceptual architecture gallery for all 13 draft case studies.')

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Architecture Lab</p>
          <h1>Conceptual architecture gallery</h1>
          <p className="lede" style={{ marginBottom: 0 }}>
            All thirteen supplied conceptual architecture diagrams, with captions and links to their case studies.
            Every diagram is an original conceptual illustration of capabilities — none are authentic system
            screenshots, actual infrastructure or verified production topology.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="evidence-note evidence-note--info" role="note" style={{ marginBottom: 36, maxWidth: 860 }}>
            <span>
              <span className="evidence-note__label">Conceptual, not production</span>
              These illustrations describe technology relationships documented in the supplied case-study material.
              Specific services, integration routes, deployment details and infrastructure were mostly not supplied and
              are not implied by the drawings.
            </span>
          </div>

          <div className="grid grid--2">
            {projects.map((p) => (
              <article className="card" key={p.id}>
                <div className="arch-card" style={{ padding: 0, gap: 0 }}>
                  <div style={{ padding: '18px 22px 4px' }}>
                    <span className="mono" style={{ fontSize: 11.5, letterSpacing: '0.12em', color: p.accent }}>
                      {p.id} — {p.category}
                    </span>
                    <h2 className="arch-card__title" style={{ margin: '6px 0 0' }}>
                      <Link to={p.route} style={{ color: 'inherit' }}>
                        {p.title}
                      </Link>
                    </h2>
                  </div>
                  <div style={{ padding: '12px 22px 20px' }}>
                    <ArchFigure
                      src={p.architecture.path}
                      alt={p.architecture.alt}
                      caption={p.architecture.caption}
                      loading="lazy"
                    />
                  </div>
                  <div style={{ padding: '0 22px 22px' }}>
                    <Link to={p.route} className="btn btn--ghost btn--small">
                      Read the case study
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import { Link, useParams } from 'react-router-dom'
import { caseStudyFor, findProjectByRoute, getNeighbors } from '../data/content'
import { setpageTitle } from '../components/Layout'
import ArchFigure from '../components/ArchFigure'
import { useEffect } from 'react'
import type { CaseSection } from '../data/types'

function Section({ section }: { section: CaseSection }) {
  return (
    <section className="case-section" aria-labelledby={`sec-${section.heading.replace(/\W+/g, '-')}`}>
      <h2 id={`sec-${section.heading.replace(/\W+/g, '-')}`}>{section.heading}</h2>
      {section.paragraphs.map((p, i) => (
        <p key={i} style={{ color: 'var(--muted)' }}>{p}</p>
      ))}
      {section.numbered.length > 0 && (
        <ol className="prose-list muted">
          {section.numbered.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      )}
      {section.bullets.length > 0 && (
        <ul className="prose-list muted">
          {section.bullets.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = findProjectByRoute(`/projects/${slug ?? ''}`)
  const caseStudy = project ? caseStudyFor(project) : undefined

  setpageTitle(project ? project.title : 'Case study not found', project?.subtitle)

  useEffect(() => {
    if (!project) return
    const archSection = document.getElementById('architecture-figure')
    // Architecture figure rendered below; no-op anchor handling
  }, [project])

  if (!project || !caseStudy) {
    return (
      <section className="section">
        <div className="container">
          <h1>Case study not found</h1>
          <p className="muted">The requested case study does not exist in this preview.</p>
          <Link to="/projects" className="btn btn--primary">Back to projects</Link>
        </div>
      </section>
    )
  }

  const { prev, next } = getNeighbors(project)
  const evidenceClass =
    project.evidence.type === 'user-reported-achievement' ? 'evidence-note' : 'evidence-note evidence-note--info'

  const isArch = (heading: string) => heading === 'Conceptual technical architecture'
  const isOutcome = (heading: string) => heading.startsWith('Reported')

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep">/</span>
            <Link to="/projects">Projects</Link>
            <span className="breadcrumb__sep">/</span>
            <span aria-current="page">{project.title}</span>
          </nav>
          <div className="case-hero">
            <div>
              <p className="eyebrow" style={{ color: project.accent }}>{project.category}</p>
              <h1 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)' }}>{project.title}</h1>
              <p className="lede" style={{ marginBottom: 0 }}>{project.subtitle}</p>
              <ul className="case-meta">
                {project.company && (
                  <li>
                    <strong>Company:</strong> {project.company}
                  </li>
                )}
                {project.client && (
                  <li>
                    <strong>Client:</strong> {project.client} <span className="mono" style={{ fontSize: 12 }}>(company-reported)</span>
                  </li>
                )}
                {project.role && (
                  <li>
                    <strong>Role:</strong> {project.role}
                  </li>
                )}
                <li>
                  <strong>Technologies:</strong> {project.technologies.length ? project.technologies.join(', ') : 'Not specified in supplied material'}
                </li>
              </ul>
            </div>
            <figure className="case-figure" style={{ margin: 0 }}>
              <img src={project.hero.path} alt={project.hero.alt} width={1200} height={675} fetchPriority="high" />
              <figcaption>{project.hero.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 28 }}>
        <div className={evidenceClass} role="note">
          <span>
            <span className="evidence-note__label">
              {project.evidence.type === 'user-reported-achievement' && 'User-reported achievement'}
              {project.evidence.type === 'company-or-product-reported' && 'Company/product context'}
              {project.evidence.type === 'employment-experience' && 'Employment experience'}
              {' '}· {project.evidence.reviewStatus === 'draft-review-required' ? 'Draft — review required' : project.evidence.reviewStatus}
            </span>
            {project.evidence.label}
          </span>
        </div>
      </div>

      <div className="container">
        {caseStudy.sections
          .filter((s) => !isArch(s.heading))
          .map((s, i) => (
            <Section key={i} section={s} />
          ))}

        {caseStudy.sections.filter((s) => isArch(s.heading)).map((s, i) => (
          <section className="case-section" key={i} id="architecture-figure" aria-labelledby="sec-arch">
            <h2 id="sec-arch">{s.heading}</h2>
            {s.paragraphs.map((p, j) => (
              <p key={j} style={{ color: 'var(--muted)' }}>{p}</p>
            ))}
            {s.numbered.length > 0 && (
              <ol className="prose-list muted">
                {s.numbered.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            )}
            <ArchFigure
              src={project.architecture.path}
              alt={project.architecture.alt}
              caption={project.architecture.caption}
              loading="lazy"
            />
          </section>
        ))}

        {project.sourceLinks.length > 0 && (
          <section className="case-section" aria-labelledby="sec-refs">
            <h2 id="sec-refs">Supplied public references</h2>
            <p className="muted" style={{ fontSize: 14.5 }}>
              Supplied project/company material, shown as references only; links and claims have not been independently
              reverified.
            </p>
            <ul className="prose-list">
              {project.sourceLinks.map((url) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer noopener">
                    {url}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.demo && (
          <section className="case-section" aria-labelledby="sec-demo">
            <h2 id="sec-demo">Interactive demonstration</h2>
            <p className="muted" style={{ fontSize: 14.5 }}>
              A local, conceptual simulation is available for this case. It is illustrative only: synthetic data, no
              live services, no real integrations, and it is not evidence of the reported outcome.
            </p>
            {renderDemoSlot(project.id)}
          </section>
        )}

        <nav className="case-section" aria-label="Project navigation" style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <Link to={prev.route} className="btn btn--ghost">
            ← {prev.title}
          </Link>
          <Link to={next.route} className="btn btn--ghost">
            {next.title} →
          </Link>
        </nav>
      </div>
    </>
  )
}

function renderDemoSlot(id: string) {
  switch (id) {
    case '07': {
      const Demo = require_demo('07')
      return Demo ? <Demo /> : null
    }
    case '08': {
      const Demo = require_demo('08')
      return Demo ? <Demo /> : null
    }
    case '09': {
      const Demo = require_demo('09')
      return Demo ? <Demo /> : null
    }
    case '10': {
      const Demo = require_demo('10')
      return Demo ? <Demo /> : null
    }
    case '11': {
      const Demo = require_demo('11')
      return Demo ? <Demo /> : null
    }
    case '12': {
      const Demo = require_demo('12')
      return Demo ? <Demo /> : null
    }
    case '13': {
      const Demo = require_demo('13')
      return Demo ? <Demo /> : null
    }
    default:
      return null
  }
}

import * as Demos from '../demos'

function require_demo(id: string): React.ComponentType | null {
  const map: Record<string, React.ComponentType> = {
    '07': Demos.EnterpriseScaleExplorer,
    '08': Demos.InvoiceAutomationSimulator,
    '09': Demos.PerformanceLab,
    '10': Demos.ApiMissionControl,
    '11': Demos.ReleaseControlRoom,
    '12': Demos.BackendApiLab,
    '13': Demos.AiAgentStudio,
  }
  return map[id] ?? null
}

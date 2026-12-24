import { Link } from 'react-router-dom'
import { featuredProjects, homepageCopy, expertise } from '../data/content'
import { setpageTitle } from '../components/Layout'
import ProjectCard from '../components/ProjectCard'
import HeroCanvas from '../components/HeroCanvas'

export default function Home() {
  setpageTitle('Power Platform & C#/.NET Architect', homepageCopy.introduction)

  return (
    <>
      <section className="hero hero--editorial">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="hero__tagline">{homepageCopy.tagline}</span>
            <h1>{homepageCopy.headline}</h1>
            <p className="hero__support">{homepageCopy.supporting}</p>
            <p className="lede">{homepageCopy.introduction}</p>
            <div className="hero__actions">
              <Link to="/projects" className="btn btn--primary">
                {homepageCopy.primaryAction}
              </Link>
              <Link to="/architecture" className="btn btn--ghost">
                {homepageCopy.secondaryAction}
              </Link>
            </div>
            <div className="hero__proof" aria-label="Portfolio contents">
              <span>13 case studies</span>
              <span>7 interactive labs</span>
              <span>Draft review required</span>
            </div>
          </div>
          <div className="hero__art">
            <HeroCanvas label="Interactive architecture map connecting Power Platform, C# and .NET, cloud, AI, APIs and data systems." />
            <div className="hero__art-caption">
              <span>Architecture intelligence</span>
              <span>Move across the map to inspect the connections</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="achievements-heading">
        <div className="container">
          <p className="eyebrow">Selected reported achievements</p>
          <h2 id="achievements-heading">Results from across seven-plus years of enterprise delivery</h2>
          <p className="lede" style={{ marginBottom: 32 }}>
            These are separately reported achievements, not results of one project. No independent verification or
            overall uptime guarantee is implied.
          </p>
          <div className="stat-row">
            {homepageCopy.achievements.map((a) => (
              <div className="stat" key={a.metric}>
                <div className="stat__value">{a.metric}</div>
                <div className="stat__label">{a.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="capabilities-heading" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="eyebrow">Capability overview</p>
          <h2 id="capabilities-heading">Two engineering foundations, connected enterprise capabilities</h2>
          <div className="grid grid--3" style={{ marginTop: 32 }}>
            {expertise.foundations.map((f) => (
              <div className="panel" key={f.id} style={{ padding: '24px 26px', borderColor: `color-mix(in srgb, ${f.color} 45%, var(--border))` }}>
                <span className="tag tag--accent" style={{ '--tag-color': f.color } as React.CSSProperties}>
                  Foundation
                </span>
                <h3 style={{ margin: '14px 0 8px' }}>{f.name}</h3>
                <p className="muted" style={{ fontSize: 14.5, margin: 0 }}>
                  {f.skills.slice(0, 3).join(' · ')}
                </p>
              </div>
            ))}
            <div className="panel" style={{ padding: '24px 26px' }}>
              <span className="tag">Connecting capabilities</span>
              <h3 style={{ margin: '14px 0 8px' }}>Cloud · AI · Integration · Data · DevOps · M365</h3>
              <p className="muted" style={{ fontSize: 14.5, margin: 0 }}>
                Six capability groups that connect the two foundations to enterprise systems and modern data platforms.
              </p>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <Link to="/expertise" className="btn btn--ghost">
              View the full capability map
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <p className="eyebrow">Featured work</p>
          <h2 id="featured-heading">Selected case studies</h2>
          <div className="grid grid--3" style={{ marginTop: 32 }}>
            {featuredProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link to="/projects" className="btn btn--ghost">
              Browse all 13 projects
            </Link>
          </div>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="approach-heading">
        <div className="container">
          <div className="panel" style={{ padding: '32px 34px', display: 'grid', gap: 18 }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>Engineering approach</p>
              <h2 id="approach-heading" style={{ fontSize: 'clamp(22px, 2.6vw, 30px)' }}>
                {homepageCopy.approach}
              </h2>
              <p className="muted" style={{ marginBottom: 0 }}>{homepageCopy.about}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
              <Link to="/contact" className="btn btn--primary">
                {homepageCopy.contactAction}
              </Link>
              <span className="muted" style={{ fontSize: 14.5 }}>{homepageCopy.invitation}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

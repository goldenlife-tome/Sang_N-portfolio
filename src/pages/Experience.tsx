import { profile } from '../data/content'
import { setpageTitle } from '../components/Layout'

export default function Experience() {
  setpageTitle('Experience', 'Employment history of Sang N with supplied dates, including overlapping roles.')

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Experience</p>
          <h1>Employment history</h1>
          <p className="lede" style={{ marginBottom: 0 }}>
            Roles, employers and dates exactly as supplied. Freelance work overlapped with employed roles; the supplied
            dates and overlaps are preserved as given.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ol className="timeline">
            {profile.roles.map((role, i) => (
              <li key={i}>
                <p className="timeline__dates">{role.dates}</p>
                <h2 style={{ fontSize: 'clamp(19px, 2.2vw, 25px)', marginBottom: 2 }}>{role.title}</h2>
                <p className="timeline__org">{role.org}</p>
                {role.paragraphs.map((para, j) => (
                  <p key={j} className="muted" style={{ fontSize: 15.5, marginBottom: 10 }}>{para}</p>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

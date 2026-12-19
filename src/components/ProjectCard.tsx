import { Link } from 'react-router-dom'
import type { Project } from '../data/types'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to={project.route} className="card card__link" aria-label={`${project.title} case study`}>
      <div className="card__media">
        <img src={project.hero.path} alt={project.hero.alt} loading="lazy" width={640} height={360} />
      </div>
      <div className="card__body">
        <span className="eyebrow eyebrow--muted" style={{ marginBottom: 0, fontSize: 11.5 }}>
          {project.category}
        </span>
        <span className="card__title">{project.title}</span>
        <p className="muted" style={{ margin: 0, fontSize: 14.5, flex: 1 }}>
          {project.subtitle}
        </p>
        <div className="tag-list" aria-label="Technologies">
          {project.technologies.slice(0, 3).map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="tag">+{project.technologies.length - 3}</span>
          )}
        </div>
        <span className="mono" style={{ fontSize: 12.5, color: 'var(--accent)' }}>
          {project.reportedOutcome}
        </span>
      </div>
    </Link>
  )
}

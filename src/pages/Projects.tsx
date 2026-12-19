import { useMemo, useState } from 'react'
import { projects } from '../data/content'
import { setpageTitle } from '../components/Layout'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  setpageTitle('Projects', 'Searchable, filterable index of 13 draft case studies.')

  const categories = useMemo(() => Array.from(new Set(projects.map((p) => p.category))).sort(), [])
  const technologies = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.technologies))).sort(),
    []
  )

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [tech, setTech] = useState('')

  const filtered = projects.filter((p) => {
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q))
    const matchesCategory = !category || p.category === category
    const matchesTech = !tech || p.technologies.includes(tech)
    return matchesQuery && matchesCategory && matchesTech
  })

  const hasFilters = query || category || tech
  const reset = () => {
    setQuery('')
    setCategory('')
    setTech('')
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Projects</p>
          <h1>Case studies</h1>
          <p className="lede" style={{ marginBottom: 0 }}>
            Thirteen draft case studies spanning enterprise applications, Power Platform architecture, backend
            engineering, AI, integration, analytics and delivery. Company context and personal achievements are
            separately labeled on each page.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters" role="search">
            <input
              type="search"
              className="filter-input"
              placeholder="Search by title, summary or technology…"
              aria-label="Search projects"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select className="filter-select" aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select className="filter-select" aria-label="Filter by technology" value={tech} onChange={(e) => setTech(e.target.value)}>
              <option value="">All technologies</option>
              {technologies.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {hasFilters && (
              <button type="button" className="btn btn--ghost btn--small" onClick={reset}>
                Clear filters
              </button>
            )}
          </div>
          <p className="result-count" role="status">
            Showing {filtered.length} of {projects.length} case studies
          </p>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3 style={{ marginTop: 0 }}>No case studies match your filters</h3>
              <p style={{ marginBottom: 20 }}>Try a broader search term or clear the category and technology filters.</p>
              <button type="button" className="btn btn--primary btn--small" onClick={reset}>
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid--3">
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

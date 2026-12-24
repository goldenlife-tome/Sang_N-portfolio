import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/expertise', label: 'Expertise' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/architecture', label: 'Architecture Lab' },
]

export function setpageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} — Sang N (Private Preview)`
    const meta = document.querySelector('meta[name="description"]')
    if (meta && description) meta.setAttribute('content', description)
  }, [title, description])
}

export function useScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}

function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="wordmark">
          SANG&nbsp;N<span className="wordmark__dot">.</span>
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav aria-label="Primary">
          <ul className={`nav-links${open ? ' open' : ''}`} id="primary-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-cta">
              <NavLink to="/contact" className={({ isActive }) => `btn btn--primary btn--small${isActive ? ' active' : ''}`}>
                Discuss Your Project
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <Link to="/" className="wordmark" style={{ fontSize: 16 }}>
            SANG&nbsp;N<span className="wordmark__dot">.</span>
          </Link>
          <p className="muted" style={{ margin: '8px 0 0', fontSize: 13.5 }}>
            Power Platform &amp; C#/.NET Architect — Hanoi, Vietnam. Private development preview; all case studies are
            drafts pending review.
          </p>
        </div>
        <ul className="site-footer__nav">
          <li><Link to="/about">About</Link></li>
          <li><Link to="/expertise">Expertise</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/experience">Experience</Link></li>
          <li><Link to="/architecture">Architecture Lab</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
    </footer>
  )
}

export default function Layout() {
  useScrollReset()
  const { pathname } = useLocation()

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="review-banner" role="note">
        <div className="container">
          <strong>Private preview</strong>
          <span>All 13 case studies are draft-review-required. Not indexed, not for distribution, not approved for publication.</span>
        </div>
      </div>
      <Header />
      <main id="main-content">
        <div className="page-shell" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  )
}

import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import AmbientCanvas from './AmbientCanvas'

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
  const toggle = () => {
    const nav = document.getElementById('primary-nav')
    if (nav) nav.classList.toggle('open')
  }
  const close = () => {
    document.getElementById('primary-nav')?.classList.remove('open')
  }
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="wordmark" onClick={close}>
          SANG&nbsp;N<span className="wordmark__dot">.</span>
        </Link>
        <button className="nav-toggle" aria-expanded="false" aria-controls="primary-nav" onClick={toggle}>
          Menu
        </button>
        <nav aria-label="Primary">
          <ul className="nav-links" id="primary-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'active' : '')} onClick={close}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-cta">
              <NavLink to="/contact" className={({ isActive }) => `btn btn--primary btn--small${isActive ? ' active' : ''}`} onClick={close}>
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
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/expertise">Expertise</Link></li>
          <li><Link to="/architecture">Architecture Lab</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
    </footer>
  )
}

function useVisualMotion() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.classList.add('motion-ready')
    const targets = Array.from(document.querySelectorAll<HTMLElement>('main section, main .panel, main .card, main .demo, main .stat'))
    targets.forEach((target, index) => {
      target.classList.add('reveal-target', 'surface-interactive')
      target.style.setProperty('--reveal-index', String(index % 6))
    })

    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

    targets.forEach((target) => observer.observe(target))

    const cleanupTilt: Array<() => void> = []
    targets.forEach((target) => {
      const onMove = (event: PointerEvent) => {
        const rect = target.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width
        const y = (event.clientY - rect.top) / rect.height
        target.style.setProperty('--pointer-x', `${Math.round(x * 100)}%`)
        target.style.setProperty('--pointer-y', `${Math.round(y * 100)}%`)
        target.style.setProperty('--tilt-x', `${(0.5 - y) * 1.8}deg`)
        target.style.setProperty('--tilt-y', `${(x - 0.5) * 1.8}deg`)
      }
      const onLeave = () => {
        target.style.setProperty('--tilt-x', '0deg')
        target.style.setProperty('--tilt-y', '0deg')
      }
      target.addEventListener('pointermove', onMove)
      target.addEventListener('pointerleave', onLeave)
      cleanupTilt.push(() => {
        target.removeEventListener('pointermove', onMove)
        target.removeEventListener('pointerleave', onLeave)
      })
    })

    return () => {
      observer.disconnect()
      cleanupTilt.forEach((cleanup) => cleanup())
    }
  }, [pathname])
}

export default function Layout() {
  useScrollReset()
  useVisualMotion()
  const { pathname } = useLocation()
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="review-banner" role="note">
        <div className="container">
          <strong>Private preview</strong>
          <span>All 13 case studies are draft-review-required. Not indexed, not for distribution, not approved for publication.</span>
        </div>
      </div>
      <Header />
      <AmbientCanvas />
      <main id="main-content">
        <div className="page-shell" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  )
}

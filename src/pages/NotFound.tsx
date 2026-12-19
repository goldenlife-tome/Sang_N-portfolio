import { Link } from 'react-router-dom'
import { setpageTitle } from '../components/Layout'

export default function NotFound() {
  setpageTitle('Page not found')
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="lede" style={{ margin: '0 auto 28px' }}>
          The page you requested does not exist in this private preview. All draft routes are listed under Projects and
          the Architecture Lab.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn--primary">Back to home</Link>
          <Link to="/projects" className="btn btn--ghost">Browse projects</Link>
        </div>
      </div>
    </section>
  )
}

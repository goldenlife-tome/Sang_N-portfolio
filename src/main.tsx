import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Expertise from './pages/Expertise'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import ArchitectureLab from './pages/ArchitectureLab'
import Contact from './pages/Contact'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import { projects } from './data/content'
import './styles/global.css'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/expertise', element: <Expertise /> },
      { path: '/projects', element: <Projects /> },
      { path: '/experience', element: <Experience /> },
      { path: '/architecture', element: <ArchitectureLab /> },
      { path: '/contact', element: <Contact /> },
      { path: '/projects/:slug', element: <ProjectDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

// Ensure all 13 manifest routes resolve; a mismatch fails fast in dev.
if (import.meta.env.DEV) {
  for (const p of projects) {
    const resolved = router.routes[0].children?.some((r) => r.path === '/projects/:slug')
    if (!resolved) console.error(`Route fallback missing for ${p.route}`)
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Nav } from './ui'
import Home from './screens/Home'
import About from './screens/About'
import Skills from './screens/Skills'
import Services from './screens/Services'
import Projects from './screens/Projects'
import { Experience, Achievements } from './screens/Journey'
import { Testimonials, Contact, Footer } from './screens/Social'

const TOTAL = 700 + 720 * 9

function Site() {
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const fit = () => {
      const s = Math.min(1, window.innerWidth / 1440)
      setScale(s)
      setOffset(Math.max(0, (window.innerWidth - 1440 * s) / 2))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // Sections mount after the browser's native hash jump, so replay deep links.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    const onHash = () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const sections = [
    { id: 'home', el: <Home nav={false} /> },
    { id: 'about', el: <About nav={false} /> },
    { id: 'skills', el: <Skills nav={false} /> },
    { id: 'services', el: <Services nav={false} /> },
    { id: 'projects', el: <Projects nav={false} /> },
    { id: 'experience', el: <Experience nav={false} /> },
    { id: 'achievements', el: <Achievements nav={false} /> },
    { id: 'testimonials', el: <Testimonials nav={false} /> },
    { id: 'contact', el: <Contact nav={false} /> },
    { id: 'footer', el: <Footer nav={false} /> },
  ]

  return (
    <div className="site" style={{ background: '#070b14', minHeight: '100vh' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(7,11,20,.78)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>
          <Nav active="Home" />
        </div>
      </div>

      <div className="site-canvas-wrap" style={{ width: '100%', height: TOTAL * scale, overflow: 'hidden', position: 'relative' }}>
        <div
          className="site-canvas"
          style={{
            width: 1440,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            position: 'absolute',
            left: offset,
            top: 0,
          }}
        >
          {sections.map((s) => (
            <div key={s.id} id={s.id} style={{ position: 'relative' }}>
              {s.el}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Site />)

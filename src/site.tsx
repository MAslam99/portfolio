import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Nav } from './ui'
import Home from './screens/Home'
import About from './screens/About'
import Skills from './screens/Skills'
import Services from './screens/Services'
import Projects from './screens/Projects'
import CaseStudy from './screens/CaseStudy'
import { Experience, Achievements } from './screens/Journey'
import { Testimonials, Contact, Footer } from './screens/Social'

const SECTIONS = [
  { id: 'home', nav: 'Home', el: <Home /> },
  { id: 'about', nav: 'About', el: <About /> },
  { id: 'skills', nav: 'Skills', el: <Skills /> },
  { id: 'services', nav: 'Skills', el: <Services /> },
  { id: 'projects', nav: 'Projects', el: <Projects /> },
  { id: 'casestudy', nav: 'Projects', el: <CaseStudy /> },
  { id: 'experience', nav: 'Experience', el: <Experience /> },
  { id: 'achievements', nav: 'Experience', el: <Achievements /> },
  { id: 'testimonials', nav: 'Home', el: <Testimonials /> },
  { id: 'contact', nav: 'Contact', el: <Contact /> },
  { id: 'footer', nav: 'Contact', el: <Footer /> },
]

function Site() {
  const [active, setActive] = useState('Home')

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 130
      let current = 'Home'
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.offsetTop <= y) current = s.nav
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Sections mount after the browser's native hash jump, so replay deep links.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    }, 60)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="site">
      <div className="site-header">
        <Nav active={active} />
      </div>

      <main className="site-main">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id}>
            {s.el}
          </section>
        ))}
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Site />)

import type { ReactNode } from 'react'
import { PAGE, type PageKey } from './layout'
import { Nav } from './ui'
import Home from './screens/Home'
import About from './screens/About'
import Skills from './screens/Skills'
import Services from './screens/Services'
import Projects from './screens/Projects'
import CaseStudy from './screens/CaseStudy'
import { Experience, Achievements } from './screens/Journey'
import { Testimonials, Contact, Footer, DesignSystem } from './screens/Social'

const BODY: Record<PageKey, ReactNode> = {
  home: <Home />,
  about: <About />,
  skills: <Skills />,
  services: <Services />,
  projects: <Projects />,
  casestudy: <CaseStudy />,
  experience: <Experience />,
  achievements: <Achievements />,
  testimonials: <Testimonials />,
  contact: <Contact />,
  footer: <Footer />,
}

function Frame({ k }: { k: PageKey }) {
  const p = PAGE[k]
  const scale = p.frame.w / 1440
  return (
    <div
      style={{
        position: 'absolute',
        left: p.frame.x,
        top: p.frame.y,
        width: p.frame.w,
        height: p.frame.h,
        zIndex: 3,
      }}
    >
      <div className="frame-label">{p.num} — {p.label}</div>
      <div className="frame-shell" style={{ width: '100%', height: '100%' }}>
        <div style={{ width: 1440, height: p.design, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          {k !== 'footer' && <Nav active={p.active} />}
          {BODY[k]}
        </div>
      </div>
    </div>
  )
}

export default function Board() {
  return (
    <div className="board" style={{ width: 1536 }}>
      {/* ---------------- showcase header ---------------- */}
      <div
        style={{
          position: 'absolute', left: 0, top: 0, width: 1536, height: 84,
          display: 'flex', alignItems: 'center', padding: '0 28px', gap: 22,
          borderBottom: '1px solid rgba(126,175,255,.10)', zIndex: 8,
          background: 'linear-gradient(180deg, rgba(7,16,30,.72), rgba(5,11,22,.4))',
        }}
      >
        <div className="wordmark" style={{ fontSize: 44 }} aria-hidden>
          <span className="wm-m">M</span><span className="wm-a">A.</span>
        </div>
        <div style={{ width: 1, height: 44, background: 'rgba(126,175,255,.22)' }} />
        <div style={{ marginLeft: 4 }}>
          <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1 }}>Mohammad Aslam</div>
          <div style={{ fontSize: 14.5, color: '#a7b7cd', marginTop: 3 }}>Professional Portfolio</div>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <span style={{ width: 90, height: 1, background: 'linear-gradient(90deg, transparent, rgba(126,175,255,.35))' }} />
          <span style={{ fontSize: 12.5, letterSpacing: '0.34em', color: '#c9d7e9', fontWeight: 500 }}>
            BUILD&nbsp;&nbsp;•&nbsp;&nbsp;INNOVATE&nbsp;&nbsp;•&nbsp;&nbsp;INSPIRE
          </span>
          <span style={{ width: 90, height: 1, background: 'linear-gradient(90deg, rgba(126,175,255,.35), transparent)' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 268, height: 52, borderRadius: 999, padding: '0 20px',
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              border: '1px solid rgba(126,175,255,.22)', background: 'rgba(10,22,40,.6)',
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>Premium UI/UX Design Showcase</div>
            <div style={{ fontSize: 9.5, color: '#9fb0c7', marginTop: 3, whiteSpace: 'nowrap' }}>A Modern &amp; Professional Portfolio Website</div>
          </div>
          <div
            style={{
              width: 208, height: 52, borderRadius: 999, padding: '0 18px',
              display: 'flex', alignItems: 'center', gap: 12,
              background: 'linear-gradient(180deg,#4aa6ff,#1b79f2)',
              boxShadow: '0 14px 30px -14px rgba(45,145,255,.9), inset 0 1px 0 rgba(255,255,255,.35)',
            }}
          >
            <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-0.08em' }}>&lt;/&gt;</span>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.2 }}>11 Complete Pages</div>
              <div style={{ fontSize: 10, opacity: 0.85, marginTop: 2 }}>Design System</div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- frames ---------------- */}
      {(Object.keys(PAGE) as PageKey[]).map((k) => <Frame key={k} k={k} />)}

      {/* ---------------- design system ---------------- */}
      <div style={{ position: 'absolute', left: 1424, top: 84, zIndex: 4 }}>
        <DesignSystem />
      </div>
    </div>
  )
}

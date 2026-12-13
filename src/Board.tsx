import type { ReactNode } from 'react'
import Home from './screens/Home'
import About from './screens/About'
import Skills from './screens/Skills'
import Services from './screens/Services'
import Projects from './screens/Projects'
import CaseStudy from './screens/CaseStudy'
import { Experience, Achievements } from './screens/Journey'
import { Testimonials, Contact, Footer, DesignSystem } from './screens/Social'

const W = 6400
const M = 100
const COL = 1520
const GAP = 40
const ROW = 830
const FRAME_H = 760

const C1 = M
const C2 = M + COL + GAP
const C3 = M + (COL + GAP) * 2
const C4 = M + (COL + GAP) * 3
const R1 = 300
const R2 = R1 + ROW
const R3 = R2 + ROW
const R4 = R3 + ROW

function Frame({
  x, y, w, h, designW, designH, num, label, tag, children,
}: {
  x: number; y: number; w: number; h?: number; designW: number; designH: number
  num: string; label: string; tag: string; children: ReactNode
}) {
  const scale = w / designW
  const height = h ?? Math.round(designH * scale)
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w }}>
      <div className="frame-label" style={{ height: 26, marginBottom: 0, alignItems: 'flex-start' }}>
        <span className="num">{num}</span>
        <span>{label}</span>
        <span className="line" style={{ marginTop: 7 }} />
        <span style={{ color: '#3f4c63', fontSize: 10, letterSpacing: '0.12em', marginTop: 1 }}>{tag}</span>
      </div>
      <div className="frame-shell" style={{ height }}>
        <div style={{ width: designW, height: designH, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          {children}
        </div>
      </div>
    </div>
  )
}

export default function Board() {
  return (
    <div className="board" style={{ width: W }}>
      {/* ---------------- header ---------------- */}
      <div style={{ position: 'absolute', left: M, top: 74, width: W - M * 2, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 68, height: 68, borderRadius: 19, display: 'grid', placeItems: 'center',
              background: 'linear-gradient(155deg, rgba(96,165,250,.24), rgba(96,165,250,.05))',
              border: '1px solid rgba(96,165,250,.36)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.16), 0 14px 40px -14px rgba(96,165,250,.6)',
              fontSize: 23, fontWeight: 700, letterSpacing: '-0.05em', color: '#dbeafe',
            }}
          >
            MA.
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.04em', color: '#f8fafc' }}>Muhammad Aslam</div>
              <div style={{ height: 20, width: 1, background: 'rgba(255,255,255,.14)' }} />
              <div style={{ fontSize: 13, color: '#93c5fd', letterSpacing: '0.02em' }}>Full-Stack Developer &amp; UI/UX Designer</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
              <div style={{ fontSize: 11, letterSpacing: '0.24em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>
                PORTFOLIO — DESIGN SYSTEM &amp; UI SHOWCASE
              </div>
              <div style={{ width: 5, height: 5, borderRadius: 9, background: '#60a5fa' }} />
              <div style={{ fontSize: 11, letterSpacing: '0.16em', color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>LAHORE, PK</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
          {[
            { k: 'SCREENS', v: '11 + system' },
            { k: 'CANVAS', v: 'Desktop 1440' },
            { k: 'VERSION', v: '1.0 · 2026' },
          ].map((m) => (
            <div key={m.k} style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,.08)', background: 'rgba(255,255,255,.025)', minWidth: 132 }}>
              <div style={{ fontSize: 8.5, letterSpacing: '0.18em', color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>{m.k}</div>
              <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 5, fontWeight: 500 }}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', left: M, top: 200, width: W - M * 2, height: 1, background: 'linear-gradient(90deg, rgba(96,165,250,.5), rgba(255,255,255,.08) 45%, transparent)' }} />
      <div style={{ position: 'absolute', left: M, top: 200, width: 90, height: 1, background: '#60a5fa', boxShadow: '0 0 18px 1px rgba(96,165,250,.7)' }} />

      {/* ---------------- row 1 ---------------- */}
      <Frame x={C1} y={R1} w={COL * 2 + GAP} designW={1440} designH={743} num="01" label="Home" tag="HERO · LANDING">
        <Home />
      </Frame>

      <Frame x={C3} y={R1} w={COL} designW={1440} designH={720} num="02" label="About" tag="PROFILE · STORY">
        <About />
      </Frame>

      <Frame x={C4} y={R1} w={COL} designW={1440} designH={720} num="03" label="Skills" tag="EXPERTISE">
        <Skills />
      </Frame>

      {/* ---------------- row 2 ---------------- */}
      <Frame x={C3} y={R2} w={COL} designW={1440} designH={720} num="04" label="Services" tag="OFFERINGS">
        <Services />
      </Frame>

      <Frame x={C4} y={R2} w={COL} designW={1440} designH={720} num="05" label="Projects" tag="SELECTED WORK">
        <Projects />
      </Frame>

      {/* ---------------- row 3 ---------------- */}
      <Frame x={C1} y={R3} w={COL * 2 + GAP} designW={2880} designH={711} num="06" label="Case Study" tag="PROJECT DETAIL">
        <CaseStudy />
      </Frame>

      <Frame x={C3} y={R3} w={COL} designW={1440} designH={720} num="07" label="Experience" tag="TIMELINE · CV">
        <Experience />
      </Frame>

      <Frame x={C4} y={R3} w={COL} designW={1440} designH={720} num="08" label="Achievements" tag="AWARDS · CERTS">
        <Achievements />
      </Frame>

      {/* ---------------- row 4 ---------------- */}
      <Frame x={C1} y={R4} w={COL} designW={1440} designH={720} num="09" label="Testimonials" tag="SOCIAL PROOF">
        <Testimonials />
      </Frame>

      <Frame x={C2} y={R4} w={COL} designW={1440} designH={720} num="10" label="Contact" tag="ENQUIRY">
        <Contact />
      </Frame>

      <Frame x={C3} y={R4} w={COL} designW={1440} designH={720} num="11" label="Footer" tag="CLOSING">
        <Footer />
      </Frame>

      <Frame x={C4} y={R4} w={COL} designW={1440} designH={720} num="12" label="Design System" tag="FOUNDATIONS">
        <DesignSystem />
      </Frame>

      {/* ---------------- footer strip ---------------- */}
      <div style={{ position: 'absolute', left: M, top: 3620, width: W - M * 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 11.5, letterSpacing: '0.22em', color: '#3f4c63', fontFamily: 'JetBrains Mono, monospace' }}>
          © 2026 MUHAMMAD ASLAM · DESIGN SYSTEM v1.0
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, fontSize: 11.5, letterSpacing: '0.18em', color: '#3f4c63', fontFamily: 'JetBrains Mono, monospace' }}>
          <span>DARK PREMIUM</span>
          <span>INTER · 8PT GRID</span>
          <span>#60A5FA</span>
          <span style={{ color: '#475569' }}>11 SCREENS</span>
        </div>
      </div>
    </div>
  )
}

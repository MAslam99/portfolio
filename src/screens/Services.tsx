import { Nav, Chip, IconTile, Btn } from '../ui'
import { ArrowRight, ArrowUpRight, Code2, PenTool, Boxes, Gauge, Compass, PencilRuler, Terminal, Rocket } from 'lucide-react'

const SERVICES = [
  {
    icon: Code2, n: '01', t: 'Web Application Development',
    d: 'End-to-end product engineering — from data model to polished, accessible UI. Built to scale and easy to hand over.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    hot: true,
  },
  {
    icon: PenTool, n: '02', t: 'UI/UX & Product Design',
    d: 'Research-led interface design that turns complex workflows into clear, confident experiences people trust.',
    tags: ['Figma', 'Prototyping', 'Research'],
  },
  {
    icon: Boxes, n: '03', t: 'Design Systems & Architecture',
    d: 'Token-driven component libraries and frontend architecture that keep large products consistent as teams grow.',
    tags: ['Storybook', 'Tokens', 'Docs'],
  },
  {
    icon: Gauge, n: '04', t: 'Performance & Accessibility',
    d: 'Audits and remediation for Core Web Vitals, WCAG 2.2 AA compliance, and measurable speed improvements.',
    tags: ['Web Vitals', 'WCAG 2.2', 'SEO'],
  },
]

const STEPS = [
  { icon: Compass, t: 'Discover', d: 'Goals, users, constraints' },
  { icon: PencilRuler, t: 'Design', d: 'Flows, UI, prototypes' },
  { icon: Terminal, t: 'Build', d: 'Production code, tests' },
  { icon: Rocket, t: 'Launch', d: 'Ship, measure, iterate' },
]

export default function Services({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="" />}

      <div className="m-pad" style={{ padding: '30px 56px 0', height: nav ? 618 : 692 }}>
        <div className="m-head" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">04 — Services</div>
            <h2 className="h2" style={{ marginTop: 13 }}>What I Can Do For You</h2>
            <p className="body" style={{ marginTop: 9, maxWidth: 560, fontSize: 12.5 }}>
              Four focused ways to work together — whether you need a product built from zero,
              a design system rescued, or an experience made faster.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, paddingBottom: 4 }}>
            <Chip tone="soft">Available for retainers</Chip>
            <Btn size="sm" variant="outline" icon={<ArrowUpRight size={13} />}>Book a call</Btn>
          </div>
        </div>

        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 26 }}>
          {SERVICES.map((s) => {
            const I = s.icon
            return (
              <div key={s.n} className={'card service-card' + (s.hot ? ' card-hover' : '')} style={{ padding: '20px 18px', minHeight: 292, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
                {s.hot && <div style={{ position: 'absolute', top: 0, left: 18, right: 18, height: 1, background: 'linear-gradient(90deg, transparent, rgba(96,165,250,.8), transparent)' }} />}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <IconTile size={40}><I size={18} /></IconTile>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: s.hot ? '#60a5fa' : '#334155' }}>{s.n}</span>
                </div>
                <div className="h3" style={{ marginTop: 18, fontSize: 15, lineHeight: 1.3, minHeight: 40 }}>{s.t}</div>
                <div style={{ fontSize: 10.8, lineHeight: 1.62, color: '#7c8ba1', marginTop: 9, minHeight: 54 }}>{s.d}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 12 }}>
                  {s.tags.map((t) => <Chip key={t} tone="soft" style={{ height: 20, fontSize: 8.6 }}>{t}</Chip>)}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 10.5, fontWeight: 500, color: s.hot ? '#bfdbfe' : '#cbd5e1', display: 'flex', alignItems: 'center', gap: 6 }}>
                    Learn more <ArrowRight size={12} />
                  </span>
                  <div style={{ width: 24, height: 24, borderRadius: 7, border: '1px solid rgba(255,255,255,.1)', display: 'grid', placeItems: 'center', color: '#64748b' }}>
                    <ArrowUpRight size={12} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="card process" style={{ marginTop: 16, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ flex: 'none' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>HOW WE WORK</div>
            <div style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 500, marginTop: 4 }}>A calm, predictable process</div>
          </div>
          <div className="v-divider" style={{ width: 1, height: 38, background: 'rgba(255,255,255,.08)' }} />
          <div className="steps" style={{ display: 'flex', flex: 1, alignItems: 'center' }}>
            {STEPS.map((s, i) => {
              const I = s.icon
              return (
                <div key={s.t} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(96,165,250,.09)', border: '1px solid rgba(96,165,250,.2)', display: 'grid', placeItems: 'center', color: '#93c5fd' }}>
                      <I size={14} />
                    </div>
                    <div>
                      <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>{s.t}</div>
                      <div style={{ fontSize: 9, color: '#64748b', marginTop: 2 }}>{s.d}</div>
                    </div>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="step-line" style={{ flex: 1, height: 1, margin: '0 14px', background: 'linear-gradient(90deg, rgba(96,165,250,.35), rgba(255,255,255,.07))', position: 'relative' }}>
                      <div style={{ position: 'absolute', right: 0, top: -2, width: 5, height: 5, borderRadius: 9, background: 'rgba(96,165,250,.5)' }} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}


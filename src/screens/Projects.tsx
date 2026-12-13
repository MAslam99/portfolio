import { Nav, Chip, AppShot, Btn } from '../ui'
import { ArrowUpRight, ExternalLink, ArrowRight } from 'lucide-react'
import { Github } from '../brand'

const FILTERS = ['All', 'Web Apps', 'Design Systems', 'Commerce', 'Open Source']

const SMALL = [
  {
    title: 'Lumen Commerce', kind: 'commerce' as const,
    desc: 'Headless storefront with a 1.2s LCP and a 34% lift in checkout completion.',
    tech: ['Next.js', 'Stripe', 'Sanity'], cat: 'Commerce', year: '2025',
  },
  {
    title: 'Atlas Health Portal', kind: 'health' as const,
    desc: 'Patient-facing portal unifying appointments, records and billing.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma'], cat: 'Web App', year: '2025',
  },
]

export default function Projects({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="Projects" />}

      <div className="m-pad" style={{ padding: '28px 56px 0', height: nav ? 618 : 692 }}>
        <div className="m-head" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">05 — Selected Work</div>
            <h2 className="h2" style={{ marginTop: 12 }}>Featured Projects</h2>
          </div>
          <div className="filter-row" style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 4 }}>
            <div style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 11, background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)' }}>
              {FILTERS.map((f, i) => (
                <div key={f} style={{
                  height: 27, padding: '0 11px', borderRadius: 8, display: 'flex', alignItems: 'center',
                  fontSize: 9.8, fontWeight: 500,
                  background: i === 0 ? 'rgba(96,165,250,.16)' : 'transparent',
                  border: i === 0 ? '1px solid rgba(96,165,250,.3)' : '1px solid transparent',
                  color: i === 0 ? '#dbeafe' : '#7c8ba1',
                }}>{f}</div>
              ))}
            </div>
            <div style={{ fontSize: 9.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>04 / 48</div>
          </div>
        </div>

        {/* featured */}
        <div className="card project-feature" style={{ marginTop: 20, padding: 14, display: 'flex', gap: 22, height: 296 }}>
          <div className="project-shot" style={{ width: 742, flex: 'none', position: 'relative' }}>
            <div className="browser" style={{ height: '100%' }}>
              <div className="browser-bar">
                <div className="browser-dot" style={{ background: '#f87171' }} />
                <div className="browser-dot" style={{ background: '#fbbf24' }} />
                <div className="browser-dot" style={{ background: '#34d399' }} />
                <div style={{ marginLeft: 10, flex: 1, height: 13, borderRadius: 4, background: 'rgba(255,255,255,.05)', display: 'flex', alignItems: 'center', padding: '0 7px', fontSize: 7.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
                  app.northwind.io/analytics/overview
                </div>
              </div>
              <div style={{ height: 'calc(100% - 26px)' }}>
                <AppShot kind="analytics" scale={8.4} />
              </div>
            </div>
            <div style={{ position: 'absolute', left: 12, bottom: 12, display: 'flex', gap: 6 }}>
              <Chip tone="accent" style={{ height: 22, fontSize: 8.5, background: 'rgba(11,17,32,.86)', backdropFilter: 'blur(8px)' }}>Featured</Chip>
              <Chip style={{ height: 22, fontSize: 8.5, background: 'rgba(11,17,32,.86)', backdropFilter: 'blur(8px)' }}>SaaS Platform</Chip>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: 0, padding: '6px 8px 4px 0', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 9, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>
              <span>2026</span><span style={{ color: '#334155' }}>·</span><span>PRODUCT DESIGN + ENGINEERING</span>
            </div>
            <div style={{ fontSize: 25, fontWeight: 600, letterSpacing: '-0.03em', color: '#f8fafc', marginTop: 8 }}>Northwind Analytics</div>
            <div style={{ fontSize: 11.2, lineHeight: 1.65, color: '#8b9bb4', marginTop: 8 }}>
              A real-time analytics workspace for product teams. I designed and built the
              data model, query layer, and the entire interface — reducing time-to-insight
              from minutes to seconds for 120,000 monthly users.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 14px', marginTop: 14 }}>
              {[
                ['+38%', 'faster insight cycles'],
                ['2.4×', 'activation rate'],
                ['99.98%', 'uptime at scale'],
                ['-64%', 'p95 query time'],
              ].map(([v, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#bfdbfe', letterSpacing: '-0.02em' }}>{v}</div>
                  <div style={{ fontSize: 9.2, color: '#64748b' }}>{l}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 5, marginTop: 14, flexWrap: 'wrap' }}>
              {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'D3.js'].map((t) => <Chip key={t} style={{ height: 22, fontSize: 8.8 }}>{t}</Chip>)}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 'auto' }}>
              <Btn size="sm" icon={<ArrowUpRight size={12} />}>Live demo</Btn>
              <div className="btn btn-ghost btn-sm"><Github size={12} /> Source</div>
              <div style={{ marginLeft: 'auto', fontSize: 9.5, color: '#93c5fd', display: 'flex', alignItems: 'center', gap: 5 }}>
                Case study <ArrowRight size={11} />
              </div>
            </div>
          </div>
        </div>

        {/* two cards */}
        <div className="project-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
          {SMALL.map((p) => (
            <div key={p.title} className="card project-card" style={{ padding: 12, display: 'flex', gap: 14 }}>
              <div className="browser" style={{ width: 226, height: 122, flex: 'none' }}>
                <div className="browser-bar" style={{ height: 20 }}>
                  <div className="browser-dot" style={{ background: '#f87171', width: 5, height: 5 }} />
                  <div className="browser-dot" style={{ background: '#fbbf24', width: 5, height: 5 }} />
                  <div className="browser-dot" style={{ background: '#34d399', width: 5, height: 5 }} />
                </div>
                <div style={{ height: 'calc(100% - 20px)' }}>
                  <AppShot kind={p.kind} scale={4.7} />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', padding: '2px 2px 0 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 8.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>{p.cat.toUpperCase()} · {p.year}</span>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <Github size={12} style={{ color: '#64748b' }} />
                    <ExternalLink size={12} style={{ color: '#64748b' }} />
                  </div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9', marginTop: 5, letterSpacing: '-0.02em' }}>{p.title}</div>
                <div style={{ fontSize: 9.8, lineHeight: 1.55, color: '#7c8ba1', marginTop: 5 }}>{p.desc}</div>
                <div style={{ display: 'flex', gap: 5, marginTop: 'auto' }}>
                  {p.tech.map((t) => <Chip key={t} tone="soft" style={{ height: 19, fontSize: 8.2 }}>{t}</Chip>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


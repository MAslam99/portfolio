import { Nav, Chip, AppShot, Btn } from '../ui'
import { ArrowUpRight, ExternalLink, ArrowLeft, ArrowRight, Check, Calendar, User, Layers, Quote } from 'lucide-react'
import { Github } from '../brand'

const FEATURES = [
  'Real-time dashboards with sub-second query refresh',
  'Composable report builder with 40+ chart types',
  'Role-based access and audit-ready activity logs',
  'Keyboard-first navigation and full screen-reader support',
]

export default function CaseStudy({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 711, width: 2880 }}>
      <div className="grain" />
      {nav && <Nav active="Projects" />}

      <div style={{ padding: '34px 56px 0', height: nav ? 609 : 683, display: 'flex', gap: 44 }}>
        {/* ------------------------- left ------------------------- */}
        <div style={{ width: 1560, flex: 'none', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div className="eyebrow">06 — Case Study</div>
              <h1 style={{ fontSize: 46, lineHeight: 1.02, fontWeight: 600, letterSpacing: '-0.04em', margin: '12px 0 0', color: '#f8fafc' }}>
                Northwind Analytics
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, fontSize: 11.5, color: '#7c8ba1' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Calendar size={12} /> 2026</span>
                <span style={{ color: '#334155' }}>·</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><User size={12} /> Lead Product Engineer</span>
                <span style={{ color: '#334155' }}>·</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Layers size={12} /> SaaS · 12 months</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn size="sm" icon={<ArrowUpRight size={13} />}>Live demo</Btn>
              <div className="btn btn-ghost btn-sm"><Github size={13} /> GitHub</div>
            </div>
          </div>

          <div className="browser" style={{ marginTop: 20, height: 322 }}>
            <div className="browser-bar">
              <div className="browser-dot" style={{ background: '#f87171' }} />
              <div className="browser-dot" style={{ background: '#fbbf24' }} />
              <div className="browser-dot" style={{ background: '#34d399' }} />
              <div style={{ marginLeft: 12, flex: 1, height: 15, borderRadius: 4, background: 'rgba(255,255,255,.05)', display: 'flex', alignItems: 'center', padding: '0 9px', fontSize: 8.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
                app.northwind.io/analytics/overview
              </div>
            </div>
            <div style={{ height: 'calc(100% - 26px)' }}>
              <AppShot kind="analytics" scale={10.5} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.12fr', gridTemplateRows: '1fr', gap: 12, marginTop: 12, flex: 1, minHeight: 0 }}>
            {[
              { kind: 'fintech' as const, label: 'Revenue workspace' },
              { kind: 'design' as const, label: 'Report builder' },
            ].map((s) => (
              <div key={s.label} style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,.08)' }}>
                <AppShot kind={s.kind} scale={4.2} />
                <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 10px 8px', background: 'linear-gradient(0deg, rgba(7,11,20,.92), transparent)', fontSize: 8.5, color: '#94a3b8', fontFamily: 'JetBrains Mono, monospace' }}>
                  {s.label}
                </div>
              </div>
            ))}

            <div className="panel" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 8.5, letterSpacing: '0.14em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>DEVELOPMENT PROCESS</div>
                <div style={{ fontSize: 8, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>12 WEEKS</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px', marginTop: 'auto' }}>
                {[
                  ['01', 'Research', 'Interviews · 14 users'],
                  ['02', 'Design', 'Flows · UI · tokens'],
                  ['03', 'Build', 'React · Node · tests'],
                  ['04', 'Iterate', 'Beta · metrics · polish'],
                ].map(([n, t, d]) => (
                  <div key={n} style={{ display: 'flex', gap: 7 }}>
                    <span style={{ fontSize: 8, color: '#60a5fa', fontFamily: 'JetBrains Mono, monospace', paddingTop: 1 }}>{n}</span>
                    <div>
                      <div style={{ fontSize: 9.6, fontWeight: 600, color: '#e2e8f0' }}>{t}</div>
                      <div style={{ fontSize: 8.4, color: '#64748b', marginTop: 1 }}>{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------- right ------------------------- */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
            <Chip tone="accent">Product Design</Chip>
            <Chip>Full-Stack</Chip>
            <Chip tone="soft">Design System</Chip>
          </div>

          <div style={{ fontSize: 10, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>OVERVIEW</div>
          <p className="body" style={{ marginTop: 7, fontSize: 12.5, lineHeight: 1.65 }}>
            Northwind's analytics suite had grown into nine disconnected tools. Product teams
            exported CSVs to answer basic questions, and trust in the data was eroding.
            I led the design and engineering of a unified workspace that became the company's
            daily operating surface.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 16 }}>
            <div className="panel" style={{ padding: '13px 15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
                <div style={{ width: 5, height: 5, borderRadius: 9, background: '#f87171' }} />
                <div style={{ fontSize: 10, fontWeight: 600, color: '#fca5a5', letterSpacing: '0.06em' }}>THE PROBLEM</div>
              </div>
              <div style={{ fontSize: 10.5, lineHeight: 1.6, color: '#8b9bb4' }}>
                Slow, fragmented reporting meant analysts spent 60% of their week assembling
                numbers instead of interpreting them.
              </div>
            </div>
            <div className="panel" style={{ padding: '13px 15px', borderColor: 'rgba(52,211,153,.18)', background: 'rgba(52,211,153,.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
                <div style={{ width: 5, height: 5, borderRadius: 9, background: '#34d399' }} />
                <div style={{ fontSize: 10, fontWeight: 600, color: '#6ee7b7', letterSpacing: '0.06em' }}>THE SOLUTION</div>
              </div>
              <div style={{ fontSize: 10.5, lineHeight: 1.6, color: '#8b9bb4' }}>
                A single composable workspace with saved views, live metrics, and a
                design system that made every new report feel native.
              </div>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 9 }}>KEY FEATURES</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px 16px' }}>
              {FEATURES.map((f) => (
                <div key={f} style={{ display: 'flex', gap: 7, alignItems: 'flex-start' }}>
                  <div style={{ width: 14, height: 14, borderRadius: 5, background: 'rgba(96,165,250,.13)', border: '1px solid rgba(96,165,250,.3)', display: 'grid', placeItems: 'center', flex: 'none', marginTop: 1 }}>
                    <Check size={8} style={{ color: '#93c5fd' }} />
                  </div>
                  <div style={{ fontSize: 10.2, lineHeight: 1.5, color: '#94a3b8' }}>{f}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 8 }}>TECHNOLOGIES</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis', 'D3.js', 'AWS', 'Playwright'].map((t) => <Chip key={t} style={{ height: 23, fontSize: 9.2 }}>{t}</Chip>)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, padding: '12px 15px', borderRadius: 12, background: 'rgba(255,255,255,.025)', border: '1px solid rgba(255,255,255,.07)' }}>
            {[['+38%', 'faster insight'], ['2.4×', 'activation'], ['120k', 'monthly users']].map(([v, l], i) => (
              <div key={l} style={{ flex: 1, borderLeft: i ? '1px solid rgba(255,255,255,.07)' : 'none', paddingLeft: i ? 14 : 0 }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: '#f1f5f9', letterSpacing: '-0.02em' }}>{v}</div>
                <div style={{ fontSize: 8.8, color: '#64748b', marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 14, padding: '12px 15px', borderRadius: 12, border: '1px solid rgba(96,165,250,.16)', background: 'rgba(96,165,250,.045)' }}>
            <Quote size={14} style={{ color: '#60a5fa', flex: 'none', marginTop: 2 }} />
            <div>
              <div style={{ fontSize: 10.5, lineHeight: 1.6, color: '#b6c2d4', fontStyle: 'italic' }}>
                “The most trusted surface we ship — he raised the bar for the entire team.”
              </div>
              <div style={{ fontSize: 8.6, color: '#64748b', marginTop: 5 }}>Sarah Mitchell · VP Product, Northwind Labs</div>
            </div>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 9.5, color: '#64748b' }}>
              <ArrowLeft size={11} /> <span>Prev</span>
              <span style={{ color: '#334155' }}>|</span>
              <span style={{ color: '#cbd5e1' }}>Lumen Commerce</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 9.5, color: '#64748b' }}>
              <span style={{ color: '#cbd5e1' }}>Orbit Design System</span> <span>Next</span> <ArrowRight size={11} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


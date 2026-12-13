import { Nav, Chip, IconTile } from '../ui'
import { Briefcase, GraduationCap, MapPin, ArrowUpRight, Award, Trophy, BadgeCheck, Star, Medal, Sparkles, FileBadge, Calendar, Download, Users } from 'lucide-react'

const EXP = [
  {
    role: 'Senior Product Engineer', org: 'Northwind Labs', loc: 'Remote · Berlin',
    date: '2024 — Present', now: true,
    points: [
      'Lead engineer on a unified analytics suite used by 120k monthly users.',
      'Cut p95 query latency 64% by redesigning the data access layer.',
      'Grew and mentored a team of four engineers across two time zones.',
    ],
  },
  {
    role: 'Full-Stack Engineer', org: 'Lumen Studio', loc: 'Lahore, PK',
    date: '2022 — 2024',
    points: [
      'Rebuilt a headless commerce platform serving 40+ enterprise brands.',
      'Introduced a token-driven design system adopted by 6 product teams.',
      'Improved checkout completion by 34% through iterative usability testing.',
    ],
  },
  {
    role: 'Frontend Developer', org: 'Pixelcraft', loc: 'Lahore, PK',
    date: '2019 — 2022',
    points: [
      'Shipped 20+ marketing and product sites with a 98 average Lighthouse score.',
      'Standardised the studio’s component library and QA workflow.',
    ],
  },
]

const EDU = [
  { d: 'BSc Computer Science', s: 'University of Engineering & Technology', y: '2016 — 2020', n: 'First Class · Dean’s List', icon: GraduationCap },
  { d: 'Advanced React & Design Systems', s: 'Coursera · Meta Professional', y: '2021', n: 'Certificate · 96%', icon: FileBadge },
]

export function Experience({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="Experience" />}

      <div className="m-pad" style={{ padding: '30px 56px 0', height: nav ? 618 : 692 }}>
        <div className="m-head" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">07 — Journey</div>
            <h2 className="h2" style={{ marginTop: 13 }}>My Journey</h2>
            <p className="body" style={{ marginTop: 9, maxWidth: 480, fontSize: 12.5 }}>
              Six years of building products, leading teams, and learning in public.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 11, background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)' }}>
            {['Experience', 'Education'].map((t, i) => (
              <div key={t} style={{ height: 28, padding: '0 14px', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontWeight: 500, background: i === 0 ? 'rgba(96,165,250,.16)' : 'transparent', border: i === 0 ? '1px solid rgba(96,165,250,.3)' : '1px solid transparent', color: i === 0 ? '#dbeafe' : '#7c8ba1' }}>
                {t}
              </div>
            ))}
          </div>
        </div>

        <div className="journey-body" style={{ display: 'flex', gap: 24, marginTop: 26 }}>
          {/* experience */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Briefcase size={13} style={{ color: '#60a5fa' }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0', letterSpacing: '0.02em' }}>Professional experience</span>
              </div>
            </div>

            <div className="timeline">
              {EXP.map((e, i) => (
                <div key={e.role} className="tl-item" style={{ paddingBottom: i === EXP.length - 1 ? 0 : 16 }}>
                  <div className={'tl-dot' + (e.now ? ' filled' : '')} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 8.6, color: e.now ? '#93c5fd' : '#64748b', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em' }}>{e.date.toUpperCase()}</span>
                    {e.now && <span style={{ fontSize: 7.5, padding: '2px 6px', borderRadius: 5, background: 'rgba(52,211,153,.1)', border: '1px solid rgba(52,211,153,.25)', color: '#6ee7b7', letterSpacing: '0.08em' }}>CURRENT</span>}
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: '#f1f5f9', letterSpacing: '-0.01em', marginTop: 4 }}>{e.role}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 3, fontSize: 10, color: '#7c8ba1' }}>
                    <span style={{ color: '#93c5fd' }}>{e.org}</span>
                    <span style={{ color: '#334155' }}>·</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={9} /> {e.loc}</span>
                  </div>
                  <div style={{ marginTop: 7, display: 'grid', gap: 4, maxWidth: 640 }}>
                    {e.points.map((p) => (
                      <div key={p} style={{ display: 'flex', gap: 7, alignItems: 'flex-start' }}>
                        <div style={{ width: 3, height: 3, borderRadius: 9, background: '#3b82f6', marginTop: 6, flex: 'none' }} />
                        <div style={{ fontSize: 10.2, lineHeight: 1.55, color: '#8b9bb4' }}>{p}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="cv-row" style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 22, paddingTop: 16, borderTop: '1px dashed rgba(255,255,255,.09)' }}>
              <div className="btn btn-ghost btn-sm"><Download size={12} /> Download full CV</div>
              <span style={{ fontSize: 9.5, color: '#64748b' }}>References available on request</span>
              <span style={{ marginLeft: 'auto', fontSize: 9, color: '#334155', fontFamily: 'JetBrains Mono, monospace' }}>PDF · 2 PAGES · UPDATED NOV 2026</span>
            </div>
          </div>

          {/* education */}
          <div style={{ width: 430, flex: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <GraduationCap size={14} style={{ color: '#60a5fa' }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0', letterSpacing: '0.02em' }}>Education & credentials</span>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {EDU.map((e) => {
                const I = e.icon
                return (
                  <div key={e.d} className="card" style={{ padding: '14px 15px' }}>
                    <div style={{ display: 'flex', gap: 11 }}>
                      <IconTile size={34}><I size={15} /></IconTile>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11.5, fontWeight: 600, color: '#f1f5f9' }}>{e.d}</div>
                        <div style={{ fontSize: 9.8, color: '#7c8ba1', marginTop: 3 }}>{e.s}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 7 }}>
                          <span style={{ fontSize: 8.8, color: '#64748b', fontFamily: 'JetBrains Mono, monospace', display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={9} /> {e.y}</span>
                          <Chip tone="soft" style={{ height: 18, fontSize: 8 }}>{e.n}</Chip>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="card" style={{ marginTop: 12, padding: '14px 15px', background: 'linear-gradient(150deg, rgba(96,165,250,.1), rgba(255,255,255,.02))', borderColor: 'rgba(96,165,250,.22)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={13} style={{ color: '#93c5fd' }} />
                <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>Always learning</div>
              </div>
              <div style={{ fontSize: 9.8, lineHeight: 1.6, color: '#8b9bb4', marginTop: 6 }}>
                Currently exploring local-first architecture, Rust for tooling,
                and advanced accessibility patterns.
              </div>
              <div style={{ display: 'flex', gap: 5, marginTop: 9 }}>
                <Chip tone="soft" style={{ height: 19, fontSize: 8 }}>Rust</Chip>
                <Chip tone="soft" style={{ height: 19, fontSize: 8 }}>Local-first</Chip>
                <Chip tone="soft" style={{ height: 19, fontSize: 8 }}>WCAG 2.2</Chip>
              </div>
            </div>

            <div className="panel" style={{ marginTop: 10, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 9 }}>
              <Users size={13} style={{ color: '#93c5fd' }} />
              <div style={{ fontSize: 9.2, color: '#94a3b8' }}><span style={{ color: '#e2e8f0', fontWeight: 600 }}>12 talks</span> · 4 workshops · ADPList mentor</div>
              <ArrowUpRight size={11} style={{ marginLeft: 'auto', color: '#475569' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ================================================================== */

const AWARDS = [
  { icon: Trophy, t: 'Awwwards Honourable Mention', s: 'Northwind Analytics · 2025', tag: 'Award', hot: true },
  { icon: Star, t: 'CSS Design Awards — Site of the Day', s: 'Lumen Commerce · 2024', tag: 'Award' },
  { icon: BadgeCheck, t: 'AWS Certified Developer', s: 'Amazon Web Services · 2024', tag: 'Certificate' },
  { icon: Award, t: 'Google UX Design Professional', s: 'Google · 2023', tag: 'Certificate' },
  { icon: Medal, t: 'Top 1% Talent', s: 'Upwork · 2023', tag: 'Recognition' },
  { icon: GraduationCap, t: 'Dean’s Merit List', s: 'UET Lahore · 2019', tag: 'Academic' },
]

const STATS = [
  { v: '24', l: 'Certifications' },
  { v: '06', l: 'Industry awards' },
  { v: '12', l: 'Speaking & mentorship' },
  { v: '4.9', l: 'Average rating' },
]

export function Achievements({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="" />}

      <div className="m-pad" style={{ padding: '30px 56px 0', height: nav ? 618 : 692 }}>
        <div className="m-head" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">08 — Recognition</div>
            <h2 className="h2" style={{ marginTop: 13 }}>Achievements &amp; Certifications</h2>
          </div>
          <div style={{ fontSize: 9.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace', paddingBottom: 5 }}>VERIFIED · 2019 — 2026</div>
        </div>

        <div className="card ach-stats" style={{ marginTop: 22, display: 'flex', alignItems: 'center', padding: '16px 10px', height: 82 }}>
          {STATS.map((s, i) => (
            <div key={s.l} className="ach-stat" style={{ flex: 1, padding: '0 24px', borderLeft: i ? '1px solid rgba(255,255,255,.07)' : 'none', display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.04em', color: '#f8fafc' }}>{s.v}</div>
              <div style={{ fontSize: 10, color: '#7c8ba1' }}>{s.l}</div>
            </div>
          ))}
        </div>

        <div className="awards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 14 }}>
          {AWARDS.map((a) => {
            const I = a.icon
            return (
              <div key={a.t} className={'card' + (a.hot ? ' card-hover' : '')} style={{ padding: '14px 15px', display: 'flex', gap: 12, minHeight: 116 }}>
                <div style={{ flex: 'none', width: 64, height: 86, borderRadius: 8, background: 'linear-gradient(160deg, rgba(96,165,250,.14), rgba(255,255,255,.02))', border: '1px solid rgba(96,165,250,.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5, position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 3px, transparent 3px 7px)' }} />
                  <I size={21} style={{ color: a.hot ? '#bfdbfe' : '#93c5fd', position: 'relative' }} />
                  <div style={{ fontSize: 5.5, letterSpacing: '0.1em', color: '#64748b', position: 'relative' }}>{a.tag === 'Award' ? 'AWARD' : a.tag === 'Academic' ? 'ACADEMIC' : 'CERTIFIED'}</div>
                </div>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 7.8, letterSpacing: '0.1em', color: a.hot ? '#93c5fd' : '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>{a.tag.toUpperCase()}</span>
                    <ArrowUpRight size={11} style={{ color: '#475569' }} />
                  </div>
                  <div style={{ fontSize: 11.2, fontWeight: 600, color: '#f1f5f9', lineHeight: 1.35, marginTop: 5 }}>{a.t}</div>
                  <div style={{ fontSize: 9.2, color: '#7c8ba1', marginTop: 'auto' }}>{a.s}</div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="ach-note" style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, padding: '10px 14px', borderRadius: 10, border: '1px dashed rgba(255,255,255,.1)' }}>
          <BadgeCheck size={13} style={{ color: '#34d399' }} />
          <span style={{ fontSize: 9.8, color: '#7c8ba1' }}>All credentials verified — references and certificates available on request.</span>
          <span style={{ marginLeft: 'auto', fontSize: 9.5, color: '#93c5fd' }}>View all 24 credentials →</span>
        </div>

        <div className="ach-brands" style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 18, padding: '0 4px' }}>
          <span style={{ fontSize: 8.5, letterSpacing: '0.18em', color: '#334155', fontFamily: 'JetBrains Mono, monospace', flex: 'none' }}>RECOGNISED BY</span>
          {['Awwwards', 'CSS Design Awards', 'Google', 'Amazon Web Services', 'Upwork', 'UET Lahore'].map((n) => (
            <span key={n} style={{ fontSize: 12, fontWeight: 500, color: '#475569', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>{n}</span>
          ))}
        </div>
      </div>
    </div>
  )
}


import { Nav, Chip, Btn, Portrait, IconTile, ICONS } from '../ui'
import { GraduationCap, Target, Coffee, Briefcase, FolderGit2, Globe, Download, MapPin, ArrowUpRight, Sparkles } from 'lucide-react'

const { } = ICONS as any

const PROFILE = [
  { icon: MapPin, k: 'Location', v: 'Lahore, Pakistan' },
  { icon: Briefcase, k: 'Experience', v: '6+ years' },
  { icon: FolderGit2, k: 'Projects', v: '48 delivered' },
  { icon: Globe, k: 'Languages', v: 'EN · UR · HI' },
]

const JOURNEY = [
  { y: '2019', t: 'Frontend Developer', o: 'Pixelcraft Studio', d: 'Built marketing sites and design systems for 20+ clients.' },
  { y: '2022', t: 'Full-Stack Engineer', o: 'Lumen Studio', d: 'Led the rebuild of a commerce platform serving 120k users.' },
  { y: '2024', t: 'Senior Product Engineer', o: 'Northwind Labs', d: 'Owning end-to-end product delivery for analytics suites.' },
]

export default function About({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="About" />}

      <div className="m-pad m-stack" style={{ padding: '28px 56px 0', display: 'flex', gap: 44, height: nav ? 618 : 692 }}>
        {/* ---------------- left: portrait ---------------- */}
        <div className="about-photo" style={{ width: 386, flex: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span className="eyebrow" style={{ fontSize: 9.5 }}>02 — About</span>
            <span style={{ fontSize: 9.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>PROFILE / 01</span>
          </div>

          <div style={{ position: 'relative' }}>
            <Portrait style={{ width: 386, height: 392, borderRadius: 20 }} />

            <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: 'rgba(11,17,32,.8)', border: '1px solid rgba(255,255,255,.12)', backdropFilter: 'blur(14px)' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(96,165,250,.14)', border: '1px solid rgba(96,165,250,.3)', display: 'grid', placeItems: 'center', color: '#93c5fd' }}>
                <Sparkles size={13} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: '#cbd5e1', fontWeight: 600 }}>Open to select projects</div>
                <div style={{ fontSize: 8.5, color: '#64748b', marginTop: 2 }}>Booking Q1 2027 · 2 slots left</div>
              </div>
              <div className="dot" />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
            {[
              { v: '6+', l: 'Years building' },
              { v: '48', l: 'Products shipped' },
            ].map((s) => (
              <div key={s.l} className="panel" style={{ padding: '12px 14px' }}>
                <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.03em', color: '#f8fafc' }}>{s.v}</div>
                <div style={{ fontSize: 9.5, color: '#64748b', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- right: content ---------------- */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 className="h2" style={{ marginTop: 2 }}>
            A developer who designs,
            <br />
            <span style={{ color: '#93c5fd' }}>a designer who ships.</span>
          </h2>

          <p className="body" style={{ marginTop: 16, fontSize: 13, maxWidth: 840 }}>
            I'm Muhammad Aslam, a full-stack developer and product designer based in Lahore. For the last six
            years I've partnered with startups and enterprise teams to turn ambiguous ideas into shipped
            products — writing the production code and shaping the experience around it.
          </p>
          <p className="body" style={{ marginTop: 9, fontSize: 13, maxWidth: 840 }}>
            My work sits at the intersection of engineering rigour and design craft: accessible interfaces,
            thoughtful systems, and performance budgets that hold under real traffic.
          </p>

          <div className="about-lower" style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, marginTop: 22 }}>
            {/* journey */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: '#e2e8f0', letterSpacing: '0.01em' }}>Professional journey</div>
                <div style={{ fontSize: 9.5, color: '#60a5fa', display: 'flex', alignItems: 'center', gap: 4 }}>Full timeline <ArrowUpRight size={10} /></div>
              </div>
              <div className="timeline">
                {JOURNEY.map((j, i) => (
                  <div key={j.y} className="tl-item" style={{ paddingBottom: i === JOURNEY.length - 1 ? 0 : 15 }}>
                    <div className={'tl-dot' + (i === 2 ? ' filled' : '')} />
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: i === 2 ? '#93c5fd' : '#64748b' }}>{j.y}</span>
                      <span style={{ fontSize: 11.5, fontWeight: 600, color: '#e2e8f0' }}>{j.t}</span>
                      <span style={{ fontSize: 9.5, color: '#64748b' }}>· {j.o}</span>
                    </div>
                    <div style={{ fontSize: 10, color: '#7c8ba1', marginTop: 3, lineHeight: 1.55 }}>{j.d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* education + goals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="card" style={{ padding: '13px 14px' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <IconTile size={30}><GraduationCap size={14} /></IconTile>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>BSc Computer Science</div>
                    <div style={{ fontSize: 9.5, color: '#64748b', marginTop: 2 }}>University of Engineering & Technology, Lahore</div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 7 }}>
                      <Chip tone="soft" style={{ height: 20, fontSize: 8.5 }}>2016 — 2020</Chip>
                      <Chip tone="soft" style={{ height: 20, fontSize: 8.5 }}>First Class</Chip>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '13px 14px' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <IconTile size={30}><Target size={14} /></IconTile>
                  <div>
                    <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>Career goal</div>
                    <div style={{ fontSize: 9.8, color: '#7c8ba1', marginTop: 3, lineHeight: 1.5 }}>
                      Building products that scale to millions while staying human-centred.
                    </div>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '13px 14px', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                  <Coffee size={12} style={{ color: '#93c5fd' }} />
                  <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>Outside the terminal</div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {['Open source', 'Typography', 'Chess', 'Trekking', 'Film photography', 'Specialty coffee'].map((t) => (
                    <Chip key={t} tone="soft" style={{ height: 21, fontSize: 8.8 }}>{t}</Chip>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* profile info cards */}
          <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 20 }}>
            {PROFILE.map((p) => {
              const I = p.icon
              return (
                <div key={p.k} className="panel" style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 9 }}>
                  <I size={13} style={{ color: '#60a5fa', flex: 'none' }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 8.5, color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>{p.k}</div>
                    <div style={{ fontSize: 10.5, color: '#e2e8f0', fontWeight: 500, marginTop: 2, whiteSpace: 'nowrap' }}>{p.v}</div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="about-actions" style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 18 }}>
            <Btn size="sm" icon={<Download size={13} />}>Download CV</Btn>
            <Btn size="sm" variant="ghost" icon={<ArrowUpRight size={13} />}>Let's talk</Btn>
            <div className="about-quote" style={{ marginLeft: 'auto', fontSize: 9.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
              “Simplicity is the ultimate sophistication.”
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


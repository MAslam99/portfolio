import { Nav, Chip, Btn, Portrait, IconTile, ICONS } from '../ui'

const { ArrowRight, ArrowUpRight, Download, Github, Figma, Code2, Layers, Sparkles, MapPin } = ICONS

const STATS = [
  { v: '48+', l: 'Projects delivered' },
  { v: '6+', l: 'Years experience' },
  { v: '24', l: 'Certifications' },
  { v: '99%', l: 'Client satisfaction' },
]

export default function Home({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: nav ? 743 : 700 }}>
      <div className="grain" />
      {nav && <Nav active="Home" />}

      <div className="m-pad m-stack home-hero" style={{ display: 'flex', gap: 40, padding: '30px 56px 0', height: nav ? 520 : 562 }}>
        {/* ---------------- left ---------------- */}
        <div className="m-full" style={{ width: 690, flex: 'none', paddingTop: 16 }}>
          <div className="status">
            <span className="dot dot-pulse" />
            Available for new projects
            <span style={{ width: 1, height: 11, background: 'rgba(52,211,153,.25)' }} />
            <span style={{ color: '#6ee7b7', opacity: 0.75 }}>Remote · Worldwide</span>
          </div>

          <h1 className="h1" style={{ marginTop: 22 }}>
            Hi, I'm <span style={{ color: '#f8fafc' }}>Muhammad</span>
            <br />
            <span className="text-gradient">Aslam.</span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18 }}>
            <div style={{ width: 26, height: 1, background: 'rgba(96,165,250,.5)' }} />
            <div style={{ fontSize: 15, fontWeight: 500, color: '#93c5fd', letterSpacing: '-0.01em' }}>
              Full-Stack Developer <span style={{ color: '#475569' }}>&</span> UI/UX Designer
            </div>
          </div>

          <p className="body" style={{ marginTop: 16, maxWidth: 545, fontSize: 13.5 }}>
            I design and build fast, accessible, and beautifully engineered web products —
            turning complex problems into interfaces people genuinely enjoy using. Currently
            crafting digital experiences from Lahore, Pakistan.
          </p>

          <div className="m-wrap" style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 26 }}>
            <Btn size="lg" href="#projects" icon={<ArrowRight size={15} strokeWidth={2.2} />}>View My Work</Btn>
            <Btn size="lg" variant="ghost" href="#contact" icon={<ArrowUpRight size={15} />}>Contact Me</Btn>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginLeft: 6, color: '#64748b', fontSize: 11 }}>
              <MapPin size={12} /> Lahore, PK
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 30 }}>
            <div style={{ display: 'flex' }}>
              {[
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80',
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80',
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80',
              ].map((src, i) => (
                <img key={i} src={src} className="avatar" style={{ width: 28, height: 28, marginLeft: i ? -9 : 0, boxShadow: '0 0 0 2px #0b1120' }} alt="" />
              ))}
              <div style={{ width: 28, height: 28, marginLeft: -9, borderRadius: 99, background: '#16233b', border: '1px solid rgba(255,255,255,.14)', display: 'grid', placeItems: 'center', fontSize: 8, color: '#cbd5e1', boxShadow: '0 0 0 2px #0b1120' }}>+9</div>
            </div>
            <div style={{ fontSize: 10.5, color: '#64748b', lineHeight: 1.5 }}>
              Trusted by <span style={{ color: '#cbd5e1', fontWeight: 500 }}>12 product teams</span>
              <br />across 4 continents
            </div>
          </div>
        </div>

        {/* ---------------- right ---------------- */}
        <div className="home-art" style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'flex-end', paddingRight: 6 }}>
          {/* glow + rings */}
          <div style={{ position: 'absolute', right: 30, top: -30, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle at 50% 45%, rgba(96,165,250,.20), rgba(96,165,250,.05) 45%, transparent 68%)', filter: 'blur(2px)' }} />
          <svg className="m-hide" width="470" height="470" viewBox="0 0 470 470" style={{ position: 'absolute', right: 55, top: -6, opacity: 0.5 }}>
            <circle cx="235" cy="235" r="205" fill="none" stroke="rgba(255,255,255,.06)" strokeDasharray="2 8" />
            <circle cx="235" cy="235" r="168" fill="none" stroke="rgba(96,165,250,.12)" />
            <circle cx="235" cy="235" r="168" fill="none" stroke="rgba(96,165,250,.55)" strokeDasharray="40 1000" strokeLinecap="round" transform="rotate(-40 235 235)" />
          </svg>

          <div className="home-portrait" style={{ position: 'relative', width: 380, height: 458, marginTop: 2 }}>
            <Portrait style={{ width: 380, height: 458, borderRadius: 22 }} />

            {/* floating badges */}
            <div className="float m-hide" style={{ position: 'absolute', left: -84, top: 58, display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', borderRadius: 11, background: 'rgba(15,23,42,.9)', border: '1px solid rgba(255,255,255,.1)', backdropFilter: 'blur(12px)', boxShadow: '0 20px 40px -20px rgba(0,0,0,.9)' }}>
              <div style={{ width: 24, height: 24, borderRadius: 7, background: 'rgba(97,218,251,.12)', border: '1px solid rgba(97,218,251,.25)', display: 'grid', placeItems: 'center', color: '#7dd3fc' }}>
                <Code2 size={12} />
              </div>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>React &amp; Next.js</div>
                <div style={{ fontSize: 8.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>6+ years</div>
              </div>
            </div>

            <div className="float m-hide" style={{ position: 'absolute', right: -54, top: 188, display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', borderRadius: 11, background: 'rgba(15,23,42,.9)', border: '1px solid rgba(255,255,255,.1)', backdropFilter: 'blur(12px)', animationDelay: '1.4s', boxShadow: '0 20px 40px -20px rgba(0,0,0,.9)' }}>
              <div style={{ width: 24, height: 24, borderRadius: 7, background: 'rgba(167,139,250,.12)', border: '1px solid rgba(167,139,250,.25)', display: 'grid', placeItems: 'center', color: '#c4b5fd' }}>
                <Layers size={12} />
              </div>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>Design Systems</div>
                <div style={{ fontSize: 8.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>40+ components</div>
              </div>
            </div>

            <div className="float m-hide" style={{ position: 'absolute', left: -104, bottom: 76, display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', borderRadius: 11, background: 'rgba(15,23,42,.9)', border: '1px solid rgba(255,255,255,.1)', backdropFilter: 'blur(12px)', animationDelay: '2.6s', boxShadow: '0 20px 40px -20px rgba(0,0,0,.9)' }}>
              <div style={{ width: 24, height: 24, borderRadius: 7, background: 'rgba(96,165,250,.12)', border: '1px solid rgba(96,165,250,.25)', display: 'grid', placeItems: 'center', color: '#93c5fd' }}>
                <Figma size={12} />
              </div>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>Figma to Code</div>
                <div style={{ fontSize: 8.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>pixel perfect</div>
              </div>
            </div>

            <div className="home-role" style={{ position: 'absolute', right: -18, bottom: 16, display: 'flex', alignItems: 'center', gap: 7, padding: '7px 11px', borderRadius: 9, background: 'rgba(15,23,42,.92)', border: '1px solid rgba(96,165,250,.25)', fontSize: 9.5, color: '#bfdbfe' }}>
              <Sparkles size={10} /> Open to senior roles
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- stats ---------------- */}
      <div className="home-stats" style={{ padding: '0 56px', marginTop: 14 }}>
        <div className="card stats-card" style={{ display: 'flex', alignItems: 'center', height: 90, padding: '0 6px', borderRadius: 16 }}>
          {STATS.map((s, i) => (
            <div key={s.l} className="stat-item" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 14, padding: '0 26px', borderLeft: i ? '1px solid rgba(255,255,255,.07)' : 'none' }}>
              <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.04em', color: '#f8fafc', fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
              <div style={{ fontSize: 10.5, lineHeight: 1.45, color: '#94a3b8', maxWidth: 90 }}>{s.l}</div>
            </div>
          ))}
          <div style={{ paddingRight: 24, paddingLeft: 10 }}>
            <a
              className="btn btn-ghost btn-sm"
              href="https://github.com/MAslam99"
              target="_blank"
              rel="noreferrer"
            ><Github size={13} /> github.com/MAslam99</a>
          </div>
        </div>
      </div>

      <div className="home-note" style={{ position: 'absolute', left: 56, right: 56, bottom: 9, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 8.5, letterSpacing: '0.16em', color: '#334155', fontFamily: 'JetBrains Mono, monospace' }}>
        <span>SCROLL TO EXPLORE</span>
        <span>LAHORE · 31.5204° N, 74.3587° E</span>
      </div>
    </div>
  )
}


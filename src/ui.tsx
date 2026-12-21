import { useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  ArrowRight, ArrowUpRight, Download, Mail, MapPin, Menu, X, Check,
  Monitor, Briefcase, Trophy, Star, GraduationCap, Send, ChevronLeft,
  ChevronRight, ArrowLeft, Code2, Sparkles, Rocket, Lock, Database,
  Server, Bot, Boxes, Cloud, Cpu, Palette, Layers, LoaderCircle,
} from 'lucide-react'
import { TECH } from './techIcons'

export const CV_FILE = 'Mohammad-Aslam-CV.pdf'
export const CV_URL = `./${CV_FILE}`

/* ------------------------------------------------------------------ */
/*  CV DOWNLOAD                                                        */
/*  Fetches the PDF as a blob, triggers the save, and keeps a spinner  */
/*  visible for at least ~0.7s so the action is clearly acknowledged.  */
/* ------------------------------------------------------------------ */
export function useDownloadCV() {
  const [loading, setLoading] = useState(false)
  const busy = useRef(false)

  const downloadCV = async () => {
    if (busy.current) return
    busy.current = true
    setLoading(true)
    const started = Date.now()

    const saveBlob = (blob: Blob) => {
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = CV_FILE
      a.rel = 'noopener'
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
    }

    try {
      const res = await fetch(CV_URL, { cache: 'no-store' })
      if (!res.ok) throw new Error(`CV request failed: ${res.status}`)
      saveBlob(await res.blob())
    } catch {
      // Network/fetch failure: fall back to a plain browser download.
      const a = document.createElement('a')
      a.href = CV_URL
      a.download = CV_FILE
      a.rel = 'noopener'
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      a.remove()
    } finally {
      const remaining = Math.max(0, 700 - (Date.now() - started))
      if (remaining > 0) await new Promise((resolve) => window.setTimeout(resolve, remaining))
      busy.current = false
      setLoading(false)
    }
  }

  return { loading, downloadCV }
}

/* ------------------------------------------------------------------ */
/*  WORDMARK                                                           */
/* ------------------------------------------------------------------ */
export function Wordmark({ size = 33, href = '#home', style }: { size?: number; href?: string; style?: CSSProperties }) {
  return (
    <a href={href} className="wordmark" style={{ fontSize: size, textDecoration: 'none', ...style }} aria-label="Mohammad Aslam — home">
      <span className="wm-m">M</span><span className="wm-a">A.</span>
    </a>
  )
}

/* ------------------------------------------------------------------ */
/*  NAV — exact header from the reference pages                        */
/* ------------------------------------------------------------------ */
const LINKS = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

export function Nav({ active = 'Home', links = LINKS }: { active?: string; links?: string[] }) {
  const [open, setOpen] = useState(false)
  const { loading: cvLoading, downloadCV } = useDownloadCV()
  return (
    <header className="nav">
      <div className="nav-left">
        <Wordmark />
        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l}
              className={'nav-link' + (l === active ? ' active' : '')}
              href={'#' + l.toLowerCase()}
            >
              {l}
            </a>
          ))}
        </nav>
      </div>

      <div className="nav-cta">
        <button
          type="button"
          className={'btn btn-primary btn-sm' + (cvLoading ? ' is-loading' : '')}
          onClick={downloadCV}
          aria-busy={cvLoading}
          aria-label={cvLoading ? 'Preparing CV download' : undefined}
        >
          {cvLoading ? (
            <>Preparing CV <LoaderCircle size={14} strokeWidth={2.4} className="spin" aria-hidden="true" /></>
          ) : (
            <>Download CV <Download size={14} strokeWidth={2.2} aria-hidden="true" /></>
          )}
        </button>
        <button
          type="button"
          className="nav-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="nav-menu">
          {links.map((l) => (
            <a
              key={l}
              className={l === active ? 'active' : undefined}
              href={'#' + l.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
          <a
            href={CV_URL}
            download={CV_FILE}
            aria-busy={cvLoading}
            onClick={(e) => {
              e.preventDefault()
              void downloadCV().then(() => setOpen(false))
            }}
            style={{ color: '#5eb2ff', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            {cvLoading ? (
              <>Preparing CV <LoaderCircle size={14} strokeWidth={2.4} className="spin" aria-hidden="true" /></>
            ) : (
              'Download CV'
            )}
          </a>
        </div>
      )}
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  BUTTON                                                             */
/* ------------------------------------------------------------------ */
export function Btn({
  children, href, variant = 'primary', size = 'md', block = false, icon, style, onClick, type,
}: {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'outline'
  size?: 'sm' | 'md'
  block?: boolean
  icon?: ReactNode
  style?: CSSProperties
  onClick?: () => void
  type?: 'button' | 'submit'
}) {
  const cls = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''}${block ? ' btn-block' : ''}`
  if (href) {
    return <a className={cls} style={style} href={href}>{children}{icon}</a>
  }
  return (
    <button className={cls} style={style} onClick={onClick} type={type ?? 'button'}>
      {children}{icon}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/*  BRAND + TECH ICONS                                                 */
/* ------------------------------------------------------------------ */
export function BrandIcon({ name, size = 18, color }: { name: string; size?: number; color?: string }) {
  const t = TECH[name]
  if (!t) return null
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={t.label} style={{ color: color ?? t.color, flex: 'none' }}>
      <path d={t.d} fill="currentColor" />
    </svg>
  )
}

export function TechIcon({ name, size = 40 }: { name: string; size?: number }) {
  if (name === 'typescript') {
    return <span className="ts-tile" style={{ width: size, height: size, fontSize: size * 0.42 }}>TS</span>
  }
  if (name === 'csharp') {
    return <span className="csharp-tile" style={{ width: size, height: size, fontSize: size * 0.38 }}>C#</span>
  }
  if (name === 'vscode') {
    return (
      <span style={{ width: size, height: size, display: 'grid', placeItems: 'center', color: '#2f9cf4' }}>
        <Code2 size={size * 0.9} strokeWidth={1.7} />
      </span>
    )
  }
  if (name === 'nextdotjs') {
    return (
      <span className="next-tile" style={{ width: size, height: size }}>
        <BrandIcon name="nextdotjs" size={size * 0.72} />
      </span>
    )
  }
  if (name === 'express') {
    return (
      <span className="express-tile" style={{ width: size, height: size, fontSize: size * 0.46 }}>ex</span>
    )
  }
  return <BrandIcon name={name} size={size} />
}

/* ------------------------------------------------------------------ */
/*  MISC                                                               */
/* ------------------------------------------------------------------ */
export function DotsDeco({ style }: { style?: CSSProperties }) {
  return (
    <div className="dots-deco" style={style} aria-hidden>
      {Array.from({ length: 44 }).map((_, i) => <i key={i} />)}
    </div>
  )
}

export function Stars({ n = 5, size = 17 }: { n?: number; size?: number }) {
  return (
    <div style={{ display: 'flex', gap: 3 }} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} strokeWidth={0} fill={i < n ? '#f5a623' : 'rgba(255,255,255,.16)'} />
      ))}
    </div>
  )
}

export const ICONS = {
  ArrowRight, ArrowUpRight, ArrowLeft, Download, Mail, MapPin, Check, Monitor,
  Briefcase, Trophy, Star, GraduationCap, Send, ChevronLeft, ChevronRight,
  Code2, Sparkles, Rocket, Lock, Database, Server, Bot, Boxes, Cloud, Cpu, Palette, Layers,
}

/* ------------------------------------------------------------------ */
/*  PROJECT SCREENSHOT MOCKS                                           */
/* ------------------------------------------------------------------ */
type ShotKind = 'coach' | 'pos'

function MiniRow({ w = '60%', h = 5, o = 0.35, dark = false }: { w?: string | number; h?: number; o?: number; dark?: boolean }) {
  return <div style={{ width: w, height: h, borderRadius: 99, background: dark ? `rgba(15,23,42,${o})` : `rgba(255,255,255,${o})` }} />
}

export function Shot({ kind = 'coach', small = false }: { kind?: ShotKind; small?: boolean }) {
  const s = small ? 0.72 : 1

  if (kind === 'coach') {
    return (
      <div className="shot" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#eef5fc' }}>
        <div className="mockbar" style={{ background: 'linear-gradient(90deg,#082f5c,#1364b8 60%,#1d9ae0)' }}><i /><i /><i /><span className="url" /></div>
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          {/* sidebar */}
          <div style={{ width: 104 * s, flex: 'none', background: 'linear-gradient(180deg,#0a2344,#0d3766)', padding: 10 * s, display: 'flex', flexDirection: 'column', gap: 7 * s, color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 * s }}>
              <span style={{ width: 18 * s, height: 18 * s, borderRadius: 5 * s, background: 'linear-gradient(180deg,#4aa6ff,#1b79f2)', display: 'grid', placeItems: 'center', fontSize: 9 * s, fontWeight: 800 }}>SC</span>
              <span style={{ fontSize: 9 * s, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.1 }}>Smart<br />Coach</span>
            </div>
            {['Book Ticket', 'Live Tracking', 'Voice Booking', 'My Trips'].map((n, i) => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 5 * s, padding: `${4 * s}px ${6 * s}px`, borderRadius: 5 * s, background: i === 0 ? 'rgba(74,166,255,.28)' : 'transparent', border: i === 0 ? '1px solid rgba(120,190,255,.35)' : '1px solid transparent' }}>
                <span style={{ width: 6 * s, height: 6 * s, borderRadius: 99, background: i === 0 ? '#7bd0ff' : 'rgba(255,255,255,.4)', flex: 'none' }} />
                <span style={{ fontSize: 7.2 * s, fontWeight: 500, color: i === 0 ? '#fff' : 'rgba(255,255,255,.7)', whiteSpace: 'nowrap' }}>{n}</span>
              </div>
            ))}
            <div style={{ marginTop: 'auto', borderRadius: 7 * s, padding: 7 * s, background: 'linear-gradient(160deg,rgba(74,166,255,.38),rgba(20,90,180,.55))', border: '1px solid rgba(140,200,255,.35)' }}>
              <div style={{ fontSize: 7 * s, color: '#cfe6ff', lineHeight: 1.3 }}>Book by voice</div>
              <div style={{ fontSize: 9 * s, fontWeight: 700, marginTop: 2 * s }}>Urdu / Roman</div>
              <div style={{ marginTop: 5 * s, height: 12 * s, borderRadius: 99, background: 'rgba(255,255,255,.16)', display: 'flex', alignItems: 'center', gap: 2 * s, padding: `0 ${4 * s}px` }}>
                {[40, 70, 100, 55, 85, 35, 65, 45].map((h, i) => (
                  <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 99, background: '#9fdcff' }} />
                ))}
              </div>
            </div>
          </div>
          {/* main */}
          <div style={{ flex: 1, minWidth: 0, padding: 11 * s, display: 'flex', flexDirection: 'column', gap: 8 * s }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 * s }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12 * s, fontWeight: 700, color: '#0f2544', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>Find your coach</div>
                <div style={{ fontSize: 7 * s, color: '#7b8ba6', marginTop: 2 * s, whiteSpace: 'nowrap' }}>Intercity bus booking across Pakistan</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 * s, padding: `${3 * s}px ${7 * s}px`, borderRadius: 99, background: '#e3f8ee', color: '#128a58', fontSize: 7 * s, fontWeight: 700, whiteSpace: 'nowrap', flex: 'none' }}>
                <span style={{ width: 5 * s, height: 5 * s, borderRadius: 99, background: '#22b573' }} /> Live GPS
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 8 * s, border: '1px solid #dbe7f5', padding: 6 * s, display: 'flex', alignItems: 'center', gap: 5 * s, boxShadow: '0 6px 14px -10px rgba(20,70,130,.35)', flex: 'none' }}>
              {[['From', 'Larkana'], ['To', 'Karachi'], ['Date', 'Today']].map(([k, v]) => (
                <div key={k} style={{ flex: 1, minWidth: 0, padding: `${3 * s}px ${6 * s}px`, borderRadius: 5 * s, background: '#f4f8fd' }}>
                  <div style={{ fontSize: 5.8 * s, color: '#8b9bb3', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600 }}>{k}</div>
                  <div style={{ fontSize: 8.4 * s, fontWeight: 600, color: '#12294a', marginTop: 1 * s, whiteSpace: 'nowrap' }}>{v}</div>
                </div>
              ))}
              <div style={{ flex: 'none', padding: `${7 * s}px ${10 * s}px`, borderRadius: 5 * s, background: 'linear-gradient(180deg,#3f9dff,#1b79f2)', color: '#fff', fontSize: 8 * s, fontWeight: 700, whiteSpace: 'nowrap' }}>Search</div>
            </div>

            <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 8 * s }}>
              {/* map */}
              <div style={{ position: 'relative', borderRadius: 8 * s, overflow: 'hidden', background: 'linear-gradient(160deg,#dcecfb,#eef6fd 55%,#e2f0fa)', border: '1px solid #d7e6f5', minHeight: 0 }}>
                <svg viewBox="0 0 300 180" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden>
                  <path d="M0 40 H300 M0 90 H300 M0 140 H300 M60 0 V180 M130 0 V180 M200 0 V180 M260 0 V180" stroke="rgba(70,130,200,.12)" strokeWidth="1" />
                  <path d="M40 140 C 85 130, 95 70, 150 78 S 225 60, 262 38" fill="none" stroke="#2e90ff" strokeWidth="3" strokeLinecap="round" />
                  <path d="M40 140 C 85 130, 95 70, 150 78 S 225 60, 262 38" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1" strokeDasharray="5 7" />
                  <circle cx="40" cy="140" r="5" fill="#128a58" stroke="#fff" strokeWidth="2" />
                  <circle cx="262" cy="38" r="5" fill="#1b79f2" stroke="#fff" strokeWidth="2" />
                  <circle cx="150" cy="78" r="11" fill="rgba(46,144,255,.2)" />
                  <circle cx="150" cy="78" r="6" fill="#2e90ff" stroke="#fff" strokeWidth="2" />
                </svg>
                <div style={{ position: 'absolute', left: 8 * s, top: 8 * s, background: 'rgba(255,255,255,.92)', borderRadius: 6 * s, padding: `${4 * s}px ${7 * s}px`, fontSize: 7.4 * s, fontWeight: 600, color: '#12294a', boxShadow: '0 4px 10px -6px rgba(20,60,120,.4)', whiteSpace: 'nowrap' }}>Larkana → Karachi</div>
                <div style={{ position: 'absolute', right: 8 * s, top: 8 * s, background: '#0f2544', color: '#fff', borderRadius: 6 * s, padding: `${4 * s}px ${7 * s}px`, fontSize: 7.4 * s, fontWeight: 600, whiteSpace: 'nowrap' }}>ETA 3h 45m</div>
                <div style={{ position: 'absolute', left: 8 * s, bottom: 8 * s, display: 'flex', alignItems: 'center', gap: 4 * s, background: 'rgba(255,255,255,.92)', borderRadius: 99, padding: `${3 * s}px ${7 * s}px`, fontSize: 6.6 * s, fontWeight: 600, color: '#36506f', whiteSpace: 'nowrap' }}>
                  <span style={{ width: 5 * s, height: 5 * s, borderRadius: 99, background: '#2e90ff', flex: 'none' }} /> AI ETA · LSTM + Transformer
                </div>
              </div>

              {/* side card */}
              <div style={{ background: '#fff', borderRadius: 8 * s, border: '1px solid #dbe7f5', padding: 8 * s, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 5 * s }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 'none' }}>
                  <span style={{ fontSize: 8 * s, fontWeight: 700, color: '#12294a' }}>Next coaches</span>
                  <span style={{ fontSize: 6.6 * s, color: '#2e90ff', fontWeight: 600, whiteSpace: 'nowrap' }}>View all</span>
                </div>
                {[['08:30', 'Daewoo Express', '#128a58'], ['09:15', 'Faisal Movers', '#1b79f2'], ['10:00', 'Skyways', '#8a5cf6'], ['11:20', 'Niazi Express', '#e08a2e']].map(([t, n, c]) => (
                  <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6 * s, padding: `${4 * s}px ${5 * s}px`, borderRadius: 5 * s, background: '#f5f9fd', flex: 'none' }}>
                    <span style={{ width: 4 * s, height: 18 * s, borderRadius: 99, background: c, flex: 'none' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 7.4 * s, fontWeight: 700, color: '#12294a', whiteSpace: 'nowrap' }}>{t} · {n}</div>
                      <MiniRow w="70%" h={3 * s} dark o={0.22} />
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: 'auto', flex: 'none', paddingTop: 3 * s }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 7.4 * s, fontWeight: 700, color: '#12294a' }}>AI ETA accuracy</span>
                    <span style={{ fontSize: 8.6 * s, fontWeight: 800, color: '#1b79f2' }}>94%</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 * s, height: 22 * s, marginTop: 5 * s }}>
                    {[45, 62, 54, 78, 70, 88, 96].map((h, i) => (
                      <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 2 * s, background: i > 4 ? '#2e90ff' : '#bfdcfb' }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // pos
  return (
    <div className="shot" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f6f4' }}>
      <div className="mockbar" style={{ background: 'linear-gradient(90deg,#0f3a2c,#146c4a)' }}><i /><i /><i /><span className="url" /></div>
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* rail */}
        <div style={{ width: 60 * s, flex: 'none', background: '#0f2a24', padding: 9 * s, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9 * s }}>
          <span style={{ width: 20 * s, height: 20 * s, borderRadius: 6 * s, background: 'linear-gradient(180deg,#4ade80,#16a34a)', display: 'grid', placeItems: 'center', fontSize: 9 * s, fontWeight: 800, color: '#062b1c', flex: 'none' }}>P</span>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ width: 24 * s, height: 24 * s, borderRadius: 6 * s, background: i === 0 ? 'rgba(74,222,128,.22)' : 'rgba(255,255,255,.06)', border: i === 0 ? '1px solid rgba(74,222,128,.45)' : '1px solid transparent', display: 'grid', placeItems: 'center', flex: 'none' }}>
              <span style={{ width: 9 * s, height: 9 * s, borderRadius: 3 * s, background: i === 0 ? '#4ade80' : 'rgba(255,255,255,.32)' }} />
            </span>
          ))}
        </div>
        {/* products */}
        <div style={{ flex: 1, minWidth: 0, padding: 11 * s, display: 'flex', flexDirection: 'column', gap: 8 * s }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 * s, flex: 'none' }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12 * s, fontWeight: 700, color: '#12291f', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>New Sale</div>
              <div style={{ fontSize: 7 * s, color: '#75898a', marginTop: 2 * s, whiteSpace: 'nowrap' }}>Counter 01 · Cashier</div>
            </div>
            <div style={{ flex: 1, maxWidth: 150 * s, minWidth: 40 * s, height: 20 * s, borderRadius: 6 * s, background: '#fff', border: '1px solid #d7e4de', display: 'flex', alignItems: 'center', padding: `0 ${7 * s}px`, gap: 5 * s }}>
              <span style={{ width: 7 * s, height: 7 * s, borderRadius: 99, border: '1.4px solid #8aa39c', flex: 'none' }} />
              <MiniRow w="55%" h={3.4 * s} dark o={0.2} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 5 * s, flexWrap: 'nowrap', overflow: 'hidden', flex: 'none' }}>
            {['All Items', 'Grocery', 'Beverages', 'Dairy'].map((c, i) => (
              <span key={c} style={{ padding: `${3 * s}px ${7 * s}px`, borderRadius: 99, fontSize: 6.8 * s, fontWeight: 600, background: i === 0 ? '#146c4a' : '#fff', color: i === 0 ? '#fff' : '#47605a', border: '1px solid #d7e4de', whiteSpace: 'nowrap' }}>{c}</span>
            ))}
          </div>
          <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(2, 1fr)', gap: 7 * s }}>
            {[
              ['Rice 5kg', 'Rs 2,450', '#e9f2ff', '#7fb2f5'],
              ['Cooking Oil', 'Rs 1,680', '#fff4dd', '#f1b24a'],
              ['Sugar 1kg', 'Rs 165', '#eaf8f0', '#5ecb8f'],
              ['Tea Pack', 'Rs 540', '#fdeaea', '#ee8a8a'],
              ['Milk 1L', 'Rs 290', '#eef0ff', '#9aa6f2'],
              ['Soap', 'Rs 180', '#e7f7f8', '#63c5cf'],
            ].map(([n, p, bg, c]) => (
              <div key={n} style={{ background: '#fff', borderRadius: 7 * s, border: '1px solid #dde9e4', padding: 5 * s, display: 'flex', flexDirection: 'column', gap: 3 * s, minHeight: 0, overflow: 'hidden' }}>
                <div style={{ flex: 1, minHeight: 6 * s, borderRadius: 5 * s, background: bg, display: 'grid', placeItems: 'center' }}>
                  <span style={{ width: 12 * s, height: 12 * s, borderRadius: 4 * s, background: c }} />
                </div>
                <div style={{ fontSize: 7.2 * s, fontWeight: 700, color: '#162c24', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 'none' }}>{n}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 'none' }}>
                  <span style={{ fontSize: 6.8 * s, fontWeight: 600, color: '#4d6a62', whiteSpace: 'nowrap' }}>{p}</span>
                  <span style={{ width: 11 * s, height: 11 * s, borderRadius: 4 * s, background: '#e8f6ee', color: '#128a58', fontSize: 8 * s, fontWeight: 800, display: 'grid', placeItems: 'center', lineHeight: 1 }}>+</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* cart */}
        <div style={{ width: 130 * s, flex: 'none', background: '#fff', borderLeft: '1px solid #dde9e4', padding: 10 * s, display: 'flex', flexDirection: 'column', gap: 6 * s }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 'none' }}>
            <span style={{ fontSize: 8.6 * s, fontWeight: 700, color: '#12291f', whiteSpace: 'nowrap' }}>Current Order</span>
            <span style={{ fontSize: 6.4 * s, fontWeight: 700, color: '#128a58', background: '#e8f6ee', padding: `${2 * s}px ${5 * s}px`, borderRadius: 99, whiteSpace: 'nowrap' }}>#1042</span>
          </div>
          <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 5 * s }}>
            {[['Rice 5kg', '1', '2,450'], ['Milk 1L', '2', '580'], ['Sugar 1kg', '1', '165'], ['Tea Pack', '1', '540']].map(([n, q, p]) => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 5 * s, paddingBottom: 4 * s, borderBottom: '1px dashed #e2ece7', flex: 'none' }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 7.2 * s, fontWeight: 600, color: '#162c24', whiteSpace: 'nowrap' }}>{n}</div>
                  <div style={{ fontSize: 6.2 * s, color: '#83968f' }}>Qty {q}</div>
                </div>
                <span style={{ fontSize: 7.2 * s, fontWeight: 700, color: '#162c24', whiteSpace: 'nowrap' }}>{p}</span>
              </div>
            ))}
          </div>
          <div style={{ flex: 'none', display: 'grid', gap: 3 * s }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 6.8 * s, color: '#6b817a' }}><span>Subtotal</span><span>Rs 3,735</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 6.8 * s, color: '#6b817a' }}><span>Tax (0%)</span><span>Rs 0</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 4 * s, borderTop: '1px solid #e2ece7' }}>
              <span style={{ fontSize: 7.6 * s, fontWeight: 600, color: '#47605a' }}>Total</span>
              <span style={{ fontSize: 11 * s, fontWeight: 800, color: '#128a58', whiteSpace: 'nowrap' }}>Rs 3,735</span>
            </div>
            <div style={{ height: 22 * s, borderRadius: 6 * s, background: 'linear-gradient(180deg,#22c06f,#128a58)', color: '#fff', fontSize: 7.8 * s, fontWeight: 700, display: 'grid', placeItems: 'center', marginTop: 2 * s, boxShadow: '0 8px 14px -8px rgba(18,138,88,.8)', whiteSpace: 'nowrap' }}>Charge · Print Receipt</div>
          </div>
        </div>
      </div>
    </div>
  )
}

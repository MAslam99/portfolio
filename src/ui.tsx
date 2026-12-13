import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  ArrowRight, ArrowUpRight, Download, Mail, MapPin, Menu, X, Check,
  Monitor, Briefcase, Trophy, Star, GraduationCap, Send, ChevronLeft,
  ChevronRight, ArrowLeft, Code2, Sparkles, Rocket, Lock, Database,
  Server, Bot, Boxes, Cloud, Cpu, Palette, Layers,
} from 'lucide-react'
import { TECH } from './techIcons'

export const CV_URL = './Muhammad-Aslam-CV.pdf'

/* ------------------------------------------------------------------ */
/*  WORDMARK                                                           */
/* ------------------------------------------------------------------ */
export function Wordmark({ size = 33, href = '#home', style }: { size?: number; href?: string; style?: CSSProperties }) {
  return (
    <a href={href} className="wordmark" style={{ fontSize: size, textDecoration: 'none', ...style }} aria-label="Muhammad Aslam — home">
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
        <a className="btn btn-primary btn-sm" href={CV_URL} download="Muhammad-Aslam-CV.pdf">
          Download CV <Download size={14} strokeWidth={2.2} />
        </a>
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
          <a href={CV_URL} download="Muhammad-Aslam-CV.pdf" onClick={() => setOpen(false)} style={{ color: '#5eb2ff' }}>
            Download CV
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
type ShotKind = 'admission' | 'land' | 'board' | 'chat' | 'shop'

function MiniRow({ w = '60%', h = 5, o = 0.35, dark = false }: { w?: string | number; h?: number; o?: number; dark?: boolean }) {
  return <div style={{ width: w, height: h, borderRadius: 99, background: dark ? `rgba(15,23,42,${o})` : `rgba(255,255,255,${o})` }} />
}

export function Shot({ kind = 'admission', small = false }: { kind?: ShotKind; small?: boolean }) {
  const s = small ? 0.72 : 1
  if (kind === 'admission') {
    return (
      <div className="shot" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div className="mockbar"><i /><i /><i /><span className="url" /></div>
        <div style={{ flex: 1, display: 'flex', background: '#f5f8fc', minHeight: 0 }}>
          <div style={{ width: `${22 * s}%`, background: '#fff', borderRight: '1px solid #e6edf7', padding: `${8 * s}px ${7 * s}px`, display: 'flex', flexDirection: 'column', gap: 9 * s }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 * s }}>
              <div style={{ width: 12 * s, height: 12 * s, borderRadius: 4, background: '#2f6fd0' }} />
              <MiniRow w="55%" h={5 * s} dark o={0.7} />
            </div>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 * s, opacity: i === 2 ? 1 : 0.55 }}>
                <div style={{ width: 7 * s, height: 7 * s, borderRadius: 2, background: i === 2 ? '#2f6fd0' : '#93a6c4' }} />
                <MiniRow w={`${44 + (i % 3) * 8}%`} h={4 * s} dark o={0.5} />
              </div>
            ))}
            <div style={{ marginTop: 'auto', height: 14 * s, borderRadius: 4, background: '#e4524d', opacity: 0.85 }} />
          </div>
          <div style={{ flex: 1, padding: `${9 * s}px ${11 * s}px`, display: 'flex', flexDirection: 'column', gap: 8 * s, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <MiniRow w="26%" h={6 * s} dark o={0.75} />
              <div style={{ display: 'flex', gap: 4 * s }}>
                <div style={{ width: 44 * s, height: 12 * s, borderRadius: 4, background: '#fff', border: '1px solid #e1e9f5' }} />
                <div style={{ width: 30 * s, height: 12 * s, borderRadius: 4, background: '#2f6fd0' }} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 * s }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e7eef8', borderRadius: 5, padding: 7 * s, display: 'grid', gap: 4 * s }}>
                  <MiniRow w="55%" h={3.5 * s} dark o={0.3} />
                  <MiniRow w="70%" h={5 * s} dark o={0.7} />
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 6 * s, flex: 1, minHeight: 0 }}>
              <div style={{ background: '#fff', border: '1px solid #e7eef8', borderRadius: 5, padding: 7 * s, display: 'grid', gap: 5 * s, alignContent: 'start' }}>
                <MiniRow w="40%" h={4 * s} dark o={0.45} />
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ display: 'flex', gap: 5 * s, alignItems: 'center', padding: `${3 * s}px 0`, borderTop: i ? '1px solid #eef3fa' : 'none' }}>
                    <div style={{ width: 10 * s, height: 10 * s, borderRadius: 99, background: i === 0 ? '#7bc47f' : '#dfe8f5' }} />
                    <MiniRow w={`${52 + i * 7}%`} h={3.5 * s} dark o={0.4} />
                  </div>
                ))}
              </div>
              <div style={{ background: '#fff', border: '1px solid #e7eef8', borderRadius: 5, padding: 7 * s, display: 'flex', flexDirection: 'column', gap: 5 * s }}>
                <MiniRow w="50%" h={4 * s} dark o={0.45} />
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 3 * s }}>
                  {[40, 66, 52, 80, 60, 92].map((h, i) => (
                    <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 2, background: i > 3 ? '#2f6fd0' : '#c9dbf3' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'land') {
    return (
      <div className="shot" style={{ height: '100%', background: '#f7f8fb' }}>
        <div className="mockbar" style={{ background: 'linear-gradient(90deg,#b0212a,#e04a3a)' }}><i /><i /><i /><span className="url" /></div>
        <div style={{ padding: 10 * s, display: 'grid', gap: 7 * s }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <MiniRow w="30%" h={6 * s} dark o={0.7} />
            <div style={{ width: 34 * s, height: 11 * s, borderRadius: 3, background: '#d33a3a' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 * s }}>
            {[0, 1].map((i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e8ebf2', borderRadius: 5, padding: 7 * s, display: 'grid', gap: 5 * s }}>
                <MiniRow w="45%" h={4 * s} dark o={0.4} />
                <div style={{ height: 40 * s, borderRadius: 4, background: i ? 'linear-gradient(135deg,#dff0e2,#b9e2c1)' : 'linear-gradient(135deg,#e8eefb,#c9d9f5)' }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6 * s }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ flex: 1, height: 30 * s, borderRadius: 4, background: i === 1 ? '#fde8e0' : '#fff', border: '1px solid #e8ebf2' }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'board') {
    return (
      <div className="shot" style={{ height: '100%', background: '#fff' }}>
        <div className="mockbar" style={{ background: 'linear-gradient(90deg,#3b2f6b,#6a4bb5)' }}><i /><i /><i /><span className="url" /></div>
        <div style={{ padding: 9 * s, display: 'flex', gap: 7 * s }}>
          {[0, 1, 2].map((c) => (
            <div key={c} style={{ flex: 1, background: '#f4f6fa', borderRadius: 5, padding: 6 * s, display: 'grid', gap: 5 * s, alignContent: 'start' }}>
              <MiniRow w="50%" h={4 * s} dark o={0.4} />
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ background: '#fff', borderRadius: 4, padding: 5 * s, display: 'grid', gap: 4 * s, border: '1px solid #e9edf4' }}>
                  <MiniRow w={`${60 + (i % 2) * 20}%`} h={3.5 * s} dark o={0.45} />
                  <div style={{ display: 'flex', gap: 3 * s }}>
                    <div style={{ width: 7 * s, height: 7 * s, borderRadius: 99, background: ['#6a4bb5', '#4a9ee8', '#e8a94a'][c] }} />
                    <MiniRow w="30%" h={3 * s} dark o={0.25} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (kind === 'chat') {
    return (
      <div className="shot" style={{ height: '100%', display: 'flex' }}>
        <div style={{ width: '34%', background: '#0e2a52', padding: 8 * s, display: 'grid', gap: 7 * s, alignContent: 'start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 * s }}>
            <div style={{ width: 12 * s, height: 12 * s, borderRadius: 99, background: '#4aa6ff' }} />
            <MiniRow w="55%" h={4 * s} o={0.65} />
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ display: 'flex', gap: 5 * s, alignItems: 'center', opacity: i === 0 ? 1 : 0.65 }}>
              <div style={{ width: 11 * s, height: 11 * s, borderRadius: 99, background: ['#7bd0ff', '#9d8cff', '#63d6a8', '#f3b45e'][i] }} />
              <div style={{ display: 'grid', gap: 3 * s, flex: 1 }}>
                <MiniRow w="60%" h={3.5 * s} o={0.55} />
                <MiniRow w="40%" h={3 * s} o={0.3} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, background: '#f7f9fd', padding: 8 * s, display: 'flex', flexDirection: 'column', gap: 6 * s }}>
          <div style={{ background: '#fff', border: '1px solid #e7ecf5', borderRadius: 6, padding: 6 * s }}>
            <MiniRow w="45%" h={4 * s} dark o={0.5} />
          </div>
          <div style={{ display: 'grid', gap: 5 * s }}>
            <div style={{ alignSelf: 'flex-start', width: '62%', background: '#e9eff9', borderRadius: 8, padding: 6 * s }}><MiniRow w="80%" h={3.5 * s} dark o={0.4} /></div>
            <div style={{ alignSelf: 'flex-end', width: '54%', background: '#2f6fd0', borderRadius: 8, padding: 6 * s }}><MiniRow w="75%" h={3.5 * s} o={0.7} /></div>
            <div style={{ alignSelf: 'flex-start', width: '48%', background: '#e9eff9', borderRadius: 8, padding: 6 * s }}><MiniRow w="65%" h={3.5 * s} dark o={0.4} /></div>
          </div>
          <div style={{ marginTop: 'auto', height: 16 * s, borderRadius: 99, border: '1px solid #dbe5f4', background: '#fff' }} />
        </div>
      </div>
    )
  }

  // shop
  return (
    <div className="shot" style={{ height: '100%', background: '#fff' }}>
      <div className="mockbar" style={{ background: 'linear-gradient(90deg,#4b1f2f,#9e2a3c 60%,#d44a3f)' }}><i /><i /><i /><span className="url" /></div>
      <div style={{ padding: 9 * s, display: 'grid', gap: 7 * s }}>
        <div style={{ height: 44 * s, borderRadius: 5, background: 'linear-gradient(120deg,#12141c,#3a2230 55%,#8a2f36)', display: 'flex', alignItems: 'center', padding: 8 * s, gap: 6 * s }}>
          <div style={{ flex: 1, display: 'grid', gap: 5 * s }}>
            <MiniRow w="55%" h={5 * s} o={0.8} />
            <MiniRow w="38%" h={3.5 * s} o={0.4} />
          </div>
          <div style={{ width: 30 * s, height: 12 * s, borderRadius: 3, background: '#e04a3a' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 5 * s }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ display: 'grid', gap: 4 * s }}>
              <div style={{ height: 34 * s, borderRadius: 4, background: ['#eef1f6', '#f7ece8', '#eaf3ee', '#eef0f7'][i] }} />
              <MiniRow w="80%" h={3 * s} dark o={0.4} />
              <MiniRow w="45%" h={3 * s} dark o={0.25} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

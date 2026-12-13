import { useState } from 'react'
import type { ReactNode, CSSProperties } from 'react'
import {
  ArrowRight, ArrowUpRight, Download,
  Mail, MapPin, Phone, ExternalLink, Star, Code2, Layers, Palette, Rocket,
  ShieldCheck, Zap, Database, Cloud, PenTool, Search, Gauge, Award,
  Trophy, BadgeCheck, Quote, Send, ArrowUp, Globe, Check, Sparkles, Boxes,
  Cpu, Terminal, GitBranch, Monitor, Accessibility, Users, Compass,
  Menu, X,
} from 'lucide-react'
import { Github, Linkedin, Twitter, Dribbble, Figma } from './brand'

export const ACCENT = '#60A5FA'

/* ------------------------------------------------------------------ */
/*  LOGO                                                               */
/* ------------------------------------------------------------------ */
export function Logo({ size = 36, showWord = true, word = 'Muhammad Aslam' }: { size?: number; showWord?: boolean; word?: string }) {
  return (
    <div className="logo">
      <div className="logo-mark" style={{ width: size, height: size, borderRadius: size * 0.3, fontSize: size * 0.39 }}>
        <span>MA.</span>
      </div>
      {showWord && (
        <div style={{ lineHeight: 1.1 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#f1f5f9', letterSpacing: '-0.01em' }}>{word}</div>
          <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginTop: 3 }}>
            PORTFOLIO
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  NAV                                                                */
/* ------------------------------------------------------------------ */
const LINKS = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

export function Nav({ active = 'Home', cta = true }: { active?: string; cta?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <nav className="nav">
      <Logo />
      <div className="nav-links">
        {LINKS.map((l) => (
          <a key={l} className={'nav-link' + (l === active ? ' active' : '')} href={'#' + l.toLowerCase()}>{l}</a>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {cta && (
          <div className="btn btn-ghost btn-sm">
            <Download size={13} strokeWidth={2} /> Download CV
          </div>
        )}
        <a
          className="social-link"
          href="https://github.com/MAslam99"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
          style={{ width: 32, height: 32, borderRadius: 9, border: '1px solid rgba(255,255,255,.1)', display: 'grid', placeItems: 'center', color: '#94a3b8' }}
        >
          <Github size={14} />
        </a>
        <button
          type="button"
          className="nav-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <div className="nav-menu">
          {LINKS.map((l) => (
            <a
              key={l}
              className={l === active ? 'active' : undefined}
              href={'#' + l.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/*  SMALL PARTS                                                        */
/* ------------------------------------------------------------------ */
export function Chip({ children, tone = 'default', style }: { children: ReactNode; tone?: 'default' | 'accent' | 'soft'; style?: CSSProperties }) {
  return <span className={'chip' + (tone === 'accent' ? ' chip-accent' : tone === 'soft' ? ' chip-soft' : '')} style={style}>{children}</span>
}

export function IconTile({ children, size = 38, neutral = false }: { children: ReactNode; size?: number; neutral?: boolean }) {
  return (
    <div className={'icon-tile' + (neutral ? ' neutral' : '')} style={{ width: size, height: size, borderRadius: size * 0.29 }}>
      {children}
    </div>
  )
}

export function SectionHead({
  eyebrow, title, sub, right, style,
}: { eyebrow: string; title: string; sub?: string; right?: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', ...style }}>
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="h2" style={{ marginTop: 14 }}>{title}</h2>
        {sub && <p className="body" style={{ marginTop: 10, maxWidth: 470, fontSize: 12.5 }}>{sub}</p>}
      </div>
      {right}
    </div>
  )
}

export function Stars({ n = 5, size = 11 }: { n?: number; size?: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} strokeWidth={0} fill={i < n ? '#fbbf24' : 'rgba(255,255,255,.14)'} />
      ))}
    </div>
  )
}

export function Btn({
  children, variant = 'primary', size = 'md', icon, style, href,
}: { children: ReactNode; variant?: 'primary' | 'ghost' | 'outline'; size?: 'sm' | 'md' | 'lg'; icon?: ReactNode; style?: CSSProperties; href?: string }) {
  const cls = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : size === 'lg' ? ' btn-lg' : ''}`
  if (href) {
    return <a className={cls} style={style} href={href}>{children}{icon}</a>
  }
  return (
    <div className={cls} style={style}>
      {children}
      {icon}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  APP SCREENSHOT MOCKS                                               */
/* ------------------------------------------------------------------ */
type Shot = 'analytics' | 'commerce' | 'health' | 'design' | 'fintech' | 'studio'

const shotAccent: Record<Shot, string> = {
  analytics: '#60a5fa',
  commerce: '#a78bfa',
  health: '#34d399',
  design: '#f472b6',
  fintech: '#38bdf8',
  studio: '#fbbf24',
}

export function AppShot({ kind = 'analytics', scale = 8, style }: { kind?: Shot; scale?: number; style?: CSSProperties }) {
  const a = shotAccent[kind]
  return (
    <div className="appshot" style={{ fontSize: scale, ...style }}>
      {/* sidebar */}
      <div className="aside">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6em', marginBottom: '0.4em' }}>
          <div style={{ width: '1.9em', height: '1.9em', borderRadius: '0.6em', background: `linear-gradient(150deg, ${a}, ${a}55)`, opacity: 0.9 }} />
          <div className="bar" style={{ width: '3.6em', height: '0.45em' }} />
        </div>
        {['Overview', 'Reports', 'Customers', 'Products', 'Settings'].map((_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.55em', opacity: i === 0 ? 1 : 0.45 }}>
            <div style={{ width: '0.85em', height: '0.85em', borderRadius: '0.25em', background: i === 0 ? a : 'rgba(255,255,255,.25)' }} />
            <div className="bar" style={{ width: `${3.2 + (i % 3) * 0.5}em`, height: '0.4em', background: i === 0 ? 'rgba(255,255,255,.28)' : undefined }} />
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55em', opacity: 0.6 }}>
          <div style={{ width: '1.5em', height: '1.5em', borderRadius: '99em', background: 'rgba(255,255,255,.15)' }} />
          <div style={{ display: 'grid', gap: '0.25em' }}>
            <div className="bar" style={{ width: '2.6em', height: '0.32em' }} />
            <div className="bar" style={{ width: '1.7em', height: '0.28em', opacity: 0.5 }} />
          </div>
        </div>
      </div>

      {/* main */}
      <div className="main">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'grid', gap: '0.4em' }}>
            <div style={{ fontSize: '1.15em', fontWeight: 600, color: '#f1f5f9' }}>{kind === 'commerce' ? 'Orders' : kind === 'health' ? 'Patient overview' : kind === 'design' ? 'Component library' : kind === 'fintech' ? 'Cash flow' : kind === 'studio' ? 'Client projects' : 'Performance'}</div>
            <div className="bar" style={{ width: '9em', height: '0.34em', opacity: 0.4 }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5em', alignItems: 'center' }}>
            <div style={{ padding: '0.4em 0.8em', borderRadius: '0.5em', border: '1px solid rgba(255,255,255,.12)', fontSize: '0.72em', color: '#94a3b8' }}>Last 30 days</div>
            <div style={{ width: '5em', height: '1.9em', borderRadius: '0.5em', background: a, opacity: 0.85 }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8em' }}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="tile" style={{ padding: '0.8em 0.9em', display: 'grid', gap: '0.5em' }}>
              <div className="bar" style={{ width: '4.2em', height: '0.32em', opacity: 0.4 }} />
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4em' }}>
                <div style={{ fontSize: '1.55em', fontWeight: 600, color: '#f8fafc', letterSpacing: '-0.02em' }}>
                  {['$48.2k', '12,480', '4.8%'][i]}
                </div>
                <div style={{ fontSize: '0.62em', color: '#34d399', background: 'rgba(52,211,153,.1)', padding: '0.15em 0.4em', borderRadius: '0.3em' }}>+{['18.2', '9.4', '2.1'][i]}%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.22em', height: '1.6em' }}>
                {[38, 55, 44, 68, 52, 78, 64, 88, 72, 96, 84, 100].map((h, j) => (
                  <div key={j} style={{ flex: 1, height: `${h}%`, borderRadius: '0.15em', background: j > 8 ? a : 'rgba(255,255,255,.1)' }} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.75fr 1fr', gap: '0.8em', flex: 1, minHeight: 0 }}>
          <div className="tile" style={{ padding: '0.9em', display: 'flex', flexDirection: 'column', gap: '0.6em', minHeight: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="bar" style={{ width: '4.6em', height: '0.36em' }} />
              <div style={{ display: 'flex', gap: '0.35em' }}>
                <div style={{ width: '0.45em', height: '0.45em', borderRadius: '99em', background: a }} />
                <div style={{ width: '0.45em', height: '0.45em', borderRadius: '99em', background: 'rgba(255,255,255,.2)' }} />
              </div>
            </div>
            <svg viewBox="0 0 300 100" preserveAspectRatio="none" style={{ flex: 1, width: '100%', minHeight: 0 }}>
              <defs>
                <linearGradient id={`g-${kind}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={a} stopOpacity="0.35" />
                  <stop offset="100%" stopColor={a} stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 40, 60, 80].map((y) => (
                <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(255,255,255,.055)" strokeWidth="0.5" />
              ))}
              <path d="M0 78 C 22 70, 34 46, 54 50 S 88 66, 108 52 S 140 20, 164 28 S 196 54, 218 42 S 250 12, 272 18 L 300 10 L 300 100 L 0 100 Z" fill={`url(#g-${kind})`} />
              <path d="M0 78 C 22 70, 34 46, 54 50 S 88 66, 108 52 S 140 20, 164 28 S 196 54, 218 42 S 250 12, 272 18 L 300 10" fill="none" stroke={a} strokeWidth="1.4" />
            </svg>
          </div>
          <div className="tile" style={{ padding: '0.9em', display: 'flex', flexDirection: 'column', gap: '0.7em', minHeight: 0 }}>
            <div className="bar" style={{ width: '4em', height: '0.36em' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8em', flex: 1 }}>
              <svg viewBox="0 0 42 42" style={{ width: '4.6em', height: '4.6em', flex: 'none' }}>
                <circle cx="21" cy="21" r="16" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="5" />
                <circle cx="21" cy="21" r="16" fill="none" stroke={a} strokeWidth="5" strokeDasharray="62 100" strokeLinecap="round" transform="rotate(-90 21 21)" />
                <circle cx="21" cy="21" r="16" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="5" strokeDasharray="20 100" strokeDashoffset="-64" strokeLinecap="round" transform="rotate(-90 21 21)" />
              </svg>
              <div style={{ display: 'grid', gap: '0.45em', flex: 1 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4em' }}>
                    <div style={{ width: '0.4em', height: '0.4em', borderRadius: '99em', background: i === 0 ? a : 'rgba(255,255,255,.22)' }} />
                    <div className="bar" style={{ flex: 1, height: '0.3em', opacity: 0.55 }} />
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gap: '0.45em' }}>
              {[0, 1].map((i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45em' }}>
                  <div style={{ width: '1.1em', height: '1.1em', borderRadius: '0.3em', background: 'rgba(255,255,255,.09)' }} />
                  <div className="bar" style={{ flex: 1, height: '0.3em', opacity: 0.4 }} />
                  <div className="bar" style={{ width: '1.2em', height: '0.3em', opacity: 0.6 }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  PORTRAIT                                                           */
/* ------------------------------------------------------------------ */
export const PORTRAIT = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85'

export function Portrait({ style, imgStyle }: { style?: CSSProperties; imgStyle?: CSSProperties }) {
  return (
    <div className="portrait-frame" style={style}>
      <img src={PORTRAIT} alt="Muhammad Aslam" style={imgStyle} />
    </div>
  )
}

export const ICONS = {
  ArrowRight, ArrowUpRight, Download, Github, Linkedin, Twitter, Dribbble,
  Mail, MapPin, Phone, ExternalLink, Star, Code2, Layers, Palette, Rocket,
  ShieldCheck, Zap, Database, Cloud, Figma, PenTool, Search, Gauge, Award,
  Trophy, BadgeCheck, Quote, Send, ArrowUp, Globe, Check, Sparkles, Boxes,
  Cpu, Terminal, GitBranch, Monitor, Accessibility, Users, Compass,
}

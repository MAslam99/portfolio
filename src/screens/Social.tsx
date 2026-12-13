import { useState } from 'react'
import type { FormEvent } from 'react'
import { ChevronLeft, ChevronRight, Mail, MapPin, ArrowRight, Send, Rocket, Check } from 'lucide-react'
import { BrandIcon, Stars } from '../ui'
import face from '../assets/aslam-face.png'

/* ------------------------------------------------------------------ */
/*  TESTIMONIALS                                                       */
/* ------------------------------------------------------------------ */
const QUOTES = [
  {
    q: 'Muhammad Aslam is an exceptional developer. His work is professional, well-structured and delivered on time.',
    n: 'Ahmed Raza',
    r: 'CEO, Tech Solutions',
  },
  {
    q: 'Aslam turned our idea into a polished product in weeks. Clear communication, clean code and a genuine eye for detail.',
    n: 'Sara Khan',
    r: 'Product Manager, Nova Labs',
  },
  {
    q: 'One of the most reliable engineers we have worked with. He owns the problem end to end and ships with confidence.',
    n: 'Bilal Ahmed',
    r: 'Founder, StartupX',
  },
  {
    q: 'A rare mix of engineering depth and design sensitivity. The interfaces he built are fast, accessible and beautiful.',
    n: 'Ayesha Malik',
    r: 'Design Lead, PixelWorks',
  },
]

export function Testimonials() {
  const [i, setI] = useState(0)
  const t = QUOTES[i]
  const go = (d: number) => setI((v) => (v + d + QUOTES.length) % QUOTES.length)

  return (
    <div className="screen" style={{ height: 776 }}>
      <div className="tst-head">
        <h2 className="h2">What People Say</h2>
        <p className="sub" style={{ marginTop: 8 }}>Kind words from my clients and peers</p>
      </div>

      <div className="card tst-card">
        <div className="tst-avatar">
          <img src={face} alt={t.n} />
        </div>
        <div>
          <div className="tst-quote">“{t.q}”</div>
          <div className="tst-name">— {t.n}</div>
          <div className="tst-role">{t.r}</div>
        </div>
        <div className="tst-stars"><Stars n={5} size={18} /></div>
      </div>

      <div className="tst-controls">
        <button type="button" className="circle-btn" onClick={() => go(-1)} aria-label="Previous testimonial">
          <ChevronLeft size={19} />
        </button>
        <div className="dots-row" role="tablist" aria-label="Testimonials">
          {QUOTES.map((_, d) => (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={d === i}
              aria-label={`Testimonial ${d + 1}`}
              onClick={() => setI(d)}
              style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}
            >
              <i className={d === i ? 'on' : ''} style={{ display: 'block' }} />
            </button>
          ))}
        </div>
        <button type="button" className="circle-btn" onClick={() => go(1)} aria-label="Next testimonial">
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  CONTACT                                                            */
/* ------------------------------------------------------------------ */
export function Contact() {
  const [sent, setSent] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const subject = encodeURIComponent(String(fd.get('subject') || 'Portfolio enquiry'))
    const body = encodeURIComponent(
      `${fd.get('message')}\n\n— ${fd.get('name')} (${fd.get('email')})`,
    )
    window.location.href = `mailto:aslammushaikh@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="screen" style={{ height: 786 }}>
      <div className="contact-wrap">
        <div className="contact-info">
          <h2 className="h2">Let&apos;s Work Together</h2>
          <p className="sub">Have a project in mind? Let&apos;s discuss!</p>

          <div className="contact-row">
            <span className="icon-tile" style={{ width: 44, height: 44 }}><Mail size={20} color="#4aa6ff" /></span>
            <div>
              <div className="k">Email</div>
              <a className="v" href="mailto:aslammushaikh@gmail.com" style={{ textDecoration: 'none' }}>aslammushaikh@gmail.com</a>
            </div>
          </div>

          <div className="contact-row">
            <span className="icon-tile" style={{ width: 44, height: 44 }}><MapPin size={20} color="#4aa6ff" /></span>
            <div>
              <div className="k">Location</div>
              <div className="v">Pakistan</div>
            </div>
          </div>

          <div className="socials">
            {['github', 'linkedin', 'x', 'youtube'].map((s) => (
              <a
                key={s}
                className="social-circle"
                href={
                  s === 'github' ? 'https://github.com/MAslam99'
                    : s === 'linkedin' ? 'https://www.linkedin.com/in/muhammadaslam99'
                      : s === 'x' ? 'https://x.com/muhammadaslam99'
                        : 'https://www.youtube.com/@muhammadaslam99'
                }
                target="_blank"
                rel="noreferrer"
                aria-label={s}
              >
                <BrandIcon name={s} size={17} />
              </a>
            ))}
          </div>

          <div className="avail-pill">
            <span className="dot" /> Available Now
          </div>
        </div>

        <form className="card form-card" onSubmit={submit}>
          <input className="field" name="name" placeholder="Name" required aria-label="Name" />
          <input className="field" name="email" type="email" placeholder="Email" required aria-label="Email" />
          <input className="field" name="subject" placeholder="Subject" required aria-label="Subject" />
          <textarea className="field" name="message" placeholder="Message..." required aria-label="Message" />
          <button className="btn btn-primary btn-block" type="submit">
            Send Message <Send size={16} strokeWidth={2} />
          </button>
          <div className="form-note">
            {sent ? 'Opening your email app…' : 'Or email me directly at aslammushaikh@gmail.com'}
          </div>
        </form>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */
const QUICK = [
  { l: 'Home', h: '#home' },
  { l: 'About', h: '#about' },
  { l: 'Skills', h: '#skills' },
  { l: 'Projects', h: '#projects' },
  { l: 'Experience', h: '#experience' },
  { l: 'Contact', h: '#contact' },
]

export function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="wordmark" style={{ textDecoration: 'none' }}>
        <span className="wm-m">M</span><span className="wm-a">A.</span>
      </a>
      <div className="fd" />
      <div>
        <div className="fname">Muhammad Aslam</div>
        <div className="ftag">Building a better tomorrow with code.</div>
      </div>

      <div style={{ marginLeft: 40, display: 'flex', gap: 46 }}>
        <div className="fcol">
          <div className="flabel">Quick Links</div>
          {QUICK.slice(0, 3).map((q) => <a className="flink" key={q.l} href={q.h}>{q.l}</a>)}
        </div>
        <div className="fcol">
          <div className="flabel">&nbsp;</div>
          {QUICK.slice(3).map((q) => <a className="flink" key={q.l} href={q.h}>{q.l}</a>)}
        </div>
      </div>

      <div style={{ marginLeft: 34 }}>
        <div className="flabel">Connect With Me</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          {['github', 'linkedin', 'x', 'youtube'].map((s) => (
            <a
              key={s}
              className="social-circle"
              style={{ width: 30, height: 30 }}
              href={
                s === 'github' ? 'https://github.com/MAslam99'
                  : s === 'linkedin' ? 'https://www.linkedin.com/in/muhammadaslam99'
                    : s === 'x' ? 'https://x.com/muhammadaslam99'
                      : 'https://www.youtube.com/@muhammadaslam99'
              }
              target="_blank"
              rel="noreferrer"
              aria-label={s}
            >
              <BrandIcon name={s} size={14} />
            </a>
          ))}
        </div>
      </div>

      <div className="fright">
        <a className="fmail" href="mailto:aslammushaikh@gmail.com">
          <Mail size={15} color="#8fb8ea" /> aslammushaikh@gmail.com
        </a>
        <div className="fcopy">© 2025 Muhammad Aslam. All rights reserved.</div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/*  DESIGN SYSTEM SIDEBAR (showcase board only)                        */
/* ------------------------------------------------------------------ */
const SWATCHES = [
  { n: 'Primary Blue', h: '#0A65FA', b: '#0A65FA' },
  { n: 'Dark Background', h: '#081120', b: '#081120' },
  { n: 'Card Background', h: '#1E293B', b: '#1E293B' },
  { n: 'Text Primary', h: '#FFFFFF', b: '#FFFFFF' },
  { n: 'Text Secondary', h: '#94A3B8', b: '#94A3B8' },
]

export function DesignSystem() {
  return (
    <div
      style={{
        width: 110,
        height: 934,
        padding: '13px 11px 12px',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 12,
        background: 'linear-gradient(180deg, rgba(13,28,50,.92), rgba(5,13,25,.96))',
        border: '1px solid rgba(126,175,255,.18)',
        boxShadow: '0 24px 50px -30px rgba(0,0,0,.9)',
      }}
    >
      <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>Design System</div>
      <div style={{ height: 1, background: 'rgba(126,175,255,.16)', margin: '11px 0 12px' }} />

      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '-0.01em' }}>Color Palette</div>
      <div style={{ display: 'grid', gap: 11, marginTop: 11 }}>
        {SWATCHES.map((s) => (
          <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span
              style={{
                width: 21,
                height: 21,
                borderRadius: 99,
                background: s.b,
                border: s.b === '#081120' || s.b === '#1E293B' ? '1.5px solid rgba(126,175,255,.45)' : '1px solid rgba(255,255,255,.15)',
                flex: 'none',
              }}
            />
            <div>
              <div style={{ fontSize: 6.6, color: '#dbe7f7', lineHeight: 1.3 }}>{s.n}</div>
              <div style={{ fontSize: 6, color: '#8092ab', marginTop: 1, fontFamily: 'JetBrains Mono, monospace' }}>{s.h}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 1, background: 'rgba(126,175,255,.16)', margin: '12px 0 11px' }} />

      <div style={{ fontSize: 10, fontWeight: 600 }}>Typography</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 10 }}>
        <span style={{ fontFamily: 'var(--font)', fontSize: 22, fontWeight: 700, lineHeight: 1 }}>Aa</span>
        <span style={{ fontSize: 7, color: '#c3d1e3' }}>Inter</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 9 }}>
        <span style={{ fontFamily: 'var(--display)', fontSize: 22, fontWeight: 700, lineHeight: 1 }}>Aa</span>
        <span style={{ fontSize: 6, color: '#c3d1e3', lineHeight: 1.35 }}>Plus Jakarta<br />Sans</span>
      </div>

      <div style={{ height: 1, background: 'rgba(126,175,255,.16)', margin: '12px 0 11px' }} />

      <div style={{ fontSize: 10, fontWeight: 600 }}>Key Features</div>
      <div style={{ display: 'grid', gap: 9, marginTop: 11 }}>
        {['Modern Design', 'Fully Responsive', 'Clean UI/UX', 'Professional Layout', 'Easy to Customize'].map((f) => (
          <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Check size={8} strokeWidth={3.4} color="#3aa0ff" />
            <span style={{ fontSize: 6.4, color: '#c3d1e3' }}>{f}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 'auto',
          borderRadius: 9,
          padding: '13px 8px 12px',
          textAlign: 'center',
          background: 'linear-gradient(165deg, #1f7bfa 0%, #0b4ec4 55%, #073a99 100%)',
          border: '1px solid rgba(140,195,255,.4)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.25)',
        }}
      >
        <Rocket size={20} color="#d9ecff" strokeWidth={1.8} style={{ margin: '0 auto' }} />
        <div style={{ fontSize: 7.4, fontWeight: 600, lineHeight: 1.4, marginTop: 8, color: '#f0f7ff' }}>
          A Premium<br />Portfolio for a<br />Better Future
        </div>
      </div>
    </div>
  )
}

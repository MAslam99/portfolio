import type { CSSProperties } from 'react'
import { Nav, Chip, Stars, IconTile } from '../ui'
import { Quote, Star, ArrowUpRight, Mail, Phone, MapPin, Send, Globe, ArrowUp, Check, Download, Code2, Layers, Palette, Rocket, ShieldCheck, Database, Cloud, Gauge } from 'lucide-react'
import { Github, Linkedin, Twitter, Dribbble, Figma } from '../brand'

/* ================================================================== */
/*  TESTIMONIALS                                                       */
/* ================================================================== */
const PEOPLE = [
  { n: 'Sarah Mitchell', r: 'VP Product · Northwind Labs', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
  { n: 'Daniel Okafor', r: 'Founder · Lumen Commerce', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
  { n: 'Ayesha Khan', r: 'Design Lead · Orbit', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80' },
]

export function Testimonials({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="" />}

      <div className="m-pad" style={{ padding: '30px 56px 0', height: nav ? 618 : 692 }}>
        <div className="m-head" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">09 — Testimonials</div>
            <h2 className="h2" style={{ marginTop: 13 }}>What People Say</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 4 }}>
            <Stars n={5} size={13} />
            <div style={{ fontSize: 10, color: '#7c8ba1' }}>
              <span style={{ color: '#f1f5f9', fontWeight: 600 }}>4.9 / 5</span> from 32 verified reviews
            </div>
          </div>
        </div>

        <div className="test-grid" style={{ display: 'grid', gridTemplateColumns: '1.02fr 1fr', gap: 14, marginTop: 24 }}>
          {/* featured */}
          <div className="card test-feature" style={{ padding: '24px 26px', height: 392, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -10, top: -24, opacity: 0.06 }}>
              <Quote size={190} strokeWidth={1} />
            </div>
            <Stars n={5} size={13} />
            <div className="test-quote" style={{ fontSize: 19, lineHeight: 1.55, color: '#e2e8f0', letterSpacing: '-0.02em', fontWeight: 400, marginTop: 'auto', marginBottom: 'auto' }}>
              “Muhammad is the rare engineer who thinks like a product designer.
              He rebuilt our analytics platform in five months — and it's still the
              most trusted surface we ship. He raised the bar for the entire team.”
            </div>

            <div style={{ marginTop: 0 }}>
              <div className="divider" style={{ marginBottom: 18 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src={PEOPLE[0].img} className="avatar" style={{ width: 46, height: 46 }} alt="" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>{PEOPLE[0].n}</div>
                  <div style={{ fontSize: 10, color: '#7c8ba1', marginTop: 2 }}>{PEOPLE[0].r}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 9px', borderRadius: 7, border: '1px solid rgba(255,255,255,.08)', background: 'rgba(255,255,255,.03)' }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(96,165,250,.5)' }} />
                  <span style={{ fontSize: 8.5, color: '#94a3b8', letterSpacing: '0.06em' }}>NORTHWIND</span>
                </div>
              </div>
            </div>
          </div>

          {/* stacked */}
          <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 14 }}>
            {[1, 2].map((idx) => {
              const p = PEOPLE[idx]
              return (
                <div key={p.n} className="card" style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Stars n={5} size={10} />
                    <span style={{ fontSize: 8, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>VERIFIED CLIENT</span>
                  </div>
                  <div style={{ fontSize: 12.2, lineHeight: 1.62, color: '#b6c2d4', marginTop: 12, letterSpacing: '-0.005em' }}>
                    {idx === 1
                      ? '“He delivered a storefront that loads in under a second and lifted checkout by 34%. Clear communication, zero drama, exceptional craft.”'
                      : '“The design system Muhammad built is still the backbone of our product two years later. Documentation, tokens, accessibility — all handled.”'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto', paddingTop: 12 }}>
                    <img src={p.img} className="avatar" style={{ width: 32, height: 32 }} alt="" />
                    <div>
                      <div style={{ fontSize: 10.5, fontWeight: 600, color: '#e2e8f0' }}>{p.n}</div>
                      <div style={{ fontSize: 9, color: '#64748b', marginTop: 1 }}>{p.r}</div>
                    </div>
                    <ArrowUpRight size={13} style={{ marginLeft: 'auto', color: '#475569' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="card test-brands" style={{ marginTop: 16, height: 68, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 24 }}>
          <div style={{ flex: 'none' }}>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>TRUSTED BY TEAMS AT</div>
            <div style={{ fontSize: 9.5, color: '#64748b', marginTop: 3 }}>Startups to enterprise, 4 continents</div>
          </div>
          <div className="v-divider" style={{ width: 1, height: 30, background: 'rgba(255,255,255,.08)' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 1 }}>
            {['NORTHWIND', 'LUMEN', 'ATLAS', 'ORBIT', 'CRAFTWORK'].map((n) => (
              <span key={n} style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#475569' }}>{n}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ================================================================== */
/*  CONTACT                                                            */
/* ================================================================== */
const SOCIALS = [
  { icon: Github, l: 'GitHub', href: 'https://github.com/MAslam99' },
  { icon: Linkedin, l: 'LinkedIn' },
  { icon: Twitter, l: 'X / Twitter' },
  { icon: Dribbble, l: 'Dribbble' },
]

const CONTACT_EMAIL = 'hello@muhammadaslam.dev'

function SocialDot({ icon: I, label, href, box = 34, size = 14 }: { icon: typeof Github; label: string; href?: string; box?: number; size?: number }) {
  const style: CSSProperties = {
    width: box, height: box, borderRadius: 9, border: '1px solid rgba(255,255,255,.09)',
    background: 'rgba(255,255,255,.03)', display: 'grid', placeItems: 'center', color: '#94a3b8',
  }
  if (!href) return <div style={style} title={label}><I size={size} /></div>
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} style={style}>
      <I size={size} />
    </a>
  )
}

export function Contact({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="Contact" />}

      <div className="m-pad m-stack" style={{ padding: '34px 56px 0', height: nav ? 618 : 692, display: 'flex', gap: 48 }}>
        <div className="contact-left" style={{ width: 560, flex: 'none' }}>
          <div className="eyebrow">10 — Contact</div>
          <h2 className="h2" style={{ marginTop: 14, fontSize: 42 }}>
            Let's Work
            <br />
            Together<span style={{ color: '#60a5fa' }}>.</span>
          </h2>
          <p className="body" style={{ marginTop: 14, fontSize: 12.8, maxWidth: 450 }}>
            Have a product to build, a system to untangle, or a role to fill?
            I reply to every serious enquiry within 24 hours.
          </p>

          <div style={{ display: 'grid', gap: 9, marginTop: 24 }}>
            {[
              { icon: Mail, k: 'Email', v: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
              { icon: Phone, k: 'Phone', v: '+92 300 123 4567', href: 'tel:+923001234567' },
              { icon: MapPin, k: 'Location', v: 'Lahore, Pakistan · UTC+5' },
            ].map((c) => {
              const I = c.icon
              const inner = (
                <>
                  <IconTile size={32}><I size={14} /></IconTile>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 8.5, letterSpacing: '0.1em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>{c.k.toUpperCase()}</div>
                    <div style={{ fontSize: 11.5, color: '#e2e8f0', marginTop: 2 }}>{c.v}</div>
                  </div>
                  <ArrowUpRight size={13} style={{ color: '#475569' }} />
                </>
              )
              const rowStyle = { padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 12, borderRadius: 12 }
              return c.href ? (
                <a key={c.k} className="card social-link" href={c.href} style={{ ...rowStyle, color: 'inherit' }}>{inner}</a>
              ) : (
                <div key={c.k} className="card" style={rowStyle}>{inner}</div>
              )
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 20 }}>
            {SOCIALS.map((s) => <SocialDot key={s.l} icon={s.icon} label={s.l} href={s.href} />)}
            <div style={{ marginLeft: 6, fontSize: 9.5, color: '#64748b' }}>Follow along</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 22, padding: '11px 13px', borderRadius: 10, background: 'rgba(52,211,153,.04)', border: '1px solid rgba(52,211,153,.16)' }}>
            <span className="dot dot-pulse" />
            <div style={{ fontSize: 10, color: '#a7f3d0' }}>Available for new projects — starting January 2027</div>
          </div>
        </div>

        {/* form */}
        <div className="card contact-form" style={{ flex: 1, padding: '24px 26px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9', letterSpacing: '-0.015em' }}>Send a message</div>
              <div style={{ fontSize: 10, color: '#7c8ba1', marginTop: 3 }}>Tell me a little about what you're building.</div>
            </div>
            <Chip tone="soft" style={{ height: 22, fontSize: 8.5 }}>Avg. reply · 6h</Chip>
          </div>

          <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
            <div>
              <div className="label" style={{ marginBottom: 6 }}>Full name</div>
              <div className="field">Jane Cooper</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 6 }}>Email address</div>
              <div className="field">jane@company.com</div>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div className="label" style={{ marginBottom: 6 }}>Subject</div>
            <div className="field focus">
              <span style={{ color: '#e2e8f0' }}>Product redesign & frontend build</span>
              <span style={{ marginLeft: 'auto', width: 1.5, height: 14, background: '#60a5fa' }} />
            </div>
          </div>

          <div style={{ marginTop: 12, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <div className="label" style={{ marginBottom: 6 }}>Message</div>
            <div className="field" style={{ flex: 1, minHeight: 110, alignItems: 'flex-start', padding: '11px 12px', lineHeight: 1.7 }}>
              Hi Muhammad — we're rebuilding our analytics dashboard and need help with
              the design system and the frontend architecture. Timeline is roughly
              12 weeks, starting in February…
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
            <a
              className="btn btn-primary btn-lg"
              href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`}
              style={{ flex: 1, color: '#08111f', textDecoration: 'none' }}
            >
              Send Message <Send size={14} />
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 9, color: '#64748b', maxWidth: 160, lineHeight: 1.4 }}>
              <Check size={11} style={{ color: '#34d399', flex: 'none' }} /> Your details stay private.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ================================================================== */
/*  FOOTER                                                             */
/* ================================================================== */
export function Footer({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="" />}

      <div className="footer-body" style={{ padding: '30px 56px 0', height: nav ? 618 : 692, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <div className="footer-watermark" style={{ position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center', fontSize: 132, fontWeight: 700, letterSpacing: '-0.055em', color: '#ffffff', opacity: 0.028, pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          MUHAMMAD ASLAM
        </div>
        {/* CTA */}
        <div className="card footer-cta" style={{ padding: '26px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(120deg, rgba(96,165,250,.13), rgba(255,255,255,.02) 55%)', borderColor: 'rgba(96,165,250,.22)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -60, top: -90, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(96,165,250,.18), transparent 65%)' }} />
          <div>
            <div style={{ fontSize: 9.5, letterSpacing: '0.18em', color: '#93c5fd', fontFamily: 'JetBrains Mono, monospace' }}>LET'S BUILD SOMETHING</div>
            <div style={{ fontSize: 27, fontWeight: 600, letterSpacing: '-0.035em', color: '#f8fafc', marginTop: 8 }}>Have a project in mind?</div>
            <div style={{ fontSize: 11, color: '#8b9bb4', marginTop: 5 }}>Currently booking projects for Q1 2027. Two slots remaining.</div>
          </div>
          <div className="footer-cta-actions" style={{ display: 'flex', gap: 10, position: 'relative' }}>
            <a className="btn btn-primary btn-lg" href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`} style={{ color: '#08111f', textDecoration: 'none' }}>Start a conversation <ArrowUpRight size={14} /></a>
            <div className="btn btn-ghost btn-lg"><Download size={14} /> CV</div>
          </div>
        </div>

        {/* columns */}
        <div className="footer-cols" style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr 1fr 1.1fr', gap: 36, marginTop: 32 }}>
          <div>
            <div className="logo">
              <div className="logo-mark" style={{ width: 38, height: 38 }}><span>MA.</span></div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9' }}>Muhammad Aslam</div>
                <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginTop: 3 }}>FULL-STACK · DESIGNER</div>
              </div>
            </div>
            <p className="body" style={{ fontSize: 10.8, marginTop: 14, maxWidth: 300, lineHeight: 1.7 }}>
              Designing and engineering digital products that feel effortless — built with care,
              measured by impact, and made to last.
            </p>
            <div style={{ display: 'flex', gap: 7, marginTop: 16 }}>
              {SOCIALS.map((s) => <SocialDot key={s.l} icon={s.icon} label={s.l} href={s.href} box={30} size={13} />)}
            </div>
          </div>

          {[
            { h: 'Navigation', items: [
              { l: 'Home', href: '#home' }, { l: 'About', href: '#about' }, { l: 'Skills', href: '#skills' },
              { l: 'Projects', href: '#projects' }, { l: 'Experience', href: '#experience' }, { l: 'Contact', href: '#contact' },
            ] },
            { h: 'Services', items: [{ l: 'Web Development' }, { l: 'UI/UX Design' }, { l: 'Design Systems' }, { l: 'Performance Audits' }, { l: 'Consulting' }] },
          ].map((c) => (
            <div key={c.h}>
              <div style={{ fontSize: 9.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 14 }}>{c.h.toUpperCase()}</div>
              <div style={{ display: 'grid', gap: 9 }}>
                {c.items.map((i) => (
                  i.href
                    ? <a key={i.l} href={i.href} style={{ fontSize: 10.8, color: '#94a3b8', textDecoration: 'none' }}>{i.l}</a>
                    : <div key={i.l} style={{ fontSize: 10.8, color: '#94a3b8' }}>{i.l}</div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <div style={{ fontSize: 9.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 14 }}>GET IN TOUCH</div>
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 500, textDecoration: 'none' }}>{CONTACT_EMAIL}</a>
            <a href="tel:+923001234567" style={{ display: 'block', fontSize: 10.5, color: '#7c8ba1', marginTop: 6, textDecoration: 'none' }}>+92 300 123 4567</a>
            <div style={{ fontSize: 10.5, color: '#7c8ba1', marginTop: 6, display: 'flex', alignItems: 'center', gap: 5 }}><MapPin size={10} /> Lahore, Pakistan</div>
            <div style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 10px', borderRadius: 7, background: 'rgba(52,211,153,.05)', border: '1px solid rgba(52,211,153,.18)', fontSize: 9, color: '#a7f3d0' }}>
              <span className="dot" style={{ width: 5, height: 5 }} /> Available for work
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }} />

        <div className="divider" />
        <div className="footer-legal" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
          <div style={{ fontSize: 9.5, color: '#475569' }}>© 2026 Muhammad Aslam. All rights reserved.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 9.5, color: '#475569' }}>
            <span>Privacy</span>
            <span>Terms</span>
            <span>Imprint</span>
            <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,.1)' }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em' }}>DESIGNED & BUILT BY MA.</span>
            <div style={{ width: 30, height: 30, borderRadius: 8, border: '1px solid rgba(255,255,255,.1)', display: 'grid', placeItems: 'center', color: '#cbd5e1' }}>
              <ArrowUp size={13} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ================================================================== */
/*  DESIGN SYSTEM PANEL                                                */
/* ================================================================== */
const SWATCHES = [
  { n: 'Base', v: '#0B1120' }, { n: 'Surface', v: '#111C31' },
  { n: 'Accent', v: '#60A5FA' }, { n: 'Accent 2', v: '#3B82F6' },
  { n: 'Text', v: '#F8FAFC' }, { n: 'Muted', v: '#94A3B8' },
]

export function DesignSystem() {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      <div style={{ padding: '30px 40px 0', height: 720 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">12 — Foundations</div>
            <h2 className="h2" style={{ marginTop: 12, fontSize: 30 }}>Design System</h2>
          </div>
          <div style={{ fontSize: 8.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace', paddingBottom: 4 }}>v1.0 · 2026</div>
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 9 }}>COLOR</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 7 }}>
            {SWATCHES.map((s) => (
              <div key={s.n}>
                <div style={{ height: 46, borderRadius: 8, background: s.v, border: '1px solid rgba(255,255,255,.1)', display: 'grid', placeItems: 'center', fontSize: s.n === 'Text' ? 17 : 0, fontWeight: 600, letterSpacing: '-0.03em', color: '#0B1120' }}>
                  {s.n === 'Text' ? 'Aa' : ''}
                </div>
                <div style={{ fontSize: 8, color: '#cbd5e1', marginTop: 5, fontWeight: 500 }}>{s.n}</div>
                <div style={{ fontSize: 7, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 20, marginTop: 20 }}>
          <div>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>TYPOGRAPHY · INTER</div>
            <div style={{ display: 'grid', gap: 7 }}>
              {[
                { t: 'Display / 62 · 600', s: { fontSize: 30, fontWeight: 600, letterSpacing: '-0.04em' }, txt: 'Muhammad Aslam' },
                { t: 'Heading / 38 · 600', s: { fontSize: 21, fontWeight: 600, letterSpacing: '-0.035em' }, txt: 'Featured Projects' },
                { t: 'Body / 14 · 400', s: { fontSize: 12, fontWeight: 400, color: '#94a3b8' }, txt: 'Turning complex problems into interfaces people enjoy.' },
                { t: 'Mono / 11 · 500', s: { fontSize: 9.5, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.14em', color: '#93c5fd' }, txt: 'FULL-STACK DEVELOPER' },
              ].map((r) => (
                <div key={r.t} style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <div style={{ width: 104, flex: 'none', fontSize: 7, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>{r.t}</div>
                  <div style={{ color: '#f1f5f9', ...r.s, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.txt}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>BUTTONS &amp; BADGES</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <div className="btn btn-primary btn-sm">Primary</div>
              <div className="btn btn-ghost btn-sm">Secondary</div>
              <div className="btn btn-outline btn-sm">Outline</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              <Chip tone="accent">Accent chip</Chip>
              <Chip>Default</Chip>
              <Chip tone="soft">Soft</Chip>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10, alignItems: 'center' }}>
              <div className="status" style={{ height: 24, fontSize: 8.5 }}><span className="dot" /> Available</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {[0, 1, 2].map((i) => <div key={i} className="icon-tile" style={{ width: 26, height: 26, borderRadius: 7 }}><Star size={11} /></div>)}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>COMPONENTS</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="card" style={{ padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <IconTile size={28}><Figma size={13} /></IconTile>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#e2e8f0' }}>Card / Surface</div>
                  <div style={{ fontSize: 8, color: '#64748b', marginTop: 2 }}>radius 18 · border 7% · shadow 24/50</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 7, color: '#60a5fa', fontFamily: 'JetBrains Mono, monospace' }}>HOVER</div>
              </div>
            </div>
            <div className="panel" style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(96,165,250,.14)', border: '1px solid rgba(96,165,250,.3)' }} />
              <div style={{ flex: 1 }}>
                <div style={{ height: 5, width: '70%', borderRadius: 9, background: 'rgba(255,255,255,.18)' }} />
                <div style={{ height: 4, width: '45%', borderRadius: 9, background: 'rgba(255,255,255,.08)', marginTop: 5 }} />
              </div>
              <div style={{ fontSize: 7, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>8 · 12 · 16 · 24</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 20, marginTop: 22 }}>
          <div>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>ICONOGRAPHY · 1.5PX STROKE</div>
            <div style={{ display: 'flex', gap: 7 }}>
              {[Code2, Layers, Palette, Rocket, ShieldCheck, Database, Cloud, Gauge].map((I, i) => (
                <div key={i} className="panel" style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', color: '#94a3b8' }}>
                  <I size={16} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>RADIUS · SPACING</div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              {[4, 8, 12, 18, 999].map((r, i) => (
                <div key={i} style={{ width: 30, height: 30, borderRadius: r === 999 ? 99 : r, border: '1px solid rgba(96,165,250,.35)', background: 'rgba(96,165,250,.08)' }} />
              ))}
              <div style={{ marginLeft: 'auto', fontSize: 8, color: '#475569', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.7 }}>
                4 · 8 · 12<br />16 · 24 · 32
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr 1fr', gap: 20, marginTop: 22 }}>
          <div>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>LAYOUT · 12 COL / 8PT GRID</div>
            <div style={{ display: 'flex', gap: 3, height: 34 }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{ flex: 1, borderRadius: 3, background: i % 3 === 0 ? 'rgba(96,165,250,.18)' : 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.05)' }} />
              ))}
            </div>
            <div style={{ fontSize: 7.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginTop: 6 }}>1440 · 56 GUTTER · 1328 CONTENT</div>
          </div>
          <div>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>ELEVATION</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ flex: 1, height: 34, borderRadius: 8, background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)', boxShadow: `0 ${6 + i * 8}px ${14 + i * 10}px -${6 + i * 4}px rgba(0,0,0,${0.5 + i * 0.12})` }} />
              ))}
            </div>
            <div style={{ fontSize: 7.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginTop: 6 }}>SM · MD · LG</div>
          </div>
          <div>
            <div style={{ fontSize: 8.5, letterSpacing: '0.16em', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>STATES</div>
            <div style={{ display: 'flex', gap: 5 }}>
              {['Default', 'Hover', 'Focus'].map((s, i) => (
                <div key={s} style={{ flex: 1, height: 34, borderRadius: 8, display: 'grid', placeItems: 'center', fontSize: 8, color: i === 2 ? '#dbeafe' : '#94a3b8', border: i === 1 ? '1px solid rgba(96,165,250,.4)' : i === 2 ? '1px solid rgba(96,165,250,.7)' : '1px solid rgba(255,255,255,.08)', background: i === 1 ? 'rgba(96,165,250,.1)' : 'rgba(255,255,255,.035)', boxShadow: i === 2 ? '0 0 0 3px rgba(96,165,250,.14)' : 'none' }}>{s}</div>
              ))}
            </div>
            <div style={{ fontSize: 7.5, color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginTop: 6 }}>2PX FOCUS RING · #60A5FA</div>
          </div>
        </div>
      </div>
    </div>
  )
}


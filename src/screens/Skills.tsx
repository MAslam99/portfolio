import { Nav, Chip, IconTile } from '../ui'
import { Code2, Database, PenTool, Cloud, Users, MessageSquare, Lightbulb, Handshake, ArrowUpRight } from 'lucide-react'

const GROUPS = [
  {
    icon: Code2, title: 'Frontend Engineering', count: '12 technologies', meta: '24 projects shipped',
    desc: 'Production interfaces with an obsession for detail and speed.',
    skills: ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Astro', 'Radix UI', 'Zustand', 'Vite', 'HTML5', 'CSS Grid', 'Web Vitals'],
  },
  {
    icon: Database, title: 'Backend & Data', count: '9 technologies', meta: '18 services in production',
    desc: 'APIs and data layers built to stay predictable under load.',
    skills: ['Node.js', 'PostgreSQL', 'Prisma', 'GraphQL', 'Redis', 'tRPC', 'Supabase', 'REST', 'Drizzle'],
  },
  {
    icon: PenTool, title: 'Design & Product', count: '8 disciplines', meta: '12 design systems built',
    desc: 'From research and flows to polished, documented interfaces.',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'User Research', 'Interaction Design', 'Accessibility', 'Design Tokens', 'Usability Testing'],
  },
  {
    icon: Cloud, title: 'Tools & DevOps', count: '10 tools', meta: 'CI/CD on every project',
    desc: 'Shipping safely, observing everything, iterating quickly.',
    skills: ['Git & GitHub', 'Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Playwright', 'Sentry', 'Cloudflare', 'Linux', 'CI/CD'],
  },
]

const SOFT = [
  { icon: Users, t: 'Collaboration' },
  { icon: MessageSquare, t: 'Clear communication' },
  { icon: Lightbulb, t: 'Product thinking' },
  { icon: Handshake, t: 'Mentoring' },
  { icon: Code2, t: 'Technical leadership' },
]

export default function Skills({ nav = true }: { nav?: boolean }) {
  return (
    <div className="screen" style={{ height: 720 }}>
      <div className="grain" />
      {nav && <Nav active="Skills" />}

      <div className="m-pad" style={{ padding: '30px 56px 0', height: nav ? 618 : 692 }}>
        <div className="m-head" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">03 — Expertise</div>
            <h2 className="h2" style={{ marginTop: 13 }}>Skills &amp; Expertise</h2>
            <p className="body" style={{ marginTop: 9, maxWidth: 520, fontSize: 12.5 }}>
              A toolkit refined over six years of shipping real products — chosen for reliability,
              developer experience, and long-term maintainability.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', paddingBottom: 4 }}>
            <Chip tone="accent">40+ technologies</Chip>
            <Chip tone="soft">Updated Nov 2026</Chip>
          </div>
        </div>

        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 26 }}>
          {GROUPS.map((g, gi) => {
            const I = g.icon
            return (
              <div key={g.title} className={'card' + (gi === 0 ? ' card-hover' : '')} style={{ padding: '17px 20px 14px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <IconTile size={36}><I size={16} /></IconTile>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div className="h3" style={{ fontSize: 14.5 }}>{g.title}</div>
                      <div style={{ fontSize: 8.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em' }}>{g.count}</div>
                    </div>
                    <div style={{ fontSize: 10.3, color: '#7c8ba1', marginTop: 4 }}>{g.desc}</div>
                  </div>
                </div>

                <div className="skill-chips" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12, paddingLeft: 48 }}>
                  {g.skills.map((s) => (
                    <Chip key={s} style={{ height: 23, fontSize: 9.6 }}>{s}</Chip>
                  ))}
                </div>

                <div className="skill-meta" style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 'auto', paddingTop: 10, paddingLeft: 48, fontSize: 9, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
                  <span style={{ width: 4, height: 4, borderRadius: 9, background: 'rgba(96,165,250,.5)' }} />
                  {g.meta}
                  <ArrowUpRight size={10} style={{ marginLeft: 'auto', color: '#334155' }} />
                </div>
              </div>
            )
          })}
        </div>

        <div className="card skills-foot" style={{ marginTop: 14, padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 'none' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0' }}>Professional competencies</div>
            <div className="v-divider" style={{ width: 1, height: 22, background: 'rgba(255,255,255,.09)' }} />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
            {SOFT.map((s) => {
              const I = s.icon
              return (
                <div key={s.t} style={{ display: 'flex', alignItems: 'center', gap: 6, height: 27, padding: '0 10px', borderRadius: 8, background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)', fontSize: 9.8, color: '#cbd5e1' }}>
                  <I size={11} style={{ color: '#60a5fa' }} /> {s.t}
                </div>
              )
            })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 9.5, color: '#93c5fd', flex: 'none' }}>
            Full stack <ArrowUpRight size={11} />
          </div>
        </div>
      </div>
    </div>
  )
}



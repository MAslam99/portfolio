import { Check } from 'lucide-react'
import { TechIcon, DotsDeco } from '../ui'

const CARDS = [
  { title: 'Frontend Development', tech: ['react', 'nextdotjs', 'html5', 'tailwindcss'] },
  { title: 'Backend Development', tech: ['nodedotjs', 'express', 'python', 'csharp'] },
  { title: 'Databases', tech: ['mongodb', 'mysql', 'postgresql'] },
  { title: 'Tools & Platforms', tech: ['github', 'git', 'docker', 'vscode'] },
]

const LISTS = [
  { title: 'Soft Skills', items: ['Problem Solving', 'Team Collaboration', 'Communication'] },
  { title: 'Others', items: ['System Design', 'Agile Methodologies', 'Project Management'] },
]

export default function Skills() {
  return (
    <div className="screen" style={{ height: 1295 }}>
      <div className="skills-head">
        <div>
          <h2 className="h2">Skills &amp; Expertise</h2>
          <p className="sub" style={{ marginTop: 10 }}>Technologies and tools I work with</p>
        </div>
        <DotsDeco />
      </div>

      <div className="skills-grid">
        {CARDS.map((c) => (
          <div className="card skill-card" key={c.title}>
            <h3 className="h3">{c.title}</h3>
            <div className="skill-icons">
              {c.tech.map((t) => (
                <TechIcon key={t} name={t} size={t === 'vscode' ? 42 : 44} />
              ))}
            </div>
          </div>
        ))}

        {LISTS.map((c) => (
          <div className="card skill-card" key={c.title}>
            <h3 className="h3">{c.title}</h3>
            <div className="check-list">
              {c.items.map((it) => (
                <div key={it}>
                  <Check size={16} strokeWidth={2.6} color="#2dd4bf" />
                  {it}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

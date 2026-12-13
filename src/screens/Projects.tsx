import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { Shot, BrandIcon } from '../ui'

const FILTERS = ['All', 'Web Apps', 'Desktop Apps', 'Blockchain', 'Others']

const PROJECTS = [
  { t: 'Blockchain Land Record', kind: 'land' as const, cat: 'Blockchain' },
  { t: 'ThinkBoard', kind: 'board' as const, cat: 'Web Apps' },
  { t: 'Live Chat App', kind: 'chat' as const, cat: 'Web Apps' },
  { t: 'E-Commerce Store', kind: 'shop' as const, cat: 'Others' },
]

const GH = 'https://github.com/MAslam99'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = PROJECTS.filter((p) => filter === 'All' || p.cat === filter)

  return (
    <div className="screen" style={{ height: 679 }}>
      <div className="projects-head">
        <div>
          <h2 className="h2">Featured Projects</h2>
          <p className="sub" style={{ marginTop: 8 }}>Explore some of my best work</p>
        </div>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={'filter' + (filter === f ? ' on' : '')}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="card featured">
        <div className="shot">
          <Shot kind="admission" />
        </div>
        <div className="featured-body">
          <h3 className="h3">University Admission Portal</h3>
          <p>A complete admission system for University of Larkano with modern UI.</p>
          <div className="tag-row">
            <span className="tag">React</span>
            <span className="tag">Node.js</span>
            <span className="tag">MongoDB</span>
          </div>
          <div className="link-row">
            <a className="link-pill" href={GH} target="_blank" rel="noreferrer">
              <BrandIcon name="github" size={14} /> GitHub
            </a>
            <a className="link-pill" href={GH} target="_blank" rel="noreferrer">
              <ExternalLink size={14} /> Live Demo
            </a>
          </div>
        </div>
      </div>

      <div className="projects-grid">
        {shown.map((p) => (
          <a
            className="card project-card"
            key={p.t}
            href={GH}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="shot-sm"><Shot kind={p.kind} small /></div>
            <div className="cap">{p.t}</div>
          </a>
        ))}
      </div>
    </div>
  )
}

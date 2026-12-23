import { ArrowRight } from 'lucide-react'
import { Shot, BrandIcon, DotsDeco } from '../ui'
import { PROJECTS, openCaseStudy } from '../projects'

export default function Projects() {
  return (
    <div className="screen" style={{ height: 679 }}>
      <div className="projects-head">
        <div>
          <h2 className="h2">Featured Projects</h2>
          <p className="sub" style={{ marginTop: 8 }}>Explore some of my best work</p>
        </div>
        <DotsDeco style={{ opacity: 0.45 }} />
      </div>

      <div className="featured-stack">
        {PROJECTS.map((p) => (
          <div className="card featured" key={p.id}>
            <div className="shot">
              <Shot kind={p.kind} />
            </div>
            <div className="featured-body">
              <h3 className="h3">{p.name}</h3>
              <p>{p.summary}</p>
              <div className="tag-row">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="link-row">
                <a className="link-pill" href={p.repo} target="_blank" rel="noreferrer">
                  <BrandIcon name="github" size={14} /> GitHub
                </a>
                <a className="link-pill" href="#casestudy" onClick={() => openCaseStudy(p.id)}>
                  Case Study <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

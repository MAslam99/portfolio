import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Shot, DotsDeco } from '../ui'
import { PROJECTS, CASE_STUDY_EVENT, type ProjectId } from '../projects'

export default function CaseStudy() {
  const [index, setIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)

  const project = PROJECTS[index]
  const prevIndex = (index - 1 + PROJECTS.length) % PROJECTS.length
  const nextIndex = (index + 1) % PROJECTS.length
  const prev = PROJECTS[prevIndex]
  const next = PROJECTS[nextIndex]

  /* The "Case Study" buttons on the project cards open that project here. */
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<ProjectId>).detail
      const i = PROJECTS.findIndex((p) => p.id === id)
      if (i >= 0) setIndex(i)
    }
    window.addEventListener(CASE_STUDY_EVENT, onOpen)
    return () => window.removeEventListener(CASE_STUDY_EVENT, onOpen)
  }, [])

  const show = (i: number) => {
    setIndex(i)
    /* Bring the top of the case study back into view after paging (site only, not on the board). */
    const section = rootRef.current?.closest('section')
    if (!section) return
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="screen case-screen" style={{ height: 796 }} ref={rootRef}>
      <div className="case-wrap" key={project.id}>
        <div className="case-shot">
          <Shot kind={project.kind} />
        </div>

        <div className="case-body">
          <DotsDeco style={{ position: 'absolute', right: 0, top: 0, opacity: 0.35 }} />
          <span className="chip">{project.chip}</span>
          <h2 className="h2">
            {project.title[0]}
            <br />
            {project.title[1]}
          </h2>
          <p className="body">{project.summary}</p>

          <div className="case-block">
            <h4 className="h4">Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div className="case-block">
            <h4 className="h4">Solution</h4>
            <p>{project.solution}</p>
          </div>
          <div className="case-block">
            <h4 className="h4">My Role</h4>
            <p>{project.role}</p>
          </div>

          <a className="btn btn-primary" href={project.repo} target="_blank" rel="noreferrer">
            View on GitHub <ExternalLink size={16} strokeWidth={2.2} />
          </a>
        </div>
      </div>

      <div className="case-foot">
        <button
          type="button"
          className="case-nav case-prev"
          onClick={() => show(prevIndex)}
          aria-label={`Previous project: ${prev.name}`}
        >
          <ArrowLeft size={16} />
          <span className="case-nav-text">
            <span className="case-nav-k">Previous Project</span>
            <span className="case-nav-t">{prev.short}</span>
          </span>
        </button>

        <a className="case-all" href="#projects">
          <ArrowLeft size={13} /> Back to Projects
        </a>

        <button
          type="button"
          className="case-nav case-next"
          onClick={() => show(nextIndex)}
          aria-label={`Next project: ${next.name}`}
        >
          <span className="case-nav-text">
            <span className="case-nav-k">Next Project</span>
            <span className="case-nav-t">{next.short}</span>
          </span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

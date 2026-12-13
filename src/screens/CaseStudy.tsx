import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Shot, DotsDeco } from '../ui'

export default function CaseStudy() {
  return (
    <div className="screen" style={{ height: 796 }}>
      <div className="case-wrap">
        <div className="case-shot">
          <Shot kind="admission" />
        </div>

        <div className="case-body">
          <DotsDeco style={{ position: 'absolute', right: 0, top: 0, opacity: 0.35 }} />
          <span className="chip">Case Study</span>
          <h2 className="h2">
            University Admission
            <br />
            Portal
          </h2>
          <p className="body">
            A complete admission portal with 7-step wizard, auto exam venue and
            modern dashboard.
          </p>

          <div className="case-block">
            <h4 className="h4">Problem</h4>
            <p>Manual and slow admission process.</p>
          </div>
          <div className="case-block">
            <h4 className="h4">Solution</h4>
            <p>A modern, automated admission portal.</p>
          </div>

          <a className="btn btn-primary" href="https://github.com/MAslam99" target="_blank" rel="noreferrer">
            View Live Project <ArrowRight size={16} strokeWidth={2.2} />
          </a>
        </div>
      </div>

      <div className="case-foot">
        <a className="case-nav" href="#projects">
          <ArrowLeft size={16} /> Previous Project
        </a>
        <a className="case-nav" href="#experience">
          Next Project <ArrowRight size={16} />
        </a>
      </div>
    </div>
  )
}

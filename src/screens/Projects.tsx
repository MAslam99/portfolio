import { ArrowRight, ExternalLink } from 'lucide-react'
import { Shot, BrandIcon, DotsDeco } from '../ui'

const GH = 'https://github.com/MAslam99'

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
        <div className="card featured">
          <div className="shot">
            <Shot kind="coach" />
          </div>
          <div className="featured-body">
            <h3 className="h3">AI-Driven Smart Coach Service Management System</h3>
            <p>
              Final-year project: an AI-driven, distributed platform for intercity
              bus booking, live GPS tracking and fleet analytics across Pakistan.
            </p>
            <div className="tag-row">
              <span className="tag">Final Year Project</span>
              <span className="tag">AI / ML</span>
              <span className="tag">React</span>
              <span className="tag">Node.js</span>
              <span className="tag">PostgreSQL</span>
            </div>
            <div className="link-row">
              <a className="link-pill" href={GH} target="_blank" rel="noreferrer">
                <BrandIcon name="github" size={14} /> GitHub
              </a>
              <a className="link-pill" href="#casestudy">
                Case Study <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="card featured">
          <div className="shot">
            <Shot kind="pos" />
          </div>
          <div className="featured-body">
            <h3 className="h3">Point of Sale Desktop Application</h3>
            <p>
              A desktop point-of-sale application for general stores — fast billing,
              inventory management and daily sales tracking in one place.
            </p>
            <div className="tag-row">
              <span className="tag">Desktop Application</span>
              <span className="tag">Billing</span>
              <span className="tag">Inventory</span>
              <span className="tag">Sales Tracking</span>
            </div>
            <div className="link-row">
              <a className="link-pill" href={GH} target="_blank" rel="noreferrer">
                <BrandIcon name="github" size={14} /> GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

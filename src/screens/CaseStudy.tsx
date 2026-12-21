import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Shot, DotsDeco } from '../ui'

export default function CaseStudy() {
  return (
    <div className="screen" style={{ height: 796 }}>
      <div className="case-wrap">
        <div className="case-shot">
          <Shot kind="coach" />
        </div>

        <div className="case-body">
          <DotsDeco style={{ position: 'absolute', right: 0, top: 0, opacity: 0.35 }} />
          <span className="chip">Final Year Project</span>
          <h2 className="h2">
            AI-Driven Smart Coach
            <br />
            Service Management System
          </h2>
          <p className="body">
            An AI-driven, distributed platform digitising intercity bus booking,
            live GPS tracking and fleet analytics across Pakistan.
          </p>

          <div className="case-block">
            <h4 className="h4">Problem</h4>
            <p>
              Intercity bus travel still depends on manual counters, with no
              real-time tracking or reliable arrival estimates for passengers.
            </p>
          </div>
          <div className="case-block">
            <h4 className="h4">Solution</h4>
            <p>
              A unified booking, live GPS and fleet-analytics system with AI ETA
              prediction (LSTM + Transformer) and Urdu / Roman-Urdu voice booking
              (Whisper + NLP).
            </p>
          </div>
          <div className="case-block">
            <h4 className="h4">My Role</h4>
            <p>
              ETA model, Whisper voice pipeline and NLP, data processing and
              feature engineering, research and documentation.
            </p>
          </div>

          <a className="btn btn-primary" href="https://github.com/MAslam99" target="_blank" rel="noreferrer">
            View on GitHub <ExternalLink size={16} strokeWidth={2.2} />
          </a>
        </div>
      </div>

      <div className="case-foot">
        <a className="case-nav" href="#projects">
          <ArrowLeft size={16} /> Back to Projects
        </a>
        <a className="case-nav" href="#experience">
          Next: Experience <ArrowRight size={16} />
        </a>
      </div>
    </div>
  )
}

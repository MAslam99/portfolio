import { GraduationCap, Trophy, Award, Star } from 'lucide-react'
import { BrandIcon } from '../ui'

export function Experience() {
  return (
    <div className="screen" style={{ height: 667 }}>
      <div className="exp-head">
        <h2 className="h2">My Journey</h2>
        <p className="sub" style={{ marginTop: 8 }}>Education and Professional Experience</p>
      </div>

      <div className="exp-grid">
        <div className="timeline">
          <div className="tl-item">
            <span className="dot" />
            <div className="tl-row">
              <div className="tl-year">2023 – Present</div>
              <div>
                <div className="tl-title">Software Developer</div>
                <div className="tl-org">Ishraq Innovation</div>
                <div className="tl-note">Building modern web applications.</div>
              </div>
            </div>
          </div>

          <div className="tl-item">
            <span className="dot" />
            <div className="tl-row">
              <div className="tl-year">2021 – 2023</div>
              <div>
                <div className="tl-title">BS Computer Science</div>
                <div className="tl-org">University of Larkano</div>
                <div className="tl-note">Graduated with 3.72 CGPA</div>
              </div>
            </div>
          </div>
        </div>

        <div className="exp-divide" />

        <div className="card edu-card">
          <div className="cap">
            <GraduationCap size={26} color="#4aa6ff" strokeWidth={1.8} />
            Education
          </div>
          <h3 className="h3">BS Computer Science</h3>
          <div className="uni">University of Larkano</div>
          <div className="meta">(2021 – 2025)</div>
          <div className="meta">CGPA: 3.72 / 4.00</div>
        </div>
      </div>
    </div>
  )
}

const CERTS = [
  { brand: 'google', label: 'Google', t: 'AI Essentials', color: '#4285F4' },
  { brand: 'meta', label: 'Meta', t: 'Front-End Developer', color: '#0668E1' },
  { brand: 'coursera', label: 'Coursera', t: 'Machine Learning', color: '#0056D2' },
]

export function Achievements() {
  return (
    <div className="screen" style={{ height: 705 }}>
      <div className="ach-head">
        <h2 className="h2" style={{ fontSize: 50 }}>Achievements &amp; Certifications</h2>
        <p className="sub" style={{ marginTop: 8, fontSize: 17 }}>My accomplishments and recognition</p>
      </div>

      <div className="ach-stats">
        <div className="card ach-stat">
          <Trophy size={26} color="#f5b83d" strokeWidth={1.8} />
          <div>
            <div className="n">5+</div>
            <div className="l">Achievements</div>
          </div>
        </div>
        <div className="card ach-stat">
          <Award size={26} color="#f5b83d" strokeWidth={1.8} />
          <div>
            <div className="n">3</div>
            <div className="l">Certifications</div>
          </div>
        </div>
        <div className="card ach-stat">
          <Star size={26} color="#f5b83d" strokeWidth={1.8} fill="#f5b83d" />
          <div>
            <div className="n">1st</div>
            <div className="l">Position</div>
          </div>
        </div>
      </div>

      <div className="certs">
        {CERTS.map((c) => (
          <div key={c.brand}>
            <div className="cert">
              <div className="brand" style={{ color: c.color }}>
                <BrandIcon name={c.brand} size={16} />
                {c.label}
              </div>
              <div className="line" />
              <div className="t1">{c.t}</div>
              <div className="t2">Certificate of Completion</div>
              <div className="t3">This certificate is awarded to Muhammad Aslam</div>
              <div className="seal" />
              <div className="sig l">Director</div>
              <div className="sig r">Instructor</div>
            </div>
            <div className="cert-cap">
              {c.label}
              <br />
              {c.brand === 'google' ? 'AI Essentials' : c.brand === 'meta' ? 'Front-End Dev' : 'Machine Learning'}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { GraduationCap, Trophy, Award, Star } from 'lucide-react'
import { BrandIcon } from '../ui'

const QUEST = 'Quaid-e-Awam University of Engineering, Science & Technology (QUEST), Nawabshah'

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
              <div className="tl-year">2022 – 2026</div>
              <div>
                <div className="tl-title">BS Computer Science</div>
                <div className="tl-org">{QUEST}</div>
                <div className="tl-note">Graduated with 3rd Position</div>
              </div>
            </div>
          </div>

          <div className="tl-item">
            <span className="dot" />
            <div className="tl-row">
              <div className="tl-year">2020</div>
              <div>
                <div className="tl-title">Intermediate (HSSC)</div>
                <div className="tl-org">Government Degree College Larkana</div>
                <div className="tl-note">Larkana, Sindh</div>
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
          <div className="uni">{QUEST}</div>
          <div className="meta">(2022 – 2026) · 3rd Position</div>
          <div className="edu-sep" />
          <h3 className="h3">Intermediate (HSSC)</h3>
          <div className="uni">Government Degree College Larkana</div>
          <div className="meta">(2020)</div>
        </div>
      </div>
    </div>
  )
}

const CERTS: { brand: string; label: string; cap?: string; t: string; color: string }[] = [
  { brand: 'quest', label: 'Quaid-e-Awam University (QUEST)', cap: `${QUEST} — BS Computer Science, 3rd Position`, t: '3rd Position', color: '#c9a227' },
  { brand: 'google', label: 'Google', t: 'AI Essentials', color: '#4285F4' },
  { brand: 'meta', label: 'Meta', t: 'Front-End Developer', color: '#0668E1' },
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
            <div className="n">3rd</div>
            <div className="l">Position</div>
          </div>
        </div>
      </div>

      <div className="certs">
        {CERTS.map((c) => (
          <div key={c.label + c.t}>
            <div className="cert">
              <div className="brand" style={{ color: c.color }}>
                {c.brand === 'quest' ? <GraduationCap size={16} /> : <BrandIcon name={c.brand} size={16} />}
                {c.label}
              </div>
              <div className="line" />
              <div className="t1">{c.t}</div>
              <div className="t2">{c.brand === 'quest' ? 'Certificate of Achievement' : 'Certificate of Completion'}</div>
              <div className="t3">
                {c.brand === 'quest'
                  ? 'Awarded to Mohammad Aslam — BS Computer Science, Class of 2026'
                  : 'This certificate is awarded to Mohammad Aslam'}
              </div>
              <div className="seal" />
              <div className="sig l">{c.brand === 'quest' ? 'Registrar' : 'Director'}</div>
              <div className="sig r">{c.brand === 'quest' ? 'Vice Chancellor' : 'Instructor'}</div>
            </div>
            <div className="cert-cap">
              {c.cap ? (
                <>
                  {c.cap.split(' — ')[0]}
                  <br />
                  {c.cap.split(' — ')[1]}
                </>
              ) : (
                <>
                  {c.label}
                  <br />
                  {c.t}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

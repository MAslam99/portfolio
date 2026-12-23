import { GraduationCap, Trophy, Award, Star, ArrowUpRight } from 'lucide-react'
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
              <div className="tl-year">2023 – 2026</div>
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
              <div className="tl-year">Jan – Feb 2026</div>
              <div>
                <div className="tl-title">Internship Program</div>
                <div className="tl-org">Inter Services Public Relations (ISPR)</div>
                <div className="tl-note">Successfully completed the ISPR internship program.</div>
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
                <div className="tl-note">Graduated with 3rd Position · 3.22 CGPA</div>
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
          <div className="meta">(2022 – 2026) · 3rd Position · 3.22 CGPA</div>
          <div className="edu-sep" />
          <h3 className="h3">Intermediate (HSSC)</h3>
          <div className="uni">Government Degree College Larkana</div>
          <div className="meta">(2020)</div>
        </div>
      </div>
    </div>
  )
}

const CERTS = [
  {
    issuer: 'Inter Services Public Relations (ISPR)',
    title: 'ISPR Internship Program',
    meta: 'Jan – Feb 2026',
    color: '#5fb2ff',
    icon: <Star size={14} strokeWidth={2.2} />,
    img: './certificates/thumbs/ispr-internship.jpg',
    href: './certificates/ispr-internship.jpg',
    alt: 'Inter Services Public Relations (ISPR) Internship Program certificate',
  },
  {
    issuer: 'Google · Coursera',
    title: 'Google Cybersecurity Professional Certificate',
    meta: 'Nov 2024 · 8 courses',
    color: '#7aa9f7',
    icon: <BrandIcon name="google" size={14} />,
    img: './certificates/thumbs/google-cybersecurity.jpg',
    href: './certificates/google-cybersecurity.pdf',
    alt: 'Google Cybersecurity Professional Certificate (Coursera)',
  },
  {
    issuer: 'Google · Coursera',
    title: 'Google AI Essentials',
    meta: 'Oct 2024 · Online course',
    color: '#7aa9f7',
    icon: <BrandIcon name="google" size={14} />,
    img: './certificates/thumbs/google-ai-essentials.jpg',
    href: './certificates/google-ai-essentials.pdf',
    alt: 'Google AI Essentials certificate (Coursera)',
  },
  {
    issuer: 'Quaid-e-Awam University (QUEST)',
    title: 'Certificate of Academic Excellence — 3rd Position',
    meta: 'Nov 2026 · 3.22 CGPA',
    color: '#f5b83d',
    icon: <GraduationCap size={14} strokeWidth={2.1} />,
    img: './certificates/thumbs/quest-3rd-position.jpg',
    href: './certificates/quest-3rd-position.jpg',
    alt: 'QUEST Certificate of Academic Excellence for 3rd Position',
  },
  {
    issuer: 'Govt. Pilot Higher Secondary School Larkana',
    title: 'Certificate of Appreciation — Science & Art Festival',
    meta: 'Feb 2020 · Best Student of School',
    color: '#f5b83d',
    icon: <Award size={14} strokeWidth={2.1} />,
    img: './certificates/thumbs/pilot-school-appreciation.jpg',
    href: './certificates/pilot-school-appreciation.jpg',
    alt: 'Govt. Pilot Higher Secondary School Larkana Certificate of Appreciation',
  },
  {
    issuer: 'Larkana Talented Students',
    title: 'Certificate of Achievement — 3rd Larkana Talent Expo 2020',
    meta: 'Mar 2020',
    color: '#f5b83d',
    icon: <Trophy size={14} strokeWidth={2.1} />,
    img: './certificates/thumbs/larkana-talent-expo-2020.jpg',
    href: './certificates/larkana-talent-expo-2020.jpg',
    alt: '3rd Larkana Talent Expo 2020 Certificate of Achievement',
  },
]

export function Achievements() {
  return (
    <div className="screen ach-screen" style={{ height: 705 }}>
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
            <div className="n">6</div>
            <div className="l">Certificates</div>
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
          <a
            key={c.title}
            className="cert-card"
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View certificate: ${c.title}`}
          >
            <span className="cert-thumb">
              <img src={c.img} alt={c.alt} loading="lazy" />
            </span>
            <span className="cert-info">
              <span className="cert-issuer" style={{ color: c.color }}>{c.icon}{c.issuer}</span>
              <span className="cert-title">{c.title}</span>
              <span className="cert-meta">{c.meta}</span>
              <span className="cert-view">View certificate <ArrowUpRight size={13} strokeWidth={2.2} /></span>
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

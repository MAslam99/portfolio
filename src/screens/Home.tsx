import { ArrowRight, Mail, Monitor, Briefcase, Trophy } from 'lucide-react'
import { TechIcon, ICONS } from '../ui'
import dp from '../assets/aslam.png'

const { Sparkles } = ICONS

const STATS = [
  { icon: <Monitor size={34} strokeWidth={1.6} color="#4aa6ff" />, n: '15+', l: 'Projects' },
  { icon: <Briefcase size={32} strokeWidth={1.6} color="#4aa6ff" />, n: '2+', l: 'Years Experience' },
  { icon: <Trophy size={32} strokeWidth={1.6} color="#f5b83d" />, n: '5+', l: 'Achievements' },
]

const BADGES: { name: string; label: string; size?: number }[] = [
  { name: 'react', label: 'React' },
  { name: 'nodedotjs', label: 'Node.js' },
  { name: 'typescript', label: 'TypeScript' },
  { name: 'python', label: 'Python' },
]

export default function Home() {
  return (
    <div className="screen" style={{ height: 846 }}>
      <div className="home-hero">
        <div className="home-copy">
          <div className="avail">
            <span className="dot dot-pulse" />
            Available for Opportunities
            <Sparkles size={15} color="#7bf0b4" style={{ marginLeft: 2 }} />
          </div>

          <h1 className="h1" style={{ marginTop: 26 }}>
            Hi, I&apos;m
            <br />
            <span className="grad-text">Mohammad Aslam</span>
          </h1>

          <div className="home-role">Full Stack Developer &amp; AI Enthusiast</div>

          <p className="body">
            I build modern web applications, explore new technologies,<br className="hide-sm" />{' '}
            and turn ideas into impactful solutions.
          </p>

          <div className="home-btns">
            <a className="btn btn-primary" href="#projects">
              View My Work <ArrowRight size={17} strokeWidth={2.2} />
            </a>
            <a className="btn btn-outline" href="#contact">
              Contact Me <Mail size={16} strokeWidth={1.9} />
            </a>
          </div>
        </div>

        <div className="home-art">
          <div className="hero-glow" />
          <svg className="hero-arc hide-sm" viewBox="0 0 520 640" fill="none" aria-hidden>
            <defs>
              <linearGradient id="arcg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3a92ff" stopOpacity="0" />
                <stop offset="38%" stopColor="#3a92ff" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#3a92ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M512 20 C 300 90, 250 250, 330 430 S 470 610, 520 640" stroke="url(#arcg)" strokeWidth="3" />
            <path d="M560 6 C 330 100, 285 270, 365 450 S 500 620, 560 650" stroke="#3a92ff" strokeOpacity="0.18" strokeWidth="1.5" />
          </svg>

          <img className="hero-dp" src={dp} alt="Mohammad Aslam" />

          <div className="hero-badges">
            {BADGES.map((b) => (
              <div className="tech-badge" key={b.name}>
                <TechIcon name={b.name} size={30} />
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="home-stats">
        {STATS.map((s) => (
          <div className="home-stat" key={s.l}>
            <span style={{ display: 'grid', placeItems: 'center', width: 46 }}>{s.icon}</span>
            <div>
              <div className="num">{s.n}</div>
              <div className="lbl">{s.l}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

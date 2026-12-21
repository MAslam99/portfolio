import { MapPin, Mail, Briefcase, Download, ArrowRight, LoaderCircle } from 'lucide-react'
import { CV_FILE, useDownloadCV } from '../ui'
import dp from '../assets/aslam-waist.png'

export default function About() {
  const { loading: cvLoading, downloadCV } = useDownloadCV()
  return (
    <div className="screen" style={{ height: 1241 }}>
      <div className="about-top">
        <div className="about-copy">
          <h1 className="h1">About Me</h1>
          <div className="lead">Passionate Developer, Lifelong Learner</div>
          <p className="body">
            I&apos;m Mohammad Aslam, a dedicated Full Stack Developer with a strong
            passion for technology, innovation and problem-solving. I love building
            scalable web applications and exploring the latest in AI and web
            technologies.
          </p>
          <button
            type="button"
            className={'btn btn-primary' + (cvLoading ? ' is-loading' : '')}
            onClick={downloadCV}
            aria-busy={cvLoading}
            style={{ marginTop: 34 }}
          >
            {cvLoading ? (
              <>Preparing CV <LoaderCircle size={16} strokeWidth={2.4} className="spin" aria-hidden="true" /></>
            ) : (
              <>Download CV <Download size={16} strokeWidth={2.2} aria-hidden="true" /></>
            )}
          </button>
        </div>

        <div className="about-dp-card">
          <div className="arc" />
          <img src={dp} alt="Mohammad Aslam" />
        </div>
      </div>

      <div className="info-bar">
        <div className="info-cell">
          <span className="icon-tile" style={{ width: 46, height: 46 }}>
            <MapPin size={21} color="#4aa6ff" />
          </span>
          <div>
            <div className="k">Location</div>
            <div className="v">Pakistan</div>
          </div>
        </div>
        <div className="info-cell">
          <span className="icon-tile" style={{ width: 46, height: 46 }}>
            <Mail size={21} color="#4aa6ff" />
          </span>
          <div>
            <div className="k">Email</div>
            <a className="v" href="mailto:aslammushaikh@gmail.com" style={{ textDecoration: 'none' }}>aslammushaikh@gmail.com</a>
          </div>
        </div>
        <div className="info-cell">
          <span className="icon-tile" style={{ width: 46, height: 46 }}>
            <Briefcase size={21} color="#4aa6ff" />
          </span>
          <div>
            <div className="k">Availability</div>
            <div className="v">Open for Work</div>
          </div>
        </div>
      </div>

      <div className="about-cards">
        <div className="card about-card">
          <h3 className="h3">My Journey</h3>
          <p>
            From a curious learner to a passionate developer, I&apos;ve been on a
            journey of continuous learning and growth in the tech field.
          </p>
          <a className="arrow-circle" href="#experience" aria-label="See my journey">
            <ArrowRight size={17} />
          </a>
        </div>
        <div className="card about-card">
          <h3 className="h3">Career Goals</h3>
          <p>
            To work on innovative projects, contribute to cutting-edge technology,
            and achieve global excellence in AI.
          </p>
          <a className="arrow-circle" href="#contact" aria-label="Get in touch">
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </div>
  )
}

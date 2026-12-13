import { Code2, Bot, Users, Boxes, ArrowRight } from 'lucide-react'

const SERVICES = [
  { icon: <Code2 size={22} />, t: 'Web Development', d: 'Modern, scalable and responsive web applications.' },
  { icon: <Bot size={22} />, t: 'AI & Machine Learning', d: 'Intelligent solutions for a smarter future.' },
  { icon: <Users size={22} />, t: 'Software Consulting', d: 'Expert guidance for your tech projects.' },
  { icon: <Boxes size={22} />, t: 'API Development', d: 'Robust and secure APIs for your business.' },
]

export default function Services() {
  return (
    <div className="screen" style={{ height: 667 }}>
      <div className="services-head">
        <h2 className="h2">What I Can Do For You</h2>
        <p className="sub">Professional Services for Your Success</p>
      </div>

      <div className="services-grid">
        {SERVICES.map((s) => (
          <div className="card service-card" key={s.t}>
            <span className="icon-tile-solid" style={{ width: 44, height: 44 }}>{s.icon}</span>
            <h3 className="h3">{s.t}</h3>
            <p>{s.d}</p>
            <a className="more" href="#contact">
              Learn More <ArrowRight size={15} strokeWidth={2.2} />
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import './Landing.css'

const skills = [
  'JavaScript', 'TypeScript', 'React', 'Node.js',
  'Python', 'PostgreSQL', 'Docker', 'AWS',
]

export default function Landing() {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Available for opportunities</div>
          <h1 className="hero-title">
            Hi, I'm <span className="accent">Alex Chen</span>
            <br />
            Full-Stack Developer
          </h1>
          <p className="hero-description">
            I build fast, scalable, and user-friendly web applications.
            Passionate about clean code, great UX, and solving real problems
            with technology.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">View Projects</Link>
            <Link to="/experience" className="btn btn-secondary">My Experience</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-ring">
            <div className="avatar">AC</div>
          </div>
          <div className="floating-tag tag-1">React</div>
          <div className="floating-tag tag-2">Node.js</div>
          <div className="floating-tag tag-3">TypeScript</div>
        </div>
      </section>

      <section className="skills-section">
        <p className="skills-label">Technologies I work with</p>
        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-chip">{skill}</span>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-number">3+</span>
          <span className="stat-label">Years Experience</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">20+</span>
          <span className="stat-label">Projects Shipped</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">10+</span>
          <span className="stat-label">Happy Clients</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">99%</span>
          <span className="stat-label">Uptime SLA</span>
        </div>
      </section>
    </div>
  )
}

import { useState } from 'react'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'CloudDash',
    description: 'A real-time cloud infrastructure monitoring dashboard with alerting, metrics visualization, and team collaboration features.',
    tags: ['React', 'TypeScript', 'WebSockets', 'AWS'],
    category: 'fullstack',
    status: 'live',
    stars: 142,
    link: '#',
    repo: '#',
  },
  {
    id: 2,
    title: 'TaskFlow API',
    description: 'RESTful task management API with authentication, role-based access control, and real-time notifications via webhooks.',
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    category: 'backend',
    status: 'live',
    stars: 89,
    link: '#',
    repo: '#',
  },
  {
    id: 3,
    title: 'DevPortal',
    description: 'An API documentation portal that auto-generates interactive docs from OpenAPI specs with live request testing.',
    tags: ['React', 'Python', 'FastAPI', 'OpenAPI'],
    category: 'fullstack',
    status: 'live',
    stars: 203,
    link: '#',
    repo: '#',
  },
  {
    id: 4,
    title: 'PricePulse',
    description: 'E-commerce price tracking tool with price history charts, drop alerts via email/SMS, and browser extension.',
    tags: ['Next.js', 'Puppeteer', 'MongoDB', 'Twilio'],
    category: 'fullstack',
    status: 'archived',
    stars: 57,
    link: '#',
    repo: '#',
  },
  {
    id: 5,
    title: 'DataPipeline CLI',
    description: 'Command-line tool for building and orchestrating ETL pipelines with YAML-based config and parallel execution.',
    tags: ['Python', 'Click', 'Pandas', 'Apache Airflow'],
    category: 'backend',
    status: 'live',
    stars: 34,
    link: '#',
    repo: '#',
  },
  {
    id: 6,
    title: 'UIKit',
    description: 'Open-source React component library with 40+ accessible, themeable components and full TypeScript support.',
    tags: ['React', 'TypeScript', 'Storybook', 'CSS-in-JS'],
    category: 'frontend',
    status: 'live',
    stars: 318,
    link: '#',
    repo: '#',
  },
]

const categories = ['all', 'fullstack', 'backend', 'frontend']

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter)

  return (
    <div className="projects-page">
      <div className="page-header">
        <h1 className="page-title">Projects</h1>
        <p className="page-subtitle">
          A selection of things I've built — from open-source tools to production apps.
        </p>
      </div>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-card-header">
              <div className="project-icon">
                {project.title.charAt(0)}
              </div>
              <div className="project-meta">
                <span className={`status-badge status-${project.status}`}>
                  {project.status}
                </span>
                <span className="star-count">⭐ {project.stars}</span>
              </div>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.link} className="project-link primary">
                Live Demo →
              </a>
              <a href={project.repo} className="project-link secondary">
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

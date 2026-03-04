import './Experience.css'

const jobs = [
  {
    id: 1,
    role: 'Senior Full-Stack Engineer',
    company: 'Vercel',
    period: 'Jan 2023 – Present',
    location: 'Remote',
    description: 'Leading development of edge-runtime features and developer tooling for the Vercel platform used by millions of developers.',
    highlights: [
      'Reduced cold-start latency by 40% through runtime optimizations',
      'Shipped new analytics dashboard serving 50K+ DAU',
      'Mentored 4 junior engineers and led bi-weekly tech reviews',
      'Owned the migration of legacy build pipeline to Rust-based tooling',
    ],
    tech: ['TypeScript', 'Rust', 'Next.js', 'PostgreSQL', 'Kubernetes'],
    current: true,
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    company: 'Stripe',
    period: 'Mar 2021 – Dec 2022',
    location: 'San Francisco, CA',
    description: 'Built and maintained merchant-facing dashboard features and internal tooling for the Stripe Payments team.',
    highlights: [
      'Delivered self-serve dispute resolution flow, reducing support tickets by 25%',
      'Built real-time transaction monitoring system processing 10K+ events/sec',
      'Integrated Stripe Link checkout across 3 product surfaces',
      'Wrote comprehensive E2E test suite, improving release confidence by 60%',
    ],
    tech: ['React', 'Ruby on Rails', 'Go', 'Redis', 'Kafka'],
    current: false,
  },
  {
    id: 3,
    role: 'Software Engineer',
    company: 'Notion',
    period: 'Jul 2019 – Feb 2021',
    location: 'San Francisco, CA',
    description: 'Early engineer on the Growth team, responsible for onboarding flows, integrations, and API developer experience.',
    highlights: [
      'Redesigned onboarding funnel, lifting 30-day retention by 18%',
      'Launched public API beta with 200+ third-party integrations',
      'Built block-level commenting feature shipped to all users',
      'Reduced page load time by 35% via code splitting and lazy loading',
    ],
    tech: ['React', 'TypeScript', 'Python', 'CockroachDB', 'AWS'],
    current: false,
  },
  {
    id: 4,
    role: 'Software Engineering Intern',
    company: 'Shopify',
    period: 'May 2018 – Aug 2018',
    location: 'Ottawa, Canada',
    description: 'Interned on the Merchant Services team, building admin panel features and internal data tooling.',
    highlights: [
      'Built automated CSV import tool handling 100K+ product records',
      'Contributed to open-source Polaris design system',
      'Shipped A/B test framework for storefront conversion experiments',
    ],
    tech: ['Ruby on Rails', 'React', 'GraphQL', 'MySQL'],
    current: false,
  },
]

const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'University of Waterloo',
    period: '2015 – 2019',
    detail: 'Dean\'s Honor List · GPA 3.8/4.0 · Focus: Distributed Systems & HCI',
  },
]

export default function Experience() {
  return (
    <div className="experience-page">
      <div className="page-header">
        <h1 className="page-title">Experience</h1>
        <p className="page-subtitle">
          My professional journey — the roles, companies, and challenges that shaped me.
        </p>
      </div>

      <div className="timeline">
        {jobs.map((job) => (
          <div key={job.id} className={`timeline-item ${job.current ? 'current' : ''}`}>
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="job-header">
                <div>
                  <h2 className="job-role">{job.role}</h2>
                  <div className="job-company-row">
                    <span className="job-company">{job.company}</span>
                    {job.current && <span className="current-badge">Current</span>}
                  </div>
                </div>
                <div className="job-period-block">
                  <span className="job-period">{job.period}</span>
                  <span className="job-location">{job.location}</span>
                </div>
              </div>

              <p className="job-description">{job.description}</p>

              <ul className="highlights">
                {job.highlights.map((h, i) => (
                  <li key={i} className="highlight-item">
                    <span className="highlight-dot" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="job-tech">
                {job.tech.map((t) => (
                  <span key={t} className="tech-chip">{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="education-section">
        <h2 className="section-title">Education</h2>
        {education.map((edu, i) => (
          <div key={i} className="edu-card">
            <div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-school">{edu.school}</p>
              <p className="edu-detail">{edu.detail}</p>
            </div>
            <span className="edu-period">{edu.period}</span>
          </div>
        ))}
      </section>
    </div>
  )
}

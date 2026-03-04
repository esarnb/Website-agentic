import { useState, useEffect, useCallback } from 'react'
import './StatusAPI.css'

const SERVICES = [
  { id: 'web', name: 'Web App', endpoint: 'https://httpbin.org/status/200', description: 'Main web application' },
  { id: 'api', name: 'REST API', endpoint: 'https://httpbin.org/status/200', description: 'Public REST API gateway' },
  { id: 'auth', name: 'Auth Service', endpoint: 'https://httpbin.org/status/200', description: 'Authentication & authorization' },
  { id: 'db', name: 'Database', endpoint: 'https://httpbin.org/status/200', description: 'Primary PostgreSQL cluster' },
  { id: 'cdn', name: 'CDN', endpoint: 'https://httpbin.org/status/200', description: 'Global content delivery' },
  { id: 'ws', name: 'WebSocket', endpoint: 'https://httpbin.org/status/200', description: 'Real-time event stream' },
]

const INCIDENTS = [
  {
    id: 1,
    title: 'Elevated API latency in EU region',
    status: 'resolved',
    severity: 'minor',
    started: '2026-02-28T14:23:00Z',
    resolved: '2026-02-28T15:47:00Z',
    updates: [
      { time: '2026-02-28T15:47:00Z', message: 'Issue fully resolved. All services operating normally.' },
      { time: '2026-02-28T15:10:00Z', message: 'Fix deployed. Monitoring for stability.' },
      { time: '2026-02-28T14:23:00Z', message: 'Investigating elevated latency (p99 ~800ms) in EU-WEST-1.' },
    ],
  },
  {
    id: 2,
    title: 'CDN cache invalidation delay',
    status: 'resolved',
    severity: 'minor',
    started: '2026-02-15T09:00:00Z',
    resolved: '2026-02-15T09:55:00Z',
    updates: [
      { time: '2026-02-15T09:55:00Z', message: 'CDN edge nodes fully re-synced. Issue resolved.' },
      { time: '2026-02-15T09:20:00Z', message: 'Identified stale cache entries on 3 edge nodes. Forcing invalidation.' },
      { time: '2026-02-15T09:00:00Z', message: 'Reports of stale content being served in APAC region.' },
    ],
  },
]

function useServiceStatus(services) {
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(services.map((s) => [s.id, { status: 'checking', latency: null }]))
  )

  const checkAll = useCallback(async () => {
    setStatuses((prev) =>
      Object.fromEntries(services.map((s) => [s.id, { ...prev[s.id], status: 'checking' }]))
    )

    const results = await Promise.all(
      services.map(async (service) => {
        const start = performance.now()
        try {
          await fetch(service.endpoint, { method: 'GET', signal: AbortSignal.timeout(5000) })
          const latency = Math.round(performance.now() - start)
          return [service.id, { status: 'operational', latency }]
        } catch {
          return [service.id, { status: 'down', latency: null }]
        }
      })
    )

    setStatuses(Object.fromEntries(results))
  }, [services])

  useEffect(() => {
    checkAll()
    const interval = setInterval(checkAll, 30000)
    return () => clearInterval(interval)
  }, [checkAll])

  return { statuses, refresh: checkAll }
}

function statusColor(status) {
  if (status === 'operational') return 'var(--success)'
  if (status === 'degraded') return 'var(--warning)'
  if (status === 'down') return 'var(--danger)'
  return 'var(--text-secondary)'
}

function overallStatus(statuses) {
  const vals = Object.values(statuses)
  if (vals.some((s) => s.status === 'down')) return 'major-outage'
  if (vals.some((s) => s.status === 'degraded')) return 'degraded'
  if (vals.every((s) => s.status === 'operational')) return 'operational'
  return 'checking'
}

function formatDate(iso) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

function duration(start, end) {
  const ms = new Date(end) - new Date(start)
  const mins = Math.round(ms / 60000)
  return mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`
}

export default function StatusAPI() {
  const { statuses, refresh } = useServiceStatus(SERVICES)
  const [refreshing, setRefreshing] = useState(false)
  const [lastChecked, setLastChecked] = useState(new Date())

  const handleRefresh = async () => {
    setRefreshing(true)
    await refresh()
    setLastChecked(new Date())
    setRefreshing(false)
  }

  const overall = overallStatus(statuses)

  return (
    <div className="status-page">
      {/* Overall banner */}
      <div className={`overall-banner banner-${overall}`}>
        <div className="banner-inner">
          <div className="banner-left">
            <div className="banner-indicator" />
            <div>
              <h1 className="banner-title">
                {overall === 'operational' && 'All Systems Operational'}
                {overall === 'degraded' && 'Degraded Performance'}
                {overall === 'major-outage' && 'Major Outage'}
                {overall === 'checking' && 'Checking Services…'}
              </h1>
              <p className="banner-sub">
                Last updated: {lastChecked.toLocaleTimeString()}
              </p>
            </div>
          </div>
          <button
            className={`refresh-btn ${refreshing ? 'spinning' : ''}`}
            onClick={handleRefresh}
            disabled={refreshing}
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      <div className="status-content">
        {/* Services grid */}
        <section className="services-section">
          <h2 className="section-heading">Services</h2>
          <div className="services-grid">
            {SERVICES.map((service) => {
              const s = statuses[service.id]
              return (
                <div key={service.id} className="service-card">
                  <div className="service-top">
                    <div>
                      <h3 className="service-name">{service.name}</h3>
                      <p className="service-desc">{service.description}</p>
                    </div>
                    <div
                      className="service-dot"
                      style={{ background: statusColor(s.status) }}
                      title={s.status}
                    />
                  </div>
                  <div className="service-bottom">
                    <span
                      className="service-status-text"
                      style={{ color: statusColor(s.status) }}
                    >
                      {s.status === 'checking' ? 'Checking…' : s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                    </span>
                    {s.latency !== null && (
                      <span className="service-latency">{s.latency}ms</span>
                    )}
                  </div>
                  {s.latency !== null && (
                    <div className="latency-bar-bg">
                      <div
                        className="latency-bar-fill"
                        style={{
                          width: `${Math.min((s.latency / 500) * 100, 100)}%`,
                          background: s.latency < 200
                            ? 'var(--success)'
                            : s.latency < 400
                              ? 'var(--warning)'
                              : 'var(--danger)',
                        }}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Uptime metrics */}
        <section className="uptime-section">
          <h2 className="section-heading">Uptime — Last 90 Days</h2>
          <div className="uptime-grid">
            {SERVICES.map((service) => (
              <div key={service.id} className="uptime-row">
                <span className="uptime-name">{service.name}</span>
                <div className="uptime-bars">
                  {Array.from({ length: 90 }).map((_, i) => (
                    <div
                      key={i}
                      className="uptime-bar"
                      style={{
                        background: Math.random() > 0.02
                          ? 'var(--success)'
                          : Math.random() > 0.5
                            ? 'var(--warning)'
                            : 'var(--danger)',
                        opacity: 0.7 + (i / 90) * 0.3,
                      }}
                      title={`Day ${90 - i}`}
                    />
                  ))}
                </div>
                <span className="uptime-pct">99.8%</span>
              </div>
            ))}
          </div>
        </section>

        {/* Incident history */}
        <section className="incidents-section">
          <h2 className="section-heading">Incident History</h2>
          {INCIDENTS.length === 0 ? (
            <p className="no-incidents">No incidents in the past 90 days.</p>
          ) : (
            <div className="incidents-list">
              {INCIDENTS.map((incident) => (
                <div key={incident.id} className="incident-card">
                  <div className="incident-header">
                    <div className="incident-title-row">
                      <span className={`severity-badge severity-${incident.severity}`}>
                        {incident.severity}
                      </span>
                      <h3 className="incident-title">{incident.title}</h3>
                    </div>
                    <div className="incident-meta">
                      <span className={`incident-status status-${incident.status}`}>
                        {incident.status}
                      </span>
                      <span className="incident-duration">
                        Duration: {duration(incident.started, incident.resolved)}
                      </span>
                    </div>
                  </div>
                  <div className="incident-updates">
                    {incident.updates.map((update, i) => (
                      <div key={i} className="update-row">
                        <span className="update-time">{formatDate(update.time)}</span>
                        <span className="update-msg">{update.message}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

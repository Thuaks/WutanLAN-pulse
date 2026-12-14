import { useEffect, useState } from 'react'

const routers = [
  { id: 'tower', name: 'Main tower, Ruiru', ip: '10.0.0.1', users: 214, mbps: 340 },
  { id: 'estate', name: 'Estate router', ip: '10.0.10.1', users: 86, mbps: 120 },
  { id: 'market', name: 'Market hotspot', ip: '10.0.20.1', users: 41, mbps: 18, slow: true },
  { id: 'school', name: 'School link', ip: '10.0.30.1', users: 63, mbps: 95 },
]
const wobble = (base) => Math.round(base * (0.85 + Math.random() * 0.3))

export default function Dashboard() {
  const [picked, setPicked] = useState('market')
  const [live, setLive] = useState(true)
  const [history, setHistory] = useState(() =>
    Object.fromEntries(routers.map((r) => [r.id, Array.from({ length: 24 }, () => wobble(r.mbps))])))

  useEffect(() => {
    if (!live) return
    const timer = setInterval(() => setHistory((h) =>
      Object.fromEntries(routers.map((r) => [r.id, [...h[r.id].slice(1), wobble(r.mbps)]]))), 2000)
    return () => clearInterval(timer)
  }, [live])

  const router = routers.find((r) => r.id === picked)
  const series = history[picked]
  const top = Math.max(...series)
  const points = series.map((v, i) => `${(i / 23) * 300},${90 - (v / top) * 80}`).join(' ')
  const users = routers.reduce((sum, r) => sum + r.users, 0)
  const slow = routers.filter((r) => r.slow).length

  return (
    <>
      <nav className="wrap">
        <strong>WutangLAN Pulse</strong>
        <a href="#home">Back to home</a>
      </nav>
      <main className="wrap dash">
        <div className="dash-head">
          <div>
            <h1>Network heartbeat</h1>
            <p>{users} customers connected. {slow} router needs attention.</p>
          </div>
          <button className="btn" onClick={() => setLive(!live)}>{live ? 'Pause updates' : 'Resume updates'}</button>
        </div>
        <div className="dash-grid">
          <ul className="net">
            {routers.map((r) => (
              <li key={r.id} className={r.slow ? 'warn' : undefined}>
                <button className="node" aria-pressed={r.id === picked} onClick={() => setPicked(r.id)}>
                  <b>{r.name}</b>
                  <span>{r.slow ? 'Needs attention: slow' : 'Online'}, {r.users} customers</span>
                </button>
              </li>
            ))}
          </ul>
          <section className="panel">
            <h2>{router.name}</h2>
            <p className="ip">{router.ip}</p>
            <p><b className="big">{series[23]}</b> Mbps now (simulated)</p>
            <svg viewBox="0 0 300 100" role="img" aria-label={`Recent traffic for ${router.name}`}>
              <polyline points={points} className={router.slow ? 'trace warn' : 'trace'} />
            </svg>
            <p>{router.slow ? 'Check the power supply and backhaul signal at this site.' : 'No action needed.'}</p>
          </section>
        </div>
      </main>
      <footer className="wrap">A portfolio demo. All customers, routers and payments are simulated.</footer>
    </>
  )
}

import { useEffect, useState } from 'react'
import Dashboard from './Dashboard.jsx'
import Billing from './Billing.jsx'

const stops = [
  ['Main tower, Ruiru', 'Online, 214 customers connected'],
  ['Estate router', 'Online, 86 customers connected'],
  ['Market hotspot', 'Slow for 6 minutes, check the power supply', 'warn'],
]
const features = [
  ['Payments that match themselves', 'A mobile money payment finds its invoice and switches the customer back on.'],
  ['Churn radar', 'See who is likely to leave, why, and what to do about it.'],
  ['Today in plain English', 'Revenue, outages and overdue accounts in a short daily summary.'],
  ['A page for your customers', 'They check their package, pay and report a fault from a phone.'],
]
export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const update = () => { setHash(window.location.hash); if (['#demo', '#billing', '#home'].includes(window.location.hash)) window.scrollTo(0, 0) }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  if (hash === '#demo') return <Dashboard />
  if (hash === '#billing') return <Billing />
  return (
    <>
      <nav className="wrap">
        <strong>WutangLAN Pulse</strong>
        <a href="#features">Features</a>
      </nav>
      <main className="wrap">
        <header className="hero">
          <div>
            <h1>See your network breathe</h1>
            <p>Routers, customers and payments in one place, so you spot trouble before the phone rings.</p>
            <a className="btn" href="#demo">Open the demo</a>
          </div>
          <ul className="net" aria-label="Sample network status">
            {stops.map(([name, status, kind]) => (
              <li key={name} className={kind}><b>{name}</b><span>{status}</span></li>
            ))}
          </ul>
        </header>
        <section id="features">
          <h2>What Pulse will do</h2>
          <div className="features">
            {features.map(([title, text]) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap">A portfolio demo. All customers, routers and payments are simulated.</footer>
    </>
  )
}

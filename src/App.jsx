import { useEffect, useState } from 'react'
import Dashboard from './Dashboard.jsx'
import Billing from './Billing.jsx'
import Insights from './Insights.jsx'
import { start } from './data.js'
import { useStored } from './useStored.js'
import Me from './Me.jsx'
import Logo from './Logo.jsx'

const stops = [
  ['Main tower, Ruiru', 'Online, 214 customers connected'],
  ['Estate router', 'Online, 86 customers connected'],
  ['Market hotspot', 'Slow for 6 minutes, check the power supply', 'warn'],
]
const features = [
  ['Payments that match themselves', 'A mobile money payment finds its invoice and switches the customer back on.', '#billing', 'pay', 'M4 7h16v11H4zM4 11h16'],
  ['Churn radar', 'Identify at-risk customers early, understand why and act before they leave.', '#insights', 'risk', 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l7-7'],
  ['Today in plain English', 'Revenue, outages and overdue accounts in a short daily summary.', '#insights', 'sum', 'M5 6h14M5 12h14M5 18h9'],
  ['A page for your customers', 'They check their package, pay and report a fault from a phone.', '#me', 'me', 'M8 3h8v18H8zM11 18h2'],
]
export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [customers, setCustomers] = useStored('pulse-customers', start)
  const [payments, setPayments] = useStored('pulse-payments', [])
  const shared = { customers, setCustomers, payments, setPayments }
  useEffect(() => {
    const update = () => { setHash(window.location.hash); if (['#demo', '#billing', '#insights', '#me', '#home'].includes(window.location.hash)) window.scrollTo(0, 0) }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  if (hash === '#demo') return <Dashboard />
  if (hash === '#billing') return <Billing {...shared} />
  if (hash === '#insights') return <Insights {...shared} />
  if (hash === '#me') return <Me {...shared} />
  return (
    <>
      <nav className="wrap">
        <Logo />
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
          <h2>What Pulse does</h2>
          <div className="features">
            {features.map(([title, text, href, kind, icon]) => (
              <a key={title} href={href} className={`card ${kind}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
                <h3>{title}</h3>
                <p>{text}</p>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap">A portfolio demo. All customers, routers and payments are simulated.</footer>
    </>
  )
}

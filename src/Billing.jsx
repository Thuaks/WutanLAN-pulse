import DemoNav from './DemoNav.jsx'
import { start, ksh } from './data.js'

const code = () => 'SIM' + Math.random().toString(36).slice(2, 9).toUpperCase()

export default function Billing({ customers, setCustomers, payments, setPayments }) {
  const overdue = customers.filter((c) => c.due > 0)
  const collected = payments.reduce((sum, p) => sum + p.amount, 0)

  function receive() {
    const c = overdue[0]
    if (!c) return
    setPayments([{ code: code(), name: c.name, account: c.id, amount: c.due }, ...payments])
    setCustomers(customers.map((x) => (x.id === c.id ? { ...x, due: 0, active: true } : x)))
  }
  function reset() {
    setCustomers(start)
    setPayments([])
  }

  return (
    <>
      <DemoNav current="#billing" />
      <main className="wrap dash">
        <div className="dash-head">
          <div>
            <h1>Customers and billing</h1>
            <p><b className={overdue.length ? 'due' : undefined}>{overdue.length} overdue.</b> {ksh(collected)} collected in this session.</p>
          </div>
          <button className={overdue.length ? 'btn pay' : 'btn quiet'} onClick={overdue.length ? receive : reset}>
            {overdue.length ? 'Simulate M-Pesa payment' : 'Reset demo'}
          </button>
        </div>
        <button className="link" onClick={reset}>Reset demo data</button>
        <div className="dash-grid">
          <section className="panel">
            <h2>Customers</h2>
            <ul className="rows">
              {customers.map((c) => (
                <li key={c.id}>
                  <div><b>{c.name}</b><span><span className="ip">{c.id}</span>, {c.plan}</span></div>
                  <em className={c.active ? 'tag' : 'tag off'}>{c.active ? 'Active' : `Owes ${ksh(c.due)}`}</em>
                </li>
              ))}
            </ul>
          </section>
          <section className="panel">
            <h2>Payment stream</h2>
            {payments.length === 0 && <p>No payments yet. Simulate one to see it matched.</p>}
            <ul className="rows" aria-live="polite">
              {payments.map((p) => (
                <li key={p.code} className="arrive">
                  <div><b>{ksh(p.amount)} from {p.name}</b><span><span className="ip">{p.code}</span>, matched to {p.account}. Service restored.</span></div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className="wrap">A portfolio demo. No real money or M-Pesa connection is involved.</footer>
    </>
  )
}

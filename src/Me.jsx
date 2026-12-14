import { useState } from 'react'
import DemoNav from './DemoNav.jsx'
import { ksh } from './data.js'

export default function Me({ customers, setCustomers, payments, setPayments }) {
  const [id, setId] = useState(customers[0].id)
  const [note, setNote] = useState('')
  const me = customers.find((c) => c.id === id)
  const update = (changes) => setCustomers(customers.map((c) => (c.id === id ? { ...c, ...changes } : c)))

  function pay() {
    const code = 'SIM' + Math.random().toString(36).slice(2, 9).toUpperCase()
    setPayments([{ code, name: me.name, account: id, amount: me.due }, ...payments])
    update({ due: 0, active: true })
    setNote('Payment received. Your internet is back on.')
  }
  function report() {
    update({ faults: me.faults + 1 })
    setNote('Fault reported. A technician will be assigned.')
  }

  return (
    <>
      <DemoNav current="#me" />
      <main className="wrap phone">
        <h1>My internet</h1>
        <label>Demo customer
          <select value={id} onChange={(e) => { setId(e.target.value); setNote('') }}>
            {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <section className="panel">
          <h2>{me.plan}</h2>
          <p className="ip">{me.id}</p>
          <p><em className={me.active ? 'tag' : 'tag off'}>{me.active ? 'Active' : 'Paused'}</em></p>
          <p className={me.due ? 'balance due' : 'balance'}>{me.due ? `${ksh(me.due)} owed` : 'Nothing to pay'}</p>
          {me.due > 0 && <button className="btn pay" onClick={pay}>Pay with M-Pesa (simulated)</button>}
          <button className="btn quiet" onClick={report}>Report a fault</button>
          <p role="status">{note}</p>
        </section>
      </main>
      <footer className="wrap">A portfolio demo. No real money is involved.</footer>
    </>
  )
}

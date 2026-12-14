import DemoNav from './DemoNav.jsx'
import { routers } from './Dashboard.jsx'
import { ksh, score } from './data.js'

export default function Insights({ customers, payments }) {
  const ranked = customers.map((c) => ({ ...c, ...score(c) })).sort((a, b) => b.points - a.points)
  const owing = customers.filter((c) => c.due > 0)
  const owed = owing.reduce((sum, c) => sum + c.due, 0)
  const collected = payments.reduce((sum, p) => sum + p.amount, 0)
  const slow = routers.filter((r) => r.slow).map((r) => r.name)
  const high = ranked.filter((c) => c.level === 'High').length

  return (
    <>
      <DemoNav current="#insights" />
      <main className="wrap dash">
        <h1>Churn radar</h1>
        <p>Customers ranked by churn risk, with the factors behind each score and a recommended next step.</p>
        <div className="dash-grid insights">
          <section className="panel">
            <h2>Today in plain English</h2>
            <p>You have collected {ksh(collected)} in this session. Customers overdue: {owing.length}, owing {ksh(owed)} in total.</p>
            <p>{slow.length ? `${slow.join(', ')} is slow and needs a visit.` : 'All routers are healthy.'}</p>
            <p>Customers at high risk of leaving: {high}.</p>
          </section>
          <section className="panel">
            <h2>Customers by risk</h2>
            <ul className="rows">
              {ranked.map((c) => (
                <li key={c.id}>
                  <div>
                    <b>{c.name}</b>
                    <span>{c.reasons.join(', ') || 'No warning signs'}</span>
                    <span className="action">{c.action}</span>
                  </div>
                  <em className={`tag ${c.level}`}>{c.level} risk, {c.points}</em>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <details className="panel">
          <summary>How the score works</summary>
          <p>Money owed adds 40 points. Two or more faults this month adds 30. Usage down by 30% or more adds 30. A score of 60 or more is high risk, 30 to 59 is one to watch.</p>
        </details>
      </main>
      <footer className="wrap">A portfolio demo using simple rules on sample data, not a trained model.</footer>
    </>
  )
}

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
            <h2>Daily summary</h2>
            <dl>
              <dt>Collections</dt>
              <dd>{ksh(collected)} received this session.</dd>
              <dt>Outstanding balances</dt>
              <dd>{ksh(owed)} across {owing.length} {owing.length === 1 ? 'account' : 'accounts'}.</dd>
              <dt>Network status</dt>
              <dd>{slow.length ? `Reduced speed at ${slow.join(', ')}. A site check is recommended.` : 'All routers are operating normally.'}</dd>
              <dt>Customer retention</dt>
              <dd>{high} {high === 1 ? 'customer is' : 'customers are'} recommended for priority follow-up.</dd>
            </dl>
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

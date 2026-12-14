import Logo from './Logo.jsx'

const links = [['#demo', 'Network'], ['#billing', 'Billing'], ['#insights', 'Churn radar'], ['#me', 'Customer']]

export default function DemoNav({ current }) {
  return (
    <nav className="wrap">
      <Logo />
      <div className="links">
        {links.map(([href, label]) => (
          <a key={href} href={href} aria-current={href === current ? 'page' : undefined}>{label}</a>
        ))}
      </div>
    </nav>
  )
}

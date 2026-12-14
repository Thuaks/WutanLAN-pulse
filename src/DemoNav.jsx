const links = [['#demo', 'Network'], ['#billing', 'Billing'], ['#home', 'Home']]

export default function DemoNav({ current }) {
  return (
    <nav className="wrap">
      <strong>WutangLAN Pulse</strong>
      <div className="links">
        {links.map(([href, label]) => (
          <a key={href} href={href} aria-current={href === current ? 'page' : undefined}>{label}</a>
        ))}
      </div>
    </nav>
  )
}

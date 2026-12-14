export const start = [
  { id: 'WL-1001', name: 'Amina Hassan', plan: 'Home 10 Mbps', due: 2000, active: false, faults: 3, drop: 45 },
  { id: 'WL-1002', name: 'Brian Otieno', plan: 'Home 20 Mbps', due: 3000, active: false, faults: 0, drop: 10 },
  { id: 'WL-1003', name: 'Grace Wanjiru', plan: 'Office 40 Mbps', due: 5500, active: false, faults: 2, drop: 5 },
  { id: 'WL-1004', name: 'Kevin Mutua', plan: 'Home 10 Mbps', due: 0, active: true, faults: 2, drop: 38 },
  { id: 'WL-1005', name: 'Mercy Chebet', plan: 'Home 20 Mbps', due: 0, active: true, faults: 0, drop: 0 },
]
export const ksh = (n) => `KES ${n.toLocaleString('en-KE')}`

export function score(c) {
  const rules = [
    [c.due > 0, 40, 'Owes money', 'Send a payment reminder'],
    [c.faults >= 2, 30, `${c.faults} faults this month`, 'Send a technician'],
    [c.drop >= 30, 30, `Usage down ${c.drop}%`, 'Call to check in'],
  ].filter(([hit]) => hit)
  const points = rules.reduce((sum, r) => sum + r[1], 0)
  const level = points >= 60 ? 'High' : points >= 30 ? 'Watch' : 'Low'
  const action = rules.length ? rules.map((r) => r[3]).join('. ') + '.' : 'Nothing to do.'
  return { points, level, action, reasons: rules.map((r) => r[2]) }
}

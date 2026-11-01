// Small helpers the screens share: a short id for a new local item, and a time said the
// way the lists say it. They lived beside the prototype's playbook store until LB-49
// moved the last reader of that store onto the live playbook rows.

export const pbUid = (pre: string) => `${pre}-${Math.random().toString(36).slice(2, 7)}`

/** "Today, 16:40", "Yesterday, 09:12", or "22 Sept". */
export function pbWhen(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const diff = Math.round((day(now) - day(d)) / 864e5)
  const hm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  if (diff === 0) return `Today, ${hm}`
  if (diff === 1) return `Yesterday, ${hm}`
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }) })
}

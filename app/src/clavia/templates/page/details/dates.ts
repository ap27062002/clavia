// legal-template.r.dates-on-the-template-page: every date on the template page reads "DD Mon YYYY",
// the day padded to two digits (Vinay Khatri, 2 Dec 2026, Atlas LB-1670).
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function fmtDate(iso: string | undefined): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return `${String(d.getDate()).padStart(2, '0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

/**
 * LB-1672: when an Activity line happened, as the prototype's trail says it (prototype/src/template-chat.js,
 * tplActivity's whenOf): "Today, 13:05", "Yesterday, 13:05", "12 Sept, 13:05", and the year only when it is not
 * this year ("12 Sept 2025, 13:05"). The prototype's own line:
 *   const day = d.toDateString() === now.toDateString() ? 'Today' : d.toDateString() === y.toDateString() ? 'Yesterday'
 *     : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }) });
 * Read in the person's own clock; display only, and only on the Activity tab: every other date on the template page
 * keeps fmtDate's "DD Mon YYYY" (legal-template.r.dates-on-the-template-page; the open PM question is
 * q.legal-template-activity-time-and-version-note).
 */
export function fmtWhen(ms: number, now: Date = new Date()): string {
  if (!Number.isFinite(ms)) return ''
  const d = new Date(ms)
  if (Number.isNaN(d.getTime())) return ''
  const y = new Date(now)
  y.setDate(now.getDate() - 1)
  const hm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  const day =
    d.toDateString() === now.toDateString()
      ? 'Today'
      : d.toDateString() === y.toDateString()
        ? 'Yesterday'
        : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }) })
  return `${day}, ${hm}`
}

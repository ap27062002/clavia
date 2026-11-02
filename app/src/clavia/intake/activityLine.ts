// How one activity line reads on the request page, from the words the server stored.
//
// The server writes whole sentences ("commented on v2 of One-way NDA: is two years right?",
// "changed Due to 2026-11-07"). Two things the screen already says another way are taken out
// so the line says each thing once, as the prototype does:
//   * "on v2 (of <document>)" when the line has a document chip, which says "on v2" itself;
//     what was said after the colon becomes the line's body, like a note's.
//   * an ISO date, which reads as "7 Nov" (with the year when it is not this year), the way
//     the request's own due date reads in its header.

/** "7 Nov", or "7 Nov 2027" outside the current year. */
export function shortDate(iso: string, now = new Date()): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  const at = new Date(y, m - 1, d)
  return at.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(y === now.getFullYear() ? {} : { year: 'numeric' }) })
}

export function tidyLine(
  what: string,
  body: string | undefined,
  ref: { v: number } | undefined,
  now = new Date(),
): { what: string; body: string | undefined } {
  let w = what
  let b = body
  if (ref) {
    // "<verb> on v2", then an optional " of <document>", then an optional ": <words>"
    const m = new RegExp(`^(.*?) on v${ref.v}(?: of (?:(?!: ).)+)?(?:: ([\\s\\S]*))?$`).exec(w)
    if (m) {
      w = m[1]!
      if (m[2] && !b) b = m[2]
    }
  }
  w = w.replace(/\b(\d{4}-\d{2}-\d{2})\b/g, (iso) => shortDate(iso, now))
  return { what: w, body: b }
}

// How one activity line reads on the request page, from the words the server stored.
//
// The server writes whole sentences ("commented on v2 of One-way NDA: is two years right?",
// "changed Due to 2026-11-07"). Two things the screen already says another way are taken out
// so the line says each thing once, as the prototype does:
//   * "(on) v2 (of <document>)" when the line has a document chip, which says "on v2" itself;
//     what was said after the colon (a comment, a version's name) becomes the line's body.
//     An email line ("emailed v1 of Mutual NDA to Apoorva Ankit", Legal Email | Check) keeps who
//     it went to: " to <names>" becomes `after`, read after the chip (LB-630).
//   * a date set on a field ("changed Due to 2026-11-07"), which reads as "7 Nov", the way the
//     request's own due date reads in its header. Only the value of a field change: a date
//     inside words someone typed (a title, a name) is theirs and is left alone.
import { fmtDay } from '@/clavia/shared/cells'

export function tidyLine(
  what: string,
  body: string | undefined,
  ref: { v: number } | undefined,
): { what: string; body: string | undefined; after?: string } {
  let w = what
  let b = body
  if (ref) {
    // "emailed v1 of <document> to <names>": the names are the last " to " part, since a
    // document's title may say " to " itself ("Amendment to MSA") and the names never do
    const sent = new RegExp(`^(emailed) v${ref.v} of .+ (to .+?)$`).exec(w)
    if (sent) return { what: sent[1]!, body: b, after: sent[2]! }
    // "<verb> (on) v2", then an optional " of <document>", then an optional ": <words>"
    const m = new RegExp(`^(.*?) (?:on )?v${ref.v}(?: of (?:(?!: ).)+)?(?:: ([\\s\\S]*))?$`).exec(w)
    if (m) {
      w = m[1]!
      if (m[2] && !b) b = m[2]
    } else {
      // a hand-over says who after the version: "handed a comment on v1 to Sujal" (Change Comment v15)
      const to = new RegExp(`^(.*?) on v${ref.v}( to .+)$`).exec(w)
      if (to) w = to[1]! + to[2]!
    }
  }
  // a field set to a date: the date is the whole value, at the end of the line
  const set = /^((?:changed|set) .+? to )(\d{4}-\d{2}-\d{2})$/.exec(w)
  // read as a local date: a bare ISO date parses as UTC and can fall on the day before
  if (set) w = set[1] + fmtDay(`${set[2]}T00:00`)
  return { what: w, body: b }
}

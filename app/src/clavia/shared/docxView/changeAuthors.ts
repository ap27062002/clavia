// Ours (not in the platform's copy): who made each tracked change, on hover.
//
// docx-preview draws <w:ins> and <w:del> as <ins> and <del> with the date only; the author is
// dropped. Word shows it, and a redline is read by who made it (Clavia, or a person). The body's
// changes are read from word/document.xml in order and laid on the body's drawn <ins>/<del> in the
// same order, as a `title` the frame shows on hover with no script. When the two counts differ
// (a change docx-preview does not draw as an element), nothing is guessed: no title is set.

export interface TrackedChange {
  kind: 'ins' | 'del'
  author: string
  date?: string
  /** a move drawn as a deletion where the words left and an insertion where they went (wordMarkup.convertMoves) */
  move?: 'from' | 'to'
}

const ATTR = (attrs: string, name: string) => new RegExp(`w:${name}="([^"]*)"`).exec(attrs)?.[1]

/**
 * The tracked insertions and deletions of text of a body, or of a header or footer part, in
 * document order (not paragraph-mark or property changes).
 */
export function trackedChanges(partXml: string): TrackedChange[] {
  const body = partXml.match(/<w:body>([\s\S]*)<\/w:body>/)?.[1] ?? partXml.match(/<w:(?:hdr|ftr)\b[^>]*>([\s\S]*)<\/w:(?:hdr|ftr)>/)?.[1] ?? ''
  const out: TrackedChange[] = []
  // an opening tag with content (`<w:ins …>`, not `<w:ins …/>`, which marks a paragraph mark)
  for (const m of body.matchAll(/<w:(ins|del)\b([^>]*?)(\/?)>/g)) {
    if (m[3] === '/') continue
    const move = ATTR(m[2], 'lbxMove')
    out.push({ kind: m[1] as 'ins' | 'del', author: ATTR(m[2], 'author') ?? '', date: ATTR(m[2], 'date'), ...(move === 'from' || move === 'to' ? { move } : {}) })
  }
  return out
}

/** " on <date>", in the reader's own words for dates, or nothing when the date is missing or bad. */
export function onDate(date?: string): string {
  const when = date ? new Date(date) : null
  return when && !Number.isNaN(when.getTime()) ? ` on ${when.toLocaleString()}` : ''
}

const VERB = { ins: 'Inserted', del: 'Deleted', from: 'Moved from here', to: 'Moved here' }

/** What the hover says: "Inserted by Priya Shah on …", "Moved from here by Clavia on …". */
export function sayChange(c: TrackedChange): string {
  return `${VERB[c.move ?? c.kind]} by ${c.author || 'an unknown author'}${onDate(c.date)}`
}

/**
 * Puts each tracked change's author on its drawn element; false when the counts do not match.
 * `scope` is where to look: the body's pages by default, or one drawn header or footer.
 */
export function markChangeAuthors(root: Element, changes: TrackedChange[], className: string, scope?: string): boolean {
  const drawn = [...root.querySelectorAll(scope ?? `section.${className} > article :is(ins, del)`)]
  if (drawn.length !== changes.length) return false
  drawn.forEach((el, i) => {
    if (el.tagName.toLowerCase() !== changes[i].kind) return
    el.setAttribute('title', sayChange(changes[i]))
  })
  return true
}

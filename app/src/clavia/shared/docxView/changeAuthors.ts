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
}

const ATTR = (attrs: string, name: string) => new RegExp(`w:${name}="([^"]*)"`).exec(attrs)?.[1]

/** The body's tracked insertions and deletions of text, in document order (not paragraph-mark or property changes). */
export function trackedChanges(documentXml: string): TrackedChange[] {
  const body = documentXml.match(/<w:body>([\s\S]*)<\/w:body>/)?.[1] ?? ''
  const out: TrackedChange[] = []
  // an opening tag with content (`<w:ins …>`, not `<w:ins …/>`, which marks a paragraph mark)
  for (const m of body.matchAll(/<w:(ins|del)\b([^>]*?)(\/?)>/g)) {
    if (m[3] === '/') continue
    out.push({ kind: m[1] as 'ins' | 'del', author: ATTR(m[2], 'author') ?? '', date: ATTR(m[2], 'date') })
  }
  return out
}

const say = (c: TrackedChange) => {
  const when = c.date ? new Date(c.date) : null
  const at = when && !Number.isNaN(when.getTime()) ? ` on ${when.toLocaleString()}` : ''
  return `${c.kind === 'ins' ? 'Inserted' : 'Deleted'} by ${c.author || 'an unknown author'}${at}`
}

/** Puts each tracked change's author on its drawn element; false when the counts do not match. */
export function markChangeAuthors(root: HTMLElement, changes: TrackedChange[], className: string): boolean {
  const drawn = [...root.querySelectorAll(`section.${className} > article :is(ins, del)`)]
  if (drawn.length !== changes.length) return false
  drawn.forEach((el, i) => {
    if (el.tagName.toLowerCase() !== changes[i].kind) return
    el.setAttribute('title', say(changes[i]))
  })
  return true
}

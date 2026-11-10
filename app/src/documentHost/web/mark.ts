// Marking a found clause on the request page (LB-547): the blocks ./locate.ts picked are
// brought into view and their words softly highlighted, as the prototype marks a clause's
// sentence when its row is opened (prototype/src/review.js `markIssues`, `jv-issue`).
//
// `CSS.highlights`, never a <mark>: the page's paragraphs are tenant text drawn as text and
// typed into, so nothing may be wrapped (the reason the comments pane and docBlanks.ts use it
// too). Feature-detected: without it the page still scrolls to the clause.

import { squash } from '@/word/engine/text/normalize'

export const CLAUSE_HIGHLIGHT = 'lb-clause'

const registry = () => (typeof CSS !== 'undefined' ? CSS.highlights : undefined)

/** Takes the mark off, when another clause is opened or the pane closes. */
export function clearClauseMark() {
  registry()?.delete(CLAUSE_HIGHLIGHT)
}

/**
 * Brings the blocks into view and marks `text` in them: the exact words when they are found
 * there, else the blocks whole (a clause the analysis quoted loosely). False when none of the
 * blocks is on the page.
 */
export function markClause(root: HTMLElement, blockIds: string[], text: string): boolean {
  clearClauseMark()
  const els = blockIds
    .map((id) => root.querySelector<HTMLElement>(`:scope > [data-id="${CSS.escape(id)}"]`))
    .filter((el): el is HTMLElement => !!el)
  if (!els.length) return false
  const range = wordsIn(els, text) ?? whole(els)
  const marks = registry()
  if (marks && range && typeof Highlight !== 'undefined') marks.set(CLAUSE_HIGHLIGHT, new Highlight(range))
  els[0].scrollIntoView({ block: 'center', behavior: 'smooth' })
  return true
}

function whole(els: HTMLElement[]): Range {
  const range = new Range()
  range.setStartBefore(els[0])
  range.setEndAfter(els[els.length - 1])
  return range
}

/** The Range over `text` in these blocks, matched as the locator matches, or null. */
function wordsIn(els: HTMLElement[], text: string): Range | null {
  const wanted = squash(text).toLowerCase()
  if (!wanted) return null
  // every kept character of the blocks' text, with the node and offset it came from
  const at: [Text, number][] = []
  let keyed = ''
  for (const el of els) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      // a pending deletion is not the clause's words any more
      if (node.parentElement?.closest('del')) continue
      for (let i = 0; i < node.data.length; i++) {
        const k = squash(node.data[i]).toLowerCase()
        if (!k) continue
        keyed += k
        for (let j = 0; j < k.length; j++) at.push([node, i])
      }
    }
  }
  const start = keyed.indexOf(wanted)
  if (start < 0) return null
  const [fromNode, fromOffset] = at[start]
  const [toNode, toOffset] = at[start + wanted.length - 1]
  const range = new Range()
  range.setStart(fromNode, fromOffset)
  range.setEnd(toNode, toOffset + 1)
  return range
}

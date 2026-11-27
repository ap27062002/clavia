// The open Google Doc in the shape the Ask tools read (documentHost/web/askTools.ts, LB-1077): the
// request document's `WebDoc`, one block per body paragraph, with its type, heading level and
// markdown. Read from the SUGGESTIONS_INLINE view, so the other side's suggestions are in it, marked
// the way the web reader marks a tracked change: `<ins data-name="…">` for the words a suggestion
// adds, `<del data-name="…">` for those it strikes. The tools then read the text as it now stands
// (inserted words in, struck words out) and list every suggestion with its author, as on a request
// document and as word.js reports Word's tracked changes.

import { tcAttrs } from '@/data/liveDocMd'
import type { WebDoc } from '@/documentHost/web/read'
import { wordsToMd, writableBlock } from '@/documentHost/web/replace'
import { invisible } from '@/word/engine/text/normalize'

import { bodyParagraphs, type DocModel, type GParagraph } from '../engine/model/readModel'
import type { Unit } from '../engine/model/views'

/** A Google named style as the tools' block type and heading level. */
export function blockKind(styleType: string | undefined): { type: string; level?: number } {
  const heading = /^HEADING_([1-6])$/.exec(styleType ?? '')
  if (heading) return { type: 'heading', level: Number(heading[1]) }
  // the document's title reads as its top heading, as word.js lists Word's Title style
  if (styleType === 'TITLE') return { type: 'heading', level: 1 }
  return { type: 'paragraph' }
}

type Kind = 'ins' | 'del' | 'plain'

/** What a character is: struck (a struck insertion is struck too), inserted, or plain; and by which suggestion. */
function kindOf(unit: Unit): { kind: Kind; id: string } {
  if (unit.del.length) return { kind: 'del', id: unit.del[0] }
  if (unit.ins.length) return { kind: 'ins', id: unit.ins[0] }
  return { kind: 'plain', id: '' }
}

/**
 * Words at the start of a paragraph that markdown would read as a block marker ("1. ", "# ",
 * "- ", "> "), escaped so the block reads back as exactly its words (docText.ts lineStarts).
 */
function escapeLead(md: string): string {
  if (/^\d+[.)]\s/.test(md)) return `\\${md}`
  return md.replace(/^([#>+-])/, '\\$1')
}

/** One paragraph's markdown: its words, the suggestions on them marked, a heading's `#`s before. */
export function paragraphMd(paragraph: GParagraph, authorOf: (suggestionId: string) => string, level?: number): string {
  const runs: { kind: Kind; id: string; text: string }[] = []
  for (const unit of paragraph.units) {
    // an image or a chip has no words
    if (unit.object) continue
    const ch = invisible(unit.ch)
    if (!ch) continue
    const { kind, id } = kindOf(unit)
    const last = runs[runs.length - 1]
    if (last && last.kind === kind && last.id === id) last.text += ch
    else runs.push({ kind, id, text: ch })
  }
  // the paragraph's outer spaces are not words: trimmed off its first and last run
  if (runs.length) {
    runs[0].text = runs[0].text.replace(/^\s+/, '')
    runs[runs.length - 1].text = runs[runs.length - 1].text.replace(/\s+$/, '')
  }
  let md = ''
  for (const run of runs) {
    const words = wordsToMd(run.text)
    if (!words) continue
    md += run.kind === 'plain' ? words : `<${run.kind}${tcAttrs({ name: authorOf(run.id) })}>${words}</${run.kind}>`
  }
  md = escapeLead(md)
  return level ? `${'#'.repeat(level)} ${md}` : md
}

/** The document's body paragraphs as the Ask tools' blocks. No hash or revision: nothing writes through them. */
export function googleWebDoc(model: DocModel): WebDoc {
  const authorOf = (id: string) => model.threads.get(id)?.headPost?.author?.displayName ?? ''
  const blocks = bodyParagraphs(model).map((paragraph) => {
    const { type, level } = blockKind(paragraph.styleType)
    const block = writableBlock(`p${String(paragraph.index)}`, paragraphMd(paragraph, authorOf, level), '')
    return { ...block, type, ...(level ? { level } : {}) }
  })
  return { revision: 0, blocks }
}

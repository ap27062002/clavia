/// <reference types="office-js" />
// The open Word document, as the live sync loop (loop.ts) uses it: Office.js calls only, each one
// checked against the WordApi requirement set it needs, so a Word without one keeps working with
// less (no paragraph events: the poll's text check finds the edit; no comment API: no comments).
//
//   readFile        Office.context.document.getFileAsync (Compressed), every slice, as base64
//   writeEdit       WordApi 1.3 (1.4 for tracked changes): the edit's paragraphs between its two
//                   unchanged neighbours. Words the page has as tracked changes are written as Word
//                   tracked changes, by turning Track Changes on while they are written; they are
//                   credited to the person who has Word open, since Office.js cannot name another
//                   author. Everything else is written untracked, and Track Changes is put back.
//   readComments,   WordApi 1.4: Word's comments, and the resolve, reopen, reply, delete and add
//   applyCommentOps the page asks for. A reply or a comment written here is by the Word user.
//   watchEdits      WordApi 1.6: onParagraphChanged, onParagraphAdded, onParagraphDeleted
import type { WordAddinComment } from '@/data/automationTypes'
import { isApiSupported, officeDocument, runWord } from '../engine/office'
import type { WordPort } from './loop'
import { bytesToBase64, pickOccurrence, placeEdit, toWordComment, wordSearchText } from './plan'
import type { AddinEdit, AddinParagraph, CommentOp } from './protocol'

/** Word's built-in styles the automation names (`Legal Document | Word Add-in`'s `_paras`). */
const STYLES = new Set(['Normal', 'Heading1', 'Heading2', 'Heading3', 'Heading4', 'Heading5', 'Heading6', 'ListBullet', 'ListNumber'])
const ALIGNMENTS = new Set(['Left', 'Centered', 'Right', 'Justified'])
/** Where the cursor may be and an edit still be written: anywhere outside the paragraphs it replaces. */
const APART = new Set(['Before', 'After', 'AdjacentBefore', 'AdjacentAfter', 'Unrelated'])
/** getFileAsync's largest slice */
const SLICE_BYTES = 4 * 1024 * 1024

type OfficeLike = { FileType?: { Compressed?: string } }
const officeGlobal = (): OfficeLike | undefined => (globalThis as unknown as { Office?: OfficeLike }).Office

/** Whether this Word can run the live sync at all: it can hand over its file, and read paragraphs. */
export function canLiveSync(): boolean {
  const doc = officeDocument() as { getFileAsync?: unknown } | undefined
  return typeof doc?.getFileAsync === 'function' && isApiSupported('1.3')
}

function readFile(): Promise<string> {
  const doc = officeDocument()
  if (!doc) return Promise.reject(new Error('Word is not available in this window'))
  const type = (officeGlobal()?.FileType?.Compressed ?? 'compressed') as unknown as Office.FileType
  return new Promise((resolve, reject) => {
    doc.getFileAsync(type, { sliceSize: SLICE_BYTES }, (opened) => {
      if (String(opened.status) !== 'succeeded') {
        reject(new Error(opened.error?.message || 'Word could not give its file.'))
        return
      }
      const file = opened.value
      const parts: Uint8Array[] = []
      const done = (failure?: Error) => {
        file.closeAsync()
        if (failure) {
          reject(failure)
          return
        }
        const size = parts.reduce((n, p) => n + p.length, 0)
        const all = new Uint8Array(size)
        let at = 0
        for (const p of parts) {
          all.set(p, at)
          at += p.length
        }
        resolve(bytesToBase64(all))
      }
      const next = (index: number) => {
        if (index >= file.sliceCount) {
          done()
          return
        }
        file.getSliceAsync(index, (slice) => {
          if (String(slice.status) !== 'succeeded') {
            done(new Error(slice.error?.message || 'Word could not give its file.'))
            return
          }
          parts.push(new Uint8Array(slice.value.data as ArrayLike<number>))
          next(index + 1)
        })
      }
      next(0)
    })
  })
}

function readText(): Promise<string> {
  return runWord(async (context) => {
    const body = context.document.body
    body.load('text')
    await context.sync()
    return body.text
  })
}

function readComments(): Promise<WordAddinComment[] | null> {
  if (!isApiSupported('1.4')) return Promise.resolve(null)
  return runWord(async (context) => {
    const comments = context.document.body.getComments()
    comments.load(
      'items/id,items/authorName,items/content,items/resolved,items/replies/items/authorName,items/replies/items/content',
    )
    await context.sync()
    // the words each comment is on
    const ranges = comments.items.map((c) => {
      const range = c.getRange()
      range.load('text')
      return range
    })
    await context.sync()
    return comments.items.flatMap((c, i) => {
      const one = toWordComment({
        id: c.id,
        authorName: c.authorName,
        content: c.content,
        resolved: c.resolved,
        quote: ranges[i].text,
        replies: c.replies.items.map((r) => ({ authorName: r.authorName, content: r.content })),
      })
      return one ? [one] : []
    })
  })
}

function setLook(paragraph: Word.Paragraph, look: AddinParagraph) {
  if (STYLES.has(look.style)) paragraph.styleBuiltIn = look.style as Word.BuiltInStyleName
  if (look.align && ALIGNMENTS.has(look.align)) paragraph.alignment = look.align as Word.Alignment
}

function writeEdit(edit: AddinEdit): Promise<'written' | 'skipped'> {
  return runWord(async (context) => {
    const doc = context.document
    const canTrack = isApiSupported('1.4')
    if (canTrack) doc.load('changeTrackingMode')
    const paragraphs = doc.body.paragraphs
    paragraphs.load('items/text')
    await context.sync()
    const items = paragraphs.items
    const place = placeEdit(
      items.map((p) => p.text),
      edit,
    )
    if (!place) return 'skipped'
    const old = place.replace.map((i) => items[i])

    // never under the person typing: the cursor in a paragraph this edit replaces waits for the next poll
    if (old.length) {
      const selection = doc.getSelection()
      const where = old.map((p) => p.getRange('Whole').compareLocationWith(selection))
      await context.sync()
      if (where.some((w) => !APART.has(String(w.value)))) return 'skipped'
    }

    const mode = canTrack ? doc.changeTrackingMode : undefined
    const track = (on: boolean) => {
      if (canTrack) doc.changeTrackingMode = (on ? 'TrackAll' : 'Off') as Word.ChangeTrackingMode
    }
    // the new paragraphs go where the old ones start, else after the neighbour before, else before
    // the neighbour after, else at the end of an empty document
    let anchor: Word.Paragraph | Word.Body
    let at: 'Before' | 'After' | 'End'
    if (old.length) [anchor, at] = [old[0], 'Before']
    else if (place.after >= 0) [anchor, at] = [items[place.after], 'After']
    else if (place.before < items.length) [anchor, at] = [items[place.before], 'Before']
    else [anchor, at] = [doc.body, 'End']

    for (const look of edit.paragraphs) {
      track(false)
      // a Body takes only 'End' here, and a Paragraph 'Before' or 'After': one signature for both
      const paragraph = (anchor as unknown as { insertParagraph(text: string, at: string): Word.Paragraph }).insertParagraph('', at)
      if (at === 'After') anchor = paragraph
      setLook(paragraph, look)
      for (const run of look.runs) {
        // without tracked changes, words the page has as deleted are left out rather than shown as kept
        if (run.mark === 'del' && !canTrack) continue
        track(run.mark === 'ins')
        const range = paragraph.insertText(run.t.replace(/\n/g, '\u000b'), 'End')
        range.font.bold = !!run.b
        range.font.italic = !!run.i
        range.font.underline = (run.u ? 'Single' : 'None') as Word.UnderlineType
        // deleted at once, tracked: the next run is written after it, so a range that grows with
        // text added at its end never takes in the next run's words
        if (run.mark === 'del') {
          track(true)
          range.delete()
        }
      }
    }
    track(false)
    for (const p of old) p.delete()
    if (mode !== undefined) doc.changeTrackingMode = mode
    try {
      await context.sync()
    } catch (failure) {
      // a write Word refused part way must not leave the person's Track Changes switched
      if (mode !== undefined) {
        doc.changeTrackingMode = mode
        await context.sync().catch(() => undefined)
      }
      throw failure
    }
    return 'written'
  })
}

function applyCommentOps(ops: CommentOp[]): Promise<number> {
  if (!isApiSupported('1.4')) return Promise.resolve(0)
  return runWord(async (context) => {
    const body = context.document.body
    const comments = body.getComments()
    comments.load('items/id')
    await context.sync()
    const byId = new Map(comments.items.map((c) => [c.id, c]))
    let made = 0
    for (const op of ops) {
      try {
        if (op.op === 'add') {
          const needle = wordSearchText(op.search)
          if (!needle) continue
          const hits = body.search(needle, { matchCase: false })
          hits.load('items')
          await context.sync()
          const k = pickOccurrence(hits.items.length, op.occurrence)
          if (k < 0) continue
          const comment = hits.items[k].insertComment(op.text)
          for (const reply of op.replies) comment.reply(reply)
          if (op.resolved) comment.resolved = true
        } else {
          const comment = byId.get(op.id)
          if (!comment) continue
          if (op.op === 'resolve' || op.op === 'reopen') comment.resolved = op.op === 'resolve'
          else if (op.op === 'reply') comment.reply(op.text)
          else comment.delete()
        }
        await context.sync()
        made++
      } catch {
        // one op Word refuses does not stop the others; the next poll asks for it again
      }
    }
    return made
  })
}

async function watchEdits(onEdit: () => void): Promise<() => void> {
  if (!isApiSupported('1.6')) return () => undefined
  const handlers: OfficeExtension.EventHandlerResult<unknown>[] = []
  const handler = async () => onEdit()
  await runWord(async (context) => {
    const doc = context.document
    handlers.push(doc.onParagraphChanged.add(handler), doc.onParagraphAdded.add(handler), doc.onParagraphDeleted.add(handler))
    await context.sync()
  })
  return () => {
    for (const h of handlers) {
      try {
        h.remove()
        void h.context.sync().catch(() => undefined)
      } catch {
        // the pane is going away; Word drops its handlers with it
      }
    }
  }
}

/** The open Word document, through Office.js. */
export const officePort: WordPort = { readText, readFile, readComments, writeEdit, applyCommentOps, watchEdits }

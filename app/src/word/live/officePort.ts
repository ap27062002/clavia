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
//                   Track Changes is switched only when a run needs the other setting, since each
//                   switch takes Word for the web to its Review tab. The new words take the font
//                   (name, size, colour) of the paragraph they replace. A paragraph the cursor is in
//                   is held back only while the person types; else the cursor is put back after.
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

/** The font a written paragraph takes: the one it replaces, else a neighbour in the same style. */
type FontLook = { name: string | null; size: number | null; color: string | null }

function setFont(range: Word.Range, font: FontLook | undefined) {
  if (!font) return
  // a paragraph in more than one font reads as null: that part is left as Word has it
  if (font.name) range.font.name = font.name
  if (font.size) range.font.size = font.size
  if (font.color) range.font.color = font.color
}

function writeEdit(edit: AddinEdit, { typing }: { typing: boolean }): Promise<'written' | 'skipped'> {
  return runWord(async (context) => {
    const doc = context.document
    const canTrack = isApiSupported('1.4')
    if (canTrack) doc.load('changeTrackingMode')
    const paragraphs = doc.body.paragraphs
    paragraphs.load('items/text,items/styleBuiltIn')
    await context.sync()
    const items = paragraphs.items
    const place = placeEdit(
      items.map((p) => p.text),
      edit,
    )
    if (!place) return 'skipped'
    const old = place.replace.map((i) => items[i])
    const near = [items[place.after], items[place.before]].filter((p): p is Word.Paragraph => !!p)
    const fonts = [...old, ...near].map((p) => {
      p.font.load('name,size,color')
      return p.font
    })

    // never under the person typing: the cursor in a paragraph this edit replaces waits for the
    // next poll while Word is being typed into; a cursor that only rests there is put back after
    const selection = doc.getSelection()
    const where = old.map((p) => p.getRange('Whole').compareLocationWith(selection))
    await context.sync()
    const cursorIn = where.findIndex((w) => !APART.has(String(w.value)))
    if (cursorIn >= 0 && typing) return 'skipped'
    const lookAt = (i: number): FontLook => ({ name: fonts[i].name, size: fonts[i].size, color: fonts[i].color })
    const fontFor = (k: number, style: string): FontLook | undefined => {
      if (old.length) return lookAt(Math.min(k, old.length - 1))
      const i = near.findIndex((p) => p.styleBuiltIn === style)
      return i < 0 ? undefined : lookAt(old.length + i)
    }

    const mode = canTrack ? doc.changeTrackingMode : undefined
    let tracking = mode
    const track = (on: boolean) => {
      const want = (on ? 'TrackAll' : 'Off') as Word.ChangeTrackingMode
      if (!canTrack || tracking === want) return
      doc.changeTrackingMode = want
      tracking = want
    }
    // the new paragraphs go where the old ones start, else after the neighbour before, else before
    // the neighbour after, else at the end of an empty document
    let anchor: Word.Paragraph | Word.Body
    let at: 'Before' | 'After' | 'End'
    if (old.length) [anchor, at] = [old[0], 'Before']
    else if (place.after >= 0) [anchor, at] = [items[place.after], 'After']
    else if (place.before < items.length) [anchor, at] = [items[place.before], 'Before']
    else [anchor, at] = [doc.body, 'End']

    const written: Word.Paragraph[] = []
    for (const [k, look] of edit.paragraphs.entries()) {
      track(false)
      // a Body takes only 'End' here, and a Paragraph 'Before' or 'After': one signature for both
      const paragraph = (anchor as unknown as { insertParagraph(text: string, at: string): Word.Paragraph }).insertParagraph('', at)
      if (at === 'After') anchor = paragraph
      written.push(paragraph)
      setLook(paragraph, look)
      const font = fontFor(k, look.style)
      for (const run of look.runs) {
        // without tracked changes, words the page has as deleted are left out rather than shown as kept
        if (run.mark === 'del' && !canTrack) continue
        track(run.mark === 'ins')
        const range = paragraph.insertText(run.t.replace(/\n/g, '\u000b'), 'End')
        range.font.bold = !!run.b
        range.font.italic = !!run.i
        range.font.underline = (run.u ? 'Single' : 'None') as Word.UnderlineType
        setFont(range, font)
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
    if (mode !== undefined && tracking !== mode) doc.changeTrackingMode = mode
    // the cursor was in a paragraph this edit took out: it goes to the start of the one in its place
    const home = cursorIn >= 0 ? written[Math.min(cursorIn, written.length - 1)] : undefined
    home?.getRange('Start').select()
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

// A version of a request's document, edited in place like a word processor (LB-76): the newest,
// or since LB-561 any older version with an editable doc of its own (its marks, its saves and its
// edited line stay on that version).
//
// As in the reference (clavia-main and clavia-main12 `renderDoc`, and their `doc-tb` toolbar):
// no Edit button, no Save, no Cancel, no bar over the page. The whole page is one editable
// surface, drawn in the Word file's own look — a paragraph not yet edited is drawn from the
// file's runs (`docxRuns.ts`), so its bold, italics and sizes are on the page, and words typed
// next to them take them on (asked 2026-11-04: the styles around the caret bleed into what is
// typed). Enter starts a new paragraph and Backspace joins two. There is no formatting toolbar:
// the reference's request page has none. Images are not edited (asked 2026-11-03: text only).
//
// The words save to the document's live doc a moment after the typing stops: each block whose
// words changed is replaced, a block that was emptied is deleted, and a split block becomes
// several (`planSave`). Every op carries the block's revision and hash as read, so when someone
// else changed the same block first the service refuses it and the reader chooses whose words
// stay. Versions come from uploads and from Word; each version's doc holds that version's words.
//
// The markdown is tenant data: `blockToHtml` escapes everything it does not turn into one of a
// handful of tags, so a document cannot put script or markup of its own on the page.
import { Fragment, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { clearClauseMark, markClause } from '@/documentHost/web/mark'
import { onWrite } from '@/documentHost/web/written'
import { isConflict, readOutline, useDocApi, usePresence, useRecordEdit, useWordClash, NOT_CONNECTED } from '@/data'
import {
  clashLine,
  namesByBlock,
  nextSyncDelay,
  planRemote,
  presenceParameters,
  readBlocks,
  readClashes,
  readOthers,
  readSince,
  revisionAfter,
  CARET_TYPING_MS,
  PRESENCE_TAB,
  syncEvery,
  syncNowOutcome,
  type Presence,
  type WordClash,
} from '@/data/liveSync'
import {
  clashRoomCss,
  drawBlock,
  drawPage,
  elementToMd,
  idsWritten,
  planSave,
  readFullDoc,
  esc,
  type BaseBlock,
  type MiniNode,
  type PageEl,
} from '@/data/liveDocMd'
import { failureMessage } from '@/data/callable'
import { useSyncDocumentNow } from '@/data/wordAddinSync'
import { toast } from 'sonner'
import { registerUnsavedWork } from '@/clavia/unsavedWork'
import { createPortal } from 'react-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import { docxLook, docxLookNow, NO_LOOK, type DocxLookFile, type DocxPara } from '@/clavia/intake/docxRuns'
import { alignTabs, blockAt, coversGap, openGaps, pastHidden, takeSpace, watchTabs } from '@/clavia/intake/tabGaps'
import { authorLabel, whenShort } from '@/data/trackChanges'
import {
  caretOf,
  highlightAt,
  crossesBlocks,
  deletePlain,
  holdsChars,
  extendOverSpace,
  inListItem,
  insertPlain,
  insertPlainLines,
  lookAt,
  nearMark,
  outdentListItem,
  inOwnInsertion,
  insertTracked,
  insertTrackedLines,
  keepTracking,
  markDeleted,
  pageChanges,
  peopleChanges,
  resolveOnPage,
  type Me,
  placeCaret,
  readTracking,
  selectedBlocks,
  setCaret,
  touchesMark,
  type PageChange,
  clearHighlight,
  dedupeIds,
  dropEmptyMarks,
  dropNewEmptyBlocks,
  joinAtEdge,
  wrapHighlight,
} from '@/clavia/intake/trackedTyping'
import OpeningNote from '@/clavia/shared/OpeningNote'

/**
 * The leave-save of an editor that just closed, per live doc: an editor opened on the same doc
 * (a new version arrived, the reader came back) waits for it before reading the words.
 */
const leaving = new Map<string, Promise<unknown>>()

/** How long the typing has to stop before the words are saved. */
const SAVE_AFTER_MS = 1200

export interface LiveDocHandle {
  /** Saves what is typed and not saved yet; true when nothing is left unsaved. */
  flush: () => Promise<boolean>
  /** The live doc's revision as last read or written. */
  revision: () => number
  /**
   * Brings these blocks into view and softly marks `text` in them (a review card's clause,
   * LB-547); false when none of them is on the page. The mark stays until the next one, or
   * `clearMark`.
   */
  markClause: (blockIds: string[], text: string) => boolean
  clearMark: () => void
}

/**
 * A save the service can never take, so the words typed since the last save are lost
 * (pm:answers.md "lost"): the document is over the size limit, or it was deleted.
 */
export function lostReason(message: string): string | null {
  if (/(4\s?mb|too large|\b413\b|size limit)/i.test(message))
    return 'The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost.'
  if (/(document was deleted|document (is )?not found|doc_not_found|\b404\b)/i.test(message))
    return 'This document was deleted while you were editing, so the words typed since the last save are lost.'
  return null
}

/** The live doc's own size limit, as the service counts the words it is sent. */
export const MAX_LIVE_DOC_BYTES = 4 * 1024 * 1024

/** What the page says for a paste or a drop it refused before it landed (LB-1193). */
export const PASTE_OVER_LIMIT = 'That paste would take the document over the 4 MB limit, so nothing was added.'

/** A string's bytes, as the service counts the words it is sent. */
const bytesOf = (text: string) => new TextEncoder().encode(text).length

/**
 * Whether adding `text` would take a live doc already `docBytes` big over the 4 MB limit.
 * `replacedBytes` is what the paste or drop takes away first: words it lands on are deleted
 * before it is inserted, so only what it adds counts (LB-1193 review).
 */
export function pasteWouldPassLimit(docBytes: number, text: string, replacedBytes = 0): boolean {
  return docBytes - replacedBytes + bytesOf(text) > MAX_LIVE_DOC_BYTES
}

/**
 * The bytes a paste or a drop takes away first: the words of the range it lands on, when it is
 * not a tracked one (a tracked paste strikes them instead of removing them, so nothing is taken
 * away) and the range is not collapsed. Plain words, the smaller measure, so the check can only
 * refuse a little early, never let an over-limit paste land (LB-1193 review).
 */
const replacedBytes = (r: Range | null, tracked: boolean) =>
  !tracked && r && !r.collapsed ? bytesOf(r.toString()) : 0

type Status =
  | { k: 'idle' }
  | { k: 'saving' }
  | { k: 'saved' }
  | { k: 'failed'; why: string }
  /** the words are lost: nothing to try again */
  | { k: 'lost'; why: string }
  /** a paste or a drop over the 4 MB limit: the document is kept as it was, typing goes on */
  | { k: 'refused'; why: string }
  /** `gone`: a clashing paragraph was removed by someone else, so only their version can stand */
  | { k: 'conflict'; ids: string[]; gone?: boolean }

/**
 * The status a refused paste or drop leaves behind. A clash the reader has not settled keeps its
 * bar, as every other status change here does (`changed`): the clash's Use theirs and Keep mine are
 * not an outcome a refused paste may take away (LB-1193 regression).
 */
export function statusAfterPasteRefusal(s: Status): Status {
  return s.k === 'conflict' ? s : { k: 'refused', why: PASTE_OVER_LIMIT }
}

/** The page's own blocks; anything else straight on the page is words that belong in one. */
const BLOCKISH = /^(P|DIV|UL|OL|H[1-6]|BLOCKQUOTE|TABLE|PRE|HR|FIGURE)$/

const pageEls = (root: HTMLElement): HTMLElement[] =>
  Array.from(root.childNodes).flatMap((n) => {
    // An inline element straight on the page (a mark an edit left between blocks): it goes onto
    // the end of the paragraph before it, or into a paragraph of its own, so it is saved as
    // what it is (a mark inside a block), never as a block of its own words.
    if (n.nodeType === Node.ELEMENT_NODE && !BLOCKISH.test(n.nodeName)) {
      const prev = (n as HTMLElement).previousElementSibling
      if (prev && /^(P|H[1-6])$/.test(prev.nodeName)) {
        prev.appendChild(n)
        return []
      }
      const p = document.createElement('p')
      root.replaceChild(p, n)
      p.appendChild(n)
      return [p]
    }
    if (n.nodeType === Node.ELEMENT_NODE) return [n as HTMLElement]
    // stray words typed straight into the page: wrap them, so every block is an element
    if (n.nodeType === Node.TEXT_NODE && n.textContent?.trim()) {
      const p = document.createElement('p')
      root.replaceChild(p, n)
      p.appendChild(n)
      return [p]
    }
    return []
  })

const readPage = (root: HTMLElement): { els: HTMLElement[]; page: PageEl[] } => {
  const els = pageEls(root)
  return { els, page: els.map((el) => ({ id: el.dataset.id, md: elementToMd(el as unknown as MiniNode) })) }
}

/**
 * The document's size in bytes, as a save counts it: its blocks read back as markdown, the same
 * `elementToMd` a save sends, never the page's plain words, which are smaller, so a paste the
 * service would take is never refused (LB-1193 review; settles o.01). Read on the page as it
 * stands: `readPage` normalizes the page as it reads it, which a check before a paste may not do.
 */
export function pageDocBytes(root: HTMLElement): number {
  return Array.from(root.childNodes).reduce(
    (n, node) => n + bytesOf(elementToMd(node as unknown as MiniNode)),
    0,
  )
}

export default function LiveDocEditor({
  artifactId,
  documentId,
  version,
  docxUrl,
  pageRef,
  handle,
  onActivity,
  onSaveLine,
  userId,
  userName,
  canResolve = false,
  readOnly = false,
  notice = null,
  onUnavailable,
  onWrote,
  showChanges: showChangesProp,
  onShowChanges,
  changesSlot,
  wordClashes,
  nameOf,
  onRemoteChange,
  wordLive = false,
  wordVersion,
}: {
  artifactId: string
  /** the legal_document row: who last edited it, and its Activity line, are recorded on it */
  documentId: string
  /**
   * the version this doc is, by its stored place in the document's list (1-based): every save is
   * recorded on it (LB-561, legal-document.edit-in-place.r.an-older-versions-edit-line-names-it).
   * The editor is drawn again for another version (its key), so a save waiting when the reader
   * switches goes into the version it was typed into, never the next one.
   */
  version?: number
  /** the newest version's Word file, whose look the page is drawn in */
  docxUrl?: string
  /** the page element, so a comment can be anchored to selected words as on any version */
  pageRef?: Ref<HTMLDivElement>
  handle?: Ref<LiveDocHandle>
  /** an edit was recorded: the Activity tab is read again */
  onActivity?: () => void
  /** the quiet save line ("Saving…", "Saved" or nothing), for the page to show in its header */
  onSaveLine?: (line: string) => void
  /** the signed-in person: their tracked edits name them */
  userId?: string
  userName?: string
  /** the legal side: Accept and Reject are theirs; everyone else reads the changes */
  canResolve?: boolean
  /** shown, not typed into: no toolbar but Show changes and the clean copy, nothing saved */
  readOnly?: boolean
  /** a line about the document (why it is read only), drawn under the toolbar with the other bars */
  notice?: ReactNode
  /** read only, and the document could not be read: the page shows the Word file instead */
  onUnavailable?: () => void
  /** a save wrote words into the document (LB-460: leaving then asks to restart a waiting approval) */
  onWrote?: () => void
  /**
   * Show changes, held by the page around the editor: the request page folds its request
   * column while the changes are open, as it does for the comments (leave unset to keep it here)
   */
  showChanges?: boolean
  onShowChanges?: (on: boolean) => void
  /**
   * Where the list of changes goes: the page's comments column, beside the document (the
   * reference's change cards sit there). `null` while that column is not there yet; leave unset
   * to draw the list beside the page inside the editor.
   */
  changesSlot?: HTMLElement | null
  /** paragraphs Word and the page both changed (`editorFile.clashes`): settled on the paragraph, by legal */
  wordClashes?: WordClash[]
  /** a platform user id's name in this app, or null (`personName`) */
  nameOf?: (userId: string) => string | null
  /** the sync took someone else's change: the document row is read again (its clashes, its Word line) */
  onRemoteChange?: () => void
  /**
   * somebody has the document open in Word (the row's "Editing in Word since … by …"): the page
   * asks for a sync every 2 s and reads what changed (LB-535)
   */
  wordLive?: boolean
  /**
   * LB-561: the stored number of the version whose own Word session `wordLive` is
   * (`editorFile.versions["<n>"]`); the page's sync asks for that session, never the one opened last
   */
  wordVersion?: number
}) {
  const { callDoc } = useDocApi()
  const { recordEdit } = useRecordEdit()
  const activity = useRef(onActivity)
  activity.current = onActivity
  const wrote = useRef(onWrote)
  wrote.current = onWrote
  // after a save that wrote words: Activity and the last editor; once the document is gone, the words are lost
  const onRecorded = useRef<(why: string) => void>(() => undefined)
  const [load, setLoad] = useState<{ k: 'loading' } | { k: 'ready' } | { k: 'failed'; why: string }>({ k: 'loading' })
  const [status, setStatus] = useState<Status>({ k: 'idle' })
  const [epoch, setEpoch] = useState(0)

  // the save line lives in the page's header, beside the document's own controls
  const saveLine = status.k === 'saving' ? 'Saving…' : status.k === 'saved' ? 'Saved' : ''
  const reportLine = useRef(onSaveLine)
  reportLine.current = onSaveLine
  useEffect(() => {
    reportLine.current?.(saveLine)
  }, [saveLine])
  useEffect(() => () => reportLine.current?.(''), [])

  const root = useRef<HTMLDivElement | null>(null)
  const html = useRef('')
  const base = useRef<BaseBlock[]>([])
  const revision = useRef(0)
  // blocks in a clash: left out of every save until the reader picks whose words stay
  const held = useRef<Set<string>>(new Set())
  // when the reader last typed or formatted here: their caret's paragraph is held only that soon after (LB-535)
  const typedAt = useRef(0)
  // the held paragraphs someone else removed: their words cannot be kept over a paragraph that is gone
  const gone = useRef<Set<string>>(new Set())
  const dirty = useRef(false)
  const timer = useRef<number | undefined>(undefined)
  const saving = useRef<Promise<boolean> | null>(null)
  // the page as last drawn: React drops `root` before the leave-save runs, so the words are read here
  const lastEl = useRef<HTMLDivElement | null>(null)
  // the words could not be saved and are lost: every later flush says so
  const lostNow = useRef(false)
  // hashes not read again after a write: read before the next save, never sent empty
  const stale = useRef(false)
  const docx = useRef(docxUrl)
  docx.current = docxUrl
  // the ids of the blocks that were empty when the page was drawn
  const emptyAtDraw = useRef<Set<string>>(new Set())
  const unavailable = useRef(readOnly ? onUnavailable : undefined)
  unavailable.current = readOnly ? onUnavailable : undefined
  // ── in step with everyone else (LB-507) ──
  // blocks someone else changed that this page has not taken yet: typed into here, the caret in
  // them, or held in a clash; read again on every round until they can be
  const pending = useRef<Set<string>>(new Set())
  // blocks to take as they are now even with the caret in them (Use Word's)
  const force = useRef<Set<string>>(new Set())
  // the service could not say which blocks moved: the page is read again once nothing is unsaved
  const needFull = useRef(false)
  // where the caret was before a quiet reload, put back once the page is drawn again
  const caretAfterDraw = useRef(-1)
  const remoteChange = useRef(onRemoteChange)
  remoteChange.current = onRemoteChange
  // the notes on paragraphs (a change from Word, who else is there) are placed again on this
  const [marksAt, setMarksAt] = useState(0)

  // the toolbar's state (LB-76 step 1)
  const [tracking, setTracking] = useState(readTracking)
  const [ownShowChanges, setOwnShowChanges] = useState(false)
  const showChanges = showChangesProp ?? ownShowChanges
  const setShowChanges = (on: boolean) => (onShowChanges ? onShowChanges(on) : setOwnShowChanges(on))
  const [clean, setClean] = useState(false)
  const [changes, setChanges] = useState<PageChange[]>([])
  const [active, setActive] = useState<HTMLElement | null>(null)
  const [fmt, setFmt] = useState({ bold: false, italic: false, underline: false, strike: false, hilite: false, align: 'left' })
  // read in the page's own event handlers, which are set up once
  const me = useRef<Me>({})
  me.current = { by: userId, name: userName }
  const trackingNow = useRef(tracking)
  trackingNow.current = tracking
  const listing = useRef(showChanges)
  listing.current = showChanges
  /**
   * The page's own undo history: tracked typing is done by this page, not the browser, so the
   * browser's undo does not know it. A snapshot of the page goes in before each edit (typing in
   * one run is one step), and Undo puts the last one back.
   */
  // Decrease indent in a list item; Shift+Tab calls it from the page's own key handler
  const outdentList = useRef<() => void>(() => undefined)
  // whether there is a step to undo or redo, for the toolbar's buttons
  const [canStep, setCanStep] = useState({ undo: false, redo: false })
  const syncSteps = useCallback(() => {
    const next = { undo: hist.current.undo.length > 0, redo: hist.current.redo.length > 0 }
    setCanStep((c) => (c.undo === next.undo && c.redo === next.redo ? c : next))
  }, [])
  const hist = useRef<{ undo: { html: string; caret: number }[]; redo: { html: string; caret: number }[]; at: number; kind: string }>({
    undo: [],
    redo: [],
    at: 0,
    kind: '',
  })

  const setRoot = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (el) lastEl.current = el
      if (typeof pageRef === 'function') pageRef(el)
      else if (pageRef) (pageRef as { current: HTMLDivElement | null }).current = el
    },
    [pageRef],
  )

  /**
   * Fresh hashes for the blocks this page just wrote (`written`), and the revision. Every other
   * block keeps the hash read with its words: if someone else changed it since, a later edit of
   * it is refused as a clash instead of quietly writing over their words.
   */
  const readHashes = useCallback(
    async (written: Set<string>) => {
      const outline = readOutline(await callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }))
      if (!outline) throw new Error('The document service answered something that is not a document.')
      const hashes = new Map(outline.blocks.map((b) => [b.id, b.hash]))
      revision.current = outline.revision
      base.current = base.current.map((b) => (written.has(b.id) || !b.hash ? { ...b, hash: hashes.get(b.id) ?? b.hash } : b))
      stale.current = false
    },
    [artifactId, callDoc],
  )

  /**
   * Reads the whole document and draws it again. `quiet` (a sync that cannot say which paragraphs
   * moved): the page stays up while it reads, and a failure is the sync's to retry, not a failure
   * line over the page, and it draws nothing (false) when the person typed while it read.
   */
  // the Word file's lines the page was last drawn with, for a paragraph that changes after it
  const fileLines = useRef<DocxPara[]>([])
  // which draw is the page's latest: a file's look that lands after a newer draw (or after the
  // editor closed) is dropped rather than drawn over it
  const drawn = useRef(0)
  useEffect(
    () => () => {
      drawn.current++
    },
    [],
  )
  // anything the person does to the page since it was drawn (a key, a paste, a cut, a drop, an
  // input method starting a character), and whether a character is being composed right now:
  // a late look is never drawn over either (review of LB-580)
  const touched = useRef(0)
  const composing = useRef(false)
  const reload = useCallback(async (quiet = false): Promise<boolean> => {
    if (!quiet) setLoad({ k: 'loading' })
    try {
      await leaving.get(artifactId)?.catch(() => undefined)
      // THE PAGE NEVER WAITS FOR THE FILE'S LOOK (LB-581). Reading it fetches the whole .docx and
      // draws it off screen, which on a big file is slower than the doc itself. It is asked for
      // now, alongside the doc, and kept per file (`docxLook`): one read already done draws the
      // page with it at once; otherwise the page is drawn from the doc's own markdown first and
      // drawn again with the look once it lands (below).
      const url = docx.current
      // the file's look is a nicety: a file that cannot be read leaves the doc's own markdown
      const look = url ? docxLook(url).catch((): DocxLookFile => NO_LOOK) : undefined
      const [full, outlineBody] = await Promise.all([
        callDoc({ method: 'GET', path: `/api/doc/${artifactId}` }),
        callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }),
      ])
      const blocks = readFullDoc(full)
      const outline = readOutline(outlineBody)
      if (!blocks || !outline) throw new Error('The document service answered something that is not a document.')
      // typed into, or saving, while it read: those words are never drawn over
      if (quiet && (dirty.current || saving.current || held.current.size)) return false
      const hashes = new Map(outline.blocks.map((b) => [b.id, b.hash]))
      revision.current = outline.revision
      const kinds = new Map(outline.blocks.map((b) => [b.id, { type: b.type, text: b.text, level: b.level }]))
      const file = (url && docxLookNow(url)) || NO_LOOK
      fileLines.current = file.paras
      html.current = blocks.length ? drawPage(blocks, kinds, file.paras, file.tables) : '<p><br></p>'
      const draw = ++drawn.current
      if (look && file === NO_LOOK && blocks.length) {
        const rev = revision.current
        const was = touched.current
        void look.then((later) => {
          // only onto the page exactly as this draw left it. Not after a newer draw, or after the
          // person touched it at all (typed, even if a save then wrote nothing; is composing a
          // character), or a save (even one whose hashes could not be read back, which leaves the
          // revision where it was and the page stale), or a sync that took someone else's words.
          if (later === NO_LOOK || draw !== drawn.current || revision.current !== rev || touched.current !== was) return
          if (composing.current || stale.current || lostNow.current || hist.current.undo.length || hist.current.redo.length) return
          if (dirty.current || saving.current || held.current.size || pending.current.size) return
          const el = root.current
          caretAfterDraw.current = el && document.activeElement === el ? caretOf(el) : -1
          fileLines.current = later.paras
          html.current = drawPage(blocks, kinds, later.paras, later.tables)
          drawn.current++
          setEpoch((n) => n + 1)
        })
      }
      // the md each block reads back as is taken from the page once it is drawn (below)
      base.current = blocks.map((b) => ({ id: b.id, hash: hashes.get(b.id) ?? '', md: '' }))
      held.current = new Set()
      gone.current = new Set()
      pending.current = new Set()
      dirty.current = false
      stale.current = false
      hist.current = { undo: [], redo: [], at: 0, kind: '' }
      syncSteps()
      setEpoch((n) => n + 1)
      setLoad({ k: 'ready' })
      return true
    } catch (failure) {
      if (quiet) throw failure
      setLoad({ k: 'failed', why: failureMessage(failure, 'The document could not be read.') })
      // a reader who only reads it is shown the Word file instead of a failure
      unavailable.current?.()
      return false
    }
  }, [artifactId, callDoc, syncSteps])

  useEffect(() => {
    setStatus({ k: 'idle' })
    void reload()
  }, [reload])

  // what `touched` and `composing` (above) count: read only or not, so a late look never lands mid-way
  useEffect(() => {
    const el = root.current
    if (!el || load.k !== 'ready') return
    const touch = () => {
      touched.current++
    }
    const start = () => {
      touched.current++
      composing.current = true
    }
    const end = () => {
      touched.current++
      composing.current = false
    }
    el.addEventListener('beforeinput', touch)
    el.addEventListener('compositionstart', start)
    el.addEventListener('compositionend', end)
    return () => {
      el.removeEventListener('beforeinput', touch)
      el.removeEventListener('compositionstart', start)
      el.removeEventListener('compositionend', end)
      composing.current = false
    }
  }, [load.k])

  // Draw the page from the doc, then read back what each block says, so an untouched block never
  // looks changed however its markdown was first written.
  useEffect(() => {
    const el = root.current
    if (!el || load.k !== 'ready') return
    el.innerHTML = html.current
    // a tab-aligned line's words where the file draws them (LB-537); drawn only, read back the same
    alignTabs(el)
    const { page } = readPage(el)
    const mdOf = new Map(page.flatMap((p) => (p.id ? [[p.id, p.md] as const] : [])))
    base.current = base.current.map((b) => ({ ...b, md: mdOf.get(b.id) ?? b.md }))
    // the blocks drawn empty (spacer lines in the Word file): Accept all and Reject all keep these
    emptyAtDraw.current = new Set(page.flatMap((p) => (p.id && !p.md ? [p.id] : [])))
    setChanges(pageChanges(el))
    if (caretAfterDraw.current >= 0) {
      el.focus({ preventScroll: true })
      placeCaret(el, caretAfterDraw.current)
      caretAfterDraw.current = -1
    }
    setMarksAt((n) => n + 1)
  }, [epoch, load.k])

  // the tab gaps follow the page's width, the fonts, typing, and the caret leaving a block (LB-537):
  // their widths only, never the words
  useEffect(() => {
    const el = root.current
    if (!el || load.k !== 'ready') return
    return watchTabs(el)
  }, [epoch, load.k])

  const saveNow = useRef<() => Promise<boolean>>(async () => true)

  /** The words cannot be saved and are lost: the page stops taking typing and says why. */
  const setLost = useCallback((why: string) => {
    lostNow.current = true
    dirty.current = false
    window.clearTimeout(timer.current)
    if (root.current) root.current.contentEditable = 'false'
    setStatus({ k: 'lost', why })
    return false
  }, [])
  onRecorded.current = setLost

  const save = useCallback(async (): Promise<boolean> => {
    // one save at a time: a second waits for the first, and a first that failed is the answer
    if (saving.current && !(await saving.current)) return false
    if (lostNow.current) return false
    const el = root.current ?? lastEl.current
    if (!el || !dirty.current) return held.current.size === 0
    if (stale.current) {
      try {
        await readHashes(new Set())
      } catch (failure) {
        setStatus({ k: 'failed', why: failureMessage(failure, 'The document could not be read.') })
        return false
      }
    }
    dirty.current = false
    // a copy Enter made keeps no id, and a mark with no words is no change
    dedupeIds(el)
    dropEmptyMarks(el)
    const { els, page } = readPage(el)
    const plan = planSave(revision.current, base.current, page)
    // a block in a clash waits for the reader's choice
    const keep = plan.body.ops.map((op) => !('target' in op) || !held.current.has(op.target.ids[0]))
    const ops = plan.body.ops.filter((_, i) => keep[i])
    const sent = plan.sent.filter((_, i) => keep[i])
    if (!ops.length) {
      setStatus(held.current.size ? { k: 'conflict', ids: [...held.current], gone: [...held.current].some((id) => gone.current.has(id)) } : { k: 'saved' })
      return held.current.size === 0
    }
    const run = (async () => {
      setStatus({ k: 'saving' })
      try {
        const answer = await callDoc({
          method: 'POST',
          path: `/api/doc/${artifactId}/ops`,
          body: { readRevision: revision.current, ops },
        })
        const results = Array.isArray(answer.results) ? (answer.results as Record<string, unknown>[]) : []
        const clashes: string[] = []
        const refusals: string[] = []
        const written = new Set<string>()
        let hashesRead = true
        let realign = false
        // how the blocks' ids changed, so the undo history never puts back an id that is gone
        const renamed = new Map<string, string>()
        let reshaped = false
        sent.forEach((s, i) => {
          const r = results[i] ?? {}
          if (r.ok !== true) {
            const reason = typeof r.refused === 'string' ? r.refused : 'no_answer'
            // a paragraph someone else changed or removed first is a clash for the reader to settle
            if (s.id && /not.?found|missing|gone/i.test(reason)) {
              clashes.push(s.id)
              gone.current.add(s.id)
            } else if (s.id && isConflict(reason)) clashes.push(s.id)
            else refusals.push(reason)
            return
          }
          // what was written is now the block's own words: new ids onto the page, new markdown into base
          base.current = base.current.filter((b) => b.id !== s.id)
          if (!s.els.length) {
            reshaped = true
            return
          }
          const ids = idsWritten(r, s.id)
          ids.forEach((id) => written.add(id))
          if (s.id && ids.length === 1 && s.els.length === 1) {
            if (ids[0] !== s.id) renamed.set(s.id, ids[0])
          } else reshaped = true
          if (ids.length === s.els.length) {
            ids.forEach((id, k) => {
              const pageEl = els[s.els[k]]
              if (pageEl) pageEl.dataset.id = id
              base.current.push({ id, hash: '', md: s.mds[k] })
            })
            return
          }
          // The service split the words into a different number of blocks than the page has.
          // The whole run goes on the first new block, and the others are marked changed, so the
          // next save writes the run onto the first and removes the rest: nothing typed is lost,
          // and nothing is redrawn under the reader's caret.
          s.els.forEach((i) => {
            if (els[i]) delete els[i].dataset.id
          })
          if (els[s.els[0]] && ids[0]) els[s.els[0]].dataset.id = ids[0]
          // marked changed: the next save writes the run onto the first and removes the others
          ids.forEach((id) => base.current.push({ id, hash: '', md: '\u0000changed' }))
          realign = true
        })
        // An undo step from before this save holds the old ids. One block that only got a new id
        // is renamed in every step; blocks that were split, added or removed cannot be, so the
        // history starts again here rather than put back blocks the service no longer has.
        if (reshaped) {
          hist.current = { undo: [], redo: [], at: 0, kind: '' }
          syncSteps()
        } else if (renamed.size) {
          const swap = (h: { html: string; caret: number }) => {
            let html = h.html
            renamed.forEach((to, from) => (html = html.split(`data-id="${esc(from)}"`).join(`data-id="${esc(to)}"`)))
            return { ...h, html }
          }
          hist.current.undo = hist.current.undo.map(swap)
          hist.current.redo = hist.current.redo.map(swap)
        }
        try {
          await readHashes(written)
        } catch {
          // the words are written; their guards are read again before the next save
          stale.current = true
          hashesRead = false
        }
        if (written.size) wrote.current?.()
        // recorded with the revision after the save, so not when that could not be read
        if (written.size && hashesRead) {
          recordEdit({ documentId, revision: revision.current, version }).then(
            () => activity.current?.(),
            (failure) => {
              const gone = lostReason(failureMessage(failure, ''))
              if (gone) onRecorded.current(gone)
            },
          )
        }
        if (realign) {
          dirty.current = true
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => void saveNow.current(), 300)
        }
        clashes.forEach((id) => held.current.add(id))
        if (held.current.size) {
          setStatus({ k: 'conflict', ids: [...held.current], gone: [...held.current].some((id) => gone.current.has(id)) })
          return false
        }
        if (refusals.length) {
          // one paragraph refused is never "the document is lost": the words stay to try again
          dirty.current = true
          setStatus({ k: 'failed', why: `The document service refused ${refusals.length === 1 ? 'a change' : `${refusals.length} changes`} (${refusals[0]}).` })
          return false
        }
        setStatus({ k: 'saved' })
        return !dirty.current
      } catch (failure) {
        const why = failureMessage(failure, 'Your words could not be saved.')
        const gone = lostReason(why)
        if (gone) return setLost(gone)
        dirty.current = true
        setStatus({ k: 'failed', why })
        return false
      }
    })()
    saving.current = run
    try {
      const ok = await run
      // typed into while it saved: go again
      if (ok && dirty.current) return save()
      return ok
    } finally {
      if (saving.current === run) saving.current = null
    }
  }, [artifactId, callDoc, documentId, version, readHashes, recordEdit, setLost, syncSteps])

  const flush = useCallback(async () => {
    window.clearTimeout(timer.current)
    return save()
  }, [save])

  useImperativeHandle(
    handle,
    () => ({
      flush,
      revision: () => revision.current,
      markClause: (blockIds, text) => {
        const el = root.current
        return el ? markClause(el, blockIds, text) : false
      },
      clearMark: clearClauseMark,
    }),
    [flush],
  )
  // sign out saves what is typed here before the session ends (LB-573); words already lost
  // cannot be saved, and the page has said so, so they do not hold the sign out
  useEffect(() => registerUnsavedWork(async () => lostNow.current || flush()), [flush])
  // the mark is this page's: it goes when the editor does
  useEffect(() => clearClauseMark, [])

  // leaving with words unsaved: send them, and ask the browser to wait. Set up once: the
  // latest `save` is read from a ref, so a re-render never runs this cleanup mid-typing.
  saveNow.current = save
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current || saving.current) e.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => {
      window.removeEventListener('beforeunload', warn)
      window.clearTimeout(timer.current)
      if (dirty.current) {
        const last = saveNow.current()
        leaving.set(artifactId, last)
        void last.then((ok) => {
          // the page is gone: the only place left to say the last words did not save
          if (!ok) toast.error('Your last edits to the document were not saved', { duration: 12000 })
        })
          .finally(() => {
            if (leaving.get(artifactId) === last) leaving.delete(artifactId)
          })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once: `save` and `artifactId` are read from a ref/at cleanup time
  }, [])

  /** The id of the block the caret is in, or undefined when the caret is not in the page. */
  const caretBlock = useCallback((): string | undefined => {
    const el = root.current
    const sel = window.getSelection()
    if (!el || !sel?.rangeCount) return undefined
    let n: Node | null = sel.getRangeAt(0).startContainer
    if (!el.contains(n)) return undefined
    while (n && n.parentNode !== el) n = n.parentNode
    return n instanceof HTMLElement ? n.dataset.id || undefined : undefined
  }, [])

  /**
   * One round of keeping the page in step (LB-507, legal-document.edit-in-place.r.others-saved-words-reach-the-page):
   * what changed since this page's revision is read, and each changed paragraph the person is not
   * typing in, and has not typed into unsaved, takes its new words in place (`planRemote`). A
   * caret that only rests in a paragraph keeps its place in the new words (LB-535). A round that meets a save, or a page drawn again, under it stops and
   * leaves its work to the next round.
   */
  const syncRound = useCallback(async (): Promise<void> => {
    const el = root.current
    if (!el || lostNow.current || saving.current || stale.current) return
    const from = revision.current
    // the page or a save moved while the calls ran: this round's answer is old
    const moved = () => saving.current !== null || root.current !== el || revision.current !== from
    if (needFull.current) {
      // never over unsaved words or a clash the reader has not settled
      if (held.current.size || dirty.current) return
      caretAfterDraw.current = document.activeElement === el ? caretOf(el) : -1
      let drew = false
      try {
        drew = await reload(true)
      } finally {
        if (!drew) caretAfterDraw.current = -1
      }
      if (!drew) return
      needFull.current = false
      remoteChange.current?.()
      return
    }
    const since = readSince(await callDoc({ method: 'GET', path: `/api/doc/${artifactId}?sinceRev=${from}` }))
    if (!since) throw new Error('The document service answered something that is not a document.')
    if (moved()) return
    if (since.full) {
      needFull.current = true
      return syncRound()
    }
    const removed = new Set(since.removed)
    const want = [...new Set([...since.changed, ...pending.current])].filter((id) => !removed.has(id))
    if (!want.length && !removed.size) {
      revision.current = Math.max(revision.current, since.revision)
      return
    }
    // the answer carries each changed block whole; only bare ids (and blocks still waiting from
    // a round whose answer did not carry them) are read
    const carried = new Map(since.blocks.map((b) => [b.id, b]))
    const toRead = want.filter((id) => !carried.has(id))
    const fetched = toRead.length
      ? readBlocks(await callDoc({ method: 'POST', path: `/api/doc/${artifactId}/read`, body: { mode: 'blocks', ids: toRead } }))
      : []
    if (!fetched) throw new Error('The document service answered something that is not a document.')
    const read = [...want.flatMap((id) => (carried.has(id) ? [carried.get(id)!] : [])), ...fetched]
    // a block still waiting from an earlier round that the service no longer has was removed then
    const got = new Set(read.map((b) => b.id))
    for (const id of toRead) if (pending.current.has(id) && !got.has(id)) removed.add(id)
    const known = new Set(base.current.map((b) => b.id))
    const order = read.some((b) => !known.has(b.id))
      ? (readOutline(await callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }))?.blocks.map((b) => b.id) ?? [])
      : []
    if (moved()) return
    const { els, page } = readPage(el)
    const plan = planRemote(
      {
        els: page.flatMap((p) => (p.id ? [{ id: p.id, md: p.md }] : [])),
        base: new Map(base.current.map((b) => [b.id, { hash: b.hash, md: b.md }])),
        caretId: Date.now() - typedAt.current < CARET_TYPING_MS ? caretBlock() : undefined,
        held: held.current,
        force: force.current,
      },
      read,
      [...removed],
      order,
    )
    const elOf = new Map(els.flatMap((e) => (e.dataset.id ? [[e.dataset.id, e] as const] : [])))
    const caretWas = caretBlock()
    const caretEl = caretWas ? elOf.get(caretWas) : undefined
    const caretAt = caretEl ? caretOf(caretEl) : -1
    const make = (id: string, md: string): HTMLElement | null => {
      // `drawBlock` escapes the tenant's words (`blockToHtml`): only its own handful of tags reach the page
      const t = document.createElement('template')
      // in the file's own look, as the first draw (LB-541: an applied clause lost it until a reload)
      t.innerHTML = drawBlock(id, md, fileLines.current)
      return t.content.childElementCount === 1 ? (t.content.firstElementChild as HTMLElement) : null
    }
    const setBase = (id: string, hash: string, md: string) => {
      base.current = [...base.current.filter((b) => b.id !== id), { id, hash, md }]
    }
    let took = 0
    // a change the page could not put down: the revision stays, so the next round names it again
    let missed = 0
    for (const b of plan.replace) {
      const old = elOf.get(b.id)
      const next = make(b.id, b.content)
      if (!old || !next) {
        missed++
        continue
      }
      old.replaceWith(next)
      setBase(b.id, b.hash, elementToMd(next as unknown as MiniNode))
      if (b.id === caretWas) placeCaret(next, Math.max(caretAt, 0))
      took++
    }
    for (const b of plan.insert) {
      const next = make(b.id, b.content)
      if (!next) {
        missed++
        continue
      }
      const prev: HTMLElement | null = b.after ? el.querySelector<HTMLElement>(`:scope > [data-id="${CSS.escape(b.after)}"]`) : null
      if (prev) prev.after(next)
      else if (b.after) {
        missed++
        continue
      } else el.prepend(next)
      setBase(b.id, b.hash, elementToMd(next as unknown as MiniNode))
      took++
    }
    for (const id of plan.remove) {
      elOf.get(id)?.remove()
      base.current = base.current.filter((b) => b.id !== id)
      took++
    }
    pending.current = new Set(plan.pending)
    force.current = new Set([...force.current].filter((id) => plan.pending.includes(id)))
    revision.current = revisionAfter(revision.current, since.revision, plan, missed)
    if (!took) return
    // a block the sync drew has the file's tab gaps (drawBlock, LB-541): set to the file's places,
    // as on the first draw; the caret's block is left as the person has it (LB-537)
    alignTabs(el, blockAt(el, window.getSelection()?.anchorNode))
    // an undo step from before holds the old words of a paragraph someone else changed: putting
    // it back would quietly write over theirs, so the history starts again here
    hist.current = { undo: [], redo: [], at: 0, kind: '' }
    syncSteps()
    setChanges(pageChanges(el))
    setMarksAt((n) => n + 1)
    remoteChange.current?.()
  }, [artifactId, callDoc, caretBlock, reload, syncSteps])
  const syncNow = useRef(syncRound)
  syncNow.current = syncRound

  // ── who else is in which paragraph (LB-507, legal-document.edit-in-place.r.names-on-paragraphs) ──
  const { tell, connected: presenceOn } = usePresence()
  const [others, setOthers] = useState<Presence[]>([])
  // the paragraph this tab told Presence last; undefined before the first call
  const toldBlock = useRef<string | undefined>(undefined)
  const presenceFails = useRef({ n: 0, next: 0 })
  const hereRound = useCallback(async () => {
    if (readOnly || !presenceOn) return
    const f = presenceFails.current
    if (Date.now() < f.next) return
    const blockId = caretBlock() ?? ''
    try {
      const res = await tell(presenceParameters({ documentId, tab: PRESENCE_TAB, op: 'here', blockId, last: toldBlock.current }))
      toldBlock.current = blockId
      presenceFails.current = { n: 0, next: 0 }
      setOthers(readOthers(res.others))
    } catch {
      // names that can no longer be read are not shown as if they were still true
      presenceFails.current = { n: f.n + 1, next: Date.now() + nextSyncDelay(f.n + 1) }
      setOthers([])
    }
  }, [caretBlock, documentId, presenceOn, readOnly, tell])
  const hereNow = useRef(hereRound)
  hereNow.current = hereRound
  // closing the editor says so, so the name leaves the paragraph at once rather than in 15 seconds
  const leaveNow = useRef(() => undefined as void)
  leaveNow.current = () => {
    if (readOnly || !presenceOn || toldBlock.current === undefined) return
    const blockId = toldBlock.current
    toldBlock.current = undefined
    void tell(presenceParameters({ documentId, tab: PRESENCE_TAB, op: 'leave', blockId })).catch(() => undefined)
  }

  // While Word has the document (LB-535): before each round, ask for the sync itself, so Word's
  // text is merged in now rather than at the next scheduled sync. A busy answer is no failure;
  // failures wait longer each time, as the round's own do, without slowing the round.
  const syncDocumentNow = useSyncDocumentNow()
  const live = useRef(wordLive)
  live.current = wordLive
  const nowFails = useRef({ n: 0, next: 0 })
  const askWordSync = useCallback(async () => {
    const f = nowFails.current
    if (!live.current || Date.now() < f.next) return
    let outcome: 'done' | 'busy' | 'failed'
    try {
      outcome = syncNowOutcome(await syncDocumentNow(documentId, wordVersion))
    } catch {
      outcome = 'failed'
    }
    nowFails.current = outcome === 'failed' ? { n: f.n + 1, next: Date.now() + nextSyncDelay(f.n + 1) } : { n: 0, next: 0 }
  }, [documentId, wordVersion, syncDocumentNow])
  const askWordSyncNow = useRef(askWordSync)
  askWordSyncNow.current = askWordSync

  // Every ~5 seconds while the tab is in view (every 2 while Word has the document), and at once
  // when it comes back into view: one sync round and one Presence call. Failures wait longer each
  // time (up to a minute); a hidden tab makes no calls, and closing the editor stops them.
  const ready = load.k === 'ready'
  useEffect(() => {
    if (!ready) return
    let stop = false
    let running = false
    let fails = 0
    let timer: number | undefined
    const later = (ms: number) => {
      window.clearTimeout(timer)
      if (!stop && !document.hidden) timer = window.setTimeout(() => void round(), ms)
    }
    const round = async () => {
      if (stop || running || document.hidden) return
      running = true
      const [sync] = await Promise.allSettled([
        askWordSyncNow.current().then(() => syncNow.current()),
        hereNow.current(),
      ])
      running = false
      fails = sync.status === 'rejected' ? fails + 1 : 0
      later(fails ? nextSyncDelay(fails) : syncEvery(live.current))
    }
    const onView = () => {
      if (document.hidden) window.clearTimeout(timer)
      else void round()
    }
    later(syncEvery(live.current))
    void hereNow.current()
    document.addEventListener('visibilitychange', onView)
    // a write this page made through the document host (a card's Apply or Undo, LB-556): shown now
    const stopWritten = onWrite(artifactId, () => void round())
    return () => {
      stop = true
      window.clearTimeout(timer)
      stopWritten()
      document.removeEventListener('visibilitychange', onView)
      leaveNow.current()
    }
  }, [ready, artifactId])

  // ── a paragraph Word changed too (LB-507, legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it) ──
  const { settle, connected: clashOn } = useWordClash()
  // the clashes as the last Use Word's / Keep this answered them, until the document row is read again
  const [settled, setSettled] = useState<{ from: WordClash[] | undefined; list: WordClash[] } | null>(null)
  const clashList = settled && settled.from === wordClashes ? settled.list : (wordClashes ?? [])
  const [settling, setSettling] = useState<string | null>(null)
  const settleClash = async (c: WordClash, keep: 'word' | 'page') => {
    if (settling) return
    if (!clashOn) {
      toast.error(NOT_CONNECTED)
      return
    }
    setSettling(c.blockId)
    try {
      // what is typed is saved first, so the choice is made on the words as they stand
      if (!(await flush())) return
      const res = await settle(documentId, c.blockId, keep)
      setSettled({ from: wordClashes, list: readClashes(res.clashes) })
      if (keep === 'word') {
        force.current.add(c.blockId)
        pending.current.add(c.blockId)
        await syncNow.current().catch(() => undefined)
      }
      remoteChange.current?.()
    } catch (failure) {
      toast.error(failureMessage(failure, 'The paragraph could not be settled.'))
    } finally {
      setSettling(null)
    }
  }

  // where each note sits: beside its paragraph, read off the page after it is drawn or changes
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const names = namesByBlock(others, userId, nameOf ?? (() => null))
  const showClashes = !readOnly && canResolve ? clashList : []
  const [marks, setMarks] = useState<{ id: string; top: number; height: number; left: number; width: number }[]>([])
  const markIds = [...new Set([...showClashes.map((c) => c.blockId), ...names.keys()])].sort().join('\u0000')
  useLayoutEffect(() => {
    const el = root.current
    const wrap = wrapRef.current
    if (!el || !wrap || !ready || !markIds) {
      setMarks((m) => (m.length ? [] : m))
      return
    }
    const w = wrap.getBoundingClientRect()
    const next = markIds.split('\u0000').flatMap((id) => {
      const p = el.querySelector(`:scope > [data-id="${CSS.escape(id)}"]`)
      if (!p) return []
      const r = p.getBoundingClientRect()
      return [{ id, top: r.top - w.top, height: r.height, left: r.left - w.left, width: r.width }]
    })
    setMarks(next)
  }, [markIds, marksAt, ready, clean])
  // typing and the window's width move the paragraphs: the notes follow, once a frame
  const markFrame = useRef(0)
  const placeMarks = useCallback(() => {
    window.cancelAnimationFrame(markFrame.current)
    markFrame.current = window.requestAnimationFrame(() => setMarksAt((n) => n + 1))
  }, [])
  const placeMarksNow = useRef(placeMarks)
  placeMarksNow.current = markIds ? placeMarks : () => undefined
  useEffect(() => {
    const el = root.current
    if (!el || !ready || !markIds) return
    const ro = new ResizeObserver(() => placeMarksNow.current())
    ro.observe(el)
    return () => ro.disconnect()
  }, [ready, markIds])

  // the Show changes list, read again once per frame while it is open
  const listFrame = useRef(0)
  const relist = useCallback(() => {
    if (!listing.current) return
    window.cancelAnimationFrame(listFrame.current)
    listFrame.current = window.requestAnimationFrame(() => {
      if (root.current) setChanges(pageChanges(root.current))
    })
  }, [])

  const changed = () => {
    if (readOnly) return
    typedAt.current = Date.now()
    dirty.current = true
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => void save(), SAVE_AFTER_MS)
    setStatus((s) => (s.k === 'conflict' ? s : { k: 'idle' }))
    relist()
    placeMarksNow.current()
  }
  const changedNow = useRef(changed)
  changedNow.current = changed

  // typed into only when it is ready, the reader may edit, the marks are shown, and nothing is lost
  // ...and the signed-in person is known, so every tracked edit names them
  const editable = load.k === 'ready' && !readOnly && !clean && status.k !== 'lost' && !!userId
  const editableNow = useRef(editable)
  editableNow.current = editable

  /**
   * A snapshot before an edit (`snap`, when it was taken before the edit was known to happen).
   * Typing, or deleting, in one run within a second is one step. At most 50 steps and about
   * 8 MB of page are kept: the oldest go first.
   */
  const remember = useCallback(
    (kind: string, snap?: { html: string; caret: number }) => {
      const el = root.current
      if (!el) return
      const h = hist.current
      const now = Date.now()
      if ((kind === 'type' || kind === 'delete') && kind === h.kind && now - h.at < 1000) {
        h.at = now
        return
      }
      h.undo.push(snap ?? { html: el.innerHTML, caret: caretOf(el) })
      let size = h.undo.reduce((n, x) => n + x.html.length, 0)
      while (h.undo.length > 50 || (h.undo.length > 1 && size > 8_000_000)) size -= h.undo.shift()?.html.length ?? 0
      h.redo = []
      h.at = now
      h.kind = kind
      syncSteps()
    },
    [syncSteps],
  )

  // The snapshot is this page's own markup, read back from the page: what the browser built
  // from the escaped doc and the typing, never tenant text put in as markup.
  const step = useCallback(
    (back: boolean) => {
      const el = root.current
      if (!el || !editableNow.current) return
      const h = hist.current
      const from = back ? h.undo : h.redo
      const to = back ? h.redo : h.undo
      const s = from.pop()
      if (!s) return
      to.push({ html: el.innerHTML, caret: caretOf(el) })
      el.innerHTML = s.html
      placeCaret(el, s.caret)
      // the page as it was: its tab gaps set again for the page as it is now (LB-537)
      alignTabs(el, null)
      h.kind = ''
      syncSteps()
      changedNow.current()
    },
    [syncSteps],
  )

  /** The toolbar's state follows the caret: bold where the caret is shows Bold pressed. */
  useEffect(() => {
    const read = () => {
      const el = root.current
      const sel = window.getSelection()
      if (!el || !sel?.rangeCount || !el.contains(sel.anchorNode)) return
      const q = (c: string) => {
        try {
          return document.queryCommandState(c)
        } catch {
          return false
        }
      }
      const block = selectedBlocks(el)[0]
      const a = block?.style.textAlign
      const next = {
        bold: q('bold'),
        italic: q('italic'),
        // a tracked insertion is underlined and a deletion struck: those are marks, not formatting
        ...lookAt(sel.anchorNode, el),
        hilite: !!highlightAt(sel.anchorNode, el),
        align: a === 'center' || a === 'right' ? a : 'left',
      }
      setFmt((f) => (Object.entries(next).every(([k, v]) => f[k as keyof typeof f] === v) ? f : next))
    }
    document.addEventListener('selectionchange', read)
    return () => document.removeEventListener('selectionchange', read)
  }, [])

  /**
   * Typing on the page. With Track changes on (the reference's `beforeinput` handler), words
   * typed, pasted, dropped or finished by an input method go in as the person's insertion, and
   * Backspace, Delete or cut strike words through instead of removing them (`insertTracked`,
   * `markDeleted`). With it off, typing goes straight into the words and the browser does most
   * of it; this page steps in only next to a tracked mark, so typed words stay plain and outside
   * any insertion (`insertPlain`) and struck words, shown or hidden, are passed over, never
   * removed (`deletePlain`). Always: Backspace or Delete joining two paragraphs is done here so
   * every run keeps its look, a drop brings plain words only, and undo and redo are this page's own.
   */
  useEffect(() => {
    const el = root.current
    if (!el || load.k !== 'ready' || readOnly) return
    const snapNow = () => ({ html: el.innerHTML, caret: caretOf(el) })
    const caretRange = () => window.getSelection()?.getRangeAt(0).cloneRange() ?? null
    const onBefore = (e: InputEvent) => {
      if (!editableNow.current) return
      const t = e.inputType
      if (t === 'historyUndo' || t === 'historyRedo') {
        e.preventDefault()
        step(t === 'historyUndo')
        return
      }
      const sel = window.getSelection()
      if (!sel?.rangeCount) return
      const tracked = trackingNow.current
      // where the words go: the browser's own target (the drop point, the misspelt word), else the selection
      const target = (): Range => {
        const tr = e.getTargetRanges?.()[0]
        if (!tr) return sel.getRangeAt(0).cloneRange()
        const r = document.createRange()
        r.setStart(tr.startContainer, tr.startOffset)
        r.setEnd(tr.endContainer, tr.endOffset)
        return r
      }
      if (t === 'insertFromDrop') {
        // a drop brings plain words only, never the markup dragged from elsewhere
        e.preventDefault()
        const text = e.dataTransfer?.getData('text/plain') ?? ''
        if (!text) return
        // LB-1193: a drop that would take the live doc over the 4 MB limit never lands. A clash the
        // reader has not settled keeps its bar, as every other status change here does (LB-1193
        // regression): the clash's Use theirs and Keep mine are not an outcome to be overwritten
        let r = target()
        if (pasteWouldPassLimit(pageDocBytes(el), text, replacedBytes(r, tracked))) {
          setStatus(statusAfterPasteRefusal)
          return
        }
        remember('drop')
        if (tracked) {
          insertTrackedLines(r.collapsed ? r : markDeleted(r, false, me.current, el), text, me.current, el)
          changedNow.current()
          return
        }
        if (!r.collapsed) {
          openGaps(r, el)
          deletePlain(r, false, el)
          r = caretRange() ?? r
        }
        if (nearMark(r)) insertPlainLines(r, text, el)
        else {
          sel.removeAllRanges()
          sel.addRange(r)
          document.execCommand('insertText', false, text)
        }
        changedNow.current()
        return
      }
      if (t.startsWith('delete')) {
        const back = t.includes('Backward')
        const before = snapNow()
        if ((t === 'deleteContentBackward' || t === 'deleteContentForward') && sel.isCollapsed && joinAtEdge(el, back)) {
          e.preventDefault()
          remember('join', before)
          changedNow.current()
          return
        }
        // Backspace or Delete beside a tab gap's spacer (LB-537 round 3): one space of it at a time,
        // removed (off) or struck (on), never the whole spacer at once and never nothing. A spacer
        // drawn 0 wide shows no space (final check): the caret goes past it, its spaces stay, and
        // the key takes the next visible character
        let gap: HTMLElement | null = null
        if ((t === 'deleteContentBackward' || t === 'deleteContentForward') && sel.isCollapsed) {
          const past = pastHidden(el, sel.getRangeAt(0), back)
          if (past.at !== sel.getRangeAt(0)) {
            sel.removeAllRanges()
            sel.addRange(past.at)
          }
          gap = past.gap
        }
        if (gap) {
          e.preventDefault()
          const one = takeSpace(gap, back)
          if (tracked) {
            const out = { struck: false }
            markDeleted(one, back, me.current, el, out)
            if (out.struck) remember('delete', before)
          } else {
            remember('delete', before)
            deletePlain(one, back, el)
          }
          changedNow.current()
          return
        }
        const by = /Word/.test(t) ? 'word' : /Line/.test(t) ? 'lineboundary' : 'character'
        const extend = () => {
          // a space at a line's end is not drawn, and the browser's step passes over it: the page takes it
          if (by === 'character' && extendOverSpace(sel, back)) return
          try {
            sel.modify('extend', back ? 'backward' : 'forward', by)
          } catch {
            // no modify: the browser deletes as it would
          }
        }
        const wasCollapsed = sel.isCollapsed
        if (wasCollapsed) extend()
        let r = sel.getRangeAt(0).cloneRange()
        // at the very start or end of the page: nothing to delete, nothing changed
        if (r.collapsed) {
          e.preventDefault()
          return
        }
        // A block's edge alone (Backspace at the start of a list item, or of a paragraph after a
        // list or a table): the browser joins the two, as it always does. Nothing of Clavia's
        // is in reach there, so nothing of it can be taken.
        if (!holdsChars(r)) {
          remember('delete', before)
          return
        }
        // When only struck words were in reach, the caret goes past them and the next character
        // (or word) beyond is tried instead — within this block: never across its edge. Returns
        // false when there was nothing more to try.
        const pastStruck = () => {
          const at = sel.anchorNode
          const del = (at?.nodeType === Node.TEXT_NODE ? at.parentElement : (at as Element | null))?.closest('del.tc')
          if (del) setCaret(del.parentNode as Node, Array.from((del.parentNode as Node).childNodes).indexOf(del) + (back ? 0 : 1))
          const from = sel.getRangeAt(0).cloneRange()
          extend()
          r = sel.getRangeAt(0).cloneRange()
          if (!r.collapsed && holdsChars(r) && !crossesBlocks(r, el)) return true
          sel.removeAllRanges()
          sel.addRange(from)
          return false
        }
        if (tracked) {
          // struck through, not removed (struck words already there are passed over); a tab gap's
          // spaces in reach are struck with the rest (LB-537 round 3)
          e.preventDefault()
          openGaps(r, el)
          const out = { struck: false }
          markDeleted(r, back, me.current, el, out)
          for (let tries = 0; tries < 4 && !out.struck && wasCollapsed; tries++) {
            if (!pastStruck()) break
            markDeleted(r, back, me.current, el, out)
          }
          // nothing struck: no undo step, nothing to save
          if (out.struck) {
            remember('delete', before)
            changedNow.current()
          }
          return
        }
        remember('delete', before)
        // no mark in the way: the browser deletes it (the selection, as extended)
        if (!touchesMark(r, el)) return
        e.preventDefault()
        // Clavia's struck words are passed over: when only they were in reach, the caret goes past
        // them and the next character (or word) beyond is deleted instead — within this block:
        // never across its edge into the block before or after
        openGaps(r, el)
        let did = deletePlain(r, back, el)
        for (let tries = 0; tries < 4 && !did && wasCollapsed; tries++) {
          if (!pastStruck()) break
          did = deletePlain(r, back, el)
        }
        if (did) changedNow.current()
        return
      }
      if (t === 'insertText' || t === 'insertReplacementText' || t === 'insertFromPaste') {
        const text = e.data ?? e.dataTransfer?.getData('text/plain') ?? ''
        let r = t === 'insertText' ? sel.getRangeAt(0).cloneRange() : target()
        if (tracked && text) {
          // the person's insertion (inside Clavia's, theirs is split around it)
          e.preventDefault()
          remember(t === 'insertText' ? 'type' : t)
          if (!r.collapsed) {
            openGaps(r, el)
            r = markDeleted(r, false, me.current, el)
          }
          insertTrackedLines(r, text, me.current, el)
          changedNow.current()
          return
        }
        // a selection over a tab gap is replaced here: the browser leaves the gap's spaces (LB-537)
        const overGap = !r.collapsed && coversGap(r, el)
        if (overGap) openGaps(r, el)
        // away from Clavia's marks the browser types as it always does
        if (!overGap && (!text || (r.collapsed ? !nearMark(r) : !touchesMark(r, el)))) {
          remember(t === 'insertText' ? 'type' : t)
          return
        }
        e.preventDefault()
        remember(t === 'insertText' ? 'type' : t)
        if (!r.collapsed) {
          deletePlain(r, false, el)
          r = caretRange() ?? r
        }
        insertPlainLines(r, text, el)
        changedNow.current()
        return
      }
      // anything else goes through as the browser does it: one undo step first
      remember(t === 'insertCompositionText' ? 'type' : t)
    }
    // An input method's words cannot be stopped as they are composed. A selection it replaces is
    // struck through (tracking on) or cleared keeping struck words (off) when composing starts;
    // when it ends, the words chosen become the person's insertion (on), or are moved out of any
    // mark to stand as plain words (off).
    const onCompStart = () => {
      const sel = window.getSelection()
      if (!editableNow.current || !sel?.rangeCount || sel.isCollapsed) return
      const r = sel.getRangeAt(0).cloneRange()
      if (trackingNow.current) {
        remember('type')
        markDeleted(r, false, me.current, el)
        return
      }
      const overGap = coversGap(r, el)
      if (!overGap && !touchesMark(r, el)) return
      remember('type')
      if (overGap) openGaps(r, el)
      deletePlain(r, false, el)
    }
    const onCompEnd = (e: CompositionEvent) => {
      const sel = window.getSelection()
      const text = e.data
      if (!editableNow.current || !text || !sel?.rangeCount) return
      const c = sel.getRangeAt(0).startContainer
      const o = sel.getRangeAt(0).startOffset
      if (c.nodeType !== Node.TEXT_NODE || o < text.length || c.textContent?.slice(o - text.length, o) !== text) return
      const tracked = trackingNow.current
      // composed straight into the person's own insertion (on), or outside every mark (off): done
      if (tracked ? inOwnInsertion(c, me.current) : !c.parentElement?.closest('ins.tc, del.tc')) return
      const r = document.createRange()
      r.setStart(c, o - text.length)
      r.setEnd(c, o)
      r.deleteContents()
      if (tracked) insertTracked(r, text, me.current, el)
      else insertPlain(r, text, el)
      changedNow.current()
    }
    const onKey = (e: KeyboardEvent) => {
      // Shift+Tab in a list item takes it out a level, as Decrease indent does
      if (e.key === 'Tab' && e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && inListItem(el)) {
        e.preventDefault()
        outdentList.current()
        return
      }
      // an arrow beside a spacer drawn 0 wide (LB-537 final check): it shows no space, so the caret
      // goes past it and the arrow moves one visible step from there
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const sel = window.getSelection()
        if (sel?.rangeCount && sel.isCollapsed && el.contains(sel.anchorNode)) {
          const now = sel.getRangeAt(0)
          const past = pastHidden(el, now, e.key === 'ArrowLeft')
          if (past.at !== now) {
            sel.removeAllRanges()
            sel.addRange(past.at)
          }
        }
        return
      }
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return
      const k = e.key.toLowerCase()
      if (k === 'z' || k === 'y') {
        e.preventDefault()
        step(k === 'z' && !e.shiftKey)
      }
    }
    el.addEventListener('beforeinput', onBefore)
    el.addEventListener('compositionstart', onCompStart)
    el.addEventListener('compositionend', onCompEnd)
    el.addEventListener('keydown', onKey)
    return () => {
      el.removeEventListener('beforeinput', onBefore)
      el.removeEventListener('compositionstart', onCompStart)
      el.removeEventListener('compositionend', onCompEnd)
      el.removeEventListener('keydown', onKey)
    }
  }, [load.k, readOnly, remember, step])

  // the list is read again whenever it opens
  useEffect(() => {
    if (showChanges && root.current) setChanges(pageChanges(root.current))
  }, [showChanges])

  const inPage = () => {
    const el = root.current
    const sel = window.getSelection()
    return !!el && !!sel?.rangeCount && el.contains(sel.getRangeAt(0).commonAncestorContainer)
  }

  /** A formatting button: the browser's own command, on the words selected. */
  const run = (cmd: string, value?: string) => {
    if (!editable || !inPage()) return
    remember('format')
    try {
      document.execCommand(cmd, false, value)
    } catch {
      // a command the browser does not have does nothing
    }
    changed()
  }

  const undoRedo = (back: boolean) => step(back)

  /**
   * Highlight on, or off where the selection is already highlighted. The page wraps the words
   * itself (`wrapHighlight`), so a highlight over bold or italic lands on the words, not on the
   * bold, and is kept.
   */
  const highlight = () => {
    const el = root.current
    const sel = window.getSelection()
    if (!el || !editable || !inPage() || !sel || sel.isCollapsed) return
    remember('format')
    const r = sel.getRangeAt(0)
    if (highlightAt(sel.anchorNode, el) || highlightAt(sel.focusNode, el)) clearHighlight(r, el)
    else wrapHighlight(r, el)
    changed()
    setFmt((x) => ({ ...x, hilite: !!highlightAt(window.getSelection()?.anchorNode ?? null, el) }))
  }

  /**
   * Alignment and indent belong to whole paragraphs. A heading keeps neither (it is saved as a
   * markdown heading, which has no alignment), and lists keep their own.
   */
  const blocks = (f: (b: HTMLElement) => void) => {
    const el = root.current
    if (!el || !editable) return
    const touched = selectedBlocks(el).filter((b) => b.nodeName === 'P')
    if (!touched.length) return
    remember('block')
    touched.forEach(f)
    changed()
    setFmt((x) => ({ ...x, align: touched[0].style.textAlign === 'center' || touched[0].style.textAlign === 'right' ? touched[0].style.textAlign : 'left' }))
  }
  const align = (a: 'left' | 'center' | 'right') =>
    blocks((b) => {
      b.style.textAlign = a === 'left' ? '' : a
    })
  /**
   * A list item out of its list, into a paragraph after it (`outdentListItem`), its words and
   * tracked marks kept as they are; the browser's own outdent would turn the marks into
   * loose coloured spans.
   */
  outdentList.current = () => {
    const el = root.current
    if (!el || !editable || !inListItem(el)) return
    const before = { html: el.innerHTML, caret: caretOf(el) }
    if (!outdentListItem(el)) return
    remember('block', before)
    changed()
  }
  const indent = (by: number) => {
    const el = root.current
    if (by < 0 && el && inListItem(el)) {
      outdentList.current()
      return
    }
    blocks((b) => {
      const now = parseInt(b.style.marginLeft || '0', 10) || 0
      const next = Math.max(0, Math.min(360, now + by))
      b.style.marginLeft = next ? `${next}px` : ''
      // a first line hung out (the file's hanging indent) never starts left of the page's edge
      if ((parseFloat(b.style.textIndent) || 0) < -next) b.style.textIndent = next ? `${-next}px` : ''
    })
  }

  const toggleTracking = () => {
    const on = !tracking
    setTracking(on)
    keepTracking(on)
    hist.current.kind = ''
    toast(
      on ? 'Track changes is on. Your edits are marked.' : "Track changes is off. Edits go straight into the document, and people's tracked edits are hidden.",
    )
  }

  /**
   * Accept or reject changes: an insertion's words stay or go, a deletion's go or stay. With
   * `tidy` (Accept all, Reject all), paragraphs and list items left with no words go too:
   * splitting and joining paragraphs is not tracked, so this is what clears up after it.
   */
  const resolve = (list: PageChange[], how: 'accept' | 'reject', tidy = false) => {
    const el = root.current
    if (!el || !canResolve || readOnly || load.k !== 'ready' || status.k === 'lost') return 0
    const marks = list.flatMap((c) => [...c.els, ...c.within]).filter((m) => el.contains(m))
    // nothing on the page to accept or reject: no undo step, nothing to save
    if (!marks.length) return 0
    remember('resolve')
    const n = resolveOnPage(list, how, el)
    if (tidy) dropNewEmptyBlocks(el, emptyAtDraw.current)
    // saved like any typing
    changed()
    setChanges(pageChanges(el))
    return n
  }
  /** Every one of Clavia's changes, or every person's tracked edit (all people's, not only the reader's). */
  const resolveAll = (how: 'accept' | 'reject', who: 'clavia' | 'people') => {
    const el = root.current
    if (!el) return
    const all = who === 'clavia' ? pageChanges(el) : peopleChanges(el)
    resolve(all, how, true)
    const what = who === 'clavia' ? 'Clavia change' : 'tracked edit'
    toast(all.length ? `${how === 'accept' ? 'Accepted' : 'Rejected'} ${all.length} ${what}${all.length > 1 ? 's' : ''}` : `No ${what}s to accept or reject`)
  }

  // the picked change is lit in the page while it is picked (`.tc.is-active`)
  useEffect(() => {
    const el = root.current
    if (!el) return
    el.querySelectorAll('.tc.is-active').forEach((m) => m.classList.remove('is-active'))
    const on = showChanges && active ? changes.find((c) => c.els.includes(active as PageChange['els'][number])) : undefined
    on?.els.forEach((m) => m.classList.add('is-active'))
  }, [active, changes, showChanges])

  /** A change in the list was picked: the page goes to it and it is lit for a moment. */
  const goTo = (c: PageChange) => {
    const m = c.els[0]
    if (!m?.isConnected) return
    setActive(m)
    m.scrollIntoView({ block: 'center', behavior: 'smooth' })
    c.els.forEach((x) => x.classList.add('is-flash'))
    window.setTimeout(() => c.els.forEach((x) => x.classList.remove('is-flash')), 1200)
  }

  /** "Use theirs": what this reader typed in the clashing blocks goes, and the doc is drawn as it is. */
  const takeTheirs = async () => {
    // what was typed outside the clashing blocks is saved first; only the clashing words go.
    // If that save failed, nothing is redrawn: those words stay, with the failure showing.
    await flush()
    if (dirty.current) return
    held.current = new Set()
    gone.current = new Set()
    setStatus({ k: 'idle' })
    await reload()
  }

  /** "Keep mine": the clashing blocks' guards are read as they are now, then these words go over theirs. */
  const keepMine = async () => {
    try {
      await readHashes(new Set(held.current))
    } catch (failure) {
      setStatus({ k: 'failed', why: failureMessage(failure, 'The document could not be read.') })
      return
    }
    held.current = new Set()
    gone.current = new Set()
    dirty.current = true
    void flush()
  }

  const panel = (
    <ChangesPanel
      changes={changes}
      active={active}
      myId={userId}
      canResolve={canResolve && !readOnly && status.k !== 'lost'}
      onPick={goTo}
      onResolve={(c, how) => void resolve([c], how)}
      onClose={() => setShowChanges(false)}
    />
  )
  return (
    <div className="rqp-live-wrap" ref={wrapRef}>
      {ready && (
        <DocToolbar
          readOnly={readOnly}
          editable={editable}
          fmt={fmt}
          tracking={tracking}
          showChanges={showChanges}
          clean={clean}
          canResolve={canResolve && !readOnly && status.k !== 'lost'}
          onCmd={run}
          onUndo={undoRedo}
          canUndo={canStep.undo}
          canRedo={canStep.redo}
          onHighlight={highlight}
          onAlign={align}
          onIndent={indent}
          onShowChanges={() => setShowChanges(!showChanges)}
          onTracking={toggleTracking}
          onClean={() => setClean((v) => !v)}
          onAll={resolveAll}
        />
      )}
      {notice}
      {load.k === 'failed' ? (
        <div className="rqp-live-bar is-failed" role="alert">
          <span>
            The document could not be opened{readOnly ? '' : ' for editing'}: {load.why}
          </span>
          <button className="mx-link" type="button" onClick={() => void reload()}>
            Try again
          </button>
        </div>
      ) : (
        <LiveStatus status={status} onRetry={() => void flush()} onTheirs={() => void takeTheirs()} onMine={() => void keepMine()} />
      )}
      {ready && clean && !readOnly && (
        <div className="rqp-live-bar is-ro" role="note">
          <span>A clean copy: the words as if every change were accepted. It is not typed into.</span>
          <button className="mx-link" type="button" onClick={() => setClean(false)}>
            Show all markup
          </button>
        </div>
      )}
      {load.k === 'loading' && (
        <div className="rqp-live-loading">
          <OpeningNote text="Opening the document…" />
        </div>
      )}
      <div className={`rqp-live-body${showChanges && ready && changesSlot === undefined ? ' has-chg' : ''}`}>
        <div
          // Track changes off, and every reader who only reads it: people's tracked edits are not
          // drawn (their words plain, their struck words hidden); nothing is removed. Clavia's
          // changes are always drawn.
          className={`doc-page rqp-page rqp-live${clean ? ' is-clean' : ''}${readOnly || !tracking ? ' is-people-plain' : ''}`}
          ref={setRoot}
          contentEditable={editable}
          suppressContentEditableWarning
          spellCheck
          role="textbox"
          aria-multiline="true"
          aria-readonly={!editable}
          aria-label="Document"
          hidden={!ready}
          // a change clicked in the page is the one lit in the list
          onClick={(e) => {
            if (!showChanges) return
            const m = (e.target as Element).closest?.('ins.tc, del.tc')
            const hit = m && changes.find((c) => c.els.includes(m as PageChange['els'][number]))
            if (hit) setActive(hit.els[0])
          }}
          onInput={(e) => {
            const ev = e.nativeEvent as InputEvent
            // Enter copies the paragraph it splits, its id and the mark the caret was in: the
            // copy is a new block, and an empty mark is no change
            if (root.current && /^insert(Paragraph|LineBreak)$/.test(ev.inputType)) {
              dedupeIds(root.current)
              dropEmptyMarks(root.current)
            }
            // an input method still composing a character: wait for it
            if (!ev.isComposing) changed()
          }}
          onCompositionEnd={changed}
          onPaste={(e) => {
            // pasted words take the formatting where they land; pasted markup from elsewhere does not come in
            e.preventDefault()
            const text = e.clipboardData.getData('text/plain')
            const el = root.current
            const sel = window.getSelection()
            if (!editable || !text) return
            // the browser does not tell its own beforeinput about a command, so a tracked paste, or
            // one next to a mark, is put in here: one paragraph per line
            const r = el && sel?.rangeCount ? sel.getRangeAt(0).cloneRange() : null
            // LB-1193: a paste that would take the live doc over the 4 MB limit never lands, and
            // the document is left as it was. A clash the reader has not settled keeps its bar,
            // as every other status change here does (LB-1193 regression). What the paste takes
            // away first counts too: those words are deleted before it is inserted.
            if (el && pasteWouldPassLimit(pageDocBytes(el), text, replacedBytes(r, tracking))) {
              setStatus(statusAfterPasteRefusal)
              return
            }
            if (tracking && el && r) {
              remember('paste')
              insertTrackedLines(r.collapsed ? r : markDeleted(r, false, me.current, el), text, me.current, el)
              changed()
              return
            }
            if (el && r && (r.collapsed ? nearMark(r) : touchesMark(r, el) || coversGap(r, el))) {
              remember('paste')
              let at = r
              if (!r.collapsed) {
                openGaps(r, el)
                deletePlain(r, false, el)
                at = window.getSelection()?.getRangeAt(0).cloneRange() ?? r
              }
              insertPlainLines(at, text, el)
              changed()
              return
            }
            remember('paste')
            document.execCommand('insertText', false, text)
          }}
        />
        {showChanges && ready && changesSlot === undefined && (
          <aside className="rqp-chg" aria-label="Changes">
            {panel}
          </aside>
        )}
        {showChanges && ready && changesSlot && createPortal(panel, changesSlot)}
      </div>
      {/* room above a paragraph Word changed too, for its note; the page's own markup is not touched */}
      {showClashes.length > 0 && ready && (
        <style>
          {clashRoomCss(
            showClashes.map((c) => c.blockId),
            (id) => CSS.escape(id),
          )}
        </style>
      )}
      {marks.length > 0 && (
        <div className="rqp-live-marks">
          {marks.map((m) => {
            const c = showClashes.find((x) => x.blockId === m.id)
            const who = names.get(m.id)
            return (
              <Fragment key={m.id}>
                {who && (
                  <div className="rqp-live-here" style={{ top: m.top, left: m.left - 64, height: m.height }} title={who.join(', ')}>
                    <span>{who.join(', ')}</span>
                  </div>
                )}
                {c && (
                  <div className="rqp-live-word" role="group" aria-label={clashLine(c, nameOf ?? (() => null))} style={{ top: m.top - 38, left: m.left, width: m.width }}>
                    <span>{clashLine(c, nameOf ?? (() => null))}</span>
                    <button className="mx-link" type="button" disabled={!!settling} onMouseDown={(e) => e.preventDefault()} onClick={() => void settleClash(c, 'word')}>
                      Use Word's
                    </button>
                    <button className="mx-link" type="button" disabled={!!settling} onMouseDown={(e) => e.preventDefault()} onClick={() => void settleClash(c, 'page')}>
                      Keep this
                    </button>
                  </div>
                )}
              </Fragment>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ── the toolbar and the changes list ───────────────────────────────────────

/** A 16px line icon, drawn like the reference's toolbar icons. */
const Ico = ({ d, children }: { d?: string; children?: React.ReactNode }) => (
  <svg
    viewBox="0 0 16 16"
    width="16"
    height="16"
    overflow="visible"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.25}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d ? <path d={d} /> : children}
  </svg>
)

const ICON = {
  undo: 'M5 4 2.5 6.5 5 9M2.5 6.5H10a3.5 3.5 0 0 1 0 7H7',
  redo: 'M11 4l2.5 2.5L11 9M13.5 6.5H6a3.5 3.5 0 0 0 0 7h3',
  outdent: 'M2.5 3.5h11M7.5 6.5h6M7.5 9.5h6M2.5 12.5h11M4.8 6.2 2.5 8l2.3 1.8',
  indent: 'M2.5 3.5h11M7.5 6.5h6M7.5 9.5h6M2.5 12.5h11M2.5 6.2 4.8 8l-2.3 1.8',
  left: 'M2.5 3.5h11M2.5 6.5h7M2.5 9.5h11M2.5 12.5h7',
  center: 'M2.5 3.5h11M4.5 6.5h7M2.5 9.5h11M4.5 12.5h7',
  right: 'M2.5 3.5h11M6.5 6.5h7M2.5 9.5h11M6.5 12.5h7',
  // the reference's two paths (lines, then the pen), the pen's start an absolute point: as one
  // relative move it landed 3 units right and the pen was cut off
  track: 'M2.5 3.5h3M2.5 6.5h5M2.5 9.5h3M8.5 12.8l.5-2.3 4.3-4.3a1.2 1.2 0 0 1 1.7 1.7l-4.3 4.3z',
}

function Tool({
  label,
  pressed,
  disabled,
  onPress,
  children,
  wide,
  title,
}: {
  label: string
  /** the tooltip, when it says more than the label */
  title?: string
  pressed?: boolean
  disabled?: boolean
  onPress: () => void
  children: React.ReactNode
  wide?: boolean
}) {
  return (
    <button
      className={`rqp-tb-btn${wide ? ' is-wide' : ''}`}
      type="button"
      aria-label={wide ? undefined : label}
      title={title ?? label}
      aria-pressed={pressed}
      disabled={disabled}
      // the selection stays in the page: the command works on the words selected
      onMouseDown={(e) => e.preventDefault()}
      onClick={onPress}
    >
      {children}
    </button>
  )
}

/** Where the toolbar's ⋯ menu opens, in the window's terms (position: fixed). */
export type MoreMenuBox = { left: number; maxHeight: number } & ({ top: number } | { bottom: number })

/** The ⋯ menu's width (clavia.css .rqp-tb-menu) and the gap it keeps from the window's edges. */
const MORE_MENU_W = 260
const MORE_MENU_GAP = 8

/**
 * Where the ⋯ menu opens: under its button, its right edge on the button's, and never past the
 * window. When the pane is narrow or the window small, it moves left to stay whole, and when there
 * is little room below the button it opens above it instead; it scrolls only when neither fits.
 */
export function moreMenuBox(
  button: { top: number; bottom: number; right: number },
  viewW: number,
  viewH: number,
): MoreMenuBox {
  const left = Math.max(MORE_MENU_GAP, Math.min(button.right - MORE_MENU_W, viewW - MORE_MENU_W - MORE_MENU_GAP))
  const below = viewH - button.bottom - 4 - MORE_MENU_GAP
  const above = button.top - 4 - MORE_MENU_GAP
  // the menu is about 300px tall with every item: it opens below when that fits or below has at
  // least as much room as above, else above. Its height is never more than the room on its side,
  // so it never runs past the window; it scrolls inside instead
  if (below >= 300 || below >= above) return { top: button.bottom + 4, left, maxHeight: Math.max(0, below) }
  return { bottom: viewH - button.top + 4, left, maxHeight: Math.max(0, above) }
}

function DocToolbar({
  readOnly,
  editable,
  fmt,
  tracking,
  showChanges,
  clean,
  canResolve,
  onCmd,
  onUndo,
  canUndo,
  canRedo,
  onHighlight,
  onAlign,
  onIndent,
  onShowChanges,
  onTracking,
  onClean,
  onAll,
}: {
  readOnly: boolean
  editable: boolean
  fmt: { bold: boolean; italic: boolean; underline: boolean; strike: boolean; hilite: boolean; align: string }
  tracking: boolean
  showChanges: boolean
  clean: boolean
  canResolve: boolean
  onCmd: (cmd: string) => void
  onUndo: (back: boolean) => void
  canUndo: boolean
  canRedo: boolean
  onHighlight: () => void
  onAlign: (a: 'left' | 'center' | 'right') => void
  onIndent: (by: number) => void
  onShowChanges: () => void
  onTracking: () => void
  onClean: () => void
  onAll: (how: 'accept' | 'reject', who: 'clavia' | 'people') => void
}) {
  // the ⋯ menu, placed under its button and kept inside the window (moreMenuBox). It is drawn on
  // <body>, so no pane around the toolbar can clip it or become the box it is placed against, and
  // it carries .cv-app itself, so it has the page's colours there (LB-583; LB-557 drew it on
  // <body> with no tokens, then in the page's .cv-app, where a nearer .cv-app could be the host)
  const [more, setMore] = useState<MoreMenuBox | null>(null)
  const moreRef = useRef<HTMLDivElement | null>(null)
  const barRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  // the toolbar's height, for what is held under it as the page scrolls (it is two rows when narrow)
  useEffect(() => {
    const bar = barRef.current
    const wrap = bar?.parentElement
    if (!bar || !wrap || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => wrap.style.setProperty('--rqp-tb-h', `${bar.offsetHeight}px`))
    ro.observe(bar)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (!more) return
    const away = (e: Event) => {
      const n = e.target as Node
      if (!moreRef.current?.contains(n) && !menuRef.current?.contains(n)) setMore(null)
    }
    // a scroll inside the toolbar (it can wrap or scroll when narrow) does not move the menu's button
    // away, and a scroll inside the menu (a short window) is the menu's own
    const scrolled = (e: Event) => {
      const n = e.target
      if (!(n instanceof Node && (barRef.current?.contains(n) || menuRef.current?.contains(n)))) setMore(null)
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMore(null)
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    // the page scrolling would leave it behind: it closes instead, and so it does when the window
    // is resized, where its place under the button no longer holds
    const resized = () => setMore(null)
    window.addEventListener('scroll', scrolled, true)
    window.addEventListener('resize', resized)
    return () => {
      document.removeEventListener('mousedown', away)
      document.removeEventListener('keydown', esc)
      window.removeEventListener('scroll', scrolled, true)
      window.removeEventListener('resize', resized)
    }
  }, [more])
  const off = !editable
  const pick = (f: () => void) => () => {
    setMore(null)
    f()
  }
  return (
    <div className="rqp-tb" role="toolbar" aria-label="Document formatting" ref={barRef}>
      {!readOnly && (
        <div className="rqp-tb-edit">
          <Tool label="Undo" disabled={off || !canUndo} onPress={() => onUndo(true)}>
            <Ico d={ICON.undo} />
          </Tool>
          <Tool label="Redo" disabled={off || !canRedo} onPress={() => onUndo(false)}>
            <Ico d={ICON.redo} />
          </Tool>
          <span className="rqp-tb-sep" />
          <Tool label="Bold" pressed={fmt.bold} disabled={off} onPress={() => onCmd('bold')}>
            <span className="rqp-tb-l" style={{ fontWeight: 700 }}>
              B
            </span>
          </Tool>
          <Tool label="Italic" pressed={fmt.italic} disabled={off} onPress={() => onCmd('italic')}>
            <span className="rqp-tb-l" style={{ fontStyle: 'italic' }}>
              I
            </span>
          </Tool>
          <Tool label="Underline" pressed={fmt.underline} disabled={off} onPress={() => onCmd('underline')}>
            <span className="rqp-tb-l" style={{ textDecoration: 'underline' }}>
              U
            </span>
          </Tool>
          <Tool label="Strikethrough" pressed={fmt.strike} disabled={off} onPress={() => onCmd('strikeThrough')}>
            <span className="rqp-tb-l" style={{ textDecoration: 'line-through' }}>
              S
            </span>
          </Tool>
          <Tool label="Highlight" pressed={fmt.hilite} disabled={off} onPress={onHighlight}>
            <span className="rqp-tb-l rqp-tb-hl">ab</span>
          </Tool>
          <span className="rqp-tb-sep" />
          <Tool label="Decrease indent" disabled={off} onPress={() => onIndent(-36)}>
            <Ico d={ICON.outdent} />
          </Tool>
          <Tool label="Increase indent" disabled={off} onPress={() => onIndent(36)}>
            <Ico d={ICON.indent} />
          </Tool>
          <span className="rqp-tb-sep" />
          <Tool label="Align left" pressed={fmt.align === 'left'} disabled={off} onPress={() => onAlign('left')}>
            <Ico d={ICON.left} />
          </Tool>
          <Tool label="Align centre" pressed={fmt.align === 'center'} disabled={off} onPress={() => onAlign('center')}>
            <Ico d={ICON.center} />
          </Tool>
          <Tool label="Align right" pressed={fmt.align === 'right'} disabled={off} onPress={() => onAlign('right')}>
            <Ico d={ICON.right} />
          </Tool>
        </div>
      )}
      <span className="rqp-tb-grow" />
      <div className="rqp-tb-side">
        <Tool label="Show changes" pressed={showChanges} onPress={onShowChanges} wide>
          <Ico>
            <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
            <path d="M5 6h6M5 8.5h6M5 11h3.5" />
          </Ico>
          <span className="rqp-tb-t">Show changes</span>
        </Tool>
        {!readOnly && (
          <Tool label="Track changes" title="Mark your edits as tracked changes; off hides people's tracked edits" pressed={tracking} onPress={onTracking} wide>
            <Ico d={ICON.track} />
            <span className="rqp-tb-t">Track changes</span>
          </Tool>
        )}
        <div className="rqp-tb-more" ref={moreRef}>
          <button
            className="rqp-tb-btn"
            type="button"
            aria-label="More"
            title="More"
            aria-haspopup="menu"
            aria-expanded={!!more}
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setMore((v) => (v ? null : moreMenuBox(r, window.innerWidth, window.innerHeight)))
            }}
          >
            <Ico>
              <circle cx="3.5" cy="8" r=".6" />
              <circle cx="8" cy="8" r=".6" />
              <circle cx="12.5" cy="8" r=".6" />
            </Ico>
          </button>
          {more &&
            createPortal(
              <div className="cv-app rqp-tb-menu" role="menu" style={more} ref={menuRef}>
                {canResolve && (
                  <>
                    <button
                      className="rqp-tb-mi"
                      type="button"
                      role="menuitem"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={pick(() => onAll('accept', 'people'))}
                    >
                      <b>Accept all tracked edits</b>
                      <span>Keep every person's tracked edit. Paragraphs left empty are removed.</span>
                    </button>
                    <button
                      className="rqp-tb-mi"
                      type="button"
                      role="menuitem"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={pick(() => onAll('reject', 'people'))}
                    >
                      <b>Reject all tracked edits</b>
                      <span>Put back the words people changed. Paragraphs left empty are removed.</span>
                    </button>
                    <button
                      className="rqp-tb-mi"
                      type="button"
                      role="menuitem"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={pick(() => onAll('accept', 'clavia'))}
                    >
                      <b>Accept all Clavia changes</b>
                      <span>Keep every edit Clavia made. Paragraphs left empty are removed.</span>
                    </button>
                    <button
                      className="rqp-tb-mi"
                      type="button"
                      role="menuitem"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={pick(() => onAll('reject', 'clavia'))}
                    >
                      <b>Reject all Clavia changes</b>
                      <span>Put back the words Clavia changed. Paragraphs left empty are removed.</span>
                    </button>
                  </>
                )}
                <button className="rqp-tb-mi" type="button" role="menuitem" onMouseDown={(e) => e.preventDefault()} onClick={pick(onClean)}>
                  <b>{clean ? 'Show all markup' : 'Show clean copy'}</b>
                  <span>{clean ? 'Show every insertion and deletion again' : 'Hide the marks and read it as if accepted'}</span>
                </button>
              </div>,
              document.body,
            )}
        </div>
      </div>
    </div>
  )
}

/**
 * The words of a change, short enough for a card. Spaces are folded but never trimmed: an
 * insertion of " alpha" after "hello" must read "hello alpha", not "helloalpha".
 */
const clip = (s: string) => {
  const w = s.replace(/\s+/g, ' ')
  return w.length > 140 ? `${w.slice(0, 139)}…` : w
}

/**
 * A few words either side of a change, from its paragraph, so a card reads as the reference's
 * do ("… pay within <del>30</del><ins>45</ins> days of …"). Read off the page as text.
 */
function around(c: PageChange): { before: string; after: string } {
  const first = c.els[0]
  const last = c.els[c.els.length - 1]
  if (!first?.isConnected || !last?.isConnected) return { before: '', after: '' }
  let block: Node = first
  while (block.parentElement && !block.parentElement.classList.contains('rqp-live')) block = block.parentElement
  const r = document.createRange()
  r.setStart(block, 0)
  r.setEndBefore(first)
  const b = r.toString().replace(/\s+/g, ' ')
  r.setStartAfter(last)
  r.setEnd(block, block.childNodes.length)
  const a = r.toString().replace(/\s+/g, ' ')
  const CTX = 48
  const before = b.length > CTX ? `… ${b.slice(b.indexOf(' ', b.length - CTX) + 1 || b.length - CTX)}` : b
  const cutAt = a.lastIndexOf(' ', CTX)
  const after = a.length > CTX ? `${a.slice(0, cutAt > 0 ? cutAt : CTX)} …` : a
  return { before, after }
}

/**
 * The list of changes, as the reference's change cards: who and when on top, the words with
 * the change marked in them (struck and underlined), and Reject and Accept at the foot of the
 * card that is picked or pointed at (legal only). Only Clavia's changes are listed (the edits
 * the AI chat made), each with its quill, in green; in page order.
 */
function ChangesPanel({
  changes,
  active,
  myId,
  canResolve,
  onPick,
  onResolve,
  onClose,
}: {
  changes: PageChange[]
  active: HTMLElement | null
  myId?: string
  canResolve: boolean
  onPick: (c: PageChange) => void
  onResolve: (c: PageChange, how: 'accept' | 'reject') => void
  onClose: () => void
}) {
  const listRef = useRef<HTMLOListElement | null>(null)
  // the picked change's card is brought into view (picked in the page, say)
  useEffect(() => {
    listRef.current?.querySelector('.rqp-tc.is-active')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [active])
  return (
    <div className="rqp-tc-pane-in">
      <div className="rqp-cp-head rqp-tc-head">
        <span className="rqp-tc-title">Changes</span>
        <span className="rqp-cp-count">{changes.length || ''}</span>
        <button className="rqp-tb-btn rqp-tc-close" type="button" aria-label="Hide the changes" title="Hide the changes" onClick={onClose}>
          <Ico d="M4 4l8 8M12 4l-8 8" />
        </button>
      </div>
      {!changes.length && <p className="rqp-chg-empty">No changes to review.</p>}
      <ol className="rqp-cp-list rqp-tc-list" ref={listRef}>
        {changes.map((c, i) => {
          const isClavia = c.author.kind === 'clavia'
          const who = authorLabel(c.author, myId)
          const when = whenShort(c.author.at)
          const isOn = !!active && c.els.includes(active as PageChange['els'][number])
          const { before, after } = around(c)
          return (
            <li
              key={i}
              className={`rqp-tc${isClavia ? ' is-clavia' : ''}${isOn ? ' is-active' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`${who}: ${c.type === 'ins' ? 'added' : c.type === 'del' ? 'deleted' : 'replaced'} ${clip(c.removed || c.added)}`}
              onClick={() => onPick(c)}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault()
                  onPick(c)
                }
              }}
            >
              <div className="rqp-tc-h">
                <ClaviaQuill tone="paper" size={14} className="rqp-tc-logo" />
                <span className="rqp-tc-who">{who}</span>
                {when && <span className="rqp-tc-when">{when}</span>}
              </div>
              <div className="rqp-tc-body">
                <p className="rqp-tc-text">
                  {before}
                  {c.removed && <del>{clip(c.removed)}</del>}
                  {c.added && <ins>{clip(c.added)}</ins>}
                  {after}
                </p>
              </div>
              {canResolve && (
                <div className="rqp-tc-f">
                  <button
                    className="rqp-tc-rej"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onResolve(c, 'reject')
                    }}
                  >
                    Reject
                  </button>
                  <button
                    className="rqp-tc-acc"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onResolve(c, 'accept')
                    }}
                  >
                    Accept
                  </button>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function LiveStatus({
  status,
  onRetry,
  onTheirs,
  onMine,
}: {
  status: Status
  onRetry: () => void
  onTheirs: () => void
  onMine: () => void
}) {
  if (status.k === 'conflict') {
    const n = status.ids.length
    return (
      <div className="rqp-live-bar is-conflict" role="alert">
        <span>Someone else changed {n === 1 ? 'a paragraph' : `${n} paragraphs`} you were editing. Your words are still on the page.</span>
        <button className="mx-link" type="button" onClick={onTheirs}>
          Use theirs
        </button>
        {!status.gone && (
          <button className="mx-link" type="button" onClick={onMine}>
            Keep mine
          </button>
        )}
      </div>
    )
  }
  if (status.k === 'lost')
    return (
      <div className="rqp-live-bar is-failed" role="alert">
        <span>{status.why}</span>
      </div>
    )
  if (status.k === 'refused')
    return (
      <div className="rqp-live-bar is-failed" role="alert">
        <span>{status.why}</span>
      </div>
    )
  if (status.k === 'failed')
    return (
      <div className="rqp-live-bar is-failed" role="alert">
        <span>Not saved: {status.why}</span>
        <button className="mx-link" type="button" onClick={onRetry}>
          Try again
        </button>
      </div>
    )
  // the saving line is shown in the page's header (onSaveLine), not over the page
  return null
}

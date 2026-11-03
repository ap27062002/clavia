// The latest version of a request's document, edited in place like a word processor (LB-76).
//
// As in the reference (clavia-main and clavia-main12 `renderDoc`, and their `doc-tb` toolbar):
// no Edit button, no Save, no Cancel, no bar over the page. The whole page is one editable
// surface, drawn in the Word file's own look — a paragraph not yet edited is drawn from the
// file's runs (`docxRuns.ts`), so its bold, italics and sizes are on the page, and words typed
// next to them take them on. Enter starts a new paragraph and Backspace joins two. Selecting
// words brings up the reference's small toolbar over them: bold, italic, underline,
// strikethrough, a bulleted list and a link. Images are not edited (asked 2026-11-03: text only).
//
// The words save to the document's live doc a moment after the typing stops: each block whose
// words changed is replaced, a block that was emptied is deleted, and a split block becomes
// several (`planSave`). Every op carries the block's revision and hash as read, so when someone
// else changed the same block first the service refuses it and the reader chooses whose words
// stay. Freezing the words as a version is the version menu's Save as Version.
//
// The markdown is tenant data: `blockToHtml` escapes everything it does not turn into one of a
// handful of tags, so a document cannot put script or markup of its own on the page.
import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import { isConflict, readOutline, useDocApi, useRecordEdit } from '@/data'
import {
  blockToHtml,
  elementToMd,
  idsWritten,
  planSave,
  readFullDoc,
  esc,
  blockToHtmlSized,
  likeness,
  mainSize,
  runsToHtml,
  sameWords,
  type BaseBlock,
  type MiniNode,
  type PageEl,
} from '@/data/liveDocMd'
import { failureMessage } from '@/data/callable'
import { toast } from 'sonner'
import { readDocxParas, type DocxPara } from '@/clavia/intake/docxRuns'

/** How long the typing has to stop before the words are saved. */
const SAVE_AFTER_MS = 1200

export interface LiveDocHandle {
  /** Saves what is typed and not saved yet; true when nothing is left unsaved. */
  flush: () => Promise<boolean>
  /** The live doc's revision as last read or written: Save as Version skips one it already froze. */
  revision: () => number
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

type Status =
  | { k: 'idle' }
  | { k: 'saving' }
  | { k: 'saved' }
  | { k: 'failed'; why: string }
  /** the words are lost: nothing to try again */
  | { k: 'lost'; why: string }
  | { k: 'conflict'; ids: string[] }

const pageEls = (root: HTMLElement): HTMLElement[] =>
  Array.from(root.childNodes).flatMap((n) => {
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
 * The page's markup, in the Word file's look. Each block is matched, in order, to a line of the
 * file (Word keeps lines inside one paragraph; the live doc keeps each as a block):
 * - a block already saved with sizes is drawn from its own markdown;
 * - a block with the same words as a line is drawn from that line's runs;
 * - a block edited since (its words mostly the line's) is drawn from its markdown, in that
 *   line's size, so "Empxdty" still looks like the bold line "Empty" it was;
 * - anything else is drawn from its markdown.
 */
function drawPage(blocks: { id: string; md: string }[], kinds: Map<string, { type: string; text: string; level?: number }>, paras: DocxPara[]): string {
  const lines = paras.flatMap((p) => p.lines)
  let at = 0
  return blocks
    .map((b) => {
      const k = kinds.get(b.id)
      const typed = !!k && (k.type === 'paragraph' || k.type === 'heading') && !!k.text.trim()
      if (!typed || /font-size:/i.test(b.md)) return blockToHtml(b.id, b.md)
      // links, code and underline live only in the doc's markdown: keep them, in the file's size
      const ownMarks = /\]\(|`|<u>|~~/.test(b.md)
      let best = -1
      let score = 0
      for (let i = at; i < Math.min(lines.length, at + 12); i++) {
        const s = sameWords(lines[i].text, k.text) ? 1 : likeness(lines[i].text, k.text)
        if (s > score) {
          score = s
          best = i
        }
        if (s === 1) break
      }
      if (best < 0 || score < 0.5) return blockToHtml(b.id, b.md)
      at = best + 1
      const id = esc(b.id)
      if (score === 1 && !ownMarks) {
        const tag = k.type === 'heading' ? `h${Math.min((k.level ?? 1) + 1, 6)}` : 'p'
        return `<${tag} data-id="${id}">${runsToHtml(lines[best].runs)}</${tag}>`
      }
      return blockToHtmlSized(b.id, b.md, mainSize(lines[best].runs))
    })
    .join('')
}

export default function LiveDocEditor({
  artifactId,
  documentId,
  docxUrl,
  pageRef,
  handle,
  onActivity,
}: {
  artifactId: string
  /** the legal_document row: who last edited it, and its Activity line, are recorded on it */
  documentId: string
  /** the newest version's Word file, whose look the page is drawn in */
  docxUrl?: string
  /** the page element, so a comment can be anchored to selected words as on any version */
  pageRef?: Ref<HTMLDivElement>
  handle?: Ref<LiveDocHandle>
  /** an edit was recorded: the Activity tab is read again */
  onActivity?: () => void
}) {
  const { callDoc } = useDocApi()
  const { recordEdit } = useRecordEdit()
  const activity = useRef(onActivity)
  activity.current = onActivity
  // after a save that wrote words: Activity and the last editor; once the document is gone, the words are lost
  const onRecorded = useRef<(why: string) => void>(() => undefined)
  const [load, setLoad] = useState<{ k: 'loading' } | { k: 'ready' } | { k: 'failed'; why: string }>({ k: 'loading' })
  const [status, setStatus] = useState<Status>({ k: 'idle' })
  const [epoch, setEpoch] = useState(0)

  const root = useRef<HTMLDivElement | null>(null)
  const html = useRef('')
  const base = useRef<BaseBlock[]>([])
  const revision = useRef(0)
  // blocks in a clash: left out of every save until the reader picks whose words stay
  const held = useRef<Set<string>>(new Set())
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

  const reload = useCallback(async () => {
    setLoad({ k: 'loading' })
    try {
      const [full, outlineBody, paras] = await Promise.all([
        callDoc({ method: 'GET', path: `/api/doc/${artifactId}` }),
        callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }),
        // the file's look is a nicety: a file that cannot be read leaves the doc's own markdown
        docx.current ? readDocxParas(docx.current).catch(() => [] as DocxPara[]) : Promise.resolve([] as DocxPara[]),
      ])
      const blocks = readFullDoc(full)
      const outline = readOutline(outlineBody)
      if (!blocks || !outline) throw new Error('The document service answered something that is not a document.')
      const hashes = new Map(outline.blocks.map((b) => [b.id, b.hash]))
      revision.current = outline.revision
      const kinds = new Map(outline.blocks.map((b) => [b.id, { type: b.type, text: b.text, level: b.level }]))
      html.current = blocks.length ? drawPage(blocks, kinds, paras) : '<p><br></p>'
      // the md each block reads back as is taken from the page once it is drawn (below)
      base.current = blocks.map((b) => ({ id: b.id, hash: hashes.get(b.id) ?? '', md: '' }))
      held.current = new Set()
      dirty.current = false
      stale.current = false
      setEpoch((n) => n + 1)
      setLoad({ k: 'ready' })
    } catch (failure) {
      setLoad({ k: 'failed', why: failureMessage(failure, 'The document could not be read.') })
    }
  }, [artifactId, callDoc])

  useEffect(() => {
    setStatus({ k: 'idle' })
    void reload()
  }, [reload])

  // Draw the page from the doc, then read back what each block says, so an untouched block never
  // looks changed however its markdown was first written.
  useEffect(() => {
    const el = root.current
    if (!el || load.k !== 'ready') return
    el.innerHTML = html.current
    const { page } = readPage(el)
    const mdOf = new Map(page.flatMap((p) => (p.id ? [[p.id, p.md] as const] : [])))
    base.current = base.current.map((b) => ({ ...b, md: mdOf.get(b.id) ?? b.md }))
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
    const { els, page } = readPage(el)
    const plan = planSave(revision.current, base.current, page)
    // a block in a clash waits for the reader's choice
    const keep = plan.body.ops.map((op) => !('target' in op) || !held.current.has(op.target.ids[0]))
    const ops = plan.body.ops.filter((_, i) => keep[i])
    const sent = plan.sent.filter((_, i) => keep[i])
    if (!ops.length) {
      setStatus(held.current.size ? { k: 'conflict', ids: [...held.current] } : { k: 'saved' })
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
        let realign = false
        sent.forEach((s, i) => {
          const r = results[i] ?? {}
          if (r.ok !== true) {
            const reason = typeof r.refused === 'string' ? r.refused : 'no_answer'
            // a paragraph someone else changed or removed first is a clash for the reader to settle
            if (s.id && (isConflict(reason) || /not.?found|missing|gone/i.test(reason))) clashes.push(s.id)
            else refusals.push(reason)
            return
          }
          // what was written is now the block's own words: new ids onto the page, new markdown into base
          base.current = base.current.filter((b) => b.id !== s.id)
          if (!s.els.length) return
          const ids = idsWritten(r, s.id)
          ids.forEach((id) => written.add(id))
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
        if (written.size) {
          recordEdit({ documentId, revision: revision.current }).then(
            () => activity.current?.(),
            (failure) => {
              const gone = lostReason(failureMessage(failure, ''))
              if (gone) onRecorded.current(gone)
            },
          )
        }
        try {
          await readHashes(written)
        } catch {
          // the words are written; their guards are read again before the next save
          stale.current = true
        }
        if (realign) {
          dirty.current = true
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => void saveNow.current(), 300)
        }
        clashes.forEach((id) => held.current.add(id))
        if (held.current.size) {
          setStatus({ k: 'conflict', ids: [...held.current] })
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
  }, [artifactId, callDoc, documentId, readHashes, recordEdit, setLost])

  const flush = useCallback(async () => {
    window.clearTimeout(timer.current)
    return save()
  }, [save])

  useImperativeHandle(handle, () => ({ flush, revision: () => revision.current }), [flush])

  // leaving with words unsaved: send them, and ask the browser to wait. Set up once: the
  // latest `save` is read from a ref, so a re-render never runs this cleanup mid-typing.
  saveNow.current = save
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => {
      window.removeEventListener('beforeunload', warn)
      window.clearTimeout(timer.current)
      if (dirty.current)
        void saveNow.current().then((ok) => {
          // the page is gone: the only place left to say the last words did not save
          if (!ok) toast.error('Your last edits to the document were not saved', { duration: 12000 })
        })
    }
  }, [])

  const changed = () => {
    dirty.current = true
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => void save(), SAVE_AFTER_MS)
    setStatus((s) => (s.k === 'conflict' ? s : { k: 'idle' }))
  }

  /** "Use theirs": what this reader typed in the clashing blocks goes, and the doc is drawn as it is. */
  const takeTheirs = async () => {
    // what was typed outside the clashing blocks is saved first; only the clashing words go.
    // If that save failed, nothing is redrawn: those words stay, with the failure showing.
    await flush()
    if (dirty.current) return
    held.current = new Set()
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
    dirty.current = true
    void flush()
  }

  return (
    <div className="rqp-live-wrap">
      {load.k === 'failed' ? (
        <div className="rqp-live-bar is-failed" role="alert">
          <span>The document could not be opened for editing: {load.why}</span>
          <button className="mx-link" type="button" onClick={() => void reload()}>
            Try again
          </button>
        </div>
      ) : (
        <LiveStatus status={status} loading={load.k === 'loading'} onRetry={() => void flush()} onTheirs={() => void takeTheirs()} onMine={() => void keepMine()} />
      )}
      <div
        className="doc-page rqp-page rqp-live"
        ref={setRoot}
        contentEditable={load.k === 'ready'}
        suppressContentEditableWarning
        spellCheck
        role="textbox"
        aria-multiline="true"
        aria-label="Document"
        hidden={load.k !== 'ready'}
        onInput={(e) => {
          // an input method still composing a character: wait for it
          if (!(e.nativeEvent as InputEvent).isComposing) changed()
        }}
        onCompositionEnd={changed}
        onPaste={(e) => {
          // pasted words take the formatting where they land; pasted markup from elsewhere does not come in
          e.preventDefault()
          document.execCommand('insertText', false, e.clipboardData.getData('text/plain'))
        }}
      />
      {load.k === 'ready' && <SelectionToolbar root={root} onChange={changed} />}
    </div>
  )
}

const FORMATS = [
  { cmd: 'bold', label: 'Bold', key: 'B', style: { fontWeight: 700 } },
  { cmd: 'italic', label: 'Italic', key: 'I', style: { fontStyle: 'italic' } },
  { cmd: 'underline', label: 'Underline', key: 'U', style: { textDecoration: 'underline' } },
  { cmd: 'strikeThrough', label: 'Strikethrough', key: 'S', style: { textDecoration: 'line-through' } },
] as const

/**
 * The reference's `doc-tb`: a small bar over the words while some are selected — bold, italic,
 * underline, strikethrough, a bulleted list and a link. Nothing sits over the page otherwise.
 */
function SelectionToolbar({ root, onChange }: { root: React.RefObject<HTMLDivElement | null>; onChange: () => void }) {
  const [at, setAt] = useState<{ top: number; left: number } | null>(null)
  const [on, setOn] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const place = () => {
      const s = window.getSelection()
      const page = root.current
      if (!s || s.isCollapsed || !s.rangeCount || !page || !page.contains(s.anchorNode) || !page.contains(s.focusNode)) return setAt(null)
      const rect = s.getRangeAt(0).getBoundingClientRect()
      if (!rect.width && !rect.height) return setAt(null)
      // under the words: the comment chip takes the space above a selection
      const w = 232
      const below = rect.bottom + 10
      setAt({
        top: below + 40 < window.innerHeight ? below : Math.max(8, rect.top - 92),
        left: Math.max(8, Math.min(rect.left + rect.width / 2 - w / 2, window.innerWidth - w - 8)),
      })
      const next: Record<string, boolean> = {}
      for (const c of [...FORMATS.map((f) => f.cmd), 'insertUnorderedList']) {
        try {
          next[c] = document.queryCommandState(c)
        } catch {
          next[c] = false
        }
      }
      setOn(next)
    }
    const hide = () => setAt(null)
    document.addEventListener('selectionchange', place)
    window.addEventListener('scroll', hide, true)
    return () => {
      document.removeEventListener('selectionchange', place)
      window.removeEventListener('scroll', hide, true)
    }
  }, [root])

  if (!at) return null
  const run = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value)
    onChange()
    setOn((o) => ({ ...o, [cmd]: !o[cmd] }))
  }
  // keep the page's selection when a button is pressed
  const hold = (e: React.MouseEvent) => e.preventDefault()

  return (
    <div className="doc-tb rqp-live-tb" role="toolbar" aria-label="Formatting" style={{ top: at.top, left: at.left }} onMouseDown={hold}>
      {FORMATS.map((f) => (
        <button
          key={f.cmd}
          type="button"
          className="doc-tb-b"
          title={`${f.label} (${navigator.platform.includes('Mac') ? '⌘' : 'Ctrl+'}${f.key})`}
          aria-label={f.label}
          aria-pressed={!!on[f.cmd]}
          onClick={() => run(f.cmd)}
        >
          <span style={f.style}>{f.key}</span>
        </button>
      ))}
      <span className="doc-tb-sep" />
      <button type="button" className="doc-tb-b" aria-label="Bulleted list" title="Bulleted list" aria-pressed={!!on.insertUnorderedList} onClick={() => run('insertUnorderedList')}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="1" fill="currentColor" /><circle cx="4.5" cy="12" r="1" fill="currentColor" /><circle cx="4.5" cy="18" r="1" fill="currentColor" /></svg>
      </button>
      <button
        type="button"
        className="doc-tb-b"
        aria-label="Link"
        title="Link"
        onClick={() => {
          const url = window.prompt('Link to')
          if (url && /^(https?:|mailto:)/i.test(url.trim())) run('createLink', url.trim())
        }}
      >
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
      </button>
    </div>
  )
}

function LiveStatus({
  status,
  loading,
  onRetry,
  onTheirs,
  onMine,
}: {
  status: Status
  loading: boolean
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
        <button className="mx-link" type="button" onClick={onMine}>
          Keep mine
        </button>
      </div>
    )
  }
  if (status.k === 'lost')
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
  // nothing over the page while it is at rest: only the moment of saving is said, quietly
  const line = loading ? 'Opening the document…' : status.k === 'saving' ? 'Saving…' : status.k === 'saved' ? 'Saved' : ''
  return (
    <div className="rqp-live-saved" aria-live="polite">
      {line}
    </div>
  )
}

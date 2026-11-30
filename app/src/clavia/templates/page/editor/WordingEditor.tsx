// Area C — the wording in the middle of the template page: the title and each heading and paragraph, typed into
// where it is read (feat.template-page.scope.wording, legal-template.update), the placeholders in the template's
// style, the field list a bracket opens (legal-template-field.add), a placeholder's box (rename, Delete Placeholder),
// and the strip above the sheet (the tip, or a chosen field's places, k of N).
//
// It draws `shown` (the draft, or the older version area B put on show), never `t.blocks`, and writes the words
// selected for area D's Comment (`setSelection`). Who may type is `can('update')`: never in Word mode, never read only.
// Track changes (legal-template.update.r.tracked-changes-in-the-clavia-editor): the toggle in the editor's toolbar, for
// who may change the draft in Clavia mode (`can('suggestion-create')`); while on, a paragraph's typing is kept apart as
// a waiting suggestion (area D's createSuggestion, drawn by SuggestionMarks) and the draft stays as it was.
// Which other Word features the editor has the book does not list (legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features).
// LB-1550: a template the server read draws its draft's wording from the template's doc (api/editorDoc.ts), read here
// when the page opens and again when the doc changes; while it is read, or when it cannot be, the page says so and
// never draws the in-memory stand-in's words. Who may type is the server's rights (pageRead.ts rightsSay).
import './editor.css'
import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { useTemplateStore } from '@/clavia/data/templateStore'
import EmptyState from '@/clavia/shared/EmptyState'
import { RingWords } from '@/clavia/shared/Ring'
import { drawPlaceholder, textOf, type TemplateBlock } from '@/clavia/data/templates'
import { addField, fieldKeyFor, insertBlockAfter, renameTemplate, updateBlock } from '@/clavia/templates/api/editor'
import { clashSaid, FIXED_PART, fixedBlock, isClash, noteTyping, rereadWording, useServerDrafts, useTemplateDocCalls } from '@/clavia/templates/api/editorDoc'
import { TemplateError } from '@/clavia/templates/api/_shared'
import { createSuggestion, trackedChange } from '@/clavia/templates/api/review'
import { usePage } from '@/clavia/templates/page/context'
import { SAVE_AFTER_MS, flushAll, hideHint, hintHidden, savers, useEditorUi } from '@/clavia/templates/page/editor/editorUi'
import { say } from '@/clavia/templates/page/editor/notify'
import { RenameBox } from '@/clavia/templates/page/editor/renameEntries'
import { EDITABLE, closedBracket, countOf, fieldNamed, listRows, makeChip, marksOf, openBracket, paint, read, type ListRow } from '@/clavia/templates/page/placeholders/chips'
import PlaceholderBox, { type BoxAt } from '@/clavia/templates/page/placeholders/PlaceholderBox'

type Placed = { key: string; name: string; made: boolean }
type Commit = (text: string, placed?: Placed) => void

/** Puts a placeholder where `node[start, end)` was, and the caret just after it. */
function insertChip(node: Text, start: number, end: number, key: string, label: string) {
  const rest = node.splitText(start)
  rest.data = rest.data.slice(end - start)
  const c = makeChip(key)
  c.textContent = label
  c.classList.add('is-hit')
  rest.before(c)
  const r = document.createRange()
  r.setStart(rest, 0)
  r.collapse(true)
  const sel = getSelection()
  sel?.removeAllRanges()
  sel?.addRange(r)
}

/** Puts the caret at a place in a paragraph's stored text, a placeholder counting as its `{{key}}` (read()). */
function caretAt(el: HTMLElement, offset: number) {
  let left = offset
  const r = document.createRange()
  r.setStart(el, 0)
  for (const n of el.childNodes) {
    const chip = n.nodeType !== 3 && (n as HTMLElement).classList?.contains('mx-chip')
    const len = chip ? `{{${(n as HTMLElement).dataset.key}}}`.length : (n.textContent ?? '').length
    if (n.nodeType === 3 && left <= len) {
      r.setStart(n, left)
      break
    }
    r.setStartAfter(n)
    if (left < len) break
    left -= len
  }
  r.collapse(true)
  const sel = getSelection()
  sel?.removeAllRanges()
  sel?.addRange(r)
}

/** The text node the caret is in, inside one paragraph of the sheet, and the words before the caret. */
function caretText(within: HTMLElement | null) {
  const sel = getSelection()
  if (!sel?.rangeCount || !sel.isCollapsed) return null
  const node = sel.anchorNode
  if (!node || node.nodeType !== 3 || !within?.contains(node)) return null
  const host = node.parentElement?.closest<HTMLElement>(EDITABLE)
  if (!host) return null
  return { node: node as Text, offset: sel.anchorOffset, before: (node as Text).data.slice(0, sel.anchorOffset), host }
}

interface BlockProps {
  b: TemplateBlock
  index: number
  rkey: string
  editable: boolean
  /** Track changes is on: what is typed is kept apart as a suggestion, and the paragraph shows the draft again */
  tracking: boolean
  label: (key: string) => string
  resolve: (name: string) => Placed
  save: (b: TemplateBlock, text: string, placed?: Placed) => Promise<void>
  commits: Map<number, Commit>
  onEnter: (b: TemplateBlock) => void
  onKey: (e: React.KeyboardEvent) => boolean
  onCheck: () => void
  onCaret: (r: Range) => void
  /** words typed in it and not yet sent (on), or sent (off): a read of the doc meanwhile keeps them */
  typing: (b: TemplateBlock, on: boolean) => void
  /** why it cannot be typed into, when it is drawn as it is */
  note?: string
}

/** One heading or paragraph, typed into where it is read. React does not own its children: the typing does. */
function Block({ b, index, rkey, editable, tracking, label, resolve, save, commits, onEnter, onKey, onCheck, onCaret, typing, note }: BlockProps) {
  const ref = useRef<HTMLElement>(null)
  const isH = 'h' in b
  const shown = useRef<string | null>(null)
  const pending = useRef<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [, redraw] = useReducer((x: number) => x + 1, 0)
  const latest = useRef({ b, save, tracking, label, typing })
  latest.current = { b, save, tracking, label, typing }

  const revert = useCallback((e: unknown) => {
    if (isClash(e) && pending.current != null) {
      // someone else changed this paragraph first: words still waiting here were typed on the old words too, so they
      // are let go (said back, never sent over theirs) and the paragraph shows their words; the refused save's own
      // words are said back with them (LB-1557)
      clearTimeout(timer.current)
      const lost = pending.current
      pending.current = null
      shown.current = null
      say(new TemplateError('failed', clashSaid(e.typed, lost)))
      latest.current.typing(latest.current.b, false)
      redraw()
      return
    }
    say(e)
    // newer typing waiting to be saved stays as typed (a send sets pending to null before it goes, so anything here
    // was typed after the refused words); only with none does the paragraph show the saved words again
    if (pending.current != null) return
    shown.current = null
    redraw()
  }, [])

  /* legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was: with Track changes on, the
     paragraph shows the draft again at once, the deleted words struck through and the typed ones in the margin
     (SuggestionMarks), so the next typing is measured against the draft, never against a change still waiting */
  const backToDraft = useCallback((text: string) => {
    const el = ref.current
    const { b: now, label: name } = latest.current
    const was = textOf(now)
    if (!el) return
    const focused = el.contains(getSelection()?.anchorNode ?? null)
    paint(el, was)
    for (const c of el.querySelectorAll<HTMLElement>('.mx-chip')) c.textContent = name(c.dataset.key!)
    shown.current = was
    const ch = trackedChange(now.id ?? '', was, text)
    if (focused) caretAt(el, ch ? (ch.at ?? 0) + (ch.delete?.length ?? 0) : was.length)
  }, [])

  /* legal-template.update.r.typing-saves-a-moment-after-it-stops */
  const flush = useCallback(async () => {
    clearTimeout(timer.current)
    const text = pending.current
    if (text == null) return
    pending.current = null
    const { b: now, save: send, tracking: kept, typing: typed } = latest.current
    if (kept) backToDraft(text)
    await send(now, text)
      .catch(revert)
      .finally(() => pending.current == null && typed(now, false))
  }, [revert, backToDraft])

  const commit = useCallback<Commit>(
    (text, placed) => {
      clearTimeout(timer.current)
      pending.current = null
      shown.current = text
      const { b: now, save: send, tracking: kept, typing: typed } = latest.current
      if (kept) backToDraft(text)
      typed(now, true)
      void send(now, text, placed)
        .catch(revert)
        .finally(() => pending.current == null && typed(now, false))
    },
    [revert, backToDraft],
  )

  useEffect(() => {
    savers.set(rkey, flush)
    commits.set(index, commit)
    return () => {
      savers.delete(rkey)
      if (commits.get(index) === commit) commits.delete(index)
    }
  }, [rkey, index, flush, commit, commits])
  useEffect(() => () => void flush(), [flush])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    // only repaint when the text changed from outside (a delete, Undo, another person), never under the caret
    if (pending.current == null && shown.current !== textOf(b)) {
      paint(el, textOf(b))
      shown.current = textOf(b)
    }
    for (const c of el.querySelectorAll<HTMLElement>('.mx-chip')) {
      const l = label(c.dataset.key!)
      if (c.textContent !== l) c.textContent = l
    }
  })

  const keep = () => {
    const s = getSelection()
    if (s?.rangeCount && ref.current?.contains(s.anchorNode)) onCaret(s.getRangeAt(0).cloneRange())
  }
  const props = {
    ref: ref as React.RefObject<HTMLHeadingElement & HTMLParagraphElement>,
    className: isH ? 'mx-doc-h' : 'mx-doc-p',
    contentEditable: editable ? ('plaintext-only' as const) : false,
    suppressContentEditableWarning: true,
    spellCheck: false,
    'data-ph': editable ? (isH ? 'Heading' : 'Write here') : undefined,
    'data-block-id': b.id ?? `i${index}`,
    'data-index': index,
    ...(note ? { title: note, 'data-fixed': '' } : {}),
    onInput: () => {
      const el = ref.current!
      // legal-template-field.add.r.a-closing-bracket-makes-the-placeholder
      const at = caretText(el)
      const hit = at && closedBracket(at.before)
      if (at && hit) {
        const placed = resolve(hit.name)
        insertChip(at.node, hit.start, at.offset, placed.key, label(placed.key))
        commit(read(el), placed)
        onCheck()
        return
      }
      const text = read(el)
      shown.current = text
      pending.current = text
      latest.current.typing(latest.current.b, true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => void flush(), SAVE_AFTER_MS)
      onCheck()
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (onKey(e)) return
      // legal-template.update.r.enter-in-the-title-and-in-a-paragraph: Enter starts the next paragraph
      if (e.key !== 'Enter') return
      e.preventDefault()
      // PM: a tracked change is one paragraph's words (kinds-template-suggestion); the book does not say how a new
      // paragraph is tracked, so with Track changes on Enter only saves the typing as a suggestion
      if (latest.current.tracking) return void flush()
      // both writes reach the store at once, in order; the caret moves before the next key
      void flush()
      onEnter(b)
    },
    onKeyUp: (e: React.KeyboardEvent) => {
      keep()
      if (!/^(ArrowUp|ArrowDown|Enter|Tab|Escape)$/.test(e.key)) onCheck()
    },
    onMouseUp: () => {
      keep()
      setTimeout(onCheck, 0)
    },
    onBlur: () => {
      keep()
      void flush()
    },
  }
  return isH ? <h2 {...props} /> : <p {...props} />
}

type Ac = { node: Text; start: number; end: number; query: string; rows: ListRow[]; at: number; host: HTMLElement; index: number }

/** The field list at the cursor (legal-template-field.add.r.the-field-list-opens-on-a-bracket). */
function FieldList({ ac, style, onPick, onHover }: { ac: Ac; style: ReturnType<typeof marksOf>; onPick: (i: number) => void; onHover: (i: number) => void }) {
  const el = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const m = el.current
    if (!m || !ac.node.isConnected) return
    const r = document.createRange()
    r.setStart(ac.node, Math.min(ac.start, ac.node.length))
    r.setEnd(ac.node, Math.min(ac.node.length, ac.start + 1))
    const box = r.getBoundingClientRect()
    m.style.left = `${Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, box.left - 6))}px`
    const below = box.bottom + 6
    m.style.top = `${below + m.offsetHeight > innerHeight - 8 ? Math.max(8, box.top - m.offsetHeight - 6) : below}px`
    m.querySelector('.is-at')?.scrollIntoView({ block: 'nearest' })
  })
  return createPortal(
    <div className="cv-app menu tpl-ac" role="listbox" aria-label="Fields" ref={el}>
      {ac.rows.map((row, i) => (
        <button
          key={'field' in row ? row.field.key : `make:${row.create}`}
          type="button"
          role="option"
          aria-selected={i === ac.at}
          className={`menu-item tpl-ac-it${i === ac.at ? ' is-at' : ''}${'create' in row ? ' is-make' : ''}`}
          onMouseDown={(e) => e.preventDefault()}
          onMouseMove={() => i !== ac.at && onHover(i)}
          onClick={() => onPick(i)}
        >
          {'create' in row ? (
            <>
              <span className="tpl-ac-ic">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M8 3.5v9M3.5 8h9" />
                </svg>
              </span>
              <span className="menu-label">
                Create <b>“{row.create}”</b>
              </span>
            </>
          ) : (
            <>
              <span className="mx-fi-ic tpl-ac-ic">
                <span>{style.open}</span>
                <span>{style.close}</span>
              </span>
              <span className="menu-label">{row.field.name}</span>
            </>
          )}
        </button>
      ))}
    </div>,
    document.body,
  )
}

const X = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
)

/** The strip above the sheet: the tip (feat.template-page.scope.placeholders), or the chosen field's places (legal-template-field.r.a-selected-field-lights-every-place). */
function HintStrip({ editable }: { editable: boolean }) {
  const { shown, lit, setLit, viewer } = usePage()
  const at = useEditorUi((s) => s.at)
  const setAt = useEditorUi((s) => s.setAt)
  const [off, setOff] = useState(() => hintHidden(viewer.person?.id))
  const marks = marksOf(shown.placeholderStyle)
  const f = lit ? shown.fields.find((x) => x.key === lit) : undefined
  if (f) {
    const n = countOf(shown.blocks, f.key)
    const step = (d: number) => n && setAt((at + d + n) % n)
    return (
      <div className="mx-doc-hint is-nav" aria-live="polite">
        <span className="mx-hint-chip">{drawPlaceholder(shown.placeholderStyle, f.name)}</span>
        <span>{n === 0 ? 'is not in the document yet' : n === 1 ? 'is used once' : `is used in ${n} places`}</span>
        <span className="mx-nav-r">
          {n > 1 && <span className="mx-nav-n">{`${Math.min(at, n - 1) + 1} of ${n}`}</span>}
          {n > 1 && (
            <button className="pbv-icon mx-nav-btn" type="button" aria-label="Previous Place" title="Previous Place" onClick={() => step(-1)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10l4-4 4 4" />
              </svg>
            </button>
          )}
          {n > 1 && (
            <button className="pbv-icon mx-nav-btn" type="button" aria-label="Next Place" title="Next Place" onClick={() => step(1)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          )}
          <button className="pbv-icon mx-nav-btn" type="button" aria-label="Done" title="Done (Esc)" onClick={() => setLit(null)}>
            {X}
          </button>
        </span>
      </div>
    )
  }
  if (!editable || off) return null
  return (
    <div className="mx-doc-hint">
      Type <span className="mx-hint-chip">{`${marks.open}Field name${marks.close}`}</span> anywhere to add a placeholder.
      <button
        className="mx-hint-x"
        type="button"
        aria-label="Hide this tip"
        title="Hide Tip"
        onClick={() => {
          hideHint(viewer.person?.id)
          setOff(true)
        }}
      >
        {X}
      </button>
    </div>
  )
}

const TRACK_IC = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12.5h3.5L13 6l-3.5-3.5L3 9v3.5z" />
    <path d="M8.5 3.5l3.5 3.5" />
  </svg>
)

/**
 * The editor's toolbar: Track changes, a toggle, pressed while on (legal-template.update.r.tracked-changes-in-the-clavia-editor).
 * Shown only to who may change the draft in Clavia mode: never to a Commenter, never read only, never in Word mode,
 * where Track changes is Word's own (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia).
 */
export function EditorTools() {
  const { t, can } = usePage()
  const tracking = useEditorUi((s) => s.tracking === t.id)
  const setTracking = useEditorUi((s) => s.setTracking)
  if (!can('suggestion-create')) return null
  return (
    <div className="mx-doc-tools" role="toolbar" aria-label="Editor">
      <button
        type="button"
        className={`mx-tool${tracking ? ' is-on' : ''}`}
        aria-pressed={tracking}
        title={tracking ? 'Track changes is on: what you type waits as a suggestion' : 'Track changes'}
        onClick={() => {
          // what was typed before the switch saves as it was typed (on: into the draft; off: as a suggestion)
          void flushAll().then(() => setTracking(tracking ? null : t.id))
        }}
      >
        {TRACK_IC}
        <span>Track changes</span>
      </button>
    </div>
  )
}

/** A server draft's wording, read from its doc: null while there is nothing to wait for (a store-only template, a published-only viewer, an older version on show). */
function useDraftWording(id: string, onServer: boolean, older: boolean) {
  useTemplateDocCalls()
  const server = useServerDrafts((s) => (onServer ? s.byId[id] : undefined))
  const wording = useServerDrafts((s) => s.wording[id])
  const reads = !!server?.seeDraft && !older
  const artifactId = server?.artifactId
  // read on opening, shown as loading until it lands: never what an earlier visit read, painted as ready
  useEffect(() => {
    if (reads && artifactId) void rereadWording(id).catch(() => undefined)
  }, [id, reads, artifactId])
  if (!onServer || older) return null
  // the Read answer has not been remembered yet
  if (!server) return { kind: 'loading' as const }
  if (!reads) return null
  if (!artifactId) return { kind: 'none' as const }
  return wording ?? { kind: 'loading' as const }
}

export default function WordingEditor() {
  const { t, shown, can, lit, setLit, caret, sheet, viewing, selection, setSelection } = usePage()
  const draft = useDraftWording(t.id, !!t.serverKey, !!viewing)
  const docScroll = useRef<HTMLDivElement>(null)
  const editable = can('update')
  // legal-template.update.r.tracked-changes-in-the-clavia-editor: only who may suggest, and only while they may
  const trackOn = useEditorUi((s) => s.tracking === t.id)
  const tracking = trackOn && can('suggestion-create')
  const mayAdd = can('field-add')
  // the title takes typing only where the wording does; Name ▾ → Rename works in Word mode too (legal-template.update.r.renaming-in-word-mode)
  const titleEditable = can('rename') && editable
  const style = shown.placeholderStyle
  const at = useEditorUi((s) => s.at)
  const setAt = useEditorUi((s) => s.setAt)
  const commits = useRef(new Map<number, Commit>()).current
  const [ac, setAc] = useState<Ac | null>(null)
  const acRef = useRef<Ac | null>(null)
  acRef.current = ac
  const dismissed = useRef<{ node: Node; start: number } | null>(null)
  const [box, setBox] = useState<BoxAt | null>(null)

  const label = (key: string) => drawPlaceholder(style, shown.fields.find((f) => f.key === key)?.name ?? key)

  /** The field a typed name belongs to: the one already called that, or a new one (legal-template-field.r.one-field-per-name). */
  const resolve = (name: string): Placed => {
    const now = useTemplateStore.getState().templates.find((x) => x.id === t.id) ?? t
    const f = fieldNamed(now.fields, name)
    return f ? { key: f.key, name: f.name, made: false } : { key: fieldKeyFor(now, name), name: name.trim(), made: true }
  }

  /** A paragraph's save, found by its id at the moment it goes (a paragraph added above moves the others down). */
  const save = async (b: TemplateBlock, text: string, placed?: Placed) => {
    const now = useTemplateStore.getState().templates.find((x) => x.id === t.id)
    const index = b.id && now ? now.blocks.findIndex((x) => x.id === b.id) : shown.blocks.indexOf(b)
    if (index < 0) {
      // the paragraph went (read again from the server) while its words waited: say so, with the words
      if (text.trim() && text !== textOf(b)) say(new TemplateError('not-found', `That paragraph is not there any more, so this was not saved: “${text.trim()}”`))
      return
    }
    if (tracking) {
      // legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion: kept apart, the draft as it was; a new
      // placeholder's field comes with the suggestion when it is accepted (r.how-much-is-one-suggestion)
      const blk = now?.blocks[index]
      if (!blk?.id) return
      const change = trackedChange(blk.id, textOf(blk), text)
      if (change) await createSuggestion(t.id, change)
      return
    }
    if (placed?.made) await addField(t.id, { key: placed.key, name: placed.name }, { index, text })
    else await updateBlock(t.id, index, text)
  }

  /* ---------------------------------------------------------------- the field list */
  const closeList = () => setAc(null)
  const check = () => {
    if (!mayAdd) return closeList()
    const c = caretText(sheet.current)
    const m = c && openBracket(c.before)
    if (!c || !m) {
      dismissed.current = null
      return closeList()
    }
    // Escape keeps what was typed and the list stays shut for that bracket (legal-template-field.add.r.escape-keeps-what-was-typed)
    if (dismissed.current?.node === c.node && dismissed.current.start === m.start) return closeList()
    const now = useTemplateStore.getState().templates.find((x) => x.id === t.id) ?? t
    const rows = listRows(now.fields, m.query)
    if (!rows.length) return closeList()
    const index = Number(c.host.dataset.index)
    const prev = acRef.current
    setAc({ node: c.node, start: m.start, end: c.offset, query: m.query, rows, host: c.host, index, at: prev && prev.query === m.query ? Math.min(prev.at, rows.length - 1) : 0 })
  }
  const pick = (i: number) => {
    const a = acRef.current
    const row = a?.rows[i]
    closeList()
    if (!a || !row || !a.node.isConnected) return
    const placed: Placed = 'field' in row ? { key: row.field.key, name: row.field.name, made: false } : resolve(row.create)
    insertChip(a.node, a.start, a.end, placed.key, label(placed.key))
    commits.get(a.index)?.(read(a.host), placed)
  }
  const onKey = (e: React.KeyboardEvent) => {
    const a = acRef.current
    if (!a) return false
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setAc({ ...a, at: (a.at + (e.key === 'ArrowDown' ? 1 : -1) + a.rows.length) % a.rows.length })
      return true
    }
    if (e.key === 'Enter' || e.key === 'Tab') {
      e.preventDefault()
      pick(a.at)
      return true
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      dismissed.current = { node: a.node, start: a.start }
      closeList()
      return true
    }
    return false
  }

  /* ---------------------------------------------------------------- the chosen field and its places */
  useLayoutEffect(() => {
    const el = sheet.current
    if (!el) return
    const all = lit ? [...el.querySelectorAll<HTMLElement>(`.mx-chip[data-key="${lit}"]`)] : []
    for (const c of el.querySelectorAll<HTMLElement>('.mx-chip')) {
      c.classList.toggle('is-lit', c.dataset.key === lit)
      c.classList.toggle('is-cur', false)
    }
    const cur = all[Math.min(at, all.length - 1)]
    cur?.classList.add('is-cur')
    const scroller = docScroll.current
    if (cur && scroller) {
      const r = cur.getBoundingClientRect()
      const b = scroller.getBoundingClientRect()
      if (r.top < b.top + 60 || r.bottom > b.bottom - 40) cur.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
    }
  })
  useEffect(() => setAt(0), [lit, setAt])
  // ↑/↓ walk the places while a field is chosen and nothing is being typed; Escape lets go
  useEffect(() => {
    if (!lit) return
    const keys = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (target?.closest?.('input, textarea, [contenteditable="plaintext-only"], [contenteditable="true"]') && e.key !== 'Escape') return
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        setLit(null)
        return
      }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      const n = sheet.current?.querySelectorAll(`.mx-chip[data-key="${lit}"]`).length ?? 0
      if (!n) return
      e.preventDefault()
      const s = useEditorUi.getState()
      s.setAt((s.at + (e.key === 'ArrowDown' ? 1 : -1) + n) % n)
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [lit, setLit, sheet])

  /* ---------------------------------------------------------------- the words selected, for area D's Comment */
  const selRef = useRef(selection)
  selRef.current = selection
  useEffect(() => {
    const onSel = () => {
      const s = getSelection()
      const el = sheet.current
      if (!s?.rangeCount || !el) return
      const r = s.getRangeAt(0)
      if (!el.contains(r.commonAncestorContainer)) return
      const host = (r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentElement : (r.commonAncestorContainer as HTMLElement))?.closest<HTMLElement>('[data-block-id]')
      let next: typeof selection = null
      if (!s.isCollapsed && host) {
        const head = document.createRange()
        head.setStart(host, 0)
        head.setEnd(r.startContainer, r.startOffset)
        const a = document.createElement('div')
        a.append(head.cloneContents())
        const w = document.createElement('div')
        w.append(r.cloneContents())
        const text = read(w)
        if (text.trim()) next = { blockId: host.dataset.blockId!, text, start: read(a).length }
      }
      const was = selRef.current
      if (was?.blockId === next?.blockId && was?.text === next?.text && was?.start === next?.start) return
      setSelection(next)
    }
    document.addEventListener('selectionchange', onSel)
    return () => document.removeEventListener('selectionchange', onSel)
  }, [sheet, setSelection])

  /* ---------------------------------------------------------------- the title */
  const [title, setTitle] = useState<string | null>(null)
  const atFocus = useRef(t.name)
  const titleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const putBack = () => {
    if (useTemplateStore.getState().templates.find((x) => x.id === t.id)?.name !== atFocus.current) void renameTemplate(t.id, atFocus.current).catch(say)
  }
  const refused = (e: unknown) => {
    // legal-template.update.r.renaming-a-published-template: refused at once, the old name back
    say(e)
    clearTimeout(titleTimer.current)
    putBack()
    setTitle(null)
  }
  const finishTitle = async () => {
    clearTimeout(titleTimer.current)
    const v = title
    setTitle(null)
    if (v == null) return
    if (!v.trim()) return putBack() // legal-template.update.r.a-blank-name-puts-the-old-one-back
    try {
      const kept = await renameTemplate(t.id, v)
      if (kept !== atFocus.current) toast('Renamed')
      atFocus.current = kept
    } catch (e) {
      refused(e)
    }
  }

  const onSheetClick = (e: React.MouseEvent) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>('.mx-chip')
    if (!c) return
    const host = c.closest<HTMLElement>('[data-index]')
    if (!host) return
    const key = c.dataset.key!
    const same = [...host.querySelectorAll<HTMLElement>(`.mx-chip[data-key="${key}"]`)]
    if (lit === key) setAt([...sheet.current!.querySelectorAll(`.mx-chip[data-key="${key}"]`)].indexOf(c))
    setBox({ key, index: Number(host.dataset.index), occurrence: same.indexOf(c), el: c })
  }
  const closeBox = useCallback(() => setBox(null), [])

  // the name takes typing even while the wording is read or cannot be (legal-template.update.r.typing-in-the-title-renames)
  const titleBox = (
    <textarea
      className="mx-doc-title"
      rows={1}
      placeholder="Untitled template"
      aria-label="Template name"
      value={title ?? shown.name}
      readOnly={!titleEditable}
      onFocus={() => (atFocus.current = t.name)}
      onChange={(e) => {
        if (!titleEditable) return
        const v = e.target.value.replace(/\n/g, ' ')
        setTitle(v)
        clearTimeout(titleTimer.current)
        if (v.trim()) titleTimer.current = setTimeout(() => void renameTemplate(t.id, v).catch(refused), SAVE_AFTER_MS)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          // legal-template.update.r.enter-in-the-title-and-in-a-paragraph: Enter moves to the first paragraph
          e.preventDefault()
          if (!titleEditable) return
          // leaving the title saves it (onBlur)
          sheet.current?.querySelector<HTMLElement>(EDITABLE)?.focus()
        } else if (e.key === 'Escape' && title != null) {
          // Escape puts the old name back (legal-template.update.r.typing-in-the-title-renames)
          e.preventDefault()
          e.stopPropagation()
          clearTimeout(titleTimer.current)
          putBack()
          setTitle(null)
          e.currentTarget.blur()
        }
      }}
      onBlur={() => void finishTitle()}
    />
  )

  if (draft && draft.kind !== 'ready')
    return (
      <div className="mx-tpl-doc" ref={docScroll}>
        <article className="mx-doc">
          {titleBox}
          {draft.kind === 'loading' ? (
            <RingWords label="Loading wording…" />
          ) : (
            // never an empty sheet that reads as a template with no words, and never the stand-in's
            <EmptyState
              size="box"
              icon="doc"
              className="mx-tpl-no-wording"
              title={draft.kind === 'none' ? 'The wording is not shown here yet' : "Couldn't load the wording"}
              line={draft.kind === 'none' ? 'This template has no wording document on the server yet.' : draft.why}
              actions={draft.kind === 'failed' ? [{ label: 'Try again', primary: true, onClick: () => void rereadWording(t.id).catch(() => undefined) }] : undefined}
            />
          )}
        </article>
        <RenameBox />
      </div>
    )

  return (
    <div className="mx-tpl-doc" ref={docScroll}>
      <EditorTools />
      <HintStrip editable={mayAdd} />
      <article
        className="mx-doc"
        ref={sheet}
        onMouseDown={(e) => {
          // pressing a placeholder must not drop the caret beside it first
          if ((e.target as HTMLElement).closest('.mx-chip')) e.preventDefault()
        }}
        onClick={onSheetClick}
        onBlur={() =>
          setTimeout(() => {
            if (!sheet.current?.contains(document.activeElement)) closeList()
          }, 0)
        }
      >
        {titleBox}
        <div className="mx-doc-body">
          {shown.blocks
            .map((b, i) => ({ b, i }))
            .filter(({ b }) => editable || textOf(b).trim())
            .map(({ b, i }) => {
              const rkey = `${t.id}:${viewing?.number ?? 'draft'}:${b.id ?? i}`
              return (
                <Block
                  key={rkey}
                  rkey={rkey}
                  b={b}
                  index={i}
                  editable={editable && !fixedBlock(t.id, b.id)}
                  note={fixedBlock(t.id, b.id) ? FIXED_PART : undefined}
                  typing={(blk, on) => blk.id && noteTyping(t.id, blk.id, on)}
                  tracking={tracking}
                  label={label}
                  resolve={resolve}
                  save={save}
                  commits={commits}
                  onEnter={(blk) => {
                    if (!editable) return
                    const now = useTemplateStore.getState().templates.find((x) => x.id === t.id)
                    const index = blk.id && now ? now.blocks.findIndex((x) => x.id === blk.id) : i
                    // the new paragraph is on the page at once (a server draft's under the page's own id), so it takes the caret
                    void insertBlockAfter(t.id, index).catch(say)
                    requestAnimationFrame(() => sheet.current?.querySelector<HTMLElement>(`[data-index="${index + 1}"]`)?.focus())
                  }}
                  onKey={onKey}
                  onCheck={check}
                  onCaret={(r) => (caret.current = r)}
                />
              )
            })}
        </div>
      </article>
      {ac && <FieldList ac={ac} style={marksOf(style)} onPick={pick} onHover={(i) => setAc({ ...ac, at: i })} />}
      {box && <PlaceholderBox at={box} onClose={closeBox} scroller={docScroll.current} />}
      <RenameBox />
    </div>
  )
}

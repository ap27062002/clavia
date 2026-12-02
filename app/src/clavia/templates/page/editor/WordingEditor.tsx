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
// LB-1491, LB-1492: on a server template, Track changes writes the typing into the doc as the signed-in person's
// tracked change (api/trackedDoc.ts), Enter and joining a paragraph too, and every paragraph with a tracked change
// draws it the way Word does: inserted words marked, struck words struck through in place, who and when on pointing
// (legal-template-suggestion.r.shown-as-word-shows-tracked-changes). Accept and Reject stay area D's (SuggestionMarks).
import './editor.css'
import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { useSignedInUser } from '@/data/signedInUser'
import { useQueryClient } from '@tanstack/react-query'
import { TEMPLATE_READS } from '@/data/templateCall'
import { readOnReturn } from '@/clavia/intake/readOnReturn'
import EmptyState from '@/clavia/shared/EmptyState'
import { RingWords } from '@/clavia/shared/Ring'
import { drawPlaceholder, textOf, type TemplateBlock, type TemplateField } from '@/clavia/data/templates'
import { addField, fieldKeyFor, insertBlockAfter, joinTracked, renameTemplate, splitTracked, suggestBlock, updateBlock } from '@/clavia/templates/api/editor'
import { clashSaid, docMdOf, FIXED_PART, fixedBlock, isClash, noteTyping, refreshWording, rereadWording, useServerDrafts, useTemplateDocCalls } from '@/clavia/templates/api/editorDoc'
import { tcSegments, type TcSegment, type Typist } from '@/clavia/templates/api/trackedDoc'
import { TemplateError } from '@/clavia/templates/api/_shared'
import { createSuggestion, trackedChange } from '@/clavia/templates/api/review'
import { usePage } from '@/clavia/templates/page/context'
import { SAVE_AFTER_MS, flushAll, hideHint, hintHidden, savers, useEditorUi } from '@/clavia/templates/page/editor/editorUi'
import { say } from '@/clavia/templates/page/editor/notify'
import { paginate } from '@/clavia/templates/page/editor/paginate'
import { RenameBox } from '@/clavia/templates/page/editor/renameEntries'
import { EDITABLE, closedBracket, countOf, fieldNamed, listRows, makeChip, marksOf, openBracket, paint, pastedParts, read, type ListRow } from '@/clavia/templates/page/placeholders/chips'
import PlaceholderBox, { type BoxAt } from '@/clavia/templates/page/placeholders/PlaceholderBox'
import { whenFull } from '@/clavia/templates/page/review/reviewUi'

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

/** Where the caret is in a paragraph's stored text (read()): struck words not counted, a placeholder as its `{{key}}`. Null with no caret in it. */
function caretOffset(el: HTMLElement): number | null {
  const sel = getSelection()
  if (!sel?.rangeCount || !el.contains(sel.anchorNode)) return null
  const r = document.createRange()
  r.setStart(el, 0)
  r.setEnd(sel.anchorNode!, sel.anchorOffset)
  const box = document.createElement('div')
  box.append(r.cloneContents())
  return read(box).length
}

/** Puts the caret at a place in a paragraph's stored text, inside inserted words too, never inside struck ones. */
function placeCaret(el: HTMLElement, offset: number) {
  let left = offset
  const r = document.createRange()
  r.setStart(el, el.childNodes.length)
  const walk = (n: Node): boolean => {
    for (const c of n.childNodes) {
      if (c.nodeType === 3) {
        const len = (c as Text).length
        if (left <= len) {
          r.setStart(c, left)
          return true
        }
        left -= len
        continue
      }
      const h = c as HTMLElement
      if (h.classList?.contains('mx-tc-del')) continue
      if (h.classList?.contains('mx-chip')) {
        const len = `{{${h.dataset.key}}}`.length
        if (left <= 0) r.setStartBefore(h)
        else if (left - len <= 0) r.setStartAfter(h)
        else {
          left -= len
          continue
        }
        return true
      }
      if (walk(c)) return true
    }
    return false
  }
  walk(el)
  r.collapse(true)
  const sel = getSelection()
  sel?.removeAllRanges()
  sel?.addRange(r)
}

/** Struck words right before (`back`) or after the caret: a Backspace or Delete there acts on the words beyond them. */
function struckBeside(back: boolean): HTMLElement | null {
  const s = getSelection()
  if (!s?.isCollapsed || !s.anchorNode) return null
  const n = s.anchorNode
  const o = s.anchorOffset
  let sib: Node | null
  if (n.nodeType === 3) {
    if (back ? o > 0 : o < (n as Text).length) return null
    sib = back ? n.previousSibling : n.nextSibling
    const up = n.parentElement
    if (!sib && up?.classList.contains('mx-tc-ins')) sib = back ? up.previousSibling : up.nextSibling
  } else sib = (back ? n.childNodes[o - 1] : n.childNodes[o]) ?? null
  return sib instanceof HTMLElement && sib.classList.contains('mx-tc-del') ? sib : null
}

/** The words shown of a paragraph's tracked-change runs (struck ones are not), as read() reads them. */
const shownOf = (segs: TcSegment[]) =>
  segs
    .filter((s) => s.kind !== 'del')
    .map((s) => s.text)
    .join('')

/**
 * A paragraph with tracked changes, drawn the way Word shows them (legal-template-suggestion.r.shown-as-word-shows-tracked-changes):
 * inserted words in an `<ins>`, struck words in a `<del>` that takes no typing, each saying who made it and when.
 */
function paintMarked(el: HTMLElement, segs: TcSegment[], who: (s: TcSegment) => string) {
  el.replaceChildren(
    ...segs.flatMap((s) => {
      const box = document.createElement(s.kind === 'plain' ? 'span' : s.kind)
      paint(box, s.text)
      if (s.kind === 'plain') return [...box.childNodes]
      box.className = `mx-tc mx-tc-${s.kind}`
      if (s.kind === 'del') box.contentEditable = 'false'
      box.title = `${s.kind === 'ins' ? 'Inserted' : 'Deleted'} by ${who(s)}`
      return [box]
    }),
  )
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
  /** the template it is part of (a refusal names the words typed, placeholders drawn in its style) */
  templateId: string
  index: number
  rkey: string
  editable: boolean
  /** a closed bracket makes a placeholder (who may add a field, legal-template-field.add.r.who-may) */
  places: boolean
  /** Track changes is on: what is typed is kept apart as a suggestion, and the paragraph shows the draft again */
  tracking: boolean
  label: (key: string) => string
  resolve: (name: string) => Placed
  /** the template's fields as they are now */
  fieldsOf: () => TemplateField[]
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
  /** a server template's paragraph: its markdown in the doc, whose tracked changes it draws (LB-1491) */
  md?: string
  /** who made a tracked change and when, for pointing at it */
  who: (s: TcSegment) => string
  /** Track changes is on for a server template: Enter and Backspace at the start are tracked too (LB-1491) */
  serverTrack: boolean
  /** Enter with Track changes on, at a place in the stored text */
  onSplit: (b: TemplateBlock, offset: number) => void
  /** Backspace at the start with Track changes on: joined to the paragraph above */
  onJoin: (b: TemplateBlock) => void
}

/** One heading or paragraph, typed into where it is read. React does not own its children: the typing does. */
function Block({ b, templateId, index, rkey, editable, places, tracking, label, resolve, fieldsOf, save, commits, onEnter, onKey, onCheck, onCaret, typing, note, md, who, serverTrack, onSplit, onJoin }: BlockProps) {
  const ref = useRef<HTMLElement>(null)
  const isH = 'h' in b
  const shown = useRef<string | null>(null)
  /** the markdown whose tracked changes are drawn now; undefined when drawn as plain words */
  const painted = useRef<string | undefined>(undefined)
  const pending = useRef<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [, redraw] = useReducer((x: number) => x + 1, 0)
  const latest = useRef({ b, save, tracking, label, typing, templateId, serverTrack })
  latest.current = { b, save, tracking, label, typing, templateId, serverTrack }
  /** typed words wait a moment, then save (legal-template.update.r.typing-saves-a-moment-after-it-stops) */
  const typed = () => {
    const text = read(ref.current!)
    shown.current = text
    pending.current = text
    latest.current.typing(latest.current.b, true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => void flush(), SAVE_AFTER_MS)
  }

  const revert = useCallback((e: unknown) => {
    if (isClash(e) && pending.current != null) {
      // someone else changed this paragraph first: words still waiting here were typed on the old words too, so they
      // are let go (said back, never sent over theirs) and the paragraph shows their words; the refused save's own
      // words are said back with them (LB-1557)
      clearTimeout(timer.current)
      const lost = pending.current
      pending.current = null
      shown.current = null
      say(new TemplateError('failed', clashSaid(e.typed, lost, latest.current.templateId)))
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
    // a paragraph's tracked changes are drawn once the doc's markdown reads as the words on the page (a write still
    // going shows the typed words as they are until it lands)
    const segs = md ? tcSegments(md) : null
    const marked = segs && shownOf(segs) === textOf(b) ? segs : null
    const want = marked ? md : undefined
    // only repaint when the text changed from outside (a delete, Undo, another person), or its marks did, never while
    // words wait to be saved; the caret stays where it was in the words
    if (pending.current == null && (shown.current !== textOf(b) || painted.current !== want)) {
      const caret = shown.current === textOf(b) ? caretOffset(el) : null
      if (marked) paintMarked(el, marked, who)
      else paint(el, textOf(b))
      shown.current = textOf(b)
      painted.current = want
      if (caret != null) placeCaret(el, caret)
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
      const at = places ? caretText(el) : null
      const hit = at && closedBracket(at.before)
      if (at && hit) {
        const placed = resolve(hit.name)
        insertChip(at.node, hit.start, at.offset, placed.key, label(placed.key))
        commit(read(el), placed)
        useEditorUi.getState().setFlash(placed.key)
        onCheck()
        return
      }
      typed()
      onCheck()
    },
    // pasted words come in as plain words in this paragraph; a bracketed name a field already has is placed as that
    // field (pastedParts); nothing is pasted where nothing may be typed (legal-template.update.r.read-only-takes-no-typing)
    onPaste: (e: React.ClipboardEvent) => {
      const el = ref.current!
      e.preventDefault()
      const text = e.clipboardData.getData('text/plain')
      const sel = getSelection()
      if (!text || !sel?.rangeCount) return
      const r = sel.getRangeAt(0)
      if (!el.contains(r.commonAncestorContainer)) return
      const parts = pastedParts(text, places ? fieldsOf() : [])
      r.deleteContents()
      const frag = document.createDocumentFragment()
      for (const part of parts) {
        if (typeof part === 'string') frag.append(part)
        else {
          const c = makeChip(part.key)
          c.textContent = label(part.key)
          frag.append(c)
        }
      }
      const end = frag.lastChild
      r.insertNode(frag)
      if (end?.isConnected) {
        const at = document.createRange()
        at.setStartAfter(end)
        at.collapse(true)
        sel.removeAllRanges()
        sel.addRange(at)
      }
      typed()
      for (const part of parts) if (typeof part !== 'string') useEditorUi.getState().setFlash(part.key)
      onCheck()
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (onKey(e)) return
      if ((e.key === 'Backspace' || e.key === 'Delete') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        // struck words are for accepting or rejecting, never typed away: the key acts on the words beyond them
        const back = e.key === 'Backspace'
        for (let d = struckBeside(back), n = 0; d && n < 50; d = struckBeside(back), n++) {
          const r = document.createRange()
          if (back) r.setStartBefore(d)
          else r.setStartAfter(d)
          r.collapse(true)
          getSelection()?.removeAllRanges()
          getSelection()?.addRange(r)
        }
        // with Track changes on, Backspace at the very start joins the paragraph to the one above, as a tracked change
        if (back && latest.current.serverTrack && index > 0 && getSelection()?.isCollapsed && caretOffset(ref.current!) === 0) {
          e.preventDefault()
          void flush()
          onJoin(b)
        }
        return
      }
      // legal-template.update.r.enter-in-the-title-and-in-a-paragraph: Enter starts the next paragraph
      if (e.key !== 'Enter') return
      e.preventDefault()
      // LB-1491: with Track changes on a server template, Enter is tracked: the words after the caret move to the new
      // paragraph (the contract agreed with the server on LB-1491)
      if (latest.current.serverTrack) {
        const at = caretOffset(ref.current!)
        void flush()
        onSplit(b, at ?? read(ref.current!).length)
        return
      }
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
function FieldList({ ac, style, onPick, onHover, scroller }: { ac: Ac; style: ReturnType<typeof marksOf>; onPick: (i: number) => void; onHover: (i: number) => void; scroller: HTMLElement | null }) {
  const el = useRef<HTMLDivElement>(null)
  // it rides with the bracket while the wording scrolls under it
  const [, moved] = useReducer((x: number) => x + 1, 0)
  useEffect(() => {
    scroller?.addEventListener('scroll', moved, { passive: true })
    return () => scroller?.removeEventListener('scroll', moved)
  }, [scroller])
  useLayoutEffect(() => {
    const m = el.current
    if (!m || !ac.node.isConnected) return
    const r = document.createRange()
    r.setStart(ac.node, Math.min(ac.start, ac.node.length))
    r.setEnd(ac.node, Math.min(ac.node.length, ac.start + 1))
    const box = r.getBoundingClientRect()
    m.style.visibility = box.height ? '' : 'hidden'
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
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)

/** The strip above the sheet: the tip (feat.template-page.scope.placeholders), or the chosen field's places (legal-template-field.r.a-selected-field-lights-every-place). */
function HintStrip({ editable, stuck }: { editable: boolean; stuck: boolean }) {
  const { shown, lit, setLit, viewer } = usePage()
  const at = useEditorUi((s) => s.at)
  const setAt = useEditorUi((s) => s.setAt)
  // hidden for good, for that person (feat.template-page.scope.placeholders): the signed-in person, on a template the
  // server read too (where the page's viewer is no one)
  const me = useSignedInUser().userId ?? viewer.person?.id
  const [offNow, setOff] = useState(false)
  const off = offNow || hintHidden(me)
  const marks = marksOf(shown.placeholderStyle)
  const f = lit ? shown.fields.find((x) => x.key === lit) : undefined
  if (f) {
    const n = countOf(shown.blocks, f.key)
    const step = (d: number) => n && setAt((at + d + n) % n)
    return (
      <div className={`mx-doc-hint is-nav${stuck ? ' is-stuck' : ''}`} aria-live="polite">
        <span className="mx-hint-chip is-field">{drawPlaceholder(shown.placeholderStyle, f.name)}</span>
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
          hideHint(me)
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
  const signedIn = useSignedInUser()
  if (!can('suggestion-create')) return null
  // a server template's tracked change names the signed-in person by their user id (LB-1491): none known, none offered
  if (t.serverKey && !signedIn.userId) return null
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

/** How often an open, visible template page reads its wording again (LB-1597). */
const REFRESH_EVERY_MS = 20_000

/** A server draft's wording, read from its doc: null while there is nothing to wait for (a store-only template, a published-only viewer, an older version on show). */
function useDraftWording(id: string, onServer: boolean, older: boolean) {
  useTemplateDocCalls()
  const queryClient = useQueryClient()
  const server = useServerDrafts((s) => (onServer ? s.byId[id] : undefined))
  const wording = useServerDrafts((s) => s.wording[id])
  const reads = !!server?.seeDraft && !older
  const artifactId = server?.artifactId
  // read on opening, shown as loading until it lands: never what an earlier visit read, painted as ready
  useEffect(() => {
    if (reads && artifactId) void rereadWording(id).catch(() => undefined)
  }, [id, reads, artifactId])
  // LB-1597: a change made elsewhere (another tab, another person) shows here: the wording and the page's reads are
  // read again when the window gets focus or the tab comes back into view, and every REFRESH_EVERY_MS while it is seen
  useEffect(() => {
    if (!reads || !artifactId) return
    let last = 0
    const again = () => {
      // coming back to a tab fires both focus and visibilitychange: one read for the two
      if (Date.now() - last < 1_000) return
      last = Date.now()
      // this page's reads only (Read get, Activity, Versions, comments), not the Templates list behind it
      void queryClient.invalidateQueries({ predicate: (q) => q.queryKey[0] === TEMPLATE_READS && q.queryKey[1] !== 'list' })
      void refreshWording(id).catch(() => undefined)
    }
    const stop = readOnReturn(again)
    const timer = setInterval(() => document.visibilityState === 'visible' && again(), REFRESH_EVERY_MS)
    return () => {
      stop()
      clearInterval(timer)
    }
  }, [id, reads, artifactId, queryClient])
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
  const onServer = !!t.serverKey
  const signedIn = useSignedInUser()
  // a server template's tracked change names the signed-in person: their platform user id, never anyone else's (LB-1491)
  const me: Typist | undefined = onServer && signedIn.userId ? { by: signedIn.userId, ...(signedIn.name ? { name: signedIn.name } : {}) } : undefined
  // legal-template.update.r.tracked-changes-in-the-clavia-editor: only who may suggest, and only while they may
  const trackOn = useEditorUi((s) => s.tracking === t.id)
  const tracking = trackOn && can('suggestion-create') && (!onServer || !!me)
  // the doc's markdown behind each paragraph, read again whenever it changes (its tracked changes are drawn from it)
  const docRev = useServerDrafts((s) => s.docRev[t.id] ?? 0)
  // read during render: `docRev` re-renders the page whenever the doc changes
  void docRev
  const mdOf = (pageId: string | undefined) => (onServer && !viewing ? docMdOf(t.id, pageId) : undefined)
  const suggested = useServerDrafts((s) => s.suggestedFields[t.id])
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
  const rail = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const ready = !draft || draft.kind === 'ready'
  // the wording page by page, as its Word file lays it out (paginate.ts)
  useEffect(() => {
    const el = sheet.current
    if (!ready || !el || !body.current) return
    return paginate(el, body.current, docScroll.current)
  }, [ready, sheet])
  // the strip over the sheet knows when it is pinned to the canvas's top
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const sc = docScroll.current
    if (!sc) return
    const on = () => setStuck(sc.scrollTop > 0)
    sc.addEventListener('scroll', on, { passive: true })
    return () => sc.removeEventListener('scroll', on)
  }, [ready])

  // a field a tracked placeholder suggested is not in `fields` until it is accepted: its name is the one it was added with
  const label = (key: string) => drawPlaceholder(style, shown.fields.find((f) => f.key === key)?.name ?? suggested?.[key] ?? key)
  /** "Matt Rivera · 1 Dec 2026, 10:05" for a tracked change (legal-template-suggestion.r.shown-as-word-shows-tracked-changes) */
  const who = (s: TcSegment) => {
    const a = s.author
    const name = a?.name || (a?.by && a.by === me?.by ? me.name : undefined) || 'Someone'
    const by = a?.kind === 'clavia' ? `${name} via Clavia` : name
    return a?.at ? `${by} · ${whenFull(new Date(Number(a.at)).toISOString())}` : by
  }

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
    if (tracking && onServer) {
      // LB-1491: the typing goes into the doc as the signed-in person's tracked change; a placeholder whose field is new
      // suggests the field with it (Change field-add, suggested)
      if (me) await suggestBlock(t.id, index, text, me, placed)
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
    useEditorUi.getState().setFlash(placed.key)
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
  // the place last brought into view: the wording scrolls to a place only when the chosen field or the place changes
  // (a click on the field or a chip, ↑ ↓; legal-template-field.r.a-selected-field-lights-every-place), never on a
  // re-render, so a person scrolling away from it is not pulled back
  const scrolledTo = useRef<string | null>(null)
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
    // the canvas's right edge: a mark for each place, at its height in the whole wording, the current one in ink
    // (drawn here, as the places are measured; the prototype's paintRail)
    const r = rail.current
    if (r) {
      const tops = scroller && all.length ? all.map((c) => ((c.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop) / Math.max(1, scroller.scrollHeight)) * 100) : []
      const curAt = Math.min(at, tops.length - 1)
      const sig = `${curAt}:${tops.map((x) => x.toFixed(2)).join(',')}`
      if (r.dataset.sig !== sig) {
        r.dataset.sig = sig
        r.replaceChildren(
          ...tops.map((y, i) => {
            const b = document.createElement('button')
            b.type = 'button'
            b.tabIndex = -1
            b.className = `mx-tpl-tick${i === curAt ? ' is-cur' : ''}`
            b.style.top = `${y.toFixed(2)}%`
            b.onclick = () => useEditorUi.getState().setAt(i)
            return b
          }),
        )
      }
    }
    const place = cur ? `${lit}\u0000${Math.min(at, all.length - 1)}` : null
    if (!lit) scrolledTo.current = null
    if (cur && scroller && place !== scrolledTo.current) {
      scrolledTo.current = place
      const r = cur.getBoundingClientRect()
      const b = scroller.getBoundingClientRect()
      if (r.top < b.top + 60 || r.bottom > b.bottom - 40) cur.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
    }
  })
  useEffect(() => setAt(0), [lit, setAt])
  // the marks follow the wording's height as it changes (typing, a resize, pages)
  const [, remeasure] = useReducer((x: number) => x + 1, 0)
  useEffect(() => {
    const el = sheet.current
    if (!lit || !el || typeof ResizeObserver !== 'function') return
    const ro = new ResizeObserver(remeasure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [lit, sheet, ready])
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
      <div className="mx-tpl-canvas">
      <div className="mx-tpl-doc" ref={docScroll}>
        <article className="mx-doc is-paged">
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
      </div>
    )

  return (
    <div className="mx-tpl-canvas">
    <div className="mx-tpl-doc" ref={docScroll}>
      <EditorTools />
      <HintStrip editable={mayAdd} stuck={stuck} />
      <article
        className={`mx-doc is-paged${editable ? '' : ' is-use'}`}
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
        <div className="mx-doc-body" ref={body}>
          {shown.blocks
            .map((b, i) => ({ b, i }))
            // a paragraph whose words are all struck still shows them struck (LB-1491)
            .filter(({ b }) => editable || textOf(b).trim() || !!tcSegments(mdOf(b.id) ?? ''))
            .map(({ b, i }) => {
              const rkey = `${t.id}:${viewing?.number ?? 'draft'}:${b.id ?? i}`
              return (
                <Block
                  key={rkey}
                  rkey={rkey}
                  b={b}
                  templateId={t.id}
                  index={i}
                  editable={editable && !fixedBlock(t.id, b.id)}
                  note={fixedBlock(t.id, b.id) ? FIXED_PART : undefined}
                  typing={(blk, on) => blk.id && noteTyping(t.id, blk.id, on)}
                  // the store-only Track changes keeps a suggestion apart and shows the draft again; a server
                  // template's is written into the doc as tracked changes (LB-1491)
                  tracking={tracking && !onServer}
                  serverTrack={tracking && onServer}
                  md={mdOf(b.id)}
                  who={who}
                  onSplit={(blk, offset) => {
                    if (!me) return
                    const now = useTemplateStore.getState().templates.find((x) => x.id === t.id)
                    const index = blk.id && now ? now.blocks.findIndex((x) => x.id === blk.id) : i
                    if (index < 0) return
                    void splitTracked(t.id, index, offset, me).catch(say)
                    requestAnimationFrame(() => sheet.current?.querySelector<HTMLElement>(`[data-index="${index + 1}"]`)?.focus())
                  }}
                  onJoin={(blk) => {
                    if (!me) return
                    const now = useTemplateStore.getState().templates.find((x) => x.id === t.id)
                    const index = blk.id && now ? now.blocks.findIndex((x) => x.id === blk.id) : -1
                    const above = now?.blocks[index - 1]
                    // only into a paragraph that takes typing (never a list, a table or a picture drawn as it is)
                    if (index < 1 || !above?.id || fixedBlock(t.id, above.id) || fixedBlock(t.id, blk.id)) return
                    const at = textOf(above).length
                    void joinTracked(t.id, index, me).catch(say)
                    requestAnimationFrame(() => {
                      const el = sheet.current?.querySelector<HTMLElement>(`[data-index="${index - 1}"]`)
                      if (!el) return
                      el.focus()
                      placeCaret(el, at)
                    })
                  }}
                  label={label}
                  resolve={resolve}
                  fieldsOf={() => (useTemplateStore.getState().templates.find((x) => x.id === t.id) ?? t).fields}
                  places={mayAdd && !fixedBlock(t.id, b.id)}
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
      {ac && <FieldList ac={ac} style={marksOf(style)} onPick={pick} onHover={(i) => setAc({ ...ac, at: i })} scroller={docScroll.current} />}
      {box && <PlaceholderBox at={box} onClose={closeBox} scroller={docScroll.current} />}
      <RenameBox />
    </div>
      <div className="mx-tpl-rail" aria-hidden="true" ref={rail} />
    </div>
  )
}

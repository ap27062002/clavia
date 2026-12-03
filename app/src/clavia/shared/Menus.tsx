// The prototype's two picker shells, for any screen that changes one value in
// place: a "ways" menu (playbooks.js pbWaysMenu — a short list of choices, the
// current one ticked) and the people menu (modules-work.js mxAssignPicker's
// mx-ap card). Both open under the control that opened them, keep inside the
// window, and close on an outside press, Escape or a pick. They only draw:
// what each choice does stays with the caller.
import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { DialogEscapeOwner } from './ClaviaDialog'
import { onPressInFrame } from '@/lib/menuOutside'
import { RingNote } from './Ring'

/** Which control a menu is open under, as state a button can own. */
export function useMenuAnchor() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return {
    anchor,
    // A SYNTHETIC event, not a mouse one: the same toggle is reached by Enter and Space on
    // a value with `role="button"`, and only `stopPropagation` and `currentTarget` are used,
    // both of which every synthetic event carries.
    toggle: (e: React.SyntheticEvent<HTMLElement>) => {
      e.stopPropagation()
      const el = e.currentTarget
      setAnchor((a) => (a === el ? null : el))
    },
    close: () => setAnchor(null),
  }
}

/**
 * A point to hang a popover off instead of the whole anchor — the caret, in practice (LB-162).
 *
 * The anchor element is still passed and still does everything else it did: it owns
 * `aria-expanded`, and a press inside it is not an outside press. Only WHERE the card is placed
 * comes from here. A caret is zero-width, so `left` serves as both edges.
 */
export interface PopoverPoint {
  left: number
  top: number
  bottom: number
}

/* Place a popover under its anchor (above when there is no room), and close it
   on an outside press or Escape. `alignRight` lines its right edge up with the
   anchor's, as pbWaysMenu does; otherwise its left edge, as mxAssignPicker does.
   `at` puts it under a point inside the anchor rather than under the whole of it. `span` opens it
   exactly as wide as the anchor, edge to edge, as a detail row's list does (modules-work.js span). */
/** How a popover was closed, for the few that save on a click outside but not on Escape. */
export type PopoverClose = 'outside' | 'escape'

function usePopover(anchor: HTMLElement, onClose: (how: PopoverClose) => void, alignRight: boolean, at?: PopoverPoint, span: boolean | number = false) {
  const el = useRef<HTMLDivElement>(null)
  // Read apart so the effect re-runs as the point MOVES. A caret moves on every keystroke, and an
  // object identity in the dependency list would either re-run on every render or never.
  const atLeft = at?.left
  const atTop = at?.top
  const atBottom = at?.bottom

  useLayoutEffect(() => {
    const m = el.current
    if (!m) return
    // The same four numbers either way, so everything below — the flip, the clamp — is shared.
    const a =
      atLeft === undefined || atTop === undefined || atBottom === undefined
        ? anchor.getBoundingClientRect()
        : { left: atLeft, right: atLeft, top: atTop, bottom: atBottom }
    if (span) {
      // Never narrower than a plain menu's own floor (`.menu`'s `min-width`, 210px): a short
      // value's anchor (Status's "Active") is narrower than that, and spanning exactly to it
      // left no room for the tick beside the label, so it overlapped the text (item 6). A wide
      // anchor (Type, Renewal's full-row `rqv-pick`) already clears 210px, so this changes
      // nothing for it.
      m.style.minWidth = '0'
      // a number is the floor instead (a template's Details lists: never under the prototype's 300px)
      m.style.width = `${Math.max(a.right - a.left, typeof span === 'number' ? span : 210)}px`
    }
    const below = innerHeight - a.bottom > m.offsetHeight + 16
    m.style.top = `${below ? a.bottom + 6 : Math.max(12, a.top - m.offsetHeight - 6)}px`
    const left = span ? a.left : alignRight ? a.right - m.offsetWidth : a.left - 4
    m.style.left = `${Math.max(12, Math.min(left, innerWidth - m.offsetWidth - 12))}px`
    m.classList.add('opening')
    anchor.setAttribute('aria-expanded', 'true')
    return () => anchor.setAttribute('aria-expanded', 'false')
  }, [anchor, alignRight, atLeft, atTop, atBottom, span])

  useEffect(() => {
    const out = (e: MouseEvent) => {
      const t = e.target as Node
      if (!el.current?.contains(t) && !anchor.contains(t)) onClose('outside')
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        // a close from inside the card gives the focus back to the control that opened it, not
        // the page body (legal-repository-document.r.the-keys-the-request-does-not-give)
        const inside = !!el.current?.contains(document.activeElement)
        onClose('escape')
        if (inside) anchor.focus()
      }
    }
    // ↓ / ↑ on the button that opened the card go into it: to its first row, or its last
    // (legal-repository-document.r.the-keys-the-request-does-not-give, LB-1404). Only from a button,
    // so a caret in a text box that opened a list keeps its own arrows.
    const into = (e: KeyboardEvent) => {
      if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || e.defaultPrevented || document.activeElement !== anchor || anchor.tagName !== 'BUTTON') return
      const rows = pickable(el.current)
      if (!rows.length) return
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? 0 : rows.length - 1]!.focus()
    }
    addEventListener('mousedown', out, true)
    addEventListener('keydown', esc, true)
    addEventListener('keydown', into)
    // a press in the Word preview's frame never reaches `out` (LB-901)
    const offFrame = onPressInFrame(() => onClose('outside'), (n) => !!el.current?.contains(n))
    return () => {
      removeEventListener('mousedown', out, true)
      removeEventListener('keydown', esc, true)
      removeEventListener('keydown', into)
      offFrame()
    }
  }, [anchor, onClose])

  return el
}

/** The rows of any of these cards that can be picked, in order: what ↑ and ↓ move between. */
const ROWS = '.mx-fpop-opt, .menu-item, .pb-way, .mx-ap-row, .mx-tpk-row, [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"]'
function pickable(card: HTMLElement | null): HTMLElement[] {
  if (!card) return []
  return [...card.querySelectorAll<HTMLElement>(ROWS)].filter((r) => !(r as HTMLButtonElement).disabled && r.getAttribute('aria-disabled') !== 'true')
}

/* ↑ and ↓ move between the rows that can be picked */
function arrowKeys(e: React.KeyboardEvent<HTMLDivElement>, rowSel: string) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  e.preventDefault()
  const rows = [...e.currentTarget.querySelectorAll<HTMLButtonElement>(`${rowSel}:not(:disabled)`)]
  if (!rows.length) return
  const i = rows.indexOf(document.activeElement as HTMLButtonElement)
  const n = e.key === 'ArrowDown' ? (i + 1) % rows.length : (i - 1 + rows.length) % rows.length
  rows[n]!.focus()
}

export const TICK = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3.5 8.3 2.8 2.8 6.2-6.4" />
  </svg>
)

export type Way =
  | { sec: string }
  | { key: string; name: string; desc?: string; icon: ReactNode; on?: boolean; /** red, for what removes something */ danger?: boolean }

/** A few choices, each with an icon and a name, the current one ticked (pbWaysMenu). */
export function WaysMenu({
  anchor,
  ways,
  onPick,
  onClose,
  small = false,
  span = false,
  head,
  className,
  alignLeft = false,
}: {
  anchor: HTMLElement
  ways: Way[]
  onPick: (key: string) => void
  onClose: () => void
  small?: boolean
  /** as wide as the anchor, edge to edge; a number is the narrowest it may be */
  span?: boolean | number
  /** a line above the rows that is not one of them, such as whose menu it is */
  head?: string
  className?: string
  /** from the anchor's left edge, rather than its right */
  alignLeft?: boolean
}) {
  const el = usePopover(anchor, onClose, !alignLeft, undefined, span)
  // A menu takes the focus when it opens, so the arrow keys work straight away from the
  // keyboard — the list is drawn at the end of the body, out of the page's tab order.
  useEffect(() => {
    el.current?.querySelector<HTMLElement>('.pb-way')?.focus()
  }, [el])
  return createPortal(
    <div
      ref={el}
      className={`cv-app menu pb-ways${small ? ' pb-ways--sm' : ''}${className ? ` ${className}` : ''}`}
      role="menu"
      style={{ position: 'fixed' }}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => arrowKeys(e, '.pb-way')}
    >
      {head ? <div className="pb-ways-head">{head}</div> : null}
      {ways.map((w) =>
        'sec' in w ? (
          <div key={`sec-${w.sec}`} className="pb-way-sec">
            {w.sec}
          </div>
        ) : (
          <button
            key={w.key}
            className={`pb-way${w.on ? ' is-on' : ''}${w.danger ? ' is-danger' : ''}`}
            type="button"
            role="menuitem"
            data-way={w.key}
            onClick={() => {
              onClose()
              onPick(w.key)
            }}
          >
            <span className="pb-way-ic">{w.icon}</span>
            <span className="pb-way-t">
              <span className="pb-way-n">{w.name}</span>
              {w.desc ? <span className="pb-way-d">{w.desc}</span> : null}
            </span>
            {w.on ? <span className="pb-way-tick">{TICK}</span> : null}
          </button>
        ),
      )}
    </div>,
    document.body,
  )
}

/**
 * A detail row's list of plain choices (modules-work.js choose): one name per row, the current
 * one ticked on the right, opened as wide as the value it changes.
 */
export function ChoiceMenu({
  anchor,
  choices,
  onPick,
  onClose,
  alignRight = false,
  className,
}: {
  anchor: HTMLElement
  choices: { key: string; name: string; on?: boolean; /** a 15px glyph before the name */ icon?: ReactNode }[]
  onPick: (key: string) => void
  onClose: () => void
  /** its own width, its right edge on the anchor's right edge, rather than spanning the anchor */
  alignRight?: boolean
  className?: string
}) {
  const el = usePopover(anchor, onClose, alignRight, undefined, !alignRight)
  useEffect(() => {
    el.current?.querySelector<HTMLElement>('.menu-item')?.focus()
  }, [el])
  return createPortal(
    <div
      ref={el}
      className={`cv-app menu${className ? ` ${className}` : ''}`}
      role="menu"
      style={{ position: 'fixed' }}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => arrowKeys(e, '.menu-item')}
    >
      {choices.map((c) => (
        <button
          key={c.key}
          className="menu-item"
          type="button"
          role="menuitem"
          onClick={() => {
            onClose()
            onPick(c.key)
          }}
        >
          {c.icon ? (
            <span className="ic" aria-hidden="true">
              {c.icon}
            </span>
          ) : null}
          <span className="menu-label">{c.name}</span>
          {c.on ? (
            <span className="menu-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7" />
              </svg>
            </span>
          ) : null}
        </button>
      ))}
    </div>,
    document.body,
  )
}

/**
 * A few ways to add one more, each an icon and a word, opened from a small button inside a dialog
 * (modules-work.js's Add on the request form). Its left edge lines up with the button's.
 */
export function AddMenu({
  anchor,
  items,
  onClose,
}: {
  anchor: HTMLElement
  items: { key: string; label: string; icon: ReactNode; run: () => void }[]
  onClose: () => void
}) {
  const owner = useContext(DialogEscapeOwner)
  const [r] = useState(() => anchor.getBoundingClientRect())
  // usePopover opens a left-aligned card 4px out from the point it is given
  const el = usePopover(anchor, onClose, false, { left: r.left + 4, top: r.top, bottom: r.bottom })
  useEffect(() => {
    el.current?.querySelector<HTMLElement>('.menu-item')?.focus()
  }, [el])
  // it hangs at a fixed spot under its button: when the form scrolls, it goes
  useEffect(() => {
    const moved = (e: Event) => !el.current?.contains(e.target as Node) && onClose()
    addEventListener('scroll', moved, true)
    return () => removeEventListener('scroll', moved, true)
  }, [el, onClose])
  return createPortal(
    <div
      ref={el}
      className="cv-app menu mx-add-menu"
      role="menu"
      data-own-escape={owner ?? undefined}
      style={{ position: 'fixed' }}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => arrowKeys(e, '.menu-item')}
    >
      {items.map((it) => (
        <button
          key={it.key}
          className="menu-item"
          type="button"
          role="menuitem"
          onClick={() => {
            onClose()
            it.run()
          }}
        >
          <span className="brand-ic">{it.icon}</span>
          <span className="menu-label">{it.label}</span>
        </button>
      ))}
    </div>,
    document.body,
  )
}

export interface PersonRow {
  key: string
  name: string
  face: ReactNode
  /** The one who has it: ticked, and not offered again. */
  on?: boolean
  /** Shown under the name (mx-ap-r) and matched by `search` — a title or role, e.g. mxPersonPicker's `p.role`. */
  sub?: string
  /** The signed-in person: marked You beside the name (mx-ap-you). */
  you?: boolean
  /** Why this one is suggested (mx-ap-why), shown under the name while nothing is typed. */
  why?: string
  /** Ruled off from the row above, as the row after the suggested one is (mx-ap-after). */
  after?: boolean
}

/**
 * The people card (mx-ap): either a fixed heading (`head`/`sub`, mxAssignPicker's shape)
 * or, with `search` set, the find-someone box mxPersonPicker opens instead
 * (proto:src/modules-work.js:483-518) — no heading, a glass-icon input that filters `rows`
 * by name and `sub` as you type. One row per person, and a way to take one off.
 */
export function PeopleMenu({
  anchor,
  at,
  head,
  sub,
  note,
  search,
  rows,
  empty,
  loading,
  remove,
  onPick,
  onClose,
  label,
}: {
  anchor: HTMLElement
  /** Open under this point inside the anchor — the caret — instead of under the whole control. */
  at?: PopoverPoint
  head?: string
  sub?: string
  /** a line under the list, for a list that may be short (some of it could not be read) */
  note?: string
  /** Placeholder for the search box; set this to get mxPersonPicker's searchable shape. */
  search?: string
  rows: PersonRow[]
  empty: string
  /** Set while the people are still on their way: a ring stands where `empty` would (it is what a screen reader hears). */
  loading?: string
  remove?: { label: string; run: () => void }
  onPick: (key: string) => void
  onClose: () => void
  label: string
}) {
  const el = usePopover(anchor, onClose, false, at)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = !search || !q ? rows : rows.filter((p) => `${p.name} ${p.sub ?? ''}`.toLowerCase().includes(q))
  return createPortal(
    <div
      ref={el}
      className="cv-app mx-ap"
      role="dialog"
      aria-label={label}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => arrowKeys(e, '.mx-ap-row')}
    >
      {search ? (
        <div className="mx-ap-head">
          <span className="mx-ap-glass">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5 14 14" />
            </svg>
          </span>
          <input
            className="mx-ap-q"
            type="text"
            placeholder={search}
            aria-label={search}
            autoComplete="off"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      ) : head ? (
        <div className="mx-ap-head">
          <span className="mx-ap-t">
            <span className="mx-ap-n">{head}</span>
            {sub ? <span className="mx-ap-r">{sub}</span> : null}
          </span>
        </div>
      ) : null}
      <div className="mx-ap-list" role="listbox">
        {shown.length === 0 ? (
          rows.length === 0 && loading ? (
            <RingNote label={loading} />
          ) : (
            <div className="mx-ap-none">{rows.length === 0 ? empty : `No one matches “${query.trim()}”`}</div>
          )
        ) : (
          shown.map((p) => (
            <button
              key={p.key}
              className={`mx-ap-row${p.on ? ' is-on' : ''}${p.after && !q ? ' mx-ap-after' : ''}`}
              type="button"
              role="option"
              aria-selected={!!p.on}
              disabled={p.on}
              onClick={() => {
                onClose()
                onPick(p.key)
              }}
            >
              {p.face}
              <span className="mx-ap-t">
                <span className="mx-ap-n">
                  {p.name}
                  {p.you ? <span className="mx-ap-you">You</span> : null}
                </span>
                {p.why && !q ? <span className="mx-ap-why">{p.why}</span> : p.sub ? <span className="mx-ap-r">{p.sub}</span> : null}
              </span>
              <span className="mx-ap-tick">{p.on ? TICK : null}</span>
            </button>
          ))
        )}
      </div>
      {note ? <div className="mx-ap-none">{note}</div> : null}
      {remove ? (
        <div className="mx-ap-foot">
          <button
            className="mx-ap-remove"
            type="button"
            onClick={() => {
              onClose()
              remove.run()
            }}
          >
            <span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
              </svg>
            </span>
            {remove.label}
          </button>
        </div>
      ) : null}
    </div>,
    document.body,
  )
}

export interface FilterOption {
  key: string
  label: string
  on: boolean
  /** A face or a mark before the name. */
  mark?: ReactNode
  /** How many match, at the end of the row. */
  n?: ReactNode
}

const BOX_TICK = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4 8.3 2.6 2.6L12 5.4" />
  </svg>
)

/**
 * One field's choices as the prototype's filter panel (modules.js mxFilterPop / mxViewPop,
 * `mx-fpop is-one`): a box per option, ticked when it is on. A filter stays open while you
 * tick; `one` (a view) closes on the pick. `note` stands in for the list when there is
 * nothing to choose from yet; `loading` (what a screen reader hears) draws the ring instead.
 */
export function FilterPop({
  anchor,
  label,
  options,
  onToggle,
  onClose,
  one = false,
  note,
  loading,
}: {
  anchor: HTMLElement
  label: string
  options: FilterOption[]
  onToggle: (key: string) => void
  onClose: () => void
  one?: boolean
  note?: string
  loading?: string
}) {
  const el = usePopover(anchor, onClose, false)
  return createPortal(
    <div
      ref={el}
      className="cv-app mx-fpop is-one"
      role="dialog"
      aria-label={label}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => arrowKeys(e, '.mx-fpop-opt')}
    >
      <div className="mx-fpop-secs">
        {loading || note ? (
          // wrapped in `.mx-fpop-sec` so the "Nothing matches" pseudo-element
          // (`.mx-fpop-secs:not(:has(.mx-fpop-sec))::after`) does not draw over the ring or a
          // real note — a wait and "Nothing matches" showing at once (LB-880). The same wrap
          // RepositoryDocumentPage's switcher list already uses for its own wait.
          <div className="mx-fpop-sec">{loading ? <RingNote label={loading} /> : <div className="mx-ap-none">{note}</div>}</div>
        ) : (
          <div className="mx-fpop-sec">
            {options.map((o) => (
              <button
                key={o.key}
                className={`mx-fpop-opt${o.on ? ' is-on' : ''}`}
                type="button"
                role={one ? 'menuitemradio' : 'menuitemcheckbox'}
                aria-checked={o.on}
                onClick={() => {
                  if (one) onClose()
                  onToggle(o.key)
                }}
              >
                <span className="mx-fpop-box">{BOX_TICK}</span>
                {o.mark}
                {/* a long value (a contract type's full name, LB-1654) is cut with "…"; the whole of it shows on hover */}
                <span className="mx-fpop-t" title={o.label}>
                  {o.label}
                </span>
                {o.n}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}

export interface ListRow {
  key: string
  /** Where you are now: ticked. */
  on: boolean
  /** A tile, a version badge: what stands before the name. */
  lead: ReactNode
  name: string
  /** the whole name on hover, where `name` may end in an ellipsis */
  title?: string
  sub?: string
  /** a second, quieter line under `sub` (a version edited in place, LB-459) */
  note?: string
  run: () => void
}

/** A list that hangs from a button, ticked where you are (modules-work.js listFrom: `mx-tpk rqp-vers`). */
/** An action under a list, below a rule: Upload a New Version, Compare. */
export interface ListAction {
  key: string
  lead: ReactNode
  name: string
  /** a second line, as "Word (.docx)" under Add another document */
  sub?: string
  /** shown but not pickable; `why` says what stops it, as its tooltip and second line */
  disabled?: boolean
  why?: string
  run: () => void
}

export function ListFrom({
  anchor,
  rows,
  actions,
  ruled = true,
  label,
  onClose,
}: {
  anchor: HTMLElement
  rows: ListRow[]
  /** drawn after the rows, under a rule, as the prototype's version menu has them */
  actions?: ListAction[]
  /** the rule between the rows and the actions; the document menu has none (proto listFrom) */
  ruled?: boolean
  label: string
  onClose: () => void
}) {
  const el = usePopover(anchor, onClose, false)
  // opened from a dialog (the Send for signature version list), Escape shuts this list and leaves
  // the dialog open: the dialog waits while a menu marked with its id is up
  const owner = useContext(DialogEscapeOwner)
  return createPortal(
    <div
      ref={el}
      data-own-escape={owner ?? undefined}
      className="cv-app mx-tpk rqp-vers"
      role="listbox"
      aria-label={label}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => arrowKeys(e, '.mx-tpk-row')}
    >
      {rows.map((r) => (
        <button
          key={r.key}
          className={`mx-tpk-row${r.on ? ' is-on' : ''}`}
          type="button"
          role="option"
          aria-selected={r.on}
          title={r.title}
          onClick={() => {
            onClose()
            r.run()
          }}
        >
          {r.lead}
          <span className="mx-rqf-pick-t">
            <span className="mx-rqf-pick-n">{r.name}</span>
            <span className="mx-rqf-pick-s">{r.sub ?? ''}</span>
            {r.note && <span className="mx-rqf-pick-s rqp-ver-note">{r.note}</span>}
          </span>
          <span className="mx-tpk-tick">{r.on ? TICK15 : null}</span>
        </button>
      ))}
      {ruled && actions && actions.length > 0 && <div className="rqp-vers-rule" role="separator" />}
      {actions?.map((a) => (
        <button
          key={a.key}
          className="mx-tpk-row"
          type="button"
          disabled={a.disabled}
          title={a.disabled ? a.why : undefined}
          onClick={() => {
            if (a.disabled) return
            onClose()
            a.run()
          }}
        >
          {a.lead}
          <span className="mx-rqf-pick-t">
            <span className="mx-rqf-pick-n">{a.name}</span>
            <span className="mx-rqf-pick-s">{(a.disabled && a.why) || a.sub || ''}</span>
          </span>
          <span className="mx-tpk-tick" />
        </button>
      ))}
    </div>,
    document.body,
  )
}

const TICK15 = (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)

/** Any card that hangs from a control, for a picker with markup of its own (the role card). */
export function Popover({
  anchor,
  onClose,
  className,
  label,
  alignRight = false,
  span = false,
  children,
}: {
  anchor: HTMLElement
  /** `how` tells a click outside from Escape; most popovers close the same either way */
  onClose: (how: PopoverClose) => void
  className: string
  label: string
  alignRight?: boolean
  /** as wide as the anchor from its left edge; a number is the narrowest it may be */
  span?: boolean | number
  children: ReactNode
}) {
  const el = usePopover(anchor, onClose, alignRight, undefined, span)
  // ↑ and ↓ move between its rows while one has the focus (the End date and Group menus); a
  // calendar's days or a text box inside keep their own arrows
  const rowKeys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const rows = pickable(e.currentTarget)
    const i = rows.indexOf(document.activeElement as HTMLElement)
    if (i < 0) return
    e.preventDefault()
    rows[e.key === 'ArrowDown' ? (i + 1) % rows.length : (i - 1 + rows.length) % rows.length]!.focus()
  }
  return createPortal(
    <div ref={el} className={`cv-app ${className}`} role="dialog" aria-label={label} onClick={(e) => e.stopPropagation()} onKeyDown={rowKeys}>
      {children}
    </div>,
    document.body,
  )
}

/**
 * A one-line text editor in a popover, anchored to the value it edits (LB-134, LB-135).
 *
 * WHY A POPOVER AND NOT A MODAL. The pickers on the Details tab are popovers anchored to the
 * row (`FieldPicker` on `WaysMenu`), so a free-text field that opened a centred dialog would
 * behave differently from the field beside it for no reason a reader could name. The
 * prototype used `contenteditable` in the row itself; a popover keeps the anchored feel
 * without putting an editable node inside a table cell, which is where `contenteditable`
 * goes wrong — it inherits the cell's styling, swallows Escape, and pastes rich text.
 *
 * ENTER SAVES, ESCAPE CANCELS. Escape is `Popover`'s own, so it needs nothing here.
 *
 * AN UNCHANGED VALUE SAVES NOTHING. Every write is an automation call that also writes an
 * activity line, so saving an identical value would put "renamed X to X" on the thread.
 * An empty value is refused locally rather than sent, because the automations answer
 * `'the new title is empty'` and a round trip to learn that is a round trip wasted.
 *
 * `allowEmpty` opts out of that last rule for a caller whose own save DOES accept blank — the
 * Repository's custom fields (LB-872), where an emptied box clears the field rather than only
 * ever replacing a wrong value. Intake's own callers never pass it, so nothing here changes for
 * them: Save stays off for a field that must never be blank.
 */
export function TextMenu({
  anchor,
  value,
  label,
  placeholder,
  multiline = false,
  busy = false,
  allowEmpty = false,
  onSave,
  onClose,
}: {
  anchor: HTMLElement
  value?: string
  /** names the field, both as the heading and to a screen reader */
  label: string
  placeholder?: string
  /** for a value that is genuinely long, like a registered office */
  multiline?: boolean
  busy?: boolean
  /** Save may clear the value to blank (LB-872); see the doc comment above. */
  allowEmpty?: boolean
  /** called only with a value that differs from `value` — empty only when `allowEmpty` */
  onSave: (next: string) => void
  onClose: () => void
}) {
  const [draft, setDraft] = useState(value ?? '')
  const trimmed = draft.trim()
  const canSave = (allowEmpty || !!trimmed) && trimmed !== (value ?? '').trim() && !busy

  const save = () => {
    if (!canSave) return
    onSave(trimmed)
    onClose()
  }

  return (
    <Popover anchor={anchor} onClose={onClose} className="cv-txm" label={label}>
      <span className="cv-txm-l">{label}</span>
      {multiline ? (
        <textarea
          className="mx-rqf-in mx-rqf-ta cv-txm-in"
          rows={3}
          autoFocus
          aria-label={label}
          placeholder={placeholder}
          readOnly={busy}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          // Enter inserts a newline in a textarea, so the shortcut is the one the composer
          // uses: Enter saves, Shift+Enter is a new line.
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              save()
            }
          }}
        />
      ) : (
        <input
          className="mx-rqf-in cv-txm-in"
          type="text"
          autoFocus
          aria-label={label}
          placeholder={placeholder}
          readOnly={busy}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              save()
            }
          }}
        />
      )}
      <div className="cv-txm-f">
        <button className="mx-link" type="button" onClick={onClose}>
          Cancel
        </button>
        <button className="pb-btn pb-btn--primary cv-txm-ok" type="button" disabled={!canSave} onClick={save}>
          {busy ? 'Saving…' : 'Save'}
        </button>
      </div>
    </Popover>
  )
}

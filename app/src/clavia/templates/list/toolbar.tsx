// Area A — the Templates list's toolbar menus and small marks: the status view and filter menus (search box on top,
// a box and a count per value, "N selected · Clear"), + Add, Group By, Columns, the Status cell's button, and the
// marks a value shows (feat.templates-list.scope.status-view/filters/add-filter/group/columns/row-menu).
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import PopMenu from '@/clavia/chat/PopMenu'
import type { TemplateStatus } from '@/clavia/data/templates'
import { StatusGlyph, type StatusMark } from '@/clavia/icons'
import { Face } from '@/clavia/shared/Face'
import { Popover, TICK, WaysMenu } from '@/clavia/shared/Menus'
import {
  ALL_COLUMNS,
  COLUMN_LABEL,
  GROUPS,
  GROUP_LABEL,
  STATUS_LABEL,
  isDefaultColumns,
  type Choice,
  type ColumnKey,
  type GroupKey,
  type StatusTarget,
} from '@/clavia/templates/list/listModel'
import RangeCalendar from '@/clavia/templates/list/RangeCalendar'
import { STATUS_CHANGES, pickStatus } from '@/clavia/templates/list/statusActions'

/* ------------------------------------------------------------------ glyphs */

export const Chev = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)
const GLASS = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="m15 15 5 5" />
  </svg>
)
const BOX_TICK = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4 8.3 2.6 2.6L12 5.4" />
  </svg>
)
export const GROUP_IC = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="4.5" width="17" height="6" rx="1.8" />
    <rect x="3.5" y="13.5" width="17" height="6" rx="1.8" />
  </svg>
)
export const COLUMNS_IC = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7.5h9M17.5 7.5H20M4 16.5h2.5M11 16.5h9" />
    <circle cx="15.2" cy="7.5" r="2.2" />
    <circle cx="8.8" cy="16.5" r="2.2" />
  </svg>
)
export const PLUS_IC = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)
const CAL_IC = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.8" y="5" width="16.4" height="14.5" rx="2.2" />
    <path d="M3.8 9.6h16.4M8.5 3.4v3.2M15.5 3.4v3.2" />
  </svg>
)
const CHEV_R = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)
const GRIP = (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <circle cx="6" cy="4" r="1.1" />
    <circle cx="10" cy="4" r="1.1" />
    <circle cx="6" cy="8" r="1.1" />
    <circle cx="10" cy="8" r="1.1" />
    <circle cx="6" cy="12" r="1.1" />
    <circle cx="10" cy="12" r="1.1" />
  </svg>
)
const LOCK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M16 10V7a4 4 0 0 0-8 0v3" />
    <rect x="5" y="10" width="14" height="10" rx="2.4" />
  </svg>
)
const X_IC = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)

/* ------------------------------------------------------------------ marks */

const DOC_MARK: Record<TemplateStatus, StatusMark> = { published: 'done', draft: 'half', archived: 'dash' }
const DOC_ST: Record<TemplateStatus, string> = { published: 'live', draft: 'draft', archived: 'archived' }

/** A status's mark alone, in the colour the list's Status cell uses. */
export function StatusMarkIcon({ status }: { status: TemplateStatus }) {
  return (
    <span className="pb-st mx-fpop-st" data-st={DOC_ST[status]} aria-hidden="true">
      <span className="pb-st-ic">
        <StatusGlyph mark={DOC_MARK[status]} />
      </span>
    </span>
  )
}

/** The status mark and word: what everyone but the owner and Legal Admins sees in the Status cell. */
export function StatusWord({ status }: { status: TemplateStatus }) {
  return (
    <span className="pb-st" data-st={DOC_ST[status]}>
      <span className="pb-st-ic">
        <StatusGlyph mark={DOC_MARK[status]} />
      </span>
      {STATUS_LABEL[status]}
    </span>
  )
}

/** A flag for the jurisdictions the company's templates use; a region or one not listed gets the globe. */
const FLAGS: [RegExp, string][] = [
  [/united kingdom|england|scotland|wales/i, '🇬🇧'],
  [/united states|new york|delaware|california/i, '🇺🇸'],
  [/germany/i, '🇩🇪'],
  [/france/i, '🇫🇷'],
  [/ireland/i, '🇮🇪'],
  [/netherlands/i, '🇳🇱'],
  [/spain/i, '🇪🇸'],
  [/india/i, '🇮🇳'],
  [/singapore/i, '🇸🇬'],
  [/european union|^eu\b/i, '🇪🇺'],
]
export const flagOf = (jurisdiction: string) => FLAGS.find(([re]) => re.test(jurisdiction))?.[1] ?? '🌐'

/** A language's code, drawn in the small tile the prototype's language pickers use (template-chat.js TPL_LANG_GROUPS). */
const LANG_CODES: Record<string, string> = {
  English: 'EN', Spanish: 'ES', French: 'FR', German: 'DE', Portuguese: 'PT', Chinese: 'ZH', 'Chinese (Simplified)': 'ZH', Japanese: 'JA',
  Arabic: 'AR', Dutch: 'NL', Italian: 'IT', Korean: 'KO', Hindi: 'HI', 'Chinese (Traditional)': 'ZH-T', Polish: 'PL', Swedish: 'SV',
  Danish: 'DA', Norwegian: 'NO', Finnish: 'FI', Turkish: 'TR', Hebrew: 'HE', Russian: 'RU', Indonesian: 'ID', Thai: 'TH',
  Vietnamese: 'VI', Czech: 'CS', Greek: 'EL', Hungarian: 'HU', Romanian: 'RO', Ukrainian: 'UK',
}
export function LangMark({ language }: { language: string }) {
  const code = LANG_CODES[language]
  return code ? (
    <span className="tpl-lang" aria-hidden="true">
      {code}
    </span>
  ) : null
}

/* ------------------------------------------------------------------ the status view and filter menus */

export interface MenuChoice extends Choice {
  mark?: ReactNode
}

/**
 * One filter's menu, or the status view's (`one`): a search box on top, then a box, a mark, the name and the
 * count per value. Ticks apply at once; the view closes on its pick. "N selected · Clear" shows once any is ticked.
 * For Last updated, `range` adds Custom range… and its calendar.
 */
export function FilterMenu({
  anchor,
  label,
  choices,
  one = false,
  onToggle,
  onClear,
  onClose,
  range,
}: {
  anchor: HTMLElement
  label: string
  choices: MenuChoice[]
  one?: boolean
  onToggle: (value: string) => void
  onClear?: () => void
  onClose: () => void
  range?: { from?: string; to?: string; onApply: (from: string, to: string) => void }
}) {
  const [q, setQ] = useState('')
  const [cal, setCal] = useState(false)
  // the status view rests its highlight on the view chosen, as the prototype's mxViewPop does
  const [at, setAt] = useState(() => (one ? Math.max(0, choices.findIndex((c) => c.on)) : -1))
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => void setTimeout(() => input.current?.focus(), 0), [cal])
  const k = q.trim().toLowerCase()
  const shown = choices.filter((c) => !k || c.label.toLowerCase().includes(k))
  const ticked = choices.filter((c) => c.on).length
  const pick = (c: MenuChoice) => {
    if (one) onClose()
    onToggle(c.value)
  }
  return (
    <Popover anchor={anchor} onClose={onClose} className={`mx-fpop is-one tl-fpop${cal ? ' is-cal' : ''}`} label={label}>
      {cal && range ? (
        <RangeCalendar
          from={range.from}
          to={range.to}
          onBack={() => setCal(false)}
          onApply={(a, b) => {
            range.onApply(a, b)
            setCal(false)
          }}
        />
      ) : (
        <>
          {/* the date filter has four fixed windows and no search box (mxFilterPop needFind: no find, 7 or fewer) */}
          {!range && (
          <div className="mx-fpop-head">
            <span className="mx-ap-glass">{GLASS}</span>
            <input
              ref={input}
              className="mx-fpop-q"
              type="text"
              placeholder="Search"
              aria-label={`Search ${label.toLowerCase()}`}
              autoComplete="off"
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setAt(e.target.value.trim() || one ? 0 : -1)
              }}
              onKeyDown={(e) => {
                if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && shown.length) {
                  e.preventDefault()
                  e.stopPropagation()
                  setAt((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length)
                } else if (e.key === 'Enter' && shown[at]) {
                  e.preventDefault()
                  pick(shown[at]!)
                }
              }}
            />
          </div>
          )}
          <div className="mx-fpop-secs" role="menu" aria-label={label}>
            {shown.length > 0 && (
              <div className="mx-fpop-sec">
                {shown.map((c, i) => (
                  <button
                    key={c.value || '∅'}
                    className={`mx-fpop-opt${c.on ? ' is-on' : ''}${c.count === 0 && !c.on ? ' is-zero' : ''}${i === at ? ' is-at' : ''}`}
                    type="button"
                    role={one ? 'menuitemradio' : 'menuitemcheckbox'}
                    aria-checked={c.on}
                    onClick={() => pick(c)}
                  >
                    <span className="mx-fpop-box">{BOX_TICK}</span>
                    {c.mark}
                    <span className="mx-fpop-t" title={c.label}>
                      {c.label}
                    </span>
                    {c.count != null && <span className="mx-fpop-n">{c.count}</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
          {range && !k && (
            <button className="mx-fpop-opt mx-fpop-cal-go" type="button" role="menuitem" onClick={() => setCal(true)}>
              <span className="mx-fpop-cal-ic">{CAL_IC}</span>
              <span className="mx-fpop-t">Custom range…</span>
              <span className="mx-fpop-n">{CHEV_R}</span>
            </button>
          )}
          {!one && ticked > 0 && onClear && (
            <div className="mx-fpop-foot">
              <span className="mx-fpop-on">{ticked} selected</span>
              <button className="mx-fclear" type="button" onClick={onClear}>
                Clear
              </button>
            </div>
          )}
        </>
      )}
    </Popover>
  )
}

/* ------------------------------------------------------------------ Group By */

/** Group By: No grouping, then Status, Type, Owner, Language and Jurisdiction, the chosen one ticked (legal-template.r.grouped-headings-and-their-order). */
export function GroupMenu({ anchor, group, onPick, onClose }: { anchor: HTMLElement; group: GroupKey | null; onPick: (g: GroupKey | null) => void; onClose: () => void }) {
  const rows: { key: GroupKey | null; label: string }[] = [{ key: null, label: 'No grouping' }, ...GROUPS.map((g) => ({ key: g, label: GROUP_LABEL[g] }))]
  const list = useRef<HTMLDivElement>(null)
  // the soft highlight rests on the chosen row and glides to whichever row the pointer or focus is on (mxGroupPop)
  const [glide, setGlide] = useState<{ y: number; h: number; still: boolean } | null>(null)
  const moveTo = (b: HTMLElement | null | undefined, still = false) => b && setGlide({ y: b.offsetTop, h: b.offsetHeight, still })
  const chosen = () => list.current?.querySelector<HTMLButtonElement>('.mx-grp-r.is-on') ?? list.current?.querySelector<HTMLButtonElement>('.mx-grp-r')
  useEffect(() => {
    const b = chosen()
    moveTo(b, true)
    b?.focus({ preventScroll: true })
    requestAnimationFrame(() => setGlide((g) => (g ? { ...g, still: false } : g)))
  }, [])
  return (
    <Popover anchor={anchor} onClose={onClose} className="menu mx-grp-pop is-v1" label="Group By" alignRight>
      <div className="mx-grp-list" role="menu" aria-label="Group By" ref={list} onPointerLeave={() => moveTo(chosen())}>
        <span
          className={`mx-grp-glide${glide?.still ? ' is-still' : ''}`}
          aria-hidden="true"
          style={glide ? { transform: `translateY(${glide.y}px)`, height: glide.h } : { opacity: 0 }}
        />
        {rows.map((r, i) => {
          const on = r.key === group
          return (
            <div key={r.label} style={{ display: 'contents' }}>
              <button
                className={`mx-grp-r${on ? ' is-on' : ''}`}
                type="button"
                role="menuitemradio"
                aria-checked={on}
                onPointerEnter={(e) => moveTo(e.currentTarget)}
                onFocus={(e) => moveTo(e.currentTarget)}
                onClick={() => {
                  onClose()
                  if (!on) onPick(r.key)
                }}
              >
                <span className="mx-grp-l">{r.label}</span>
                <span className="mx-grp-tick">{on ? TICK : null}</span>
              </button>
              {i === 0 && <div className="mx-grp-rule" />}
            </div>
          )
        })}
      </div>
    </Popover>
  )
}

/* ------------------------------------------------------------------ Columns */

/**
 * Columns: the shown ones in order, Name first with a lock and no ×; drag a row by its grip (or Alt+↑/↓) to move it,
 * × hides it, and Add a column lists the hidden ones; Reset to default once changed (legal-template.r.the-default-columns).
 */
export function ColumnsMenu({ anchor, shown, onChange, onReset, onClose }: { anchor: HTMLElement; shown: ColumnKey[]; onChange: (keys: ColumnKey[]) => void; onReset: () => void; onClose: () => void }) {
  const hidden = ALL_COLUMNS.filter((k) => !shown.includes(k))
  const [drag, setDrag] = useState<{ key: ColumnKey; over: number } | null>(null)
  const list = useRef<HTMLDivElement>(null)
  const move = (key: ColumnKey, to: number) => {
    const rest = shown.filter((k) => k !== key)
    const at = Math.max(1, Math.min(to, rest.length))
    onChange([...rest.slice(0, at), key, ...rest.slice(at)])
  }
  const startDrag = (e: React.PointerEvent, key: ColumnKey) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest('.mx-cols-x')) return
    e.preventDefault()
    // the middles of the other rows, as they stand: the dragged row lands after every row whose middle is above the pointer
    const rows = [...(list.current?.querySelectorAll<HTMLElement>('.mx-cols-row') ?? [])].filter((r) => r.dataset.k !== key)
    const mids = rows.map((r) => {
      const b = r.getBoundingClientRect()
      return b.top + b.height / 2
    })
    let over = shown.indexOf(key)
    setDrag({ key, over })
    const onMove = (ev: PointerEvent) => {
      over = Math.max(1, mids.filter((m) => m < ev.clientY).length)
      setDrag({ key, over })
    }
    const onUp = () => {
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerup', onUp)
      setDrag(null)
      if (over !== shown.indexOf(key)) move(key, over)
    }
    addEventListener('pointermove', onMove)
    addEventListener('pointerup', onUp)
  }
  const order = drag ? (() => {
    const rest = shown.filter((k) => k !== drag.key)
    return [...rest.slice(0, drag.over), drag.key, ...rest.slice(drag.over)]
  })() : shown
  return (
    <Popover anchor={anchor} onClose={onClose} className={`mx-cols${drag ? ' is-dragging' : ''}`} label="Columns">
      <div className="mx-cols-list" role="list" ref={list}>
        {order.map((k) => {
          const lock = k === 'name'
          return (
            <div
              key={k}
              className={`mx-cols-row${lock ? ' is-lock' : ''}${drag?.key === k ? ' is-lift' : ''}`}
              role="listitem"
              tabIndex={lock ? -1 : 0}
              data-k={k}
              aria-label={lock ? `${COLUMN_LABEL[k]}, always first` : `${COLUMN_LABEL[k]}; Alt and the arrow keys move it`}
              onPointerDown={lock ? undefined : (e) => startDrag(e, k)}
              onKeyDown={(e) => {
                if (lock || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return
                e.preventDefault()
                const i = shown.indexOf(k)
                const j = i + (e.key === 'ArrowUp' ? -1 : 1)
                if (j < 1 || j >= shown.length) return
                const next = [...shown]
                ;[next[i], next[j]] = [next[j]!, next[i]!]
                onChange(next)
              }}
            >
              <span className="mx-cols-grip">{lock ? LOCK : GRIP}</span>
              <span className="mx-cols-t">{COLUMN_LABEL[k]}</span>
              {!lock && (
                <button className="mx-cols-x" type="button" aria-label={`Hide ${COLUMN_LABEL[k]}`} title="Hide Column" onClick={() => onChange(shown.filter((x) => x !== k))}>
                  {X_IC}
                </button>
              )}
            </div>
          )
        })}
      </div>
      {hidden.length > 0 && (
        <div className="mx-cols-rest">
          <div className="mx-cols-h">Add a column</div>
          {hidden.map((k) => (
            <button key={k} className="mx-cols-add" type="button" onClick={() => onChange([...shown, k])}>
              <span className="mx-cols-grip">{PLUS_IC}</span>
              <span className="mx-cols-t">{COLUMN_LABEL[k]}</span>
            </button>
          ))}
        </div>
      )}
      {!isDefaultColumns(shown) && (
        <div className="mx-cols-foot">
          <button className="mx-fclear" type="button" onClick={onReset}>
            Reset to default
          </button>
        </div>
      )}
    </Popover>
  )
}

/* ------------------------------------------------------------------ + Add */

export function AddFilterMenu({ anchor, left, onPick, onClose }: { anchor: HTMLElement; left: { key: string; label: string }[]; onPick: (key: string) => void; onClose: () => void }) {
  return <PopMenu anchor={anchor} align="start" onClose={onClose} items={left.map((f) => ({ label: f.label, run: () => onPick(f.key) }))} />
}

/* ------------------------------------------------------------------ the Status cell */

/**
 * The Status cell: for the owner and Legal Admins a button that opens Draft, Published and Archived; picking one
 * archives, restores, or says why not (legal-template.r.only-the-allowed-status-changes-are-offered). A click on it
 * never opens the row.
 */
const ST_COLOR: Record<TemplateStatus, string> = { draft: '#C28A1E', published: '#3A8457', archived: '#B5B0A7' }

export function StatusButton({ t }: { t: StatusTarget }) {
  const [at, setAt] = useState<HTMLElement | null>(null)
  return (
    <>
      {/* the prototype's mxStatusBtn: the mark and word are the button itself, its colour from --st */}
      <button
        className="pb-st mx-st mx-st-btn"
        type="button"
        data-st={DOC_ST[t.status]}
        style={{ '--st': ST_COLOR[t.status] } as CSSProperties}
        title="Change Status"
        aria-haspopup="menu"
        aria-expanded={!!at}
        aria-label={`Status: ${STATUS_LABEL[t.status]}. Change status`}
        onClick={(e) => {
          e.stopPropagation()
          const el = e.currentTarget
          setAt((a) => (a ? null : el))
        }}
        onKeyDown={(e) => e.key === 'Enter' && e.stopPropagation()}
      >
        <span className="pb-st-ic">
          <StatusGlyph mark={DOC_MARK[t.status]} />
        </span>
        {STATUS_LABEL[t.status]}
      </button>
      {at && <StatusMenu anchor={at} status={t.status} onPick={(s) => void pickStatus(t, s)} onClose={() => setAt(null)} />}
    </>
  )
}

/**
 * The changes the template's status allows, each with its mark: Archived for a Draft or a Published template, and
 * Draft (Restore) for an Archived one. The list's Status cell and the template page's Details › Status open this
 * same menu (LB-1674 follow-up), and neither offers a change that is not allowed
 * (legal-template.r.only-the-allowed-status-changes-are-offered, dec.2026-12-02.status-menus-offer-only-allowed-changes).
 */
export function StatusMenu({ anchor, status, onPick, onClose, span }: { anchor: HTMLElement; status: TemplateStatus; onPick: (s: TemplateStatus) => void; onClose: () => void; span?: number }) {
  return (
    <WaysMenu
      anchor={anchor}
      small
      span={span}
      onClose={onClose}
      onPick={(s) => onPick(s as TemplateStatus)}
      ways={STATUS_CHANGES[status].map((c) => ({
        key: c.status,
        name: c.name,
        on: false,
        icon: (
          <span className="mx-st-mi" style={{ color: ST_COLOR[c.status] }}>
            <StatusGlyph mark={DOC_MARK[c.status]} />
          </span>
        ),
      }))}
    />
  )
}

/* ------------------------------------------------------------------ owner marks */

export const OwnerFace = ({ name }: { name: string }) => <Face name={name} className="pb-av mx-fpop-av" />

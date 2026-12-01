// A searchable list under a Details row (legal-template.set-detail.r.the-type-list-is-the-contract-types,
// r.jurisdiction-list-with-flags-and-regions, r.the-language-list): a box to type in, the matches below with the
// current one marked. The keys are the prototype's picker (template-chat.js tplPicker): ↑ ↓ move the lit row and wrap,
// the pointer lights the row under it, Enter picks the lit row, Escape closes (Popover's own). The lit row starts on
// the current value and goes back to the first match as the person types. Picking the value already set only closes
// the list. `clear` adds a last row that sets the detail back to blank (r.two-changes-at-once-and-a-cleared-detail).
import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Popover, TICK } from '@/clavia/shared/Menus'

/** A Details list opens under its value, from its left edge, as wide as the value and never under the prototype's
 *  300px (template-chat.css .tpl-tp); widening the side panel widens the lists with it. */
export const PICK_W = 300

export interface PickOption {
  value: string
  label: string
  /** a flag or a mark before the label */
  lead?: string
  /** a drawn mark before the label, such as a language's code tile (EN) */
  mark?: ReactNode
  /** other words it is found by (a language's code, EN) */
  keys?: string
}

const GLASS = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5 14 14" />
  </svg>
)

export const matches = (options: PickOption[], q: string) => {
  const w = q.trim().toLowerCase()
  return w ? options.filter((o) => `${o.label} ${o.keys ?? ''}`.toLowerCase().includes(w)) : options
}

/** The rows the keys walk: the matches, then Leave blank when it shows. */
export const pickRows = (shown: PickOption[], clear: string | undefined, current: string, q: string): PickOption[] =>
  clear && current && !q.trim() ? [...shown, { value: '', label: clear }] : shown

/** Where the lit row starts: on the current value, else the first row. */
export const startAt = (rows: PickOption[], current: string) => Math.max(0, rows.findIndex((o) => o.value === current))

/** ↑ or ↓ from row `at` of `n`, wrapping round. */
export const step = (at: number, n: number, down: boolean) => (n ? (at + (down ? 1 : -1) + n) % n : 0)

export default function SearchPick({
  anchor,
  label,
  options,
  current,
  clear,
  onPick,
  onClose,
}: {
  anchor: HTMLElement
  label: string
  options: PickOption[]
  current: string
  clear?: string
  onPick: (value: string) => void
  onClose: () => void
}) {
  const [q, setQ] = useState('')
  const shown = useMemo(() => matches(options, q), [options, q])
  const rows = useMemo(() => pickRows(shown, clear, current, q), [shown, clear, current, q])
  const [at, setAt] = useState(() => startAt(pickRows(options, clear, current, ''), current))
  const list = useRef<HTMLDivElement>(null)
  const pick = (v: string) => {
    onClose()
    // the value already set saves nothing (set-detail: picking it writes no line)
    if (v !== current) onPick(v)
  }
  const light = (i: number) => {
    setAt(i)
    list.current?.querySelectorAll<HTMLElement>('[role="option"]')[i]?.scrollIntoView?.({ block: 'nearest' })
  }
  return (
    <Popover anchor={anchor} onClose={onClose} className="mx-tpk mx-tpk--multi tpl-pick" label={label} span={PICK_W}>
      <div className="mx-tpk-head">
        <span className="mx-tpk-glass">{GLASS}</span>
        <input
          className="mx-tpk-q"
          type="text"
          placeholder="Search"
          aria-label={`Find a ${label.toLowerCase()}`}
          autoComplete="off"
          // the list opens to be searched, so the box takes the focus
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setAt(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              e.stopPropagation()
              light(step(at, rows.length, e.key === 'ArrowDown'))
            } else if (e.key === 'Enter') {
              e.preventDefault()
              const row = rows[Math.min(at, rows.length - 1)]
              if (row) pick(row.value)
            }
          }}
        />
      </div>
      <div ref={list} className="mx-tpk-list" role="listbox" aria-label={label}>
        {shown.map((o, i) => {
          const on = o.value === current
          return (
            <button
              key={o.value}
              className={`mx-tpk-row${on ? ' is-on' : ''}${i === at ? ' is-at' : ''}`}
              type="button"
              role="option"
              aria-selected={on}
              onMouseMove={() => i !== at && setAt(i)}
              onClick={() => pick(o.value)}
            >
              {o.lead && (
                <span className="tpl-pick-lead" aria-hidden="true">
                  {o.lead}
                </span>
              )}
              {o.mark}
              <span className="tpl-pick-l">{o.label}</span>
              {on && <span className="mx-tpk-tick">{TICK}</span>}
            </button>
          )
        })}
        {!shown.length && <div className="mx-tpk-none">Nothing matches “{q.trim()}”</div>}
        {clear && current && !q.trim() && (
          <button
            className={`mx-tpk-row tpl-pick-clear${at === shown.length ? ' is-at' : ''}`}
            type="button"
            role="option"
            aria-selected={false}
            onMouseMove={() => at !== shown.length && setAt(shown.length)}
            onClick={() => pick('')}
          >
            <span className="tpl-pick-l">{clear}</span>
          </button>
        )}
      </div>
    </Popover>
  )
}

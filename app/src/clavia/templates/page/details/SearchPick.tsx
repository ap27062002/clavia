// A searchable list under a Details row (legal-template.set-detail.r.the-type-list-is-the-contract-types,
// r.jurisdiction-list-with-flags-and-regions, r.the-language-list): a box to type in, the matches below with the
// current one marked, ↑ ↓ to move, Enter to pick the first match, Escape to close. `clear` adds a last row that
// sets the detail back to blank (r.two-changes-at-once-and-a-cleared-detail).
import { useMemo, useState } from 'react'
import { Popover, TICK } from '@/clavia/shared/Menus'

export interface PickOption {
  value: string
  label: string
  /** a flag or a mark before the label */
  lead?: string
}

const GLASS = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5 14 14" />
  </svg>
)

export const matches = (options: PickOption[], q: string) => {
  const w = q.trim().toLowerCase()
  return w ? options.filter((o) => o.label.toLowerCase().includes(w)) : options
}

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
  const pick = (v: string) => {
    onClose()
    onPick(v)
  }
  return (
    <Popover anchor={anchor} onClose={onClose} className="mx-tpk mx-tpk--multi tpl-pick" label={label}>
      <div className="mx-tpk-head">
        <span className="mx-tpk-glass">{GLASS}</span>
        <input
          className="mx-tpk-q"
          type="text"
          placeholder={`Find a ${label.toLowerCase()}…`}
          aria-label={`Find a ${label.toLowerCase()}`}
          autoComplete="off"
          // the list opens to be searched, so the box takes the focus
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && shown[0]) {
              e.preventDefault()
              pick(shown[0].value)
            }
          }}
        />
      </div>
      <div className="mx-tpk-list" role="listbox" aria-label={label}>
        {shown.map((o) => {
          const on = o.value === current
          return (
            <button key={o.value} className={`mx-tpk-row${on ? ' is-on' : ''}`} type="button" role="option" aria-selected={on} onClick={() => pick(o.value)}>
              {o.lead && (
                <span className="tpl-pick-lead" aria-hidden="true">
                  {o.lead}
                </span>
              )}
              <span className="tpl-pick-l">{o.label}</span>
              {on && <span className="mx-tpk-tick">{TICK}</span>}
            </button>
          )
        })}
        {!shown.length && <div className="mx-tpk-none">Nothing matches “{q.trim()}”</div>}
        {clear && current && !q.trim() && (
          <button className="mx-tpk-row tpl-pick-clear" type="button" role="option" aria-selected={false} onClick={() => pick('')}>
            <span className="tpl-pick-l">{clear}</span>
          </button>
        )}
      </div>
    </Popover>
  )
}

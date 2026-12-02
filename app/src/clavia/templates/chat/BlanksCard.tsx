// Area F — the blanks card: the values as they read in the document, the ones that change per deal ticked, the
// ones the company sets once unticked, each placeholder's name editable, + Add a placeholder, and Apply N
// Placeholders; Extract shows the first contract's value with +N for the others (feat.template-upload.scope.blanks,
// feat.template-extract.scope.blanks, kinds-template-card.md). One group per template.
import { useEffect, useRef, useState } from 'react'
import type { BlankRow, BlanksGroup } from '@/clavia/templates/api/chat'

export type { BlankRow } from '@/clavia/templates/api/chat'

const TICK = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)
const PLUS = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

function Check({ state, onClick, label, disabled }: { state: boolean | 'mixed'; onClick?: () => void; label: string; disabled?: boolean }) {
  return (
    <button className="tb-cb" type="button" role="checkbox" aria-checked={state === 'mixed' ? 'mixed' : state} aria-label={label} disabled={disabled} onClick={onClick}>
      {state === 'mixed' ? <i /> : state ? TICK : null}
    </button>
  )
}

/**
 * A placeholder's name, typed straight into its pill as the prototype's card has it (tpn-map-ph-t, contenteditable):
 * the pill is as wide as the name, Enter or Escape leaves it, and an emptied name goes back to what it was.
 */
function PhName({ name, fallback, disabled, label, onChange }: { name: string; fallback: string; disabled?: boolean; label: string; onChange: (v: string) => void }) {
  const el = useRef<HTMLSpanElement>(null)
  // the words are set from outside only when they differ, so the caret is not thrown while typing
  useEffect(() => {
    if (el.current && el.current.textContent !== name) el.current.textContent = name
  }, [name])
  return (
    <span
      ref={el}
      className="tb-ph-t"
      role="textbox"
      aria-label={label}
      contentEditable={disabled ? false : 'plaintext-only'}
      suppressContentEditableWarning
      spellCheck={false}
      onInput={(e) => onChange(e.currentTarget.textContent ?? '')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === 'Escape') {
          e.preventDefault()
          e.currentTarget.blur()
        }
      }}
      onBlur={(e) => {
        if (!(e.currentTarget.textContent ?? '').trim()) {
          e.currentTarget.textContent = fallback
          onChange(fallback)
        }
      }}
    />
  )
}

/** How many rows a group shows before "Show N more" (one group: 8, several: 5). */
const LIMIT = (many: boolean) => (many ? 5 : 8)

export default function BlanksCard({ groups: initial, onApply, busy }: { groups: BlanksGroup[]; onApply: (groups: BlanksGroup[]) => void; busy?: boolean }) {
  const [groups, setGroups] = useState<BlanksGroup[]>(() => structuredClone(initial))
  const [shown, setShown] = useState<Record<string, boolean>>({})
  const [adding, setAdding] = useState<{ group: string; value: string; name: string } | null>(null)
  const many = groups.length > 1
  const all = groups.flatMap((g) => g.rows)
  const on = all.filter((r) => r.ticked).length

  const setRow = (gid: string, rid: string, patch: Partial<BlankRow>) =>
    setGroups((gs) => gs.map((g) => (g.id === gid ? { ...g, rows: g.rows.map((r) => (r.id === rid ? { ...r, ...patch } : r)) } : g)))
  const tickAll = () => {
    const to = on !== all.length
    setGroups((gs) => gs.map((g) => ({ ...g, rows: g.rows.map((r) => ({ ...r, ticked: to })) })))
  }
  const addRow = () => {
    if (!adding || !adding.value.trim() || !adding.name.trim()) return setAdding(null)
    // PM: the book does not say whether an added value must be found in the document first (the prototype checks)
    const row: BlankRow = { id: `add-${Date.now().toString(36)}`, value: adding.value.trim(), name: adding.name.trim(), ticked: true }
    setGroups((gs) => gs.map((g) => (g.id === adding.group ? { ...g, rows: [...g.rows, row] } : g)))
    setAdding(null)
  }

  return (
    <div className="tb" role="group" aria-label="Placeholders">
      <div className="tb-r tb-hd">
        <Check state={on === all.length ? true : on ? 'mixed' : false} onClick={tickAll} label="Select all" disabled={busy} />
        <span>In the document</span>
        <span>Placeholder</span>
      </div>
      <div className="tb-body">
        {groups.map((g) => {
          const lim = LIMIT(many)
          const rows = shown[g.id] || g.rows.length <= lim + 1 ? g.rows : g.rows.slice(0, lim)
          return (
            <div key={g.id} className="tb-group">
              {many && (
                <div className="tb-g">
                  <b>{g.template}</b>
                  <span>
                    {g.rows.filter((r) => r.ticked).length} of {g.rows.length}
                  </span>
                </div>
              )}
              {rows.map((r) => (
                <div key={r.id} className={`tb-r${r.ticked ? '' : ' is-off'}`}>
                  <Check state={r.ticked} label={r.ticked ? 'Keep as written' : 'Make a placeholder'} disabled={busy} onClick={() => setRow(g.id, r.id, { ticked: !r.ticked })} />
                  <span className="tb-v">
                    <span className={`tb-vt${r.marked ? ' is-blank' : ''}`} title={r.value}>
                      {r.value}
                    </span>
                    {r.more?.length ? (
                      <span className="tb-n" title={`Also ${r.more.join(', ')}`}>
                        +{r.more.length}
                      </span>
                    ) : null}
                    {r.count && r.count > 1 ? (
                      <span className="tb-n" title={`Appears ${r.count} times`}>
                        {r.count}×
                      </span>
                    ) : null}
                  </span>
                  <span className="tb-ph" title="Rename">
                    <PhName
                      name={r.name}
                      label={`Placeholder for ${r.value}`}
                      disabled={busy}
                      fallback={initial.find((x) => x.id === g.id)?.rows.find((x) => x.id === r.id)?.name ?? r.value}
                      onChange={(v) => setRow(g.id, r.id, { name: v })}
                    />
                  </span>
                </div>
              ))}
              {rows.length < g.rows.length && (
                <button className="tb-r tb-act" type="button" onClick={() => setShown((s) => ({ ...s, [g.id]: true }))}>
                  <span />
                  <span>Show {g.rows.length - rows.length} more</span>
                </button>
              )}
              {adding?.group === g.id ? (
                <div className="tb-r is-new">
                  <Check state label="New placeholder" disabled />
                  <span className="tb-v">
                    <input
                      className="tb-in"
                      autoFocus
                      placeholder="Text as it reads, e.g. 30 days"
                      value={adding.value}
                      onChange={(e) => setAdding({ ...adding, value: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setAdding(null)
                        if (e.key === 'Enter') addRow()
                      }}
                    />
                  </span>
                  <span className="tb-ph is-new">
                    <input
                      className="tb-in tb-in-ph"
                      placeholder="Placeholder"
                      value={adding.name}
                      onChange={(e) => setAdding({ ...adding, name: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setAdding(null)
                        if (e.key === 'Enter') addRow()
                      }}
                      onBlur={addRow}
                    />
                  </span>
                </div>
              ) : (
                <button className="tb-r tb-act" type="button" disabled={busy} onClick={() => setAdding({ group: g.id, value: '', name: '' })}>
                  <span className="tb-plus">{PLUS}</span>
                  <span>Add a placeholder</span>
                </button>
              )}
            </div>
          )
        })}
      </div>
      <div className="tb-ft">
        <button className="btn btn--primary" type="button" disabled={busy || !on} onClick={() => onApply(groups)}>
          {on ? `Apply ${on} Placeholder${on === 1 ? '' : 's'}` : 'Apply'}
        </button>
      </div>
    </div>
  )
}

// The details page's Counterparty line (screen.repository-details.counterparty-name,
// legal-repository-document.set-counterparty): each of the document's names on its own line, as
// a small button that opens a box with the name, Cancel and Save, as a custom text field does; a ×
// takes that name off at once; "Add counterparty" opens an empty box whose Save adds a name at the
// end. The names are free text on this document only (dec.2026-11-15.counterparty-is-free-text-on-each-document):
// no list to pick from. Every change saves the whole list, in order, through Update's op
// `counterparties`; an empty list is allowed (legal-repository-document.set-counterparty.r.the-cross-removes-that-name).
// A Viewer sees the names as plain words (legal-repository-document.r.viewer-and-editor).
import { TextMenu, useMenuAnchor } from '@/clavia/shared/Menus'
import './repositoryCounterparties.css'

/** The list after one name's box is saved: that name replaced, the others kept in their order. */
export function replaceName(names: readonly string[], i: number, next: string): string[] {
  return names.map((n, j) => (j === i ? next : n))
}
/** The list after one name's ×. */
export function removeName(names: readonly string[], i: number): string[] {
  return names.filter((_, j) => j !== i)
}
/** The list after "Add counterparty": the new name last. */
export function addName(names: readonly string[], next: string): string[] {
  return [...names, next]
}

const X = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

/** One name: its button, its box, and its ×. */
function NameLine({ name, busy, onSave, onRemove }: { name: string; busy?: boolean; onSave: (next: string) => void; onRemove: () => void }) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <span className="rp-cpn">
      <button className="pb-st mx-st mx-st-btn mx-st-text rp-cpn-name" type="button" disabled={busy} onClick={toggle} title={name}>
        {name}
      </button>
      <button className="rp-cpn-x" type="button" aria-label="Remove counterparty" title="Remove counterparty" disabled={busy} onClick={onRemove}>
        {X}
      </button>
      {/* TextMenu: Save is off until the text has changed and is not empty; Enter saves; Escape,
          Cancel or a click outside keeps the name as it was */}
      {anchor && <TextMenu anchor={anchor} value={name} label="Counterparty" busy={busy} onClose={close} onSave={onSave} />}
    </span>
  )
}

/**
 * "Add counterparty": an empty box; Save adds the name at the end.
 *
 * With no name yet, this reads as a greyed "Set" placeholder, like every other empty Document
 * Field (LB-893: "It should currently be like other fields -> Set placeholder (greyed out), on
 * clicking a free form ... where they can edit and add counterparty") — the same button look as
 * `FieldText`'s own empty state, not the blue "Add counterparty" link, which only makes sense
 * once there is at least one name to add another one beside.
 */
function AddName({ empty, busy, onAdd }: { empty?: boolean; busy?: boolean; onAdd: (next: string) => void }) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      {empty ? (
        <button className="pb-st mx-st mx-st-btn mx-st-text" type="button" disabled={busy} onClick={toggle}>
          <span className="rqv-none">Set</span>
        </button>
      ) : (
        <button className="mx-link rp-cpn-add" type="button" disabled={busy} onClick={toggle}>
          Add counterparty
        </button>
      )}
      {anchor && <TextMenu anchor={anchor} value="" label="Counterparty" placeholder="Type a name" busy={busy} onClose={close} onSave={onAdd} />}
    </>
  )
}

export function CounterpartyNames({
  names,
  busy,
  readOnly,
  onSave,
}: {
  names: readonly string[]
  busy?: boolean
  /** a Viewer: plain words, no box, no ×, no Add counterparty */
  readOnly?: boolean
  onSave: (next: string[]) => void
}) {
  if (readOnly)
    return names.length ? (
      <span className="rp-cpns">
        {names.map((n, i) => (
          <span key={i} className="rp-cpn-ro" title={n}>
            {n}
          </span>
        ))}
      </span>
    ) : (
      <span className="rqv-none">—</span>
    )
  return (
    <span className="rp-cpns">
      {names.map((n, i) => (
        // by place, not by name: one name may be typed twice on one document
        <NameLine key={i} name={n} busy={busy} onSave={(v) => onSave(replaceName(names, i, v))} onRemove={() => onSave(removeName(names, i))} />
      ))}
      <AddName empty={names.length === 0} busy={busy} onAdd={(v) => onSave(addName(names, v))} />
    </span>
  )
}

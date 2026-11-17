// The details page's Counterparty line (screen.repository-details.counterparty-name,
// legal-repository-document.set-counterparty): each of the document's names on its own line, as
// a small button that opens a box with the name, Cancel and Save, as a custom text field does; a ×
// takes that name off at once. With no name, a greyed "Set" opens an empty box whose Save sets the
// one name. There is no "Add counterparty": a document has one counterparty for now (LB-893), and
// one that already holds several keeps showing each, with its box and ×. The names are free text on this document only (dec.2026-11-15.counterparty-is-free-text-on-each-document):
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
 * An empty Counterparty: a greyed "Set", like every other empty Document Field (`FieldText`'s own
 * empty state), opening an empty box whose Save sets the one name (LB-893).
 */
function SetName({ busy, onSet }: { busy?: boolean; onSet: (next: string) => void }) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button className="pb-st mx-st mx-st-btn mx-st-text" type="button" disabled={busy} onClick={toggle}>
        <span className="rqv-none">Set</span>
      </button>
      {anchor && <TextMenu anchor={anchor} value="" label="Counterparty" placeholder="Type a name" busy={busy} onClose={close} onSave={onSet} />}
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
  /** a Viewer: plain words, no box, no ×, no Set */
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
  // straight in the value cell, not inside the `.rp-cpns` column, so its box is End date's (LB-893)
  if (!names.length) return <SetName busy={busy} onSet={(v) => onSave([v])} />
  return (
    <span className="rp-cpns">
      {names.map((n, i) => (
        // by place, not by name: one name may be typed twice on one document
        <NameLine key={i} name={n} busy={busy} onSave={(v) => onSave(replaceName(names, i, v))} onRemove={() => onSave(removeName(names, i))} />
      ))}
    </span>
  )
}

// Choosing from a list (the reference's mxPick): tick the ones you want, in
// named groups, one or many, then Add.
import { useState } from 'react'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'

export interface PickItem {
  id: string
  label: string
  sub?: string
}

const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

export default function PickDialog({
  title,
  sub,
  groups,
  one = false,
  action = 'Add',
  onDone,
  onClose,
}: {
  title: string
  sub?: string
  groups: { label?: string; items: PickItem[] }[]
  one?: boolean
  action?: string
  onDone: (ids: string[]) => void
  onClose: () => void
}) {
  const [chosen, setChosen] = useState<string[]>([])
  const rows = groups.filter((g) => g.items.length)
  const toggle = (id: string) => setChosen((c) => (one ? (c[0] === id ? [] : [id]) : c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))
  return (
    <ClaviaDialog label={title} className="pb-src" onClose={onClose}>
      {(close) => (
        <>
          <header className="pb-dlg-head">
            <div className="pb-src-head">
              <span>
                <h2 className="pb-dlg-t pb-src-t">{title}</h2>
                {sub && <span className="pb-src-where">{sub}</span>}
              </span>
            </div>
            <CloseX onClick={close} />
          </header>
          {rows.length ? (
            <div className="pb-src-list mx-pick-list">
              {rows.map((g, gi) => (
                <div key={gi} style={{ display: 'contents' }}>
                  {g.label && <div className="mx-pick-sec">{g.label}</div>}
                  {g.items.map((it) => (
                    <button key={it.id} className="pb-src-f" type="button" role={one ? 'radio' : 'checkbox'} aria-checked={chosen.includes(it.id)} onClick={() => toggle(it.id)}>
                      <span className="pb-src-box">
                        <Check />
                      </span>
                      <span className="pb-src-n">{it.label}</span>
                      {it.sub && <span className="mx-pick-sub">{it.sub}</span>}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <p className="mx-pick-none">Nothing left to add.</p>
          )}
          <footer className="pb-src-foot">
            <button className="btn btn-quiet" type="button" onClick={close}>
              Cancel
            </button>
            <button
              className="btn btn--primary"
              type="button"
              disabled={!chosen.length}
              onClick={() => {
                close()
                onDone(chosen)
              }}
            >
              {!one && chosen.length > 1 ? `${action} ${chosen.length}` : action}
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}

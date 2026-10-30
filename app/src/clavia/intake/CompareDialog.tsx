// Compare (the reference's compareDialog): pick the original and the revised
// — any document, any version — and keep the redline as a new document beside
// the others, or, when both sides are the same document, as its next version.
//
// NOTHING IMPORTS THIS YET, AND THAT IS NOT AN OVERSIGHT. It was reported as a gap — the
// component exists and no document menu offers Compare — so here is why it is still on the
// shelf rather than wired up:
//
//   1. There is no compare binding or wrapper in the data layer. `onRun` has to reach
//      `Legal Document | Compare` (`6add049d4c0e205463f2d4de`), which needs a datasource
//      created and a wrapper written; neither exists.
//   2. That automation's text mode is blocked by LB-76 — `/api/doc` answers 404 for every
//      verb on this tenant, so a compare cannot complete even once it is wired.
//   3. `legal_document` holds zero rows tenant-wide, so there is no second version of
//      anything to compare against.
//
// Wiring it today would add a menu item that always fails. When LB-76 is served and
// documents exist, this component is ready and the work is the binding plus `onRun`.
import { useState } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'

export interface Side {
  di: number
  k: number
}

const X = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export default function CompareDialog({
  docs,
  start,
  short,
  onRun,
  onClose,
}: {
  docs: IntakeDocument[]
  start: Side
  short: (d: IntakeDocument) => string
  onRun: (a: Side, b: Side, asVersion: boolean, name: string) => void
  onClose: () => void
}) {
  const [a, setA] = useState<Side>({ di: start.di, k: Math.max(0, start.k - 1) })
  const [b, setB] = useState<Side>(start)
  const [asVersion, setAsVersion] = useState<boolean | null>(null)
  const [name, setName] = useState<string | null>(null)
  const [ver, setVer] = useState<string | null>(null)
  const same = a.di === b.di
  const nextV = docs[b.di]!.versions.length + 1
  const autoName = same ? `${short(docs[b.di]!)} — v${a.k + 1} vs v${b.k + 1}` : `${short(docs[a.di]!)} v${a.k + 1} vs ${short(docs[b.di]!)} v${b.k + 1}`
  const autoVer = `Redline of v${a.k + 1} and v${b.k + 1}`
  const as = !same && asVersion ? null : asVersion
  const can = as !== null && (as ? (ver ?? autoVer).trim() : (name ?? autoName).trim())

  const side = (label: string, s: Side, set: (s: Side) => void) => (
    <div className="mx-cmp-side">
      <span className="mx-rqf-l">{label}</span>
      <div className="mx-cmp-vrow" style={{ display: 'flex', gap: 8 }}>
        <select className="mx-rqf-in" value={s.di} onChange={(e) => set({ di: Number(e.target.value), k: docs[Number(e.target.value)]!.versions.length - 1 })} style={{ flex: 1 }}>
          {docs.map((d, i) => (
            <option key={d.id} value={i}>
              {short(d)}
            </option>
          ))}
        </select>
        <select className="mx-rqf-in" value={s.k} onChange={(e) => set({ ...s, k: Number(e.target.value) })} style={{ width: 'auto' }}>
          {docs[s.di]!.versions.map((v, i) => (
            <option key={i} value={i}>
              v{i + 1} · {v.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
  const radio = (k: boolean, t: string, sub: string, disabled = false) => (
    <button className={`mx-cmp-sv${as === k ? ' is-on' : ''}`} type="button" role="radio" aria-checked={as === k} disabled={disabled} onClick={() => setAsVersion(k)}>
      <span className="mx-rule-radio" />
      <span className="mx-cmp-sv-m">
        <span className="mx-cmp-sv-n">{t}</span>
        <span className="mx-cmp-sv-s">{sub}</span>
      </span>
    </button>
  )

  return (
    <ClaviaDialog label="Compare versions" className="mx-rqf mx-cmp" onClose={onClose}>
      {(close) => (
        <>
          <header className="mx-rqf-head">
            <div>
              <h2 className="pb-dlg-t">Compare</h2>
            </div>
            <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
              {X}
            </button>
          </header>
          <div className="mx-rqf-body mx-cmp-body">
            <div className="mx-cmp-card" style={{ display: 'grid', gap: 14 }}>
              {side('Original', a, setA)}
              {side('Revised', b, setB)}
            </div>
          </div>
          <div className="mx-cmp-save" role="radiogroup" aria-label="Save as">
            <div className="mx-cmp-h">
              <b>Save as</b>
            </div>
            {radio(false, 'New document', 'Creates a new document with the redline, listed beside the others. The originals stay as they are.')}
            {as === false && (
              <label className="mx-cmp-more">
                <input className="mx-rqf-in" value={name ?? autoName} onChange={(e) => setName(e.target.value)} aria-label="Document name" />
              </label>
            )}
            {radio(true, 'New version', same ? `Creates v${nextV} of ${short(docs[b.di]!)}, with the changes tracked. It becomes the working version.` : 'Only when both sides are the same document.', !same)}
            {as === true && (
              <label className="mx-cmp-more">
                <span className="mx-cmp-more-l">Version name</span>
                <span className="mx-cmp-vrow">
                  <span>v{nextV}</span>
                  <input className="mx-rqf-in" value={ver ?? autoVer} onChange={(e) => setVer(e.target.value)} aria-label="Version name" />
                </span>
              </label>
            )}
          </div>
          <footer className="mx-rqf-foot">
            <button className="pb-btn" type="button" onClick={close}>
              Cancel
            </button>
            <button
              className="pb-btn pb-btn--primary"
              type="button"
              disabled={!can}
              title={as === null ? 'Choose where to keep it' : undefined}
              onClick={() => {
                close()
                onRun(a, b, !!as, (as ? (ver ?? autoVer) : (name ?? autoName)).trim())
              }}
            >
              Compare
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}

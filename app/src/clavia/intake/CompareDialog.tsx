// Compare (the reference's compareDialog) in modules-work.js: pick the old and the new — any
// document, any version — and keep the redline as a new document beside the others, or, when
// both sides are the same document, as its next version.
//
// ON SINCE 2026-11-03 (LB-194, LB-76). The version menu and a document's ⋯ menu open it, for the
// legal side: `onRun` reaches `Legal Document | Compare` (`6add049d4c0e205463f2d4de`) through
// `useCompareDocuments`, and that automation reads both sides' text through `/api/doc`, so a
// version added before editing was ready (no editable doc) cannot be a side. Each side is read as
// it stands now, from its own editable doc when it has one (LB-561).
// `compareRun.ts` turns the two sides into the automation's input.
//
// The reference's last picker row, "Upload a document", is not here yet: an upload from inside
// the dialog needs the request page's add-document flow to hand back the new document.
import { useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { DocVersion, IntakeDocument } from '@/clavia/data/intake'
import { pbWhen } from '@/clavia/data/pbFormat'
import ClaviaDialog, { DialogEscapeOwner } from '@/clavia/shared/ClaviaDialog'
import { Tile, extOf } from '@/clavia/shared/cells'

export interface Side {
  di: number
  k: number
}

const icon = (d: string, size: number) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)
const X = icon('M6 6l12 12M18 6 6 18', 14)
const CHEV = <span className="mx-cmp-chev">{icon('m7 10 5 5 5-5', 14)}</span>
const TICK = icon('m5 12.5 4.5 4.5L19 7.5', 15)

/** A version that is itself a redline — a comparison saved as a document, or as a version of
 *  one. Since LB-480 it is compared like any version once it has text; one saved before that has
 *  none, and the text test below leaves it out. */
export const isRedlineVersion = (v: DocVersion) => !!v.cmp || ((v as { redline?: unknown[] }).redline ?? []).length > 0

/** A comparison kept as a document of its own: every version of it is a redline. */
export const isComparisonDoc = (d: IntakeDocument) => d.versions.length > 0 && d.versions.every(isRedlineVersion)

/** The places in a document's list a compare can use: every version with text, a comparison included. */
// a side needs text Compare can read: an editable doc behind it (a version added before editing was
// ready, a PDF, or a comparison saved before LB-480 has none and would only be refused after the
// dialog closed). A comparison is compared like any version (legal-document.add.r.a-comparison-takes-new-versions).
// LB-561: a version with its own editable doc is a side as it stands now, typed words and all
// (legal-document.r.a-comparison-shows-each-version-as-it-stands-now); Compare reads it there.
const usable = (d: IntakeDocument | undefined) =>
  d ? d.versions.flatMap((v, k) => (v.artifactId || (d.artifactId && v.hasText !== false) ? [k] : [])) : []

/** Every version a compare can start from: one of these short of two, and there is nothing to compare. */
export const comparableVersions = (docs: IntakeDocument[]): Side[] => docs.flatMap((d, di) => usable(d).map((k) => ({ di, k })))

/** one side as the dialog holds it: which document, by id, and which version (its place in the list) */
type Pick = { id: string; k: number }
const samePick = (p: Pick, q: Pick) => p.id === q.id && p.k === q.k
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`

type Item = { key: string; on: boolean; off?: boolean; body: ReactNode; run: () => void }

/** A small list hanging from a button, the chosen one ticked (the reference's `drop`). */
function Drop({ anchor, label, items, onClose }: { anchor: HTMLElement; label: string; items: Item[]; onClose: () => void }) {
  const owner = useContext(DialogEscapeOwner)
  const el = useRef<HTMLDivElement>(null)
  const r = anchor.getBoundingClientRect()
  // the latest onClose, so a parent re-render (the page's refresh timer) neither re-binds the
  // listeners nor moves the focus back to the ticked row
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    // the chosen row, or the first that can be picked, takes the focus once: the list works from the keyboard
    const rows = [...(el.current?.querySelectorAll<HTMLButtonElement>('.mx-tpk-row:not(:disabled)') ?? [])]
    ;(rows.find((x) => x.classList.contains('is-on')) ?? rows[0])?.focus()
  }, [])
  useEffect(() => {
    const shut = () => closeRef.current()
    const out = (e: MouseEvent) => !el.current?.contains(e.target as Node) && !anchor.contains(e.target as Node) && shut()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        shut()
        anchor.focus()
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const list = [...(el.current?.querySelectorAll<HTMLButtonElement>('.mx-tpk-row:not(:disabled)') ?? [])]
        const at = list.indexOf(document.activeElement as HTMLButtonElement)
        const down = e.key === 'ArrowDown'
        list[at < 0 ? (down ? 0 : list.length - 1) : (at + (down ? 1 : list.length - 1)) % list.length]?.focus()
      } else if (e.key === 'Tab') {
        // a listbox closes on Tab; focus goes back to its button, inside the dialog
        e.preventDefault()
        shut()
        anchor.focus()
      }
    }
    // it hangs at a fixed spot under its button: when the page moves, it goes
    const moved = (e: Event) => !el.current?.contains(e.target as Node) && shut()
    addEventListener('mousedown', out, true)
    addEventListener('keydown', key, true)
    addEventListener('scroll', moved, true)
    addEventListener('resize', shut)
    return () => {
      removeEventListener('mousedown', out, true)
      removeEventListener('keydown', key, true)
      removeEventListener('scroll', moved, true)
      removeEventListener('resize', shut)
    }
  }, [anchor])
  return createPortal(
    <div
      ref={el}
      className="mx-tpk mx-cmp-pop"
      role="listbox"
      aria-label={label}
      data-own-escape={owner ?? undefined}
      style={{ width: Math.max(r.width, 240), left: r.left, top: r.bottom + 6, zIndex: 200 }}
    >
      {items.map((it) => (
        <button
          key={it.key}
          className={`mx-tpk-row${it.on ? ' is-on' : ''}`}
          type="button"
          role="option"
          aria-selected={it.on}
          disabled={!!it.off}
          onClick={() => {
            it.run()
            onClose()
            anchor.focus()
          }}
        >
          {it.body}
          <span className="mx-tpk-tick">{it.on ? TICK : null}</span>
        </button>
      ))}
    </div>,
    document.querySelector('.cv-app') ?? document.body,
  )
}

export default function CompareDialog({
  docs,
  start,
  short,
  onRun,
  onClose,
}: {
  docs: IntakeDocument[]
  /** the document the menu was opened from. As in the reference, the new side starts on its
   *  latest version (not `k`), and the old side on the one before it. */
  start: Side
  short: (d: IntakeDocument) => string
  onRun: (a: Side, b: Side, asVersion: boolean, name: string) => void
  onClose: () => void
}) {
  // Each side is held by DOCUMENT ID, not list index: the list is rebuilt on every refresh (a
  // window focus, the Word timer), so an index could point at another document, or nothing.
  const at = (id: string) => docs.findIndex((d) => d.id === id)
  const real = docs.flatMap((d, di) => (usable(d).length ? [di] : []))
  const [b, setB] = useState<Pick>(() => {
    const d = docs[start.di]
    const ks = usable(d)
    if (d && ks.length) return { id: d.id, k: ks[ks.length - 1]! }
    // opened from a comparison: the last version there is to compare
    const all = comparableVersions(docs)
    const last = all[all.length - 1]
    return last ? { id: docs[last.di]!.id, k: last.k } : { id: '', k: 0 }
  })
  const [a, setA] = useState<Pick>(() => {
    const ks = usable(docs[at(b.id)])
    const before = ks.filter((k) => k < b.k)
    if (before.length) return { id: b.id, k: before[before.length - 1]! }
    const other = comparableVersions(docs).find((x) => !(docs[x.di]!.id === b.id && x.k === b.k))
    return other ? { id: docs[other.di]!.id, k: other.k } : { id: '', k: 0 }
  })
  const [asVersion, setAsVersion] = useState<boolean | null>(null)
  const [name, setName] = useState<string | null>(null)
  const [ver, setVer] = useState<string | null>(null)
  const [open, setOpen] = useState<{ anchor: HTMLElement; label: string; items: Item[] } | null>(null)
  const nameIn = useRef<HTMLInputElement>(null)
  const verIn = useRef<HTMLInputElement>(null)

  const sa: Side = { di: at(a.id), k: a.k }
  const sb: Side = { di: at(b.id), k: b.k }
  // a side whose document or version went while the dialog was open: there is nothing left to compare
  const gone = sa.di < 0 || sb.di < 0 || !docs[sa.di]!.versions[sa.k] || !docs[sb.di]!.versions[sb.k]
  useEffect(() => {
    if (gone) onClose()
  }, [gone, onClose])

  useEffect(() => {
    if (asVersion === null) return
    ;(asVersion ? verIn : nameIn).current?.focus()
  }, [asVersion])

  const shutDrop = useCallback(() => setOpen(null), [])
  // the focus moves into the dialog when it opens, onto the Old document's button (it opens from a menu)
  const firstRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    firstRef.current?.querySelector<HTMLButtonElement>('.mx-cmp-pick')?.focus()
  }, [])

  if (gone) return null

  const da = docs[sa.di]!
  const db = docs[sb.di]!
  const same = a.id === b.id
  const nextV = db.versions.length + 1
  const autoName = same ? `${short(db)} — v${a.k + 1} vs v${b.k + 1}` : `${short(da)} v${a.k + 1} vs ${short(db)} v${b.k + 1}`
  const autoVer = `Redline of v${a.k + 1} and v${b.k + 1}`
  // a different document can't become this one's version, and nor can one out for signature,
  // signed, or open in Word right now: a redline would become its working version under them
  const held = !!(db.locked || db.editor)
  const as = (!same || held) && asVersion ? null : asVersion
  const can = as !== null && !samePick(a, b) && !!(as ? (ver ?? autoVer).trim() : (name ?? autoName).trim())

  const run = () => {
    if (!can) return
    onRun(sa, sb, !!as, (as ? (ver ?? autoVer) : (name ?? autoName)).trim())
  }

  const verRow = (d: IntakeDocument, k: number, mark: string) => {
    const v: DocVersion = d.versions[k]!
    return (
      <>
        <span className={`mx-cmp-v is-${mark}`}>v{k + 1}</span>
        <span className="mx-cmp-t">
          <b>{v.name}</b>
          <span>
            {v.by} · {pbWhen(v.when)}
          </span>
        </span>
      </>
    )
  }

  /** the list under a button, or, pressed again while it is open, no list */
  const toggle = (anchor: HTMLElement, label: string, items: () => Item[]) =>
    setOpen((o) => (o?.anchor === anchor ? null : { anchor, label, items: items() }))

  /* each side: its dot, Old or New, the document, then which version of it */
  const row = (label: string, side: 'old' | 'new', cur: Pick, set: (p: Pick) => void, other: Pick) => {
    const d = docs[at(cur.id)]!
    return (
      <div className={`mx-cmp-row2 is-${side}`}>
        <span className="mx-cmp-dot2" aria-hidden="true" />
        <span className="mx-cmp-lab">{label}</span>
        <button
          className="mx-cmp-pick mx-cmp-doc"
          type="button"
          aria-haspopup={real.length < 2 ? undefined : 'listbox'}
          aria-disabled={real.length < 2 || undefined}
          aria-label={`${label} document: ${short(d)}`}
          onClick={(e) => {
            if (real.length < 2) return
            toggle(e.currentTarget, `${label} document`, () =>
              real.map((di) => {
                const x = docs[di]!
                return {
                  key: x.id,
                  on: x.id === cur.id,
                  body: (
                    <>
                      <Tile kind="file" ext={extOf(x.versions[x.versions.length - 1]?.file || x.title)} />
                      <span className="mx-cmp-t">
                        <b>{short(x)}</b>
                        <span>{plural(usable(x).length, 'version')}</span>
                      </span>
                    </>
                  ),
                  run: () => {
                    if (x.id === cur.id) return
                    // its latest, or the one before when that is the other side
                    const ks = usable(x)
                    let k = ks[ks.length - 1]!
                    if (samePick({ id: x.id, k }, other) && ks.length > 1) k = ks[ks.length - 2]!
                    set({ id: x.id, k })
                  },
                }
              }),
            )
          }}
        >
          <span className="mx-cmp-t">
            <b>{short(d)}</b>
          </span>
          {CHEV}
        </button>
        <button
          className={`mx-cmp-vpick is-${side}`}
          type="button"
          aria-haspopup="listbox"
          aria-label={`${label} version: v${cur.k + 1}`}
          onClick={(e) =>
            // newest first; the version on the other side can't be picked again
            toggle(e.currentTarget, `${label} version`, () =>
              usable(d)
                .reverse()
                .map((k) => ({
                  key: String(k),
                  on: k === cur.k,
                  off: samePick({ id: d.id, k }, other),
                  body: verRow(d, k, k === cur.k ? side : 'plain'),
                  run: () => set({ id: d.id, k }),
                })),
            )
          }
        >
          v{cur.k + 1}
          {CHEV}
        </button>
      </div>
    )
  }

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
    <ClaviaDialog label="Compare versions" className="mx-rqf mx-cmp" dimClassName="mx-rqf-dim" onClose={onClose}>
      {(close) => (
        <div
          style={{ display: 'contents' }}
          onKeyDown={(e) => {
            // Enter in a name field runs it; on a button it stays that button's own press
            if (e.key !== 'Enter' || open || !(e.target instanceof HTMLInputElement)) return
            e.preventDefault()
            if (can) {
              close()
              run()
            }
          }}
        >
          <header className="mx-rqf-head">
            <div>
              <h2 className="pb-dlg-t">Compare</h2>
            </div>
            <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
              {X}
            </button>
          </header>
          <div className="mx-rqf-body mx-cmp-body">
            <div className="mx-cmp-card" ref={firstRef}>
              {row('Old', 'old', a, setA, b)}
              {row('New', 'new', b, setB, a)}
            </div>
          </div>
          <div className="mx-cmp-save" role="radiogroup" aria-label="Save as">
            <div className="mx-cmp-h">
              <b>Save as</b>
            </div>
            {radio(false, 'New document', 'Creates a new document with the redline, listed beside the others. The originals stay as they are.')}
            <label className="mx-cmp-more" hidden={as !== false}>
              <span className="mx-cmp-more-l">Name</span>
              <input ref={nameIn} className="mx-rqf-in mx-cmp-in" type="text" aria-label="Name" value={name ?? autoName} onChange={(e) => setName(e.target.value)} />
            </label>
            {radio(
              true,
              'New version',
              !same
                ? 'Only when both sides are the same document.'
                : held
                  ? `${short(db)} is ${db.locked ? 'out for signature or signed' : 'open in Word'}, so a redline cannot become its version.`
                  : `Creates v${nextV} of ${short(db)}, with the changes tracked. It becomes the working version.`,
              !same || held,
            )}
            <div className="mx-cmp-more" hidden={as !== true}>
              <label className="mx-cmp-more">
                <span className="mx-cmp-more-l">Version name</span>
                <span className="mx-cmp-vrow">
                  <span className="mx-cmp-v is-new mx-cmp-vno">v{nextV}</span>
                  <input ref={verIn} className="mx-rqf-in mx-cmp-in" type="text" aria-label="Version name" value={ver ?? autoVer} onChange={(e) => setVer(e.target.value)} />
                </span>
              </label>
            </div>
          </div>
          <footer className="mx-rqf-foot">
            <button className="pb-btn" type="button" onClick={close}>
              Cancel
            </button>
            <button
              className="pb-btn pb-btn--primary"
              type="button"
              disabled={!can}
              data-tip={as === null ? 'Choose where to keep it' : undefined}
              title={as === null ? 'Choose where to keep it' : undefined}
              onClick={() => {
                close()
                run()
              }}
            >
              Compare
            </button>
          </footer>
          {open && <Drop anchor={open.anchor} label={open.label} items={open.items} onClose={shutDrop} />}
        </div>
      )}
    </ClaviaDialog>
  )
}

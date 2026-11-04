// What the Compare dialog's choice becomes on the wire (LB-194): the two sides it picked, by
// list position, turned into `Legal Document | Compare`'s document ids and stored version
// numbers.
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LegalDocumentCompareInput } from '@/data/automationTypes'
import type { Side } from '@/clavia/intake/CompareDialog'

/** A version's number as the automation takes it: its place in the stored `versions` list,
 *  from 1 (the automation reads `vs[n - 1]`). The live row carries that place as `position`
 *  — the list here is sorted by `n`, which can differ from it (a legacy row with no `n`, a
 *  gap), so `position` comes first, as Open in Word's does; then `n`, then the place here. */
const storedN = (d: IntakeDocument, k: number) => {
  const v = d.versions[k] as (IntakeDocument['versions'][number] & { position?: number }) | undefined
  return v?.position ?? v?.n ?? k + 1
}

/** The automation's input for one Compare, or a sentence saying why there is none. */
export function compareInput(
  docs: IntakeDocument[],
  a: Side,
  b: Side,
  asVersion: boolean,
  name: string,
): LegalDocumentCompareInput | { refused: string } {
  const from = docs[a.di]
  const to = docs[b.di]
  if (!from?.versions[a.k] || !to?.versions[b.k]) return { refused: 'One of those versions is no longer on this request.' }
  if (a.di === b.di && a.k === b.k) return { refused: 'Pick two different versions to compare.' }
  // the automation refuses this too; saying it here spares a run
  if (asVersion && from.id !== to.id) return { refused: 'A comparison is saved as a new version only within one document.' }
  return {
    fromDocumentId: from.id,
    toDocumentId: to.id,
    fromVersion: storedN(from, a.k),
    toVersion: storedN(to, b.k),
    name: name.trim() || undefined,
    saveAs: asVersion ? 'version' : 'document',
  }
}

/** What the page shows while one Compare runs (LB-481), in the reference's words
 *  (modules-work.js compareInto): the row the redline will be, and the pane's card. */
export interface CompareWork {
  /** the pending row's name: the typed name of a new document, else the reference's own */
  name: string
  /** the card's head: Comparing v<a> with v<b> */
  head: string
  /** under it: the one document, or both */
  sub: string
  steps: string[]
}

export function compareWork(
  docs: IntakeDocument[],
  a: Side,
  b: Side,
  asVersion: boolean,
  name: string,
  short: (d: IntakeDocument) => string,
): CompareWork | null {
  const from = docs[a.di]
  const to = docs[b.di]
  const va = from?.versions[a.k]
  const vb = to?.versions[b.k]
  if (!from || !to || !va || !vb) return null
  const two = from.id !== to.id
  const auto = two ? `${short(from)} v${a.k + 1} vs ${short(to)} v${b.k + 1}` : `${short(to)} — v${a.k + 1} vs v${b.k + 1}`
  return {
    // a version's name is the version's, not the row's: the reference shows its own there too
    name: (!asVersion && name.trim()) || auto,
    head: `Comparing v${a.k + 1} with v${b.k + 1}`,
    sub: two ? `${short(from)} and ${short(to)}` : short(to),
    steps: [`Reading v${a.k + 1} · ${va.name}`, `Reading v${b.k + 1} · ${vb.name}`, 'Lining up the clauses', 'Marking every change'],
  }
}

/** The reference moves one step every 1.6 s. `Legal Document | Compare` answers once, with no
 *  word on how far it got, so the steps are paced by time and the last one stays the one
 *  running until the answer comes: no tick says a step is done that may not be. */
export const COMPARE_STEP_MS = 1600
export const stepAt = (elapsedMs: number, count: number) => Math.max(0, Math.min(Math.floor(elapsedMs / COMPARE_STEP_MS), count - 1))

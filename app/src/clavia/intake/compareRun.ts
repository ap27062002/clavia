// What the Compare dialog's choice becomes on the wire (LB-194): the two sides it picked, by
// list position, turned into `Legal Document | Compare`'s document ids and stored version
// numbers.
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LegalDocumentCompareInput } from '@/data/automationTypes'
import type { Side } from '@/clavia/intake/CompareDialog'
import { dummyCount, plural, type WorkStep } from '@/clavia/shared/workingSteps'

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
 *  (modules-work.js compareInto): the row the redline will be, and the pane's working card. */
export interface CompareWork {
  /** the pending row's name: the typed name of a new document, else the reference's own */
  name: string
  /** kept as the next version of `docId` (no row of its own), or as a new document */
  asVersion: boolean
  /** the document the newer side belongs to: the one a version is added to */
  docId: string
  /** the next version's number on that document, for its row's line while the redline is made */
  nextV: number
  /** the two versions compared, as v<a> and v<b> */
  pair: [number, number]
  /** the card's title: Comparing <side> with <side>, or v<a> with v<b> of <document> */
  head: string
  /** under it: each side and its version's name */
  sub: string
  /** Reading each side, with its version name once ticked, then the two the automation does */
  steps: WorkStep[]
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
  // each side named with its document, so two v1s never read as "v1 with v1"
  const bare = (d: IntakeDocument) => short(d).replace(/\.\w+$/, '')
  const sideA = `${bare(from)} v${a.k + 1}`
  const sideB = `${bare(to)} v${b.k + 1}`
  const seed = `${from.id}:${a.k}:${to.id}:${b.k}`
  return {
    // a version's name is the version's, not the row's: the reference shows its own there too
    name: (!asVersion && name.trim()) || auto,
    asVersion,
    docId: to.id,
    nextV: to.versions.length + 1,
    pair: [a.k + 1, b.k + 1],
    head: two ? `Comparing ${sideA} with ${sideB}` : `Comparing v${a.k + 1} with v${b.k + 1} of ${bare(to)}`,
    // each side with its version's name, as the prototype's compareInto says it (PR #394)
    sub: `${sideA} · ${va.name} and ${sideB} · ${vb.name}`,
    // `Legal Document | Compare` answers with no clause or change counts, so these two are
    // dummies, as the PM chose on LB-559 ("3> dummy for all"): the same for the same two versions
    steps: [
      { label: `Reading ${sideA}`, meta: va.name },
      { label: `Reading ${sideB}`, meta: vb.name },
      { label: 'Lining up the clauses', meta: plural(dummyCount(`${seed}:clauses`, 8, 24), 'clause') },
      { label: 'Marking every change', meta: plural(dummyCount(`${seed}:changes`, 1, 12), 'change') },
    ],
  }
}

/** A pending row of its own only for a comparison kept as a new document: a comparison kept as
 *  the next version is no new document, so it adds no row (LB-492 QA, 2026-11-11). */
export const showsPendingRow = (w: CompareWork) => !w.asVersion

/** The line a document's row shows while a comparison is being made as its next version, or null. */
export const compareBusyLine = (w: CompareWork, docId: string) =>
  w.asVersion && w.docId === docId ? `Making v${w.nextV} · redline of v${w.pair[0]} and v${w.pair[1]}` : null

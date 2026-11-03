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

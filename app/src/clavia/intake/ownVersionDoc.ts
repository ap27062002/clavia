// Every version is editable, the versions stored before every version was editable included: the
// PM's ruling 2 of 2026-11-09 (PR #496, pm:request-2026-11-09-versioning-five-rulings.md), which
// overruled dec.2026-11-10.only-new-versions-get-an-editable-copy. A version stored before has no
// editable doc of its own (`versions[n].artifactId`); before its first edit or open for editing it
// gets one from `Legal Document | Add` `op: "ownDoc"` (idempotent: one that already has a doc
// answers it), and then that version's own doc is opened. While it is made the page says so; when
// it cannot be made the page says why and the version stays read only.
//
// The page (RequestPage), the chat's document panel (RequestDocumentArtifact) and Open in Word
// (requestDocuments `useDocumentFiles`) all make it through `useVersionDocs`, so a version is made
// once however it is reached.

import { useCallback, useMemo, useState } from 'react'
import { ENTITY, useOwnVersionDoc, useRefresh } from '@/data'
import { failureMessage } from '@/data/callable'
import { versionDocOf, versionLocked } from './versionDoc'

interface DocLike {
  id: string
  artifactId?: string
  locked?: boolean
  /** signed: no version of it is made editable (versionLocked, LB-862) */
  signing?: string
  versions: readonly { n?: number; artifactId?: string; locked?: boolean; position?: number }[]
}

/** Where the version at `index` is in the stored list, from 1: what `op: "ownDoc"` names it by. */
export const storedPlace = (doc: Pick<DocLike, 'versions'>, index: number) => doc.versions[index]?.position ?? index + 1

/** What the page says when a version's own doc could not be made and no reason came back. */
const OWN_DOC_FAILED = 'Its editable copy could not be made.'

/** One version's own doc being made, made, or not made. */
export type OwnDocState = { making: true } | { artifactId: string } | { error: string }

export const ownDocKey = (documentId: string, place: number) => `${documentId}:${place}`

/**
 * Whether the page makes the version at `index` its own doc as legal opens it: legal only (Add
 * refuses anyone else), a version that has none, not one out for signature or signed (it stays read
 * only and is never typed into), and not one already tried and failed (Try again asks again).
 */
export function needsOwnDoc(doc: DocLike, index: number, opts: { legal: boolean; state?: OwnDocState }): boolean {
  if (!opts.legal || !doc.versions[index] || versionDocOf(doc, index)) return false
  if (versionLocked(doc, index)) return false
  return !opts.state
}

/** The page's line for a version whose own doc is being made, or could not be made. */
export function ownDocLine(state: OwnDocState | undefined, label: string): string | null {
  if (!state) return null
  if ('making' in state) return `Making ${label} editable…`
  if ('error' in state) return `${label} could not be made editable: ${state.error}`
  return null
}

/**
 * The making itself, apart from React so its rules have tests: `ensure` answers a version's own
 * doc, calling `make` (`op: "ownDoc"` with the version's stored place) only when it has none, once
 * per version however many ask at once, and tells `onState` each step: making, made, or why not.
 */
export function ownDocRunner(o: {
  make: (input: { documentId: string; version: number }) => Promise<string>
  onState: (key: string, state: OwnDocState) => void
  onMade?: () => void
}) {
  const flights = new Map<string, Promise<string>>()
  return (doc: DocLike, index: number): Promise<string> => {
    const own = versionDocOf(doc, index)
    if (own) return Promise.resolve(own)
    const place = storedPlace(doc, index)
    const key = ownDocKey(doc.id, place)
    const flying = flights.get(key)
    if (flying) return flying
    o.onState(key, { making: true })
    const run = o
      .make({ documentId: doc.id, version: place })
      .then((artifactId) => {
        o.onState(key, { artifactId })
        o.onMade?.()
        return artifactId
      })
      .catch((failure: unknown) => {
        // the automation's own reason when it answered no; for a call that never landed, the
        // platform's sentence, never the network layer's raw `[UAFetchError] <url> : [id]` line
        const error = failureMessage(failure, OWN_DOC_FAILED) || OWN_DOC_FAILED
        o.onState(key, { error })
        throw failure instanceof Error ? failure : new Error(error)
      })
      .finally(() => flights.delete(key))
    flights.set(key, run)
    return run
  }
}

/**
 * Each version's own doc, made on demand. `docOf` reads a version's doc, the one just made
 * included (before the document is read again); `ensure` makes it when it has none and answers it
 * (`ownDocRunner`); `stateOf` is what the page shows meanwhile.
 */
export function useVersionDocs() {
  const { ownVersionDoc } = useOwnVersionDoc()
  const refresh = useRefresh()
  const [states, setStates] = useState<Record<string, OwnDocState>>({})

  const stateOf = useCallback((doc: Pick<DocLike, 'id' | 'versions'>, index: number) => states[ownDocKey(doc.id, storedPlace(doc, index))], [states])

  const docOf = useCallback(
    (doc: DocLike, index: number): string | undefined => {
      const own = versionDocOf(doc, index)
      if (own) return own
      const s = states[ownDocKey(doc.id, storedPlace(doc, index))]
      return s && 'artifactId' in s ? s.artifactId : undefined
    },
    [states],
  )

  // one runner while the call and refresh stay the same (react-query keeps them): its flights dedupe the calls
  const ensure = useMemo(
    () =>
      ownDocRunner({
        make: ownVersionDoc,
        onState: (key, state) => setStates((s) => ({ ...s, [key]: state })),
        // the row now names the version's doc: read it again so every reader has it
        onMade: () => refresh(ENTITY.legalDocument),
      }),
    [ownVersionDoc, refresh],
  )

  /** Try again after a failure: forget it, then make it again. */
  const retry = useCallback(
    (doc: DocLike, index: number) => {
      const key = ownDocKey(doc.id, storedPlace(doc, index))
      setStates((s) => {
        const next = { ...s }
        delete next[key]
        return next
      })
      void ensure(doc, index).catch(() => undefined)
    },
    [ensure],
  )

  return { docOf, ensure, stateOf, retry }
}

export type VersionDocs = ReturnType<typeof useVersionDocs>

// The two calls behind Word ↔ page live sync (LB-535, LB-433).
//
// `useWordAddinSync` is what the Clavia Word add-in calls while its pane is open in Word
// (`Legal Document | Word Add-in`, src/word/live). `useSyncDocumentNow` is what the request page
// calls every 2 s while a Word session is live on a document (`Legal Document | Sync Now`, see
// `WORD_LIVE_SYNC_EVERY_MS` in ./liveSync). Both answer `ok`, and say no with `ok: false` and an
// `error`; `busy: true` means another sync of the same document is running and nothing was done.
// Neither throws on `ok: false`: the callers decide (the add-in tries a busy apply again, the page
// backs off).
import { useCallback } from 'react'
import { useCallable, type AutomationOutcome } from './callable'
import { SYNC_DOCUMENT_NOW, WORD_ADDIN_SYNC } from './callables'
import type { SyncDocumentNowInput, SyncDocumentNowResult, WordAddinSyncInput, WordAddinSyncResult } from './automationTypes'

/** One call to `Legal Document | Word Add-in`. */
export type WordAddinCall = (input: WordAddinSyncInput) => Promise<WordAddinSyncResult>

export function useWordAddinSync(): WordAddinCall {
  const { call } = useCallable<WordAddinSyncResult & AutomationOutcome, WordAddinSyncInput>(WORD_ADDIN_SYNC, 'Word could not reach Clavia.')
  return call
}

export function useSyncDocumentNow(): (documentId: string) => Promise<SyncDocumentNowResult> {
  const { call } = useCallable<SyncDocumentNowResult & AutomationOutcome, SyncDocumentNowInput>(SYNC_DOCUMENT_NOW, 'Word’s edits could not be read.')
  return useCallback((documentId: string) => call(syncNowParameters(documentId)), [call])
}

/** What the request page sends: its own sync, taking every Word change in without waiting for idle. */
export function syncNowParameters(documentId: string): SyncDocumentNowInput {
  return { documentId, source: 'page', mergeEveryChange: true }
}

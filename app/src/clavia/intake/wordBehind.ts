// "Changes made here reach Word after everyone closes it." (LB-514,
// legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later): while somebody has a
// document open in Word, SharePoint keeps the file as it is, so words added on the page reach Word
// only at the next open after everyone has closed it. The page says so while the file is behind.

export const WORD_BEHIND_BAND = 'Changes made here reach Word after everyone closes it.'

/** The parts of a request document this needs (`IntakeDocument`). */
export interface WordFileState {
  id: string
  /** a live Word session, and `editorFile.behind` */
  editor?: { behind?: boolean }
  /** `editorFile.reclaimedAt`: when the last session closed */
  wordClosedAt?: number
  /** `editorFile.rebuiltAt`: when an open last made the file again from the page */
  wordRebuiltAt?: number
}

/**
 * One Word session of one document. A session ends by stamping `reclaimedAt`. The open after
 * that either makes the file again from the page, which writes a fresh `editorFile` with a new
 * `rebuiltAt` and no `reclaimedAt`, or opens it as it is, keeping that `reclaimedAt`. Either way
 * the pair is new, so a "behind" learned on this page holds for that one session. Joining a live
 * session re-stamps `openedAt`, so that is not part of the key.
 */
export const wordSessionKey = (d: WordFileState): string => `${d.id}:${d.wordClosedAt ?? 0}:${d.wordRebuiltAt ?? 0}`

/**
 * Whether the band shows: a session is live, and its file is behind, as `editorFile.behind`
 * says, or as this page learned (`known`, by `wordSessionKey`): Open in Word answered
 * `behind: true`, or a save landed on the page during the session.
 */
export const wordIsBehind = (d: WordFileState, known: ReadonlySet<string>): boolean =>
  !!d.editor && (d.editor.behind === true || known.has(wordSessionKey(d)))

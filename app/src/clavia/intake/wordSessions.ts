// A document's Word sessions, one per version open in Word (LB-561), as the document row reads
// them: each version that has its own editable doc opens as its own working Word file
// (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file), so a document
// can have several files open at once, and each one's sync can pause on an expired sign-in until
// the workspace's SharePoint connection is renewed and Check again catches it up (./wordPause,
// legal-document.reconnect-editor).
//
// Stored on `legal_document.editorFile`: the session at the top, for the version `version` names
// (a session opened before LB-561), and each version's own under `editorFile.versions["<n>"]`, by
// its stored number, with the same keys (openedAt, openedBy, addinAt, addinSeenAt, …): the session
// key the PM's 9 Nov rulings settled on (ruling 6; `Legal Document | SharePoint` writes it). Pure,
// so ./wordSessions.test.ts holds every rule.

import type { WordSession } from '@/clavia/data/intake'
import { WORD_PAUSED_BAND } from './wordPause'
import { lastOpenedAt, liveEditorFile, type LegalEditorFile } from '@/data/intakeRecords'

const paused = (f: LegalEditorFile): number | undefined => (typeof f.pausedAt === 'number' && f.pausedAt > 0 ? f.pausedAt : undefined)

function sessionOf(f: LegalEditorFile, version: number): WordSession {
  return {
    version,
    since: lastOpenedAt(f) || undefined,
    // who opened it since Word's text last came back
    by: [...new Set((f.openedBy ?? []).flatMap((p) => (p.name && (p.at ?? 0) > (f.reclaimedAt ?? 0) ? [p.name] : [])))],
    error: f.syncError || undefined,
    paused: paused(f),
  }
}

/**
 * Every live (or paused) Word session of the document, oldest version first. The top-level
 * session names its version (`version`, else the newest); a version's own entry wins over it.
 */
export function wordSessionsOf(file: LegalEditorFile | undefined, newest: number): WordSession[] {
  if (!file) return []
  const byVersion = new Map<number, WordSession>()
  const take = (f: LegalEditorFile | undefined, version: number) => {
    if (!f || !Number.isFinite(version) || version < 1) return
    if (!liveEditorFile(f) && !paused(f)) return
    byVersion.set(version, sessionOf(f, version))
  }
  take(file, typeof file.version === 'number' ? file.version : newest)
  const each = file.versions && typeof file.versions === 'object' && !Array.isArray(file.versions) ? file.versions : {}
  for (const [key, f] of Object.entries(each)) take(f, typeof f?.version === 'number' ? f.version : Number(key))
  return [...byVersion.values()].sort((a, b) => a.version - b.version)
}

/** Whether the version numbered `version` has a live Word session of its own (not a paused one): the page then syncs it often (LB-535). */
export const versionInWord = (sessions: readonly WordSession[], version: number): boolean =>
  sessions.some((s) => s.version === version && !s.paused)

/** One line of the document row: "Editing v<n> in Word since … by …", or a paused session's band. */
export interface WordLine {
  version: number
  text: string
  /** its sync is paused until the workspace's SharePoint connection is renewed */
  paused: boolean
  /** why Word's edits are not coming back, for the tooltip */
  error?: string
}

/**
 * The row's Word lines (legal-document.open-in-editor.r.the-band-names-the-version, on its
 * recommended option o.04): while only the newest version is open, today's one line, word for
 * word; while an older version is open, or two at once, one line per version, naming it. `label`
 * names a version as the page does (v<place in the list>); `when` writes a time as the row does.
 */
export function wordLines(sessions: readonly WordSession[], newest: number, label: (version: number) => string, when: (ms: number) => string): WordLine[] {
  const named = sessions.length > 1 || sessions.some((s) => s.version !== newest)
  return sessions.map((s) => {
    const v = label(s.version)
    if (s.paused) return { version: s.version, paused: true, error: s.error, text: named ? `${v}: ${WORD_PAUSED_BAND}` : WORD_PAUSED_BAND }
    const text =
      `Editing${named ? ` ${v}` : ''} in Word${s.since ? ` since ${when(s.since)}` : ''}${s.by.length ? ` by ${s.by.join(', ')}` : ''}` +
      (s.error ? ' · Word’s edits are not coming back' : '')
    return { version: s.version, paused: false, error: s.error, text }
  })
}

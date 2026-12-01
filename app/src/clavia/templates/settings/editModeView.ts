// Settings › Templates (legal-intake-settings.set-template-edit-mode, kind.template-edit-mode): what the choice
// shows, worked out from the server's reads alone, so every rule is asserted in ./editModeView.test.ts.
// - the mode: the settings row's `templateEditMode` (legal-intake-settings.f.template-edit-mode), the same row
//   General reads the company name from; empty or unknown shows Edit in Clavia picked
//   (r.the-mode-before-anyone-sets-it)
// - SharePoint: the organization connection Settings › Connectors reads; only a `connected` read lets Word be picked
//   (r.word-mode-needs-sharepoint). A Word mode already set stays picked while the connection is down
//   (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle).
// - who may: a Legal Admin, as the company name on General (r.only-a-legal-admin); everyone else sees it greyed.
import { failureResult } from '@/data/callable'
import { CONNECTOR_TEXT, type ConnectorState } from '@/data/connectors'
import type { TemplateEditMode } from '@/clavia/data/templates'

export type Mode = Exclude<TemplateEditMode, ''>

export const MODES: readonly { mode: Mode; label: string }[] = [
  { mode: 'word', label: 'Edit in Word' },
  { mode: 'clavia', label: 'Edit in Clavia' },
]

/** legal-intake-settings.set-template-edit-mode.t.connect-sharepoint-first */
export const CONNECT_SHAREPOINT_FIRST = 'Connect SharePoint first'
/** legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save, General's words */
export const NOT_SAVED = 'The setting was not saved.'

/** The stored value, read strictly: only `word` or `clavia` is a mode; anything else is not set. */
export function storedEditMode(row: { templateEditMode?: unknown } | undefined): TemplateEditMode {
  const v = row?.templateEditMode
  return v === 'word' || v === 'clavia' ? v : ''
}

/** The mode a stored value means: not set is Clavia (r.the-mode-before-anyone-sets-it). */
export const modeOf = (stored: TemplateEditMode): Mode => stored || 'clavia'

export interface EditModeView {
  /** the mode the row holds, or the one being saved */
  picked: Mode
  /** per mode, whether its button is greyed */
  off: Record<Mode, boolean>
  /** the title on Edit in Word while it may not be picked for want of SharePoint */
  wordTitle?: string
  /** the line under the choice about SharePoint */
  sharePointLine?: { text: string; failed: boolean }
}

export function editModeView(o: { stored: TemplateEditMode; admin: boolean; sharePoint: ConnectorState; saving: Mode | null }): EditModeView {
  const noSharePoint = o.sharePoint === 'ask-admin'
  const line =
    o.sharePoint === 'ask-admin'
      ? { text: CONNECT_SHAREPOINT_FIRST, failed: false }
      : o.sharePoint === 'failed'
        ? { text: CONNECTOR_TEXT.failed, failed: true }
        : undefined
  return {
    picked: o.saving ?? modeOf(o.stored),
    off: {
      // Word: a Legal Admin, and only with the connection read as live; a check still running or failed is not one
      word: !o.admin || !!o.saving || o.sharePoint !== 'connected',
      clavia: !o.admin || !!o.saving,
    },
    ...(noSharePoint ? { wordTitle: CONNECT_SHAREPOINT_FIRST } : {}),
    ...(line ? { sharePointLine: line } : {}),
  }
}

/** A pick that saves: a different mode than the row holds, and Word only with SharePoint connected. */
export function picksSave(mode: Mode, stored: TemplateEditMode, sharePoint: ConnectorState): boolean {
  if (mode === modeOf(stored)) return false
  return mode !== 'word' || sharePoint === 'connected'
}

/** What a failed save says: the server's own refusal sentence, else General's words. */
export function failedWords(e: unknown): string {
  const said = failureResult(e)?.message
  return typeof said === 'string' && said.trim() ? said : NOT_SAVED
}

// Area B — the company's edit-mode setting as the store holds it (legal-intake-settings.set-template-edit-mode,
// kind.template-edit-mode). The server keeps it; this only brings the store in line with what the server said.
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { TemplateEditMode } from '@/clavia/data/templates'
import { store } from '@/clavia/templates/api/_shared'

/** The company's edit-mode setting as a Legal Template read or Save Settings answers it. */
export type ServerEditSettings = { templateEditMode?: unknown; sharePointConnected?: unknown }

/**
 * legal-intake-settings.set-template-edit-mode: the setting lives on the company's settings row and is saved by
 * Legal Intake | Save Settings (LB-1545; Settings › Templates calls it). The page pieces that still read the store
 * (the Word band, the shell's wordMode) follow the server through here: Read get's `settings` on each read, and the
 * mode a save just wrote. Only a value the server sent changes the store, and an unchanged one leaves it as it was.
 */
export function adoptEditSettings(server: ServerEditSettings | undefined): void {
  if (!server) return
  const now = store().settings
  const mode = server.templateEditMode
  const next = {
    templateEditMode: mode === 'word' || mode === 'clavia' || mode === '' ? (mode as TemplateEditMode) : now.templateEditMode,
    sharePointConnected: typeof server.sharePointConnected === 'boolean' ? server.sharePointConnected : now.sharePointConnected,
  }
  if (next.templateEditMode !== now.templateEditMode || next.sharePointConnected !== now.sharePointConnected)
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, ...next } }))
}

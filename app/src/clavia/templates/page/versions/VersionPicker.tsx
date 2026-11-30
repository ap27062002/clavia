// Area B — the version picker in the chat panel's header while the template is open beside its chat
// (feat.template-page.scope.versions): "v3 ⌄", as the prototype's artifact header has it beside a chat
// (artifacts.js `ver-btn` and its Version history list). It lists what Versions ▸ lists (VersionsList), and picking
// one shows it read only with its band, the same as from Name ▾.
import { useState } from 'react'
import { versionNumber } from '@/clavia/data/templates'
import { Popover } from '@/clavia/shared/Menus'
import { usePage } from '@/clavia/templates/page/context'
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import { hasVersions, VersionsList } from '@/clavia/templates/page/versions/versionsEntries'
import '@/clavia/templates/page/publish/publish.css'

/**
 * The number on the picker with no older version on show: the newest version for who sees the draft, else the
 * version in use, never a number Clavia saved after it (legal-template-version.r.who-sees-a-clavia-version).
 */
export const pickerNumber = (a: GetAnswer) =>
  a.rights?.seeDraft ? a.template?.latestVersion || 1 : a.template?.publishedVersion || a.published?.n || 1

export default function VersionPicker() {
  const ctx = usePage()
  const [at, setAt] = useState<HTMLElement | null>(null)
  if (!hasVersions(ctx)) return null
  const { t, viewing, serverRead } = ctx
  const n = viewing?.number ?? (serverRead ? pickerNumber(serverRead) : versionNumber(t))
  return (
    <>
      <button className="ver-btn" type="button" aria-haspopup="dialog" aria-expanded={!!at} aria-label="Version history" onClick={(e) => setAt(at ? null : e.currentTarget)}>
        <span className="ver-tag">v{n}</span>
        <span className="caret" aria-hidden="true" />
      </button>
      {at && (
        <Popover anchor={at} onClose={() => setAt(null)} className="menu ver-menu tpl-ver-menu" label="Version history" alignRight>
          <div className="ver-head">Version history</div>
          <div className="ver-list">
            <VersionsList ctx={ctx} close={() => setAt(null)} />
          </div>
        </Popover>
      )}
    </>
  )
}

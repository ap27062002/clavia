// SHELL — Name ▾ on the template page: the template's name with a caret, as the prototype's full-screen header has
// it (artifacts.js titleMenu: .deck-title-btn). Its menu: Rename (area C), Versions ▸ (area B), a divider, then
// Archive or Restore and Delete (area A) (pm:request-2026-11-26-templates.md 9.3). Each area gives its entries from
// its own file; this file only lays them out. With nothing to offer, the name shows without a caret.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { renameEntries } from '@/clavia/templates/page/editor/renameEntries'
import { statusEntries } from '@/clavia/templates/list/statusActions'
import { usePage } from '@/clavia/templates/page/context'
import { versionsEntries } from '@/clavia/templates/page/versions/versionsEntries'

export default function NameMenu() {
  const ctx = usePage()
  const navigate = useNavigate()
  const [at, setAt] = useState<HTMLElement | null>(null)
  const name = ctx.t.name || 'Untitled template'
  const top: MenuEntry[] = [...renameEntries(ctx), ...versionsEntries(ctx)]
  // one divider between the template's own entries and its status: the status entries' own divider is folded into it
  const status = statusEntries(ctx.t, (action) => ctx.can(action), () => navigate('/templates')).filter((e) => !('rule' in e))
  const items: MenuEntry[] = [...top, ...(top.length && status.length ? [{ rule: true } as const] : []), ...status]
  if (!items.length)
    return (
      <span className="deck-title-name" title={name}>
        {name}
      </span>
    )
  return (
    <>
      <button
        className="deck-title-btn"
        type="button"
        aria-label="Template menu"
        title={name}
        aria-haspopup="menu"
        aria-expanded={!!at}
        onClick={(e) => setAt(at ? null : e.currentTarget)}
      >
        <span className="deck-title-name">{name}</span>
        <span className="caret" aria-hidden="true" />
      </button>
      {at && <PopMenu anchor={at} items={items} onClose={() => setAt(null)} align="start" />}
    </>
  )
}

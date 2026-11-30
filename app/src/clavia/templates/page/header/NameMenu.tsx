// SHELL — Name ▾ on the template page: Rename (area C), Versions ▸ (area B), Archive or Restore and Delete
// (area A). Each area gives its entries from its own file; this file only lays them out.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { MoreDots } from '@/clavia/icons'
import { renameEntries } from '@/clavia/templates/page/editor/renameEntries'
import { statusEntries } from '@/clavia/templates/list/statusActions'
import { usePage } from '@/clavia/templates/page/context'
import { versionsEntries } from '@/clavia/templates/page/versions/versionsEntries'

export default function NameMenu() {
  const ctx = usePage()
  const navigate = useNavigate()
  const [at, setAt] = useState<HTMLElement | null>(null)
  const items: MenuEntry[] = [...renameEntries(ctx), ...versionsEntries(ctx), ...statusEntries(ctx.t, (action) => ctx.can(action), () => navigate('/templates'))]
  if (!items.length) return null
  return (
    <>
      <button className="pbv-icon" type="button" aria-label="Template menu" title="More" aria-haspopup="menu" onClick={(e) => setAt(at ? null : e.currentTarget)}>
        <MoreDots />
      </button>
      {at && <PopMenu anchor={at} items={items} onClose={() => setAt(null)} align="start" />}
    </>
  )
}

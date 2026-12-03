// SHELL — the template's name in the chat panel's header while the page is open beside its chat, renamed where it is
// written (screen.template-page.beside-name, legal-template.update): a press puts the caret in it; Enter or a press
// elsewhere keeps the name and says "Renamed"; Escape puts the old name back; an emptied name puts the old one back
// (legal-template.update.r.a-blank-name-puts-the-old-one-back). The same call as Name ▾ → Rename on the full page
// (renameEntries.tsx), so a Published name already taken is refused in the server's words and the old name comes
// back (legal-template.update.t.name-exists-beside-the-chat). Plain text for whoever may not rename: the server's
// rights, never on an Archived template or an older version (legal-template.update.r.read-only-takes-no-typing).
// Drawn through a portal into the name slot the panel gives (besideSlot.ts), inside the page's context
// (the prototype's artifacts.js "the name, renamed where it is written").
import { useContext, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { renameTemplate } from '@/clavia/templates/api/editor'
import { usePage } from '@/clavia/templates/page/context'
import { BesideNameSlot } from '@/clavia/templates/page/header/besideSlot'

export default function BesideName() {
  const slot = useContext(BesideNameSlot)
  const { t, can } = usePage()
  const claim = slot?.claim
  // the panel draws its plain name until the page draws this one
  useLayoutEffect(() => {
    if (!claim) return
    claim(true)
    return () => claim(false)
  }, [claim])
  if (!slot?.el) return null
  const editable = can('rename')
  return createPortal(
    editable ? <NameField key={t.id} id={t.id} name={t.name} /> : <span className="deck-title-name">{t.name}</span>,
    slot.el,
  )
}

function NameField({ id, name }: { id: string; name: string }) {
  const el = useRef<HTMLSpanElement>(null)
  const was = useRef(name)
  // Escape settles the field, and the blur that follows must not save
  const closed = useRef(false)
  // the text is set here, never rendered as children: React writing the name back into the span it is typed in would
  // move the caret
  useLayoutEffect(() => {
    if (el.current && document.activeElement !== el.current) el.current.textContent = name
  }, [name])
  const show = (v: string) => {
    if (el.current) el.current.textContent = v
  }
  const settle = (keep: boolean) => {
    if (closed.current) return
    closed.current = true
    const old = was.current
    const next = (el.current?.textContent ?? '').replace(/\s+/g, ' ').trim()
    if (!keep || !next || next === old) return show(old)
    show(next)
    renameTemplate(id, next)
      .then((kept) => {
        show(kept)
        toast('Renamed')
      })
      .catch((e) => {
        // the old name comes back, and the server's words say why
        show(old)
        toast(isTemplateError(e) ? e.message : 'That did not save. Try again.')
      })
  }
  return (
    <span
      ref={el}
      className="deck-title-name tpl-beside-name"
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck={false}
      role="textbox"
      aria-label="Name"
      title="Rename"
      onFocus={(e) => {
        was.current = name
        closed.current = false
        e.currentTarget.dataset.editing = 'true'
      }}
      onBlur={(e) => {
        // switching to another window blurs the field too; it is still open on return
        // (legal-template.update.r.switching-window-keeps-the-name)
        if (!document.hasFocus()) return
        delete e.currentTarget.dataset.editing
        settle(true)
      }}
      onKeyDown={(e) => {
        // the panel's own keys (Escape closes it) would throw the edit away with it
        e.stopPropagation()
        if (e.key === 'Enter') {
          e.preventDefault()
          settle(true)
          e.currentTarget.blur()
        } else if (e.key === 'Escape') {
          e.preventDefault()
          settle(false)
          e.currentTarget.blur()
        }
      }}
    />
  )
}

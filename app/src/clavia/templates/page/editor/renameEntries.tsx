// Area C — Name ▾ → Rename (feat.template-page.scope.rename, legal-template.update.r.typing-in-the-title-renames):
// the name edited in a box in the header; Enter keeps it and shows "Renamed", Escape puts the old one back, an
// empty name puts the old one back (legal-template.update.r.a-blank-name-puts-the-old-one-back). It works in
// Word mode too (legal-template.update.r.renaming-in-word-mode). The shell's Name menu shows these entries;
// WordingEditor mounts the box.
import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import { renameTemplate } from '@/clavia/templates/api/editor'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { usePage, type PageCtx } from '@/clavia/templates/page/context'
import { useEditorUi } from '@/clavia/templates/page/editor/editorUi'

export function renameEntries(ctx: PageCtx): MenuEntry[] {
  if (!ctx.can('rename')) return []
  return [{ label: 'Rename', icon: 'rename', run: () => useEditorUi.getState().setRenaming(true) }]
}

/** The rename box, under Name ▾ in the header. */
export function RenameBox() {
  const { t, can } = usePage()
  const open = useEditorUi((s) => s.renaming)
  const setOpen = useEditorUi((s) => s.setRenaming)
  if (!open || !can('rename')) return null
  return <Box key={t.id} id={t.id} name={t.name} close={() => setOpen(false)} />
}

function Box({ id, name, close }: { id: string; name: string; close: () => void }) {
  const [v, setV] = useState(name)
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const done = useRef(false)

  useLayoutEffect(() => {
    const at = document.querySelector<HTMLElement>('.mx-tpl-bar [aria-label="Template menu"]') ?? document.querySelector<HTMLElement>('.mx-tpl-bar')
    const el = box.current
    if (at && el) {
      const r = at.getBoundingClientRect()
      el.style.left = `${Math.max(8, Math.min(innerWidth - el.offsetWidth - 8, r.left))}px`
      el.style.top = `${r.bottom + 6}px`
    }
    input.current?.focus()
    input.current?.select()
  }, [])

  const keep = () => {
    if (done.current) return
    done.current = true
    close()
    const next = v.replace(/\n/g, ' ')
    if (!next.trim() || next === name) return
    renameTemplate(id, next)
      .then(() => toast('Renamed'))
      .catch((e) => toast(isTemplateError(e) ? e.message : 'That did not save. Try again.'))
  }
  const back = () => {
    done.current = true
    close()
  }

  useLayoutEffect(() => {
    const away = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) keep()
    }
    document.addEventListener('mousedown', away, true)
    return () => document.removeEventListener('mousedown', away, true)
  })

  return createPortal(
    <div className="cv-app tpl-pop mx-rename-box" ref={box} role="dialog" aria-label="Rename template">
      <input
        ref={input}
        className="tpl-pop-field"
        aria-label="Template name"
        value={v}
        placeholder="Untitled template"
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            keep()
          } else if (e.key === 'Escape') {
            e.preventDefault()
            e.stopPropagation()
            back()
          }
        }}
      />
    </div>,
    document.body,
  )
}

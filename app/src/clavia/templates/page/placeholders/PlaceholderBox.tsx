// Area C — a placeholder clicked in the wording opens its box (feat.template-page.scope.placeholders): the field's
// name, renamed in place (legal-template-field.rename: Enter keeps, Escape puts back), and Delete Placeholder
// (legal-template-field.delete-placeholder). Who may not change it, in Word mode, or read only: the name read only,
// no Delete Placeholder (legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia, r.read-only-placeholders-stay).
import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { deletePlaceholder, renameField } from '@/clavia/templates/api/editor'
import { usePage } from '@/clavia/templates/page/context'
import { flushAll } from '@/clavia/templates/page/editor/editorUi'
import { say, undoToast } from '@/clavia/templates/page/editor/notify'

export type BoxAt = { key: string; index: number; occurrence: number; el: HTMLElement }

const TRASH = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 6.5h15" />
    <path d="M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5" />
    <path d="M6.5 6.5v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-12" />
  </svg>
)

export default function PlaceholderBox({ at, onClose, scroller }: { at: BoxAt; onClose: () => void; scroller: HTMLElement | null }) {
  const { t, shown, can } = usePage()
  const field = shown.fields.find((f) => f.key === at.key)
  const mayRename = can('field-rename')
  const mayDelete = can('field-delete-placeholder')
  const [v, setV] = useState(field?.name ?? at.key)
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const done = useRef(false)

  // under the placeholder, kept there while the wording scrolls
  useLayoutEffect(() => {
    const place = () => {
      const el = box.current
      if (!el) return
      if (!at.el.isConnected) return onClose()
      const r = at.el.getBoundingClientRect()
      el.style.left = `${Math.max(8, Math.min(innerWidth - el.offsetWidth - 8, r.left - 4))}px`
      el.style.top = `${r.bottom + 6}px`
    }
    place()
    at.el.classList.add('is-on')
    scroller?.addEventListener('scroll', place, { passive: true })
    if (mayRename) {
      input.current?.focus()
      input.current?.select()
    }
    return () => {
      at.el.classList.remove('is-on')
      scroller?.removeEventListener('scroll', place)
    }
  }, [at, scroller, onClose, mayRename])

  const keep = () => {
    if (done.current) return
    done.current = true
    onClose()
    if (!mayRename || !field || v === field.name) return
    void renameField(t.id, field.key, v).catch(say)
  }
  const back = () => {
    done.current = true
    onClose()
  }

  useLayoutEffect(() => {
    const away = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node) && !at.el.contains(e.target as Node)) keep()
    }
    // Escape closes the box first (feat.template-page.scope.open-and-close), whatever has the focus
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      e.stopPropagation()
      back()
    }
    document.addEventListener('mousedown', away, true)
    window.addEventListener('keydown', esc, true)
    return () => {
      document.removeEventListener('mousedown', away, true)
      window.removeEventListener('keydown', esc, true)
    }
  })

  const del = async () => {
    done.current = true
    onClose()
    try {
      await flushAll()
      const undo = await deletePlaceholder(t.id, at.index, at.key, at.occurrence)
      undoToast(undo.fieldGone ? 'Placeholder and its field deleted' : 'Placeholder deleted', t.id, undo)
    } catch (e) {
      say(e)
    }
  }

  return createPortal(
    <div className="cv-app tpl-pop mx-cp" ref={box} role="dialog" aria-label="Placeholder">
      <input
        ref={input}
        className="tpl-pop-field"
        aria-label="Field name"
        placeholder="Field name"
        spellCheck={false}
        value={v}
        readOnly={!mayRename}
        tabIndex={mayRename ? 0 : -1}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            keep()
          }
        }}
      />
      {mayDelete && (
        <button className="pbv-icon mx-cp-del" type="button" aria-label="Delete Placeholder" title="Delete Placeholder" onClick={() => void del()}>
          {TRASH}
        </button>
      )}
    </div>,
    document.body,
  )
}

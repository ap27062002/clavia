// Area C — the Fields tab of the side panel (feat.template-page.scope.fields): one row per field, in the order they
// first appear, with how many places use it (legal-template-field.r.fields-list-in-the-order-they-first-appear,
// r.how-many-places-a-field-is-used); a click lights its places, k of N (r.a-selected-field-lights-every-place);
// the pencil and ⋯ → Rename rename it inline (legal-template-field.rename), ⋯ → Delete turns its placeholders back
// into words with Undo (legal-template-field.delete). Neither is offered in Word mode or read only.
// Placeholder Style sits under the list.
//
// A field is made by typing its name in brackets in the wording (legal-template-field.add); the book has no
// Add Field button, so there is none here.
import { useEffect, useMemo, useRef, useState } from 'react'
import PopMenu from '@/clavia/chat/PopMenu'
import { MoreDots } from '@/clavia/icons'
import type { TemplateField } from '@/clavia/data/templates'
import { deleteField, renameField } from '@/clavia/templates/api/editor'
import { usePage } from '@/clavia/templates/page/context'
import '@/clavia/templates/page/editor/editor.css'
import { flushAll, useEditorUi } from '@/clavia/templates/page/editor/editorUi'
import { say, undoToast } from '@/clavia/templates/page/editor/notify'
import { countOf, fieldsInOrder, marksOf, usedLabel } from '@/clavia/templates/page/placeholders/chips'
import PlaceholderStylePicker from '@/clavia/templates/page/placeholders/PlaceholderStylePicker'

/* the playbook view's pencil (prototype playbook-view.js PBV_PENCIL) */
const PENCIL = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z" />
  </svg>
)

function FieldRow({ f, n }: { f: TemplateField; n: number }) {
  const { t, shown, can, lit, setLit, sheet } = usePage()
  const mayRename = can('field-rename')
  const mayDelete = can('field-delete')
  const [name, setName] = useState<string | null>(null)
  const [menuAt, setMenuAt] = useState<HTMLElement | null>(null)
  const marks = marksOf(shown.placeholderStyle)
  const on = lit === f.key
  const ended = useRef(false)
  const row = useRef<HTMLDivElement>(null)
  // a placeholder just typed, picked or pasted for this field: its row flashes and comes into view (the prototype's is-flash)
  const flash = useEditorUi((s) => (s.flash?.key === f.key ? s.flash : null))
  useEffect(() => {
    const el = row.current
    // a row that mounts later (a tab opened again) does not flash for an old placeholder
    if (!flash || !el || Date.now() - flash.at > 3000) return
    el.classList.remove('is-flash')
    void el.offsetWidth
    el.classList.add('is-flash')
    el.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
    const t = setTimeout(() => el.classList.remove('is-flash'), 1700)
    return () => clearTimeout(t)
  }, [flash])

  const startRename = () => {
    if (!mayRename) return
    ended.current = false
    setName(f.name)
  }
  // legal-template-field.rename.r.enter-keeps-escape-puts-back; a refused name puts the old one back (r.a-taken-or-empty-name)
  const keep = () => {
    if (ended.current) return
    ended.current = true
    const v = name
    setName(null)
    if (v != null && v !== f.name) void renameField(t.id, f.key, v).catch(say)
  }
  const back = () => {
    ended.current = true
    setName(null)
  }
  const hover = (h: boolean) => {
    for (const c of sheet.current?.querySelectorAll<HTMLElement>(`.mx-chip[data-key="${f.key}"]`) ?? []) c.classList.toggle('is-hover', h)
  }
  const choose = () => {
    if (name != null) return
    if (on) {
      const s = useEditorUi.getState()
      if (n) s.setAt((s.at + 1) % n)
    } else setLit(f.key)
  }

  return (
    <div
      ref={row}
      className={`mx-fi${on ? ' is-on' : ''}${menuAt ? ' is-menu' : ''}`}
      data-key={f.key}
      role="button"
      tabIndex={0}
      aria-pressed={on}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('.pbv-icon, input')) return
        choose()
      }}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && e.key === 'Enter') choose()
      }}
      onDoubleClick={startRename}
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
    >
      <span className="mx-fi-ic" aria-hidden="true">
        <span>{marks.open}</span>
        <span>{marks.close}</span>
      </span>
      {name != null ? (
        <input
          className="mx-fi-in"
          aria-label="Field name"
          value={name}
          autoFocus
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            e.stopPropagation()
            if (e.key === 'Enter') {
              e.preventDefault()
              keep()
            } else if (e.key === 'Escape') {
              e.preventDefault()
              back()
            }
          }}
          onBlur={keep}
        />
      ) : (
        <span className="mx-fi-t" title={f.name}>
          {f.name || 'Untitled field'}
        </span>
      )}
      <span className="mx-fi-n" title={usedLabel(n)} aria-label={usedLabel(n)}>
        {n}
      </span>
      {name == null && (mayRename || mayDelete) && (
        <span className="mx-fi-acts">
          {mayRename && (
            <button className="pbv-icon" type="button" aria-label={`Rename ${f.name}`} title="Rename Field" onClick={startRename}>
              {PENCIL}
            </button>
          )}
          <button className="pbv-icon" type="button" aria-label="Field options" title="More" aria-haspopup="menu" onClick={(e) => setMenuAt(menuAt ? null : e.currentTarget)}>
            <MoreDots />
          </button>
        </span>
      )}
      {menuAt && (
        <PopMenu
          anchor={menuAt}
          onClose={() => setMenuAt(null)}
          items={[
            ...(mayRename ? [{ label: 'Rename', run: startRename }] : []),
            ...(mayRename && mayDelete ? [{ rule: true as const }] : []),
            ...(mayDelete
              ? [
                  {
                    label: 'Delete',
                    danger: true,
                    run: () => {
                      if (on) setLit(null)
                      void flushAll()
                        .then(() => deleteField(t.id, f.key))
                        .then((undo) => undoToast('Field deleted', t.id, undo))
                        .catch(say)
                    },
                  },
                ]
              : []),
          ]}
        />
      )}
    </div>
  )
}

export default function FieldsTab() {
  const { shown } = usePage()
  const rows = useMemo(() => fieldsInOrder(shown.blocks, shown.fields).map((f) => ({ f, n: countOf(shown.blocks, f.key) })), [shown.blocks, shown.fields])
  return (
    <>
      {/* no fields: an empty list, as the prototype keeps it; the hint over the sheet says how to add one */}
      <div className="mx-fs">
        {rows.map(({ f, n }) => (
          <FieldRow key={f.key} f={f} n={n} />
        ))}
      </div>
      <PlaceholderStylePicker />
    </>
  )
}

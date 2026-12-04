// The Start-from-a-template picker (LB-1987, screen.review-template-picker), drawn as the prototype
// draws it (prototype/review-tables/review-tables.html, `drawTplM()` and the Edit field card): the
// templates on the left with their ticked-field counts, the open template's fields on the right,
// each with its answer type and a tick box, Select all, N of M fields selected, and Cancel / Add
// columns at the foot. Its own logic is templatePicker.ts; the book decides the behaviour —
// legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip (Add columns opens the
// Create page with the template as a chip; Add columns is off while no field is ticked) and
// .r.fields-of-several-templates (ticks kept per template, N of M for the open template only).
//
// The pencil opens the Edit field card (the prototype's own column card, `MC.tfe`): the field's
// name, its answer type and the question Clavia asks each document, with Write with AI, Back,
// Cancel and Save. The answer types are the book's seven
// (dec.2026-12-02.seven-answer-types-with-yes-no: Clause text is no longer one).
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { listTemplates, type ReviewTableColumn, type ReviewTableTemplate } from '@/data/reviewTables'
import {
  ANSWER_TYPES,
  addColumnsLabel,
  allFieldsTicked,
  anyFieldsTicked,
  emptyTemplateTicks,
  fieldsSelected,
  promptFor,
  setAllTemplateFields,
  tickedFieldCount,
  toggleTemplateField,
  type TemplateChip,
  type TemplateTicks,
} from './templatePicker'
import './reviewTables.css'

/** The layers glyph a template carries (the prototype's `ic.tpl` shape). */
const LAYERS = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m12 4 8 4-8 4-8-4Z" />
    <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
  </svg>
)

const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)

const PENCIL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16v4Z" />
    <path d="m13.5 6.5 4 4" />
  </svg>
)

const X = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

const BACK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 6l-6 6 6 6" />
  </svg>
)

const CHEV = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m7 10 5 5 5-5" />
  </svg>
)

const SPARK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6.5h11M4 11h6M4 15.5h4" />
    <path d="M16.8 10.2c.4 2.9 1.5 4 4.4 4.4-2.9.4-4 1.5-4.4 4.4-.4-2.9-1.5-4-4.4-4.4 2.9-.4 4-1.5 4.4-4.4Z" />
  </svg>
)

/** Each answer type's own glyph, as the design draws it (the prototype's `TYPES`). */
const TYPE_ICON: Record<string, React.ReactNode> = {
  text: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M5 6.5h14M5 11h14M5 15.5h9" />
    </svg>
  ),
  single: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ),
  multi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" />
      <path d="m8.5 12.2 2.4 2.3 4.6-5" />
    </svg>
  ),
  'yes-no': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.8" />
    </svg>
  ),
  date: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <rect x="4.5" y="5.5" width="15" height="14" rx="2.5" />
      <path d="M4.5 10h15M9 3.5v3.5M15 3.5v3.5" />
    </svg>
  ),
  number: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M9.5 4.5 8 19.5M16 4.5l-1.5 15M5 9h14.5M4.5 15H19" />
    </svg>
  ),
  currency: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M12 4v16M16 7.5c-.8-1.3-2.2-2-4-2-2.4 0-4 1.2-4 3s1.6 2.6 4 3.2 4 1.5 4 3.3-1.6 3-4 3c-1.9 0-3.4-.8-4.2-2.2" />
    </svg>
  ),
}

/** One field of the open template, as the Edit field card holds it while it is open. */
interface FieldDraft {
  templateId: string
  field: string
  name: string
  type: ReviewTableColumn['type']
  question: string
}

export default function TemplatePickerDialog({
  /** The fields already in the table, which say Already in the table and cannot be ticked. */
  alreadyInTable = [],
  onClose,
  onAddColumns,
}: {
  alreadyInTable?: string[]
  onClose: () => void
  onAddColumns: (chips: TemplateChip[]) => void
}) {
  const [templates, setTemplates] = useState<ReviewTableTemplate[]>([])
  const [open, setOpen] = useState(0)
  const [ticks, setTicks] = useState<TemplateTicks>(emptyTemplateTicks)
  // what the pencil's card edits: the field it was opened on, and the words being typed
  const [editing, setEditing] = useState<FieldDraft | null>(null)
  const [typeMenu, setTypeMenu] = useState(false)
  const typeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let live = true
    listTemplates().then((t) => live && setTemplates(t))
    return () => {
      live = false
    }
  }, [])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      if (typeMenu) setTypeMenu(false)
      else if (editing) setEditing(null)
      else onClose()
    }
    addEventListener('keydown', key, true)
    return () => removeEventListener('keydown', key, true)
  }, [typeMenu, editing, onClose])

  // a field's edit lands on the picker without touching the shipped sample: the edits are held here
  // by the field's original name, and the list below reads them over the template's own fields
  const [edits, setEdits] = useState<Record<string, { name: string; type: ReviewTableColumn['type']; question: string }>>({})
  const template = templates[open]
  const fieldList = (template?.fields ?? []).map((f) => {
    const edit = edits[`${template?.id}/${f.name}`]
    return edit ? { ...f, ...edit } : f
  })
  const selected = template ? fieldsSelected({ ...template, fields: fieldList }, ticks) : 0
  const count = tickedFieldCount(ticks)
  const allTicked = template ? allFieldsTicked({ ...template, fields: fieldList }, ticks) : false
  const someTicked = selected > 0

  const chosen = (): TemplateChip[] =>
    ticks.order.flatMap((id) => {
      const at = templates.findIndex((t) => t.id === id)
      const t = templates[at]
      const names = ticks.byTemplate[id] ?? []
      if (!t || !names.length) return []
      const list = (t.fields ?? []).map((f) => {
        const edit = edits[`${id}/${f.name}`]
        return edit ? { ...f, ...edit } : f
      })
      return [
        {
          templateId: id,
          name: t.name,
          fields: [...names],
          columns: names.flatMap((n) => {
            const f = list.find((x) => x.name === n)
            return f ? [{ name: f.name, question: f.question, type: f.type }] : []
          }),
        },
      ]
    })

  const host = document.querySelector('.cv-app') ?? document.body

  const dialog = (
    <div className="rt-acx-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`rt-acx${editing ? '' : ' bld'}`} role="dialog" aria-modal="true" aria-label={editing ? 'Edit field' : 'Start from a template'}>
        <div className="rt-acx-h">
          {editing && (
            <button className="rt-acx-ib" type="button" aria-label="Back" title="Back" onClick={() => setEditing(null)}>
              {BACK}
            </button>
          )}
          <b>{editing ? 'Edit field' : 'Start from a template'}</b>
          <span className="rt-sp" />
          <button className="rt-acx-ib" type="button" aria-label="Close" onClick={() => (editing ? setEditing(null) : onClose())}>
            {X}
          </button>
        </div>

        {editing ? (
          <div className="rt-acx-b">
            <input
              className="rt-acx-nm"
              value={editing.name}
              placeholder="Column name"
              aria-label="Column name"
              spellCheck={false}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            />
            <div className="rt-acx-at">
              <button
                ref={typeButton}
                type="button"
                className="rt-acx-tp"
                aria-haspopup="listbox"
                aria-expanded={typeMenu}
                aria-label="Answer type"
                onClick={() => setTypeMenu((o) => !o)}
              >
                {TYPE_ICON[editing.type]}
                <span>{ANSWER_TYPES.find(([k]) => k === editing.type)?.[1]}</span>
                {CHEV}
              </button>
              {typeMenu && (
                <div className="rt-acx-tpmenu" role="listbox" style={{ top: 0, left: 0 }} data-own-escape="type">
                  {ANSWER_TYPES.map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="option"
                      aria-selected={editing.type === key}
                      onClick={() => {
                        setEditing({ ...editing, type: key as ReviewTableColumn['type'] })
                        setTypeMenu(false)
                      }}
                    >
                      {TYPE_ICON[key]}
                      <span>{label}</span>
                      {editing.type === key && CHECK}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="rt-acx-pb2">
              <textarea
                placeholder="Write the question Clavia asks each document. For example: Does the agreement renew on its own?"
                aria-label="Prompt"
                value={editing.question}
                onChange={(e) => setEditing({ ...editing, question: e.target.value })}
              />
              <button
                type="button"
                className="rt-acx-wai"
                onClick={() => setEditing({ ...editing, question: promptFor(editing.name || 'this field') })}
              >
                {SPARK}
                Write with AI
              </button>
            </div>
          </div>
        ) : (
          <div className="rt-tpl-g">
            <aside className="rt-tpl-l">
              <div className="rt-tpl-lh">
                Templates
                <em>{templates.length}</em>
              </div>
              <div className="rt-tpl-list">
                {templates.map((t, i) => (
                  <div key={t.id} className={`rt-tpl-it${i === open ? ' sel' : ''}`}>
                    <button type="button" className="rt-tpl-b" aria-current={i === open} onClick={() => setOpen(i)}>
                      <span className="rt-acx-ti">{LAYERS}</span>
                      <span className="t">{t.name}</span>
                      <span className="rt-tpl-n">{ticks.byTemplate[t.id]?.length || ''}</span>
                    </button>
                  </div>
                ))}
              </div>
            </aside>
            <section className="rt-tpl-rw">
              <div className="rt-tpl-r">
                <div className="rt-tpl-hd">
                  <b>{template?.name}</b>
                  <span>
                    {selected} of {fieldList.length} fields selected
                  </span>
                </div>
                <button
                  type="button"
                  className="rt-tpl-row tp-all"
                  onClick={() =>
                    template && setTicks(setAllTemplateFields(ticks, template.id, fieldList.map((f) => f.name), !allTicked))
                  }
                >
                  <span className={`rt-cbx${allTicked ? ' on' : someTicked ? ' some' : ''}`}>{CHECK}</span>
                  <span className="rt-tpl-tx">
                    <span className="t">Select all</span>
                  </span>
                </button>
                {fieldList.map((f) => {
                  const on = (ticks.byTemplate[template?.id ?? ''] ?? []).includes(f.name)
                  const have = alreadyInTable.includes(f.name)
                  return (
                    <div
                      key={f.name}
                      role="checkbox"
                      tabIndex={0}
                      aria-checked={on}
                      aria-label={f.name}
                      className="rt-tpl-row"
                      onKeyDown={(e) => {
                        if (e.key !== ' ' && e.key !== 'Enter') return
                        e.preventDefault()
                        if (template) setTicks(toggleTemplateField(ticks, template.id, f.name))
                      }}
                      onClick={() => template && setTicks(toggleTemplateField(ticks, template.id, f.name))}
                    >
                      <span className={`rt-cbx${on ? ' on' : ''}`}>{CHECK}</span>
                      <span className="rt-acx-ti">{TYPE_ICON[f.type]}</span>
                      <span className="rt-tpl-tx">
                        <span className="t">{f.name}</span>
                        <span className="q">
                          {ANSWER_TYPES.find(([k]) => k === f.type)?.[1]}
                          {have ? ' · Already in the table' : ''}
                        </span>
                      </span>
                      <button
                        type="button"
                        className="rt-tpl-ed"
                        aria-label={`Edit ${f.name}`}
                        title="Edit"
                        onClick={(e) => {
                          e.stopPropagation()
                          setEditing({ templateId: template?.id ?? '', field: f.name, name: f.name, type: f.type, question: f.question })
                        }}
                      >
                        {PENCIL}
                      </button>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>
        )}

        <div className="rt-acx-f">
          <span className="rt-sp" />
          <button type="button" className="rt-btn bd" onClick={() => (editing ? setEditing(null) : onClose())}>
            Cancel
          </button>
          {editing ? (
            <button
              type="button"
              className="rt-btn dark"
              onClick={() => {
                const name = editing.name.trim() || editing.field
                setEdits((all) => ({
                  ...all,
                  [`${editing.templateId}/${editing.field}`]: { name, type: editing.type, question: editing.question },
                }))
                // the ticks follow the field's new name, so Add columns still uses it
                if (name !== editing.field) {
                  setTicks((have) => {
                    const list = have.byTemplate[editing.templateId]
                    if (!list?.includes(editing.field)) return have
                    return { ...have, byTemplate: { ...have.byTemplate, [editing.templateId]: list.map((f) => (f === editing.field ? name : f)) } }
                  })
                }
                setEditing(null)
              }}
            >
              Save
            </button>
          ) : (
            <button type="button" className={`rt-btn dark${anyFieldsTicked(ticks) ? '' : ' off'}`} onClick={() => onAddColumns(chosen())}>
              {addColumnsLabel(count)}
            </button>
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(dialog, host)
}

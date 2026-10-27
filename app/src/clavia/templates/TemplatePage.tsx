// A template (the reference's templatePage): two pages from one. Kept, it is
// the document itself beside its fields — its wording typed where it is read,
// every blank a chip named by its field, and Add Field puts a new blank where
// the caret was. Used, it is a document being made: the blanks fill as the
// fields are typed, from a sentence about the deal, or from a document in a
// vault, and Create Draft hands it to a conversation.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import { pbUid } from '@/clavia/data/playbookStore'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template, TemplateBlock } from '@/clavia/data/templates'
import { useVaultStore } from '@/clavia/data/vaultStore'
import { BackLink } from '@/clavia/shared/DetailPage'
import PickDialog from '@/clavia/shared/PickDialog'
import { DocStatus } from '@/clavia/shared/cells'
import { readDeal } from '@/clavia/templates/readDeal'
import word from '@/assets/clavia/brand/word.svg'

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
const textOf = (b: TemplateBlock) => ('h' in b ? b.h : b.p)
const labelOf = (t: Template, key: string) => t.fields.find((f) => f.key === key)?.label || key
const TRASH = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
  </svg>
)

/* a paragraph's words and blanks, as the DOM a block shows them in */
function paint(el: HTMLElement, text: string) {
  el.replaceChildren(
    ...text
      .split(/(\{\{[a-z0-9_]+\}\})/i)
      .filter(Boolean)
      .map((part) => {
        const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part)
        if (!m) return document.createTextNode(part)
        const c = document.createElement('span')
        c.className = 'mx-chip'
        c.dataset.key = m[1]
        c.contentEditable = 'false'
        c.tabIndex = -1
        return c
      }),
  )
}
/* reading a paragraph back off the page: its words, and its blanks by name */
const read = (el: HTMLElement) =>
  [...el.childNodes].map((n) => (n.nodeType === 3 ? (n as Text).data : (n as HTMLElement).classList?.contains('mx-chip') ? `{{${(n as HTMLElement).dataset.key}}}` : n.textContent)).join('')

/** One heading or paragraph, typed into where it is read. React does not own its children: the typing does. */
function Block({ b, onChange, onEnter, onCaret }: { b: TemplateBlock; onChange: (text: string) => void; onEnter: () => void; onCaret: (r: Range) => void }) {
  const ref = useRef<HTMLElement>(null)
  const isH = 'h' in b
  const shown = useRef<string | null>(null)
  useLayoutEffect(() => {
    // only repaint when the text changed from outside (Add Field, a delete), never under the caret
    if (ref.current && shown.current !== textOf(b)) {
      paint(ref.current, textOf(b))
      shown.current = textOf(b)
    }
  })
  const keep = () => {
    const s = getSelection()
    if (s?.rangeCount && ref.current?.contains(s.anchorNode)) onCaret(s.getRangeAt(0).cloneRange())
  }
  const props = {
    ref: ref as React.RefObject<HTMLHeadingElement & HTMLParagraphElement>,
    className: isH ? 'mx-doc-h' : 'mx-doc-p',
    contentEditable: 'plaintext-only' as const,
    suppressContentEditableWarning: true,
    spellCheck: false,
    'data-ph': isH ? 'Heading' : 'Write here',
    onInput: () => {
      const t = read(ref.current!)
      shown.current = t
      onChange(t)
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      // Enter starts the next paragraph rather than breaking this one
      if (e.key !== 'Enter') return
      e.preventDefault()
      onEnter()
    },
    onKeyUp: keep,
    onMouseUp: keep,
    onBlur: keep,
  }
  return isH ? <h2 {...props} /> : <p {...props} />
}

/* a blank, filled or named */
function Chip({ label, value, lit, hit }: { label: string; value?: string; lit: boolean; hit: number }) {
  return (
    <span key={hit} className={`mx-chip${value?.trim() ? ' is-set' : ''}${lit ? ' is-lit' : ''}${hit ? ' is-hit' : ''}`}>
      {value?.trim() || label}
    </span>
  )
}
function UseBlock({ t, b, vals, lit, hits }: { t: Template; b: TemplateBlock; vals: Record<string, string>; lit: string | null; hits: Record<string, number> }) {
  const parts = textOf(b)
    .split(/(\{\{[a-z0-9_]+\}\})/i)
    .filter(Boolean)
    .map((part, i) => {
      const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part)
      return m ? (
        <span key={i} data-key={m[1]} style={{ display: 'contents' }}>
          <Chip label={labelOf(t, m[1]!)} value={vals[m[1]!]} lit={lit === m[1]} hit={hits[m[1]!] ?? 0} />
        </span>
      ) : (
        part
      )
    })
  return 'h' in b ? <h2 className="mx-doc-h">{parts}</h2> : <p className="mx-doc-p">{parts}</p>
}

/** A draft, in a conversation: the template with what was filled in, the rest in brackets. */
function draftText(t: Template, vals: Record<string, string>) {
  const fill = (s: string) => s.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k: string) => vals[k]?.trim() || `[${labelOf(t, k)}]`)
  return t.body
    .filter((b) => textOf(b).trim())
    .map((b) => ('h' in b ? `**${fill(b.h)}**` : fill(b.p)))
    .join('\n\n')
}

export default function TemplatePage({ use = false }: { use?: boolean }) {
  const { templateId } = useParams()
  const t = useTemplateStore((s) => s.templates.find((x) => x.id === templateId))
  const edit = useTemplateStore((s) => s.edit)
  const update = useTemplateStore((s) => s.update)
  const vaults = useVaultStore((s) => s.vaults)
  const seed = useChatStore((s) => s.seed)
  const navigate = useNavigate()
  const [vals, setVals] = useState<Record<string, string>>({})
  const [hits, setHits] = useState<Record<string, number>>({})
  const [lit, setLit] = useState<string | null>(null)
  const [deal, setDeal] = useState('')
  const [miss, setMiss] = useState(0)
  const [picking, setPicking] = useState(false)
  const caret = useRef<Range | null>(null)
  const sheet = useRef<HTMLElement>(null)
  const docScroll = useRef<HTMLDivElement>(null)
  const fieldsEl = useRef<HTMLDivElement>(null)

  /* in the kept page the chips are DOM the typing owns, so their words are set here */
  useLayoutEffect(() => {
    if (!t || use || !sheet.current) return
    for (const el of sheet.current.querySelectorAll<HTMLElement>('.mx-chip')) {
      el.textContent = labelOf(t, el.dataset.key!)
      el.classList.toggle('is-lit', el.dataset.key === lit)
    }
  })
  // a blank in the document and its field find each other
  useEffect(() => {
    if (!lit || !sheet.current || !docScroll.current) return
    const first = sheet.current.querySelector(`[data-key="${lit}"]`)
    if (!first) return
    const r = first.getBoundingClientRect()
    const box = docScroll.current.getBoundingClientRect()
    if (r.top < box.top + 40 || r.bottom > box.bottom - 40) first.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [lit])

  const body = useMemo(() => (t ? (use ? t.body.filter((b) => textOf(b).trim()) : t.body) : []), [t, use])
  if (!t) return <Navigate to="/templates" replace />

  const filled = t.fields.filter((f) => vals[f.key]?.trim()).length
  const prog = !t.fields.length ? '' : use ? `${filled} of ${t.fields.length} filled` : plural(t.fields.length, 'field')

  /* values arrive one after another, so you can see where each one went */
  const putVals = (got: Record<string, string>) => {
    let n = 0
    for (const f of t.fields) {
      const v = got[f.key]
      if (!v) continue
      setTimeout(() => {
        setVals((x) => ({ ...x, [f.key]: v }))
        setHits((x) => ({ ...x, [f.key]: (x[f.key] ?? 0) + 1 }))
      }, 260 + n++ * 240)
    }
    return n
  }
  const fillFromDeal = () => {
    if (!deal.trim()) return
    if (putVals(readDeal(t, deal))) setDeal('')
    else setMiss((m) => m + 1)
  }
  /* only what the document really states for that blank: a wrong guess in a contract is worse than a blank */
  const fillFromFile = (id: string) => {
    const [vid, fid] = id.split('|')
    const f = vaults.find((v) => v.id === vid)?.files.find((x) => x.id === fid)
    if (!f?.facts) return
    const F = f.facts
    const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    const READ: [RegExp, () => string | null | undefined][] = [
      [/^(counterparty|customer|supplier|recipient|reseller)$/, () => F.Counterparty],
      [/^governing_law$/, () => F['Governing law']],
      [/^(initial_term|term)$/, () => (/^\d+ months$/.test(F.Term ?? '') ? F.Term : null)],
      [/^cap_months$/, () => /^(\d+) months/.exec(F['Liability cap'] ?? '')?.[1]],
      [/^payment_days$/, () => /(\d+)/.exec(F.Payment ?? '')?.[1]],
      [/^seats$/, () => F.Seats],
      [/(^|_)date$/, () => today],
    ]
    const got: Record<string, string> = {}
    for (const fd of t.fields) {
      const v = READ.find(([re]) => re.test(fd.key))?.[1]()
      if (v) got[fd.key] = v
    }
    const n = putVals(got)
    toast(n ? `Filled ${plural(n, 'field')} from “${f.name}”` : `Nothing in “${f.name}” matched these fields`)
  }

  /* a new blank goes where the caret last was in the document */
  const addField = () => {
    let n = t.fields.length + 1
    let key = ''
    do key = `field_${n++}`
    while (t.fields.some((f) => f.key === key))
    const r = caret.current
    const host = r && sheet.current?.contains(r.startContainer) ? (r.startContainer.nodeType === 3 ? r.startContainer.parentElement : (r.startContainer as HTMLElement))?.closest<HTMLElement>('[contenteditable="plaintext-only"]') : null
    const at = host ? [...sheet.current!.querySelectorAll('[contenteditable="plaintext-only"]')].indexOf(host) : -1
    let next: string | null = null
    if (host && r) {
      const c = document.createElement('span')
      c.className = 'mx-chip'
      c.dataset.key = key
      c.contentEditable = 'false'
      r.collapse(false)
      r.insertNode(c)
      next = read(host)
    }
    edit(t.id, (x) => {
      x.fields.push({ key, label: 'New field', hint: '' })
      if (next != null && at >= 0) {
        const b = x.body[at]!
        if ('h' in b) b.h = next
        else b.p = next
      } else {
        const last = [...x.body].reverse().find((b) => 'p' in b) as { p: string } | undefined
        if (last) last.p = `${last.p} {{${key}}}`
        else x.body.push({ p: `{{${key}}}` })
      }
    })
    requestAnimationFrame(() => {
      const name = fieldsEl.current?.querySelector<HTMLInputElement>('.mx-f:last-child .mx-f-l')
      name?.focus()
      name?.select()
    })
  }
  /* its blanks go back to being plain words */
  const deleteField = (key: string) =>
    edit(t.id, (x) => {
      const label = labelOf(x, key)
      x.fields = x.fields.filter((f) => f.key !== key)
      for (const b of x.body) {
        if ('h' in b) b.h = b.h.split(`{{${key}}}`).join(label)
        else b.p = b.p.split(`{{${key}}}`).join(label)
      }
    })

  const createDraft = () => {
    const who = vals.counterparty?.trim()
    const left = t.fields.filter((f) => !vals[f.key]?.trim())
    const id = seed({
      id: `tpl-ses-${pbUid('draft')}`,
      title: `${t.name}${who ? ` — ${who}` : ''}`,
      meta: 'now',
      messages: [
        { role: 'user', text: `Draft ${/^[aeiou]/i.test(t.name) ? 'an' : 'a'} ${t.name}${who ? ` for ${who}` : ''}.` },
        {
          role: 'bot',
          steps: [{ source: 'template', query: `Filled the ${t.name || 'template'}`, count: `${filled} of ${t.fields.length} fields` }],
          text:
            `Here is the draft, from the ${t.name} template with ${filled} of ${t.fields.length} fields filled.` +
            (left.length ? ` Still to fill: ${left.map((f) => f.label).join(', ')} — in square brackets below.` : ' Nothing is left blank.') +
            `\n\n${draftText(t, vals)}`,
          suggest: [who ? `Check this against our playbook before it goes to ${who}` : 'Check this against our playbook', 'Write a short cover note to send with it'],
        },
      ],
    })
    update(t.id, { used: t.used + 1 })
    navigate(`/chat/${id}`)
  }

  /* the template as it stands, filled where it is filled, as a file Word opens */
  const toWord = () => {
    const esc = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const txt = (x: string) => esc(x).replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k: string) => esc(vals[k]?.trim() || `[${labelOf(t, k)}]`))
    const html =
      `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(t.name)}</title>` +
      `<style>body{font-family:Georgia,serif;font-size:12pt;line-height:1.5}h1{font-size:20pt;font-weight:normal;margin:0 0 18pt}h2{font-size:12pt;margin:18pt 0 6pt}p{margin:0 0 10pt}</style></head>` +
      `<body><h1>${esc(t.name)}</h1>${t.body
        .filter((b) => textOf(b).trim())
        .map((b) => ('h' in b ? `<h2>${txt(b.h)}</h2>` : `<p>${txt(b.p)}</p>`))
        .join('')}</body></html>`
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['﻿' + html], { type: 'application/msword' }))
    a.download = `${(t.name || 'Untitled template').replace(/[\\/:*?"<>|]+/g, ' ').trim()}.doc`
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    toast(`“${t.name || 'Untitled template'}” is downloading for Word`)
  }

  const fieldRow = (f: Template['fields'][number]) =>
    use ? (
      <label key={f.key} className="mx-f">
        <div className="mx-f-top">
          <span className="mx-f-l">{f.label || 'Untitled field'}</span>
        </div>
        <input
          key={hits[f.key] ?? 0}
          className={`mx-f-in${hits[f.key] ? ' is-hit' : ''}`}
          data-key={f.key}
          value={vals[f.key] ?? ''}
          placeholder={f.hint ? `e.g. ${f.hint}` : ''}
          aria-label={f.label}
          onChange={(e) => setVals((x) => ({ ...x, [f.key]: e.target.value }))}
          onFocus={() => setLit(f.key)}
          onBlur={() => setLit(null)}
        />
      </label>
    ) : (
      <div key={f.key} className="mx-f is-keep">
        <div className="mx-f-top">
          <input
            className="mx-f-l"
            value={f.label}
            aria-label="Field name"
            placeholder="Field name"
            onChange={(e) => edit(t.id, (x) => void (x.fields.find((y) => y.key === f.key)!.label = e.target.value))}
            onFocus={() => setLit(f.key)}
            onBlur={() => setLit(null)}
          />
          <button className="pbv-icon mx-f-del" type="button" aria-label="Delete field" title="Delete Field" onClick={() => deleteField(f.key)}>
            {TRASH}
          </button>
        </div>
        <label className="mx-f-eg">
          <span>e.g.</span>
          <input
            className="mx-f-in mx-f-hint"
            data-key={f.key}
            value={f.hint}
            placeholder="An example value"
            aria-label={`Example for ${f.label}`}
            onChange={(e) => edit(t.id, (x) => void (x.fields.find((y) => y.key === f.key)!.hint = e.target.value))}
            onFocus={() => setLit(f.key)}
            onBlur={() => setLit(null)}
          />
        </label>
      </div>
    )

  return (
    <div className={`mx-tpl${use ? ' is-use' : ''}`}>
      <aside className="mx-tpl-side">
        {use ? <BackLink to={`/templates/${t.id}`} label={t.name || 'Untitled template'} /> : <BackLink to="/templates" label="Templates" />}
        {use && (
          <div key={miss} className={`mx-fa${miss ? ' is-miss' : ''}`}>
            <textarea
              className="mx-fa-in"
              rows={2}
              placeholder="Describe the deal, or attach a document"
              aria-label="Describe the deal"
              value={deal}
              onChange={(e) => setDeal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  fillFromDeal()
                }
              }}
            />
            <div className="mx-fa-row">
              <button className="mx-fa-clip" type="button" aria-label="Attach a document" title="Fill from a document in your Vault" onClick={() => setPicking(true)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m20.5 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9" />
                </svg>
              </button>
              <span className="pb-grow" />
              <button className="mx-fa-send" type="button" disabled={!deal.trim()} aria-label="Fill" title="Fill" onClick={fillFromDeal}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
                </svg>
              </button>
            </div>
          </div>
        )}
        <div className="mx-tpl-side-head">
          <span className="mx-tpl-side-t">
            <span className="pbv-cap">{use ? 'Fill in' : 'Fields'}</span>
            <span className="mx-fill-n">{prog}</span>
          </span>
        </div>
        <div className="mx-fs" ref={fieldsEl}>
          {t.fields.map(fieldRow)}
        </div>
        {!use && (
          <div className="mx-tpl-links">
            <button className="pbv-add-fb" type="button" onClick={addField}>
              Add Field
            </button>
          </div>
        )}
      </aside>
      <div className="mx-tpl-main">
        <div className="mx-tpl-bar">
          {use ? (
            <span className="mx-tpl-kind">
              <span className="mx-tpl-new">New {t.name || 'document'}</span>
              <span className="mx-dot">from the template</span>
            </span>
          ) : (
            <span className="mx-tpl-kind">
              <DocStatus st={t.status} />
              <span className="mx-dot">{t.kind}</span>
              <span className="mx-dot">v{t.version}</span>
              <span className="mx-dot">Used {plural(t.used, 'time')}</span>
            </span>
          )}
          <span className="pb-grow" />
          {!use && t.status === 'draft' && (
            <button
              className="btn"
              type="button"
              onClick={() => {
                update(t.id, { status: 'live' })
                toast(`“${t.name || 'Untitled template'}” is published`)
              }}
            >
              Publish
            </button>
          )}
          <button className="btn mx-word" type="button" onClick={toWord}>
            <img src={word} alt="" aria-hidden="true" />
            Open in Word
          </button>
          {use ? (
            <button className="btn btn--primary" type="button" onClick={createDraft}>
              Create Draft
            </button>
          ) : (
            <button className="btn btn--primary" type="button" onClick={() => navigate(`/templates/${t.id}/use`)}>
              Use Template
            </button>
          )}
        </div>
        <div className="mx-tpl-doc" ref={docScroll}>
          <article
            className={`mx-doc${use ? ' is-use' : ''}`}
            ref={sheet}
            onClick={(e) => {
              const c = (e.target as HTMLElement).closest<HTMLElement>('.mx-chip, [data-key]')
              const key = c?.dataset.key ?? c?.parentElement?.dataset.key
              if (key) fieldsEl.current?.querySelector<HTMLInputElement>(`input[data-key="${key}"]`)?.focus()
            }}
          >
            {use ? (
              <h1 className="mx-doc-title">{t.name || 'Untitled template'}</h1>
            ) : (
              <textarea
                className="mx-doc-title"
                rows={1}
                placeholder="Untitled template"
                aria-label="Template name"
                value={t.name}
                onChange={(e) => edit(t.id, (x) => void (x.name = e.target.value.replace(/\n/g, ' ')))}
              />
            )}
            <div className="mx-doc-body">
              {use
                ? body.map((b, i) => (
                    <UseBlock key={i} t={t} b={b} vals={vals} lit={lit} hits={hits} />
                  ))
                : t.body.map((b, i) => (
                    <Block
                      key={`${t.id}:${i}`}
                      b={b}
                      onChange={(text) =>
                        edit(t.id, (x) => {
                          const y = x.body[i]!
                          if ('h' in y) y.h = text
                          else y.p = text
                        })
                      }
                      onEnter={() => {
                        edit(t.id, (x) => void x.body.splice(i + 1, 0, { p: '' }))
                        requestAnimationFrame(() => sheet.current?.querySelectorAll<HTMLElement>('[contenteditable="plaintext-only"]')[i + 1]?.focus())
                      }}
                      onCaret={(r) => (caret.current = r)}
                    />
                  ))}
            </div>
          </article>
        </div>
      </div>
      {picking && (
        <PickDialog
          title="Fill from a document"
          sub="Clavia reads it and fills what it can"
          one
          action="Fill"
          groups={vaults.map((v) => ({ label: v.name, items: v.files.filter((f) => f.facts).map((f) => ({ id: `${v.id}|${f.id}`, label: f.name, sub: f.size })) }))}
          onClose={() => setPicking(false)}
          onDone={([id]) => id && fillFromFile(id)}
        />
      )}
    </div>
  )
}

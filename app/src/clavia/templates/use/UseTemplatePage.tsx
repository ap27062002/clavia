// Area E — Use Template (route /templates/:id/use): the last published version beside its fields; the blanks
// fill as the fields are typed or from a sentence about the deal, and Create Draft hands it to a conversation
// (feat.use-template, legal-template.make-a-draft, legal-template.fill-with-clavia, legal-template.download-filled).
// Since 2026-11-27 the page is the Intake part's, as it already stands (feat.use-template); Templates keeps it
// on the last published version only (legal-template.r.drafts-come-from-the-published-version), for Published
// templates only (feat.use-template.scope.intake), and using it changes nothing on the template.
// The page keeps the version it opened with: a template archived or deleted while it is open says it is no
// longer available, refuses Create Draft and keeps the values typed.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import { pbUid } from '@/clavia/data/pbFormat'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { PLACEHOLDER_STYLES, drawPlaceholder, textOf, wordingInUse, type PlaceholderStyle, type TemplateBlock, type TemplateField } from '@/clavia/data/templates'
import { BackLink } from '@/clavia/shared/DetailPage'
import EmptyState from '@/clavia/shared/EmptyState'
import { NO_LONGER_AVAILABLE, checkCanMakeADraft, downloadFilled, fillWithClavia } from '@/clavia/templates/api/use'
import { refusalWords } from '@/clavia/templates/api/word'
import { saveAndSay } from '@/clavia/templates/page/word/downloadEntry'
import { paginate } from '@/clavia/templates/page/editor/paginate'
import { planFill } from '@/clavia/templates/use/fillPlan'
import { ATTACH_ACCEPT, couldNotRead, readAttached } from '@/clavia/templates/use/readAttached'
import { can, useViewer } from '@/clavia/templates/who'
import word from '@/clavia/icons/brand/word.svg'
import './use.css'

/* a blank: the value typed, or its field's name in the template's own brackets */
function Chip({ k, label, value, lit, hit }: { k: string; label: string; value?: string; lit: boolean; hit: number }) {
  return (
    <span key={hit} data-key={k} className={`mx-chip${value?.trim() ? ' is-set' : ''}${lit ? ' is-lit' : ''}${hit ? ' is-hit' : ''}`}>
      {value?.trim() || label}
    </span>
  )
}
function UseBlock({
  fields,
  style,
  b,
  vals,
  lit,
  hits,
}: {
  fields: TemplateField[]
  style: PlaceholderStyle
  b: TemplateBlock
  vals: Record<string, string>
  lit: string | null
  hits: Record<string, number>
}) {
  const labelOf = (key: string) => drawPlaceholder(style, fields.find((f) => f.key === key)?.name || key)
  const parts = textOf(b)
    .split(/(\{\{[a-z0-9_]+\}\})/i)
    .filter(Boolean)
    .map((part, i) => {
      const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part)
      return m ? <Chip key={i} k={m[1]!} label={labelOf(m[1]!)} value={vals[m[1]!]} lit={lit === m[1]} hit={hits[m[1]!] ?? 0} /> : part
    })
  return 'h' in b ? <h2 className="mx-doc-h">{parts}</h2> : <p className="mx-doc-p">{parts}</p>
}

/** A draft, in a conversation: the template with what was filled in, the rest in brackets. */
function draftText(blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string>) {
  const labelOf = (key: string) => fields.find((f) => f.key === key)?.name || key
  const fill = (s: string) => s.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k: string) => vals[k]?.trim() || drawPlaceholder(style, labelOf(k)))
  return blocks
    .filter((b) => textOf(b).trim())
    .map((b) => ('h' in b ? `**${fill(b.h)}**` : fill(b.p)))
    .join('\n\n')
}

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
/** "square brackets", "curly braces"…: how the draft writes an empty field. */
const bracketsName = (style: PlaceholderStyle) => (PLACEHOLDER_STYLES.find((x) => x.value === style) ?? PLACEHOLDER_STYLES[0]!).label.toLowerCase()

export default function UseTemplatePage() {
  const { templateId } = useParams()
  const live = useTemplateStore((s) => s.templates.find((x) => x.id === templateId))
  const viewer = useViewer()
  // the template and its published version as the page opened them; kept while the page is open
  const [opened] = useState(() => (live && !live.deleted && can('use', live, viewer) ? { t: live, inUse: wordingInUse(live) } : undefined))
  const t = opened?.t
  const stillOffered = !!live && !live.deleted && can('use', live, viewer)
  const seed = useChatStore((s) => s.seed)
  const navigate = useNavigate()
  const [vals, setVals] = useState<Record<string, string>>({})
  const [hits, setHits] = useState<Record<string, number>>({})
  const [lit, setLit] = useState<string | null>(null)
  const [deal, setDeal] = useState('')
  const [filling, setFilling] = useState(false)
  const fieldsEl = useRef<HTMLDivElement>(null)
  const fileEl = useRef<HTMLInputElement>(null)
  const askEl = useRef<HTMLDivElement>(null)
  // the boxes typed by hand: Clavia never changes one without asking (r.never-overwrites-a-typed-value-without-asking)
  const typed = useRef(new Set<string>())
  // the values as they are now, for a fill that lands after the person typed more (never the render's old copy)
  const valsNow = useRef(vals)
  valsNow.current = vals
  // one press at a time: a second Open in Word or Create Draft while one runs sends nothing
  const [wordBusy, setWordBusy] = useState(false)
  const [draftBusy, setDraftBusy] = useState(false)
  const sheetEl = useRef<HTMLElement>(null)
  const bodyEl = useRef<HTMLDivElement>(null)
  const inUse = opened?.inUse
  const body = useMemo(() => (inUse ? inUse.blocks.filter((b) => textOf(b).trim()) : []), [inUse])
  // the sheet in Letter pages, as Word shows it
  useEffect(() => {
    const sheet = sheetEl.current
    if (!sheet || !bodyEl.current) return undefined
    sheet.classList.add('is-paged')
    return paginate(sheet, bodyEl.current, sheet.closest('.mx-tpl-doc'))
  }, [body])

  // not offered (a draft, archived, deleted, or not one this person may use): the same empty page the template page shows
  if (!t || !inUse)
    return (
      <div className="mx-use-gone">
        <EmptyState size="page" icon="doc" title={NO_LONGER_AVAILABLE} actions={[{ label: 'Back to Templates', primary: true, onClick: () => navigate('/templates') }]} />
      </div>
    )
  const { fields, details } = inUse
  const name = details.name || 'Untitled template'

  const filled = fields.filter((f) => vals[f.key]?.trim()).length
  const prog = fields.length ? `${filled} of ${fields.length} filled` : ''

  /* values arrive one after another, so you can see where each one went; a value Clavia puts is no longer hand-typed */
  const putVals = (got: Record<string, string>) => {
    let n = 0
    for (const f of fields) {
      const v = got[f.key]
      if (!v) continue
      typed.current.delete(f.key)
      setTimeout(() => {
        // typed by hand while the values were arriving: the person's words stay
        // (legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking)
        if (typed.current.has(f.key)) return
        setVals((x) => ({ ...x, [f.key]: v }))
        setHits((x) => ({ ...x, [f.key]: (x[f.key] ?? 0) + 1 }))
      }, 260 + n++ * 240)
    }
    return n
  }
  /* what Clavia read goes in by the book's fill rules, says what it filled and what is still empty, and asks about a
     box typed by hand (legal-template.fill-with-clavia); returns whether anything was found */
  const land = (got: Record<string, string>, fromDocument: boolean) => {
    const plan = planFill(fields, valsNow.current, typed.current, got, fromDocument)
    putVals(plan.put)
    if (plan.message) toast(plan.message)
    for (const a of plan.asks)
      toast(`${a.name} already says “${a.typed}”. Clavia read “${a.read}”.`, {
        duration: 12000,
        action: { label: `Use “${a.read}”`, onClick: () => putVals({ [a.key]: a.read }) },
      })
    if (plan.none) {
      // nothing matched: the box shakes, and keeps the words and the caret
      const box = askEl.current
      box?.classList.remove('is-miss')
      void box?.offsetWidth
      box?.classList.add('is-miss')
    }
    return !plan.none
  }
  // one fill at a time: the send arrow is off and the words stay while it runs (r.one-fill-at-a-time-and-unreadable-files)
  const fillFromDeal = () => {
    if (!deal.trim() || filling) return
    setFilling(true)
    void fillWithClavia(t.id, deal)
      .then((got) => {
        if (land(got, false)) setDeal('')
      })
      .catch((e: unknown) => toast(refusalWords(e)))
      .finally(() => setFilling(false))
  }
  /* the paperclip: a document that already has the answers fills what it states; its own dates are never copied */
  const fillFromFile = async (file: File) => {
    if (filling) return
    setFilling(true)
    try {
      const text = await readAttached(file)
      if (!text) return void toast(couldNotRead(file.name))
      land(await fillWithClavia(t.id, text), true)
    } catch (e) {
      toast(refusalWords(e))
    } finally {
      setFilling(false)
    }
  }

  // a template no longer offered refuses the draft and keeps the values on the page (legal-template.make-a-draft.r.no-longer-available)
  const createDraft = () => {
    if (draftBusy) return
    setDraftBusy(true)
    void checkCanMakeADraft(t.id)
      .then(makeDraft)
      .catch((e: unknown) => toast(refusalWords(e)))
      .finally(() => setDraftBusy(false))
  }

  const makeDraft = () => {
    const who = vals.counterparty?.trim()
    const left = fields.filter((f) => !vals[f.key]?.trim())
    const id = seed({
      id: `tpl-ses-${pbUid('draft')}`,
      title: `${name}${who ? ` — ${who}` : ''}`,
      meta: 'now',
      messages: [
        { role: 'user', text: `Draft ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}${who ? ` for ${who}` : ''}.` },
        {
          role: 'bot',
          steps: [{ source: 'template', query: `Filled the ${name}`, count: `${filled} of ${fields.length} fields` }],
          text:
            `Here is the draft, from the ${name} template with ${filled} of ${fields.length} fields filled.` +
            (left.length
              ? `\n\nStill to fill: ${left.map((f) => f.name).join(', ')}. They are in ${bracketsName(details.placeholderStyle)} in the draft.`
              : '\n\nNothing is left blank.') +
            `\n\n${draftText(inUse.blocks, fields, details.placeholderStyle, vals)}`,
          suggest: [
            who ? `Check this against our playbook before it goes to ${who}` : 'Check this against our playbook',
            left.length ? `What should ${left[0]!.name} be?` : 'Read it through for anything that looks unusual',
            'Write a short cover note to send with it',
          ],
        },
      ],
    })
    // the values typed are cleared once the draft is made, so the next one starts from empty boxes (r.the-typed-values-are-cleared)
    typed.current.clear()
    setVals({})
    navigate(`/chat/${id}`)
  }

  // Open in Word here downloads the filled document as a .docx and records nothing (feat.use-template.scope.open-in-word)
  const toWord = () => {
    if (wordBusy) return
    setWordBusy(true)
    void downloadFilled(t.id, vals)
      .then(({ blob, fileName }) => saveAndSay(blob, fileName))
      .catch((e: unknown) => toast(refusalWords(e)))
      .finally(() => setWordBusy(false))
  }

  return (
    <div className="mx-tpl is-use">
      <aside className="mx-tpl-side">
        <BackLink to={`/templates/${t.id}`} label={name} />
        <div ref={askEl} className="mx-fa">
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
            <button className="mx-fa-clip" type="button" aria-label="Attach a document" data-tip="Attach a Document" disabled={filling} onClick={() => fileEl.current?.click()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m20.5 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9" />
              </svg>
            </button>
            <input
              ref={fileEl}
              type="file"
              accept={ATTACH_ACCEPT}
              hidden
              aria-hidden="true"
              tabIndex={-1}
              onChange={(e) => {
                const file = e.target.files?.[0]
                e.target.value = ''
                if (file) void fillFromFile(file)
              }}
            />
            <span className="pb-grow" />
            <button className="mx-fa-send" type="button" disabled={!deal.trim() || filling} aria-label="Fill" data-tip="Fill" onClick={fillFromDeal}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
              </svg>
            </button>
          </div>
        </div>
        <div className="mx-tpl-side-head">
          <span className="mx-tpl-side-t">
            <span className="pbv-cap">Fill in</span>
            <span className="mx-fill-n">{prog || plural(0, 'field')}</span>
          </span>
        </div>
        <div className="mx-fs" ref={fieldsEl}>
          {fields.map((f) => (
            <label key={f.key} className="mx-f">
              <div className="mx-f-top">
                <span className="mx-f-l">{f.name || 'Untitled field'}</span>
              </div>
              <input
                key={hits[f.key] ?? 0}
                className={`mx-f-in${hits[f.key] ? ' is-hit' : ''}`}
                data-key={f.key}
                value={vals[f.key] ?? ''}
                placeholder={f.example ? `e.g. ${f.example}` : ''}
                aria-label={f.name}
                onChange={(e) => {
                  const v = e.target.value
                  if (v.trim()) typed.current.add(f.key)
                  else typed.current.delete(f.key)
                  setVals((x) => ({ ...x, [f.key]: v }))
                }}
                onFocus={() => {
                  setLit(f.key)
                  // its first blank comes into view when it is off the screen
                  const first = sheetEl.current?.querySelector<HTMLElement>(`.mx-chip[data-key="${f.key}"]`)
                  const box = sheetEl.current?.closest('.mx-tpl-doc')?.getBoundingClientRect()
                  const r = first?.getBoundingClientRect()
                  if (first && r && box && (r.top < box.top + 40 || r.bottom > box.bottom - 40)) first.scrollIntoView({ block: 'center', behavior: 'smooth' })
                }}
                onBlur={() => setLit(null)}
              />
            </label>
          ))}
        </div>
      </aside>
      <div className="mx-tpl-main">
        <div className="mx-tpl-bar">
          <span className="mx-tpl-kind">
            <span className="mx-tpl-new">New {name}</span>
            <span className="mx-dot">from the template</span>
          </span>
          <span className="pb-grow" />
          <button className="btn mx-word" type="button" onClick={toWord} disabled={wordBusy} aria-busy={wordBusy || undefined}>
            <img src={word} alt="" aria-hidden="true" />
            Open in Word
          </button>
          <button className="btn btn--primary" type="button" onClick={createDraft} disabled={draftBusy} aria-busy={draftBusy || undefined}>
            Create Draft
          </button>
        </div>
        {!stillOffered && (
          <div className="mx-tpl-band mx-use-band" role="alert">
            <span>{NO_LONGER_AVAILABLE}</span>
          </div>
        )}
        <div className="mx-tpl-doc">
          <article
            ref={sheetEl}
            className="mx-doc is-use"
            data-blank={details.placeholderStyle}
            onClick={(e) => {
              const key = (e.target as HTMLElement).closest<HTMLElement>('.mx-chip')?.dataset.key
              if (key) fieldsEl.current?.querySelector<HTMLInputElement>(`input[data-key="${key}"]`)?.focus()
            }}
          >
            <h1 className="mx-doc-title">{name}</h1>
            <div className="mx-doc-body" ref={bodyEl}>
              {body.map((b, i) => (
                <UseBlock key={b.id ?? i} fields={fields} style={details.placeholderStyle} b={b} vals={vals} lit={lit} hits={hits} />
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}

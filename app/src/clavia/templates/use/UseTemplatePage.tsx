// Area E — Use Template (route /templates/:id/use): the last published version beside its fields; the blanks
// fill as the fields are typed or from a sentence about the deal, and Create Draft hands it to a conversation
// (feat.use-template, legal-template.make-a-draft, legal-template.fill-with-clavia, legal-template.download-filled).
// Since 2026-11-27 the page is the Intake part's, as it already stands (feat.use-template); Templates keeps it
// on the last published version only (legal-template.r.drafts-come-from-the-published-version), for Published
// templates only (feat.use-template.scope.intake), and using it changes nothing on the template.
// The page keeps the version it opened with: a template archived or deleted while it is open says it is no
// longer available, refuses Create Draft and keeps the values typed.
import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import { pbUid } from '@/clavia/data/pbFormat'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { textOf, wordingInUse, type TemplateBlock, type TemplateField } from '@/clavia/data/templates'
import { BackLink } from '@/clavia/shared/DetailPage'
import { NO_LONGER_AVAILABLE, checkCanMakeADraft, downloadFilled, fillWithClavia } from '@/clavia/templates/api/use'
import { refusalWords } from '@/clavia/templates/api/word'
import { saveAndSay } from '@/clavia/templates/page/word/downloadEntry'
import { can, useViewer } from '@/clavia/templates/who'
import word from '@/clavia/icons/brand/word.svg'

/* a blank, filled or named */
function Chip({ label, value, lit, hit }: { label: string; value?: string; lit: boolean; hit: number }) {
  return (
    <span key={hit} className={`mx-chip${value?.trim() ? ' is-set' : ''}${lit ? ' is-lit' : ''}${hit ? ' is-hit' : ''}`}>
      {value?.trim() || label}
    </span>
  )
}
function UseBlock({ fields, b, vals, lit, hits }: { fields: TemplateField[]; b: TemplateBlock; vals: Record<string, string>; lit: string | null; hits: Record<string, number> }) {
  const labelOf = (key: string) => fields.find((f) => f.key === key)?.name || key
  const parts = textOf(b)
    .split(/(\{\{[a-z0-9_]+\}\})/i)
    .filter(Boolean)
    .map((part, i) => {
      const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part)
      return m ? (
        <span key={i} data-key={m[1]} style={{ display: 'contents' }}>
          <Chip label={labelOf(m[1]!)} value={vals[m[1]!]} lit={lit === m[1]} hit={hits[m[1]!] ?? 0} />
        </span>
      ) : (
        part
      )
    })
  return 'h' in b ? <h2 className="mx-doc-h">{parts}</h2> : <p className="mx-doc-p">{parts}</p>
}

/** A draft, in a conversation: the template with what was filled in, the rest in brackets. */
function draftText(blocks: TemplateBlock[], fields: TemplateField[], vals: Record<string, string>) {
  const labelOf = (key: string) => fields.find((f) => f.key === key)?.name || key
  const fill = (s: string) => s.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k: string) => vals[k]?.trim() || `[${labelOf(k)}]`)
  return blocks
    .filter((b) => textOf(b).trim())
    .map((b) => ('h' in b ? `**${fill(b.h)}**` : fill(b.p)))
    .join('\n\n')
}

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`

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
  const [miss, setMiss] = useState(0)
  const fieldsEl = useRef<HTMLDivElement>(null)
  const inUse = opened?.inUse
  const body = useMemo(() => (inUse ? inUse.blocks.filter((b) => textOf(b).trim()) : []), [inUse])

  if (!t || !inUse)
    return (
      <div className="mx-tpl is-use">
        <div className="mx-tpl-main">
          <div className="mx-tpl-band" role="status">
            <span>{NO_LONGER_AVAILABLE}</span>
            <span className="pb-grow" />
            <Link className="btn" to="/templates">
              Back to Templates
            </Link>
          </div>
        </div>
      </div>
    )
  const { fields, details } = inUse
  const name = details.name || 'Untitled template'

  const filled = fields.filter((f) => vals[f.key]?.trim()).length
  const prog = fields.length ? `${filled} of ${fields.length} filled` : ''

  /* values arrive one after another, so you can see where each one went */
  const putVals = (got: Record<string, string>) => {
    let n = 0
    for (const f of fields) {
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
    void fillWithClavia(t.id, deal)
      .then((got) => {
        if (putVals(got)) setDeal('')
        else setMiss((m) => m + 1)
      })
      .catch((e: unknown) => toast(refusalWords(e)))
  }

  // a template no longer offered refuses the draft and keeps the values on the page
  const createDraft = () =>
    void checkCanMakeADraft(t.id)
      .then(makeDraft)
      .catch((e: unknown) => toast(refusalWords(e)))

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
            (left.length ? ` Still to fill: ${left.map((f) => f.name).join(', ')} — in square brackets below.` : ' Nothing is left blank.') +
            `\n\n${draftText(inUse.blocks, fields, vals)}`,
          suggest: [who ? `Check this against our playbook before it goes to ${who}` : 'Check this against our playbook', 'Write a short cover note to send with it'],
        },
      ],
    })
    navigate(`/chat/${id}`)
  }

  // Open in Word here downloads the filled document as a .docx and records nothing (feat.use-template.scope.open-in-word)
  const toWord = () =>
    void downloadFilled(t.id, vals)
      .then(({ blob, fileName }) => saveAndSay(blob, fileName))
      .catch((e: unknown) => toast(refusalWords(e)))

  return (
    <div className="mx-tpl is-use">
      <aside className="mx-tpl-side">
        <BackLink to={`/templates/${t.id}`} label={name} />
        <div key={miss} className={`mx-fa${miss ? ' is-miss' : ''}`}>
          <textarea
            className="mx-fa-in"
            rows={2}
            placeholder="Describe the deal"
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
            <span className="pb-grow" />
            <button className="mx-fa-send" type="button" disabled={!deal.trim()} aria-label="Fill" title="Fill" onClick={fillFromDeal}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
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
                onChange={(e) => setVals((x) => ({ ...x, [f.key]: e.target.value }))}
                onFocus={() => setLit(f.key)}
                onBlur={() => setLit(null)}
              />
            </label>
          ))}
        </div>
      </aside>
      <div className="mx-tpl-main">
        {!stillOffered && (
          <div className="mx-tpl-band" role="alert">
            <span>{NO_LONGER_AVAILABLE}</span>
          </div>
        )}
        <div className="mx-tpl-bar">
          <span className="mx-tpl-kind">
            <span className="mx-tpl-new">New {name}</span>
            <span className="mx-dot">from the template</span>
          </span>
          <span className="pb-grow" />
          <button className="btn mx-word" type="button" onClick={toWord}>
            <img src={word} alt="" aria-hidden="true" />
            Open in Word
          </button>
          <button className="btn btn--primary" type="button" onClick={createDraft}>
            Create Draft
          </button>
        </div>
        <div className="mx-tpl-doc">
          <article
            className="mx-doc is-use"
            onClick={(e) => {
              const c = (e.target as HTMLElement).closest<HTMLElement>('.mx-chip, [data-key]')
              const key = c?.dataset.key ?? c?.parentElement?.dataset.key
              if (key) fieldsEl.current?.querySelector<HTMLInputElement>(`input[data-key="${key}"]`)?.focus()
            }}
          >
            <h1 className="mx-doc-title">{name}</h1>
            <div className="mx-doc-body">
              {body.map((b, i) => (
                <UseBlock key={b.id ?? i} fields={fields} b={b} vals={vals} lit={lit} hits={hits} />
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}

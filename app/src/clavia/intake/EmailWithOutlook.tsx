// Email with Outlook (legal-email.create): send one or more of the request's documents out, each
// at an approved version you pick. Two steps, as the reference draws them
// (proto:src/modules-work.js emailDoc): compose — who, the subject, what goes, what changed, the
// message — then a review of exactly what will go, and "Open in Outlook".
//
// The app builds the dialog itself from data it already has. Only two things are calls:
// `whatChanged` (Legal Email | What Changed) for the "What changed, for them" panel, and
// `create` (Legal Email | Create) on Open in Outlook, which puts a draft in Outlook and answers
// its link. Clavia never sends (legal-email.r.never-sends-only-drafts). The server checks every
// rule again, so nothing built here can get past it.
import { useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import PopMenu from '@/clavia/chat/PopMenu'
import { ListFrom } from '@/clavia/shared/Menus'
import { Face } from '@/clavia/shared/Face'
import { Tile, extOf } from '@/clavia/shared/cells'
import { pbWhen } from '@/clavia/data/pbFormat'
import type { DocVersion, IntakeDocument } from '@/clavia/data/intake'
import type { EmailAttachment, EmailCreateResult, EmailRecipient, RequestRow, WhatChangedBlock, WhatChangedResult } from '@/data'
import outlook from '@/clavia/icons/brand/outlook.svg'

/** Someone the email can go to: the counterparty's contact, or someone on the deal team. */
export interface Recipient {
  /** the address, lower-cased, or `name:<name>` for someone with none */
  key: string
  email: string
  name: string
  role: string
  userId?: string
  kind: EmailRecipient['kind']
}

/** A ticked row: a document and the place of the picked version in its list. */
export interface Pick {
  doc: IntakeDocument
  /** index into `doc.versions` */
  v: number
}

const titleOf = (d: IntakeDocument) => d.title.replace(/\.(docx?|pdf|txt|md)$/i, '')
const first = (name?: string) => (name ?? '').trim().split(/\s+/)[0] ?? ''
/** A version's stored number (`n`), what the automations name it by; its place, from 1, when it has none. */
export const numberOf = (doc: IntakeDocument, v: number) => doc.versions[v]?.n ?? v + 1
const approved = (v: DocVersion | undefined) => v?.approved === true

/** The places of a document's approved versions, oldest first. */
export const approvedVersions = (d: IntakeDocument) => d.versions.flatMap((v, i) => (approved(v) ? [i] : []))

/**
 * The version a document goes at before anyone picks one: `at` when it is approved, else its
 * latest approved one, else none (the document cannot be ticked).
 */
export function defaultVersion(d: IntakeDocument, at?: number): number | undefined {
  if (at !== undefined && approved(d.versions[at])) return at
  return approvedVersions(d).at(-1)
}

/**
 * The people the email can go to, each once: the counterparty's contact, then the deal team.
 * Picker only — no typed addresses. A deal-team row keeps only a user id, so its address comes
 * from the app's user list (`emailOf`). Someone with no email address is listed, so the picker
 * can say so; Create refuses them.
 */
export function recipientsOf(r: RequestRow, emailOf: (userId: string) => string | undefined = () => undefined): Recipient[] {
  const all: Omit<Recipient, 'key'>[] = [
    ...(r.contact?.email || r.contact?.name
      ? [{ email: r.contact.email ?? '', name: r.contact.name || r.contact.email || '', role: r.contact.role || 'Counterparty', kind: 'external' as const }]
      : []),
    ...(r.deal_team ?? []).flatMap((p) => {
      const email = p.email || (p.user_id ? emailOf(p.user_id) : undefined) || ''
      return email || p.name
        ? [
            {
              email,
              name: p.name || p.email || '',
              userId: p.user_id,
              role: p.title || (p.side === 'legal' ? 'Legal' : p.side === 'business' ? 'Business' : 'Deal team'),
              kind: 'deal-team' as const,
            },
          ]
        : []
    }),
  ]
  const seen = new Set<string>()
  return all.flatMap((p) => {
    const key = p.email ? p.email.toLowerCase() : `name:${p.name}`
    if (seen.has(key)) return []
    seen.add(key)
    return [{ ...p, key }]
  })
}

/** Who it goes to before anyone is picked: the external contact, when they have an address. */
export const defaultTo = (people: Recipient[]) => people.filter((p) => p.kind === 'external' && p.email).map((p) => p.key)

/** The subject before anyone types one: "<first word of the counterparty>: <Doc> v<n>, …". */
export function draftSubject(cpName: string | null | undefined, items: Pick[], shortTitle: (d: IntakeDocument) => string) {
  const side = first(cpName ?? '') || 'Them'
  return `${side}: ${items.map(({ doc, v }) => `${shortTitle(doc)} v${numberOf(doc, v)}`).join(', ')}`
}

/** The message before anyone types one (PRD spec 6.2), with the panel's bullets. */
export function draftBody(toName: string, fromName: string, items: Pick[], bulletsOf: (p: Pick) => string[]) {
  const all = items.map((p) => ({ p, bullets: bulletsOf(p) }))
  const any = all.some((x) => x.bullets.length)
  const one = items.length === 1 ? items[0] : undefined
  const lead = one
    ? `Please find attached v${numberOf(one.doc, one.v)} of ${titleOf(one.doc)}.`
    : items.length
      ? 'Please find attached our latest versions.'
      : 'Please find attached the documents.'
  const lines = one
    ? all[0]!.bullets.map((b) => `- ${b}`)
    : all.flatMap(({ p, bullets }) => (bullets.length ? [`${titleOf(p.doc)} v${numberOf(p.doc, p.v)}:`, ...bullets.map((b) => `- ${b}`), ''] : []))
  const hi = first(toName)
  const head = `Hi${hi ? ` ${hi}` : ''},\n\n${lead}${any ? ' In short:' : ''}`
  const shortList = lines.join('\n').trim()
  return `${head}${shortList ? `\n\n${shortList}` : ''}\n\nHappy to take any of these on a call.\n\n${first(fromName)}`.trim()
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// a name standing on its own: no letter or digit right before or after it, whatever it starts or ends with
const word = (name: string) => `(?<![\\w])${escape(name)}(?![\\w])`

/**
 * What a typed message names that the email does not attach
 * (legal-email.create.r.a-stale-edited-message-blocks-review): a document of the request that is
 * not ticked, or a ticked one at another version ("<Doc> v2", "<Doc>, v2", "v2 of <Doc>").
 */
export function staleMentions(text: string, docs: IntakeDocument[], items: Pick[], shortTitle: (d: IntakeDocument) => string): string[] {
  const out: string[] = []
  const namesOf = (d: IntakeDocument) => [...new Set([titleOf(d), shortTitle(d)].filter((n) => n.length > 2))]
  for (const d of docs) {
    const names = namesOf(d)
    // another document's longer name that holds this one ("Mutual NDA" holds "NDA") is not a mention of it
    const longer = docs.flatMap((o) => (o.id === d.id ? [] : namesOf(o))).filter((o) => names.some((n) => o.length > n.length && o.toLowerCase().includes(n.toLowerCase())))
    const said = longer.reduce((t, o) => t.replace(new RegExp(word(o), 'gi'), (m) => ' '.repeat(m.length)), text)
    const named = names.filter((n) => new RegExp(word(n), 'i').test(said))
    if (!named.length) continue
    const pick = items.find((p) => p.doc.id === d.id)
    if (!pick) {
      out.push(titleOf(d))
      continue
    }
    const n = numberOf(d, pick.v)
    for (const name of named) {
      const re = new RegExp(`${word(name)}[,:]?\\s*v(\\d+)|\\bv(\\d+)\\s+of\\s+(?:the\\s+)?${word(name)}`, 'gi')
      for (const m of said.matchAll(re)) {
        const k = Number(m[1] ?? m[2])
        if (k !== n && !out.includes(`${titleOf(d)} v${k}`)) out.push(`${titleOf(d)} v${k}`)
      }
    }
  }
  return out
}

const keyOf = (items: Pick[]) => items.map(({ doc, v }) => `${doc.id}:${numberOf(doc, v)}`).join('|')

type Panel = { status: 'loading' } | { status: 'ready' | 'failed'; blocks: WhatChangedBlock[]; error?: string }

const X = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
const TICK = (
  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3.5 8.3 2.8 2.8 6.2-6.4" />
  </svg>
)
const CHEV = (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="m7 10 5 5 5-5" />
  </svg>
)
const SPARK = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.5c.5 4.6 2.9 7 7.5 7.5v.9c-4.6.5-7 2.9-7.5 7.5h-.9c-.5-4.6-2.9-7-7.5-7.5V10c4.6-.5 7-2.9 7.5-7.5z" />
  </svg>
)
const Logo = () => <img className="mx-em-ol" src={outlook} alt="" />

export default function EmailWithOutlook({
  r,
  emailOf,
  docs,
  docId,
  at,
  from,
  cpName,
  shortTitle,
  whatChanged,
  create,
  onDone,
  onClose,
}: {
  r: RequestRow
  /** a user's email address by user id, from the app's user list */
  emailOf?: (userId: string) => string | undefined
  docs: IntakeDocument[]
  /** the document being read, and the version on screen: what goes, when approved */
  docId: string
  at: number
  /** the mailbox the draft goes to (legal_intake_settings.outlook) */
  from: { name: string; mailbox?: string }
  cpName?: string | null
  shortTitle: (d: IntakeDocument) => string
  whatChanged: (attachments: EmailAttachment[]) => Promise<WhatChangedResult>
  create: (email: { to: EmailRecipient[]; subject: string; message: string; attachments: EmailAttachment[] }) => Promise<EmailCreateResult>
  /** the draft is in Outlook: the toast to show */
  onDone: (toast: string) => void
  onClose: () => void
}) {
  const people = useMemo(() => recipientsOf(r, emailOf), [r, emailOf])
  const [to, setTo] = useState<string[]>(() => defaultTo(people))
  // what goes: document id → version place, in the order they were ticked
  const [sel, setSel] = useState<Map<string, number>>(() => {
    const d = docs.find((x) => x.id === docId)
    const v = d ? defaultVersion(d, at) : undefined
    return new Map(d && v !== undefined ? [[d.id, v]] : [])
  })
  // the version last picked for each document, kept through an untick until the dialog closes (G8)
  const picked = useRef(new Map<string, number>())
  const [stage, setStage] = useState<'compose' | 'review'>('compose')
  const [subject, setSubject] = useState<string | null>(null)
  const [body, setBody] = useState<string | null>(null)
  // the attachments the typed message was written against; "Keep mine" moves it on
  const [bodyFor, setBodyFor] = useState('')
  const [menu, setMenu] = useState<{ anchor: HTMLElement; kind: 'add' } | { anchor: HTMLElement; kind: 'ver'; d: IntakeDocument } | null>(null)
  const [panel, setPanel] = useState<Panel>({ status: 'loading' })
  const [asking, setAsking] = useState(false)
  const [error, setError] = useState('')
  const [discard, setDiscard] = useState(false)
  // the draft is in Outlook but the browser blocked its tab: a link the person opens themselves
  const [draftLink, setDraftLink] = useState('')

  const items: Pick[] = [...sel].flatMap(([id, v]) => {
    const doc = docs.find((d) => d.id === id)
    return doc ? [{ doc, v }] : []
  })
  const ticked = keyOf(items)
  const attachments: EmailAttachment[] = items.map(({ doc, v }) => ({ docId: doc.id, version: numberOf(doc, v) }))

  // the panel: asked on open and on every tick or version change; only the newest answer counts
  const asked = useRef(0)
  const whatChangedRef = useRef(whatChanged)
  whatChangedRef.current = whatChanged
  useEffect(() => {
    const mine = ++asked.current
    if (!ticked) {
      setPanel({ status: 'ready', blocks: [] })
      return
    }
    setPanel({ status: 'loading' })
    const list = ticked.split('|').map((s) => {
      const [id, n] = s.split(':')
      return { docId: id!, version: Number(n) }
    })
    whatChangedRef.current(list).then(
      (res) => {
        if (mine !== asked.current) return
        setPanel(
          res?.ok
            ? { status: res.status === 'failed' ? 'failed' : 'ready', blocks: res.blocks ?? [], error: res.status === 'failed' ? 'Clavia could not read what changed in every document.' : undefined }
            : { status: 'failed', blocks: [], error: res?.error || 'Clavia could not read what changed.' },
        )
      },
      () => mine === asked.current && setPanel({ status: 'failed', blocks: [], error: 'Clavia could not read what changed.' }),
    )
  }, [ticked])

  const blockOf = (p: Pick) =>
    panel.status === 'loading' ? undefined : panel.blocks.find((b) => b.docId === p.doc.id && b.version === numberOf(p.doc, p.v))
  const bulletsOf = (p: Pick) => blockOf(p)?.bullets ?? []

  const byKey = (k: string) => people.find((p) => p.key === k)
  const toName = byKey(to[0] ?? '')?.name ?? ''
  // a subject or message that has been typed in is the person's; until then it follows the picks
  const subj = subject ?? (items.length ? draftSubject(cpName, items, shortTitle) : '')
  const text = body ?? draftBody(toName, from.name, items, bulletsOf)
  const edited = subject !== null || body !== null
  const changedUnder = body !== null && bodyFor !== ticked
  const stale = body !== null ? staleMentions(body, docs, items, shortTitle) : []
  const canReview = items.length > 0 && to.length > 0 && !!subj.trim() && !stale.length

  const toggle = (d: IntakeDocument) => {
    if (sel.has(d.id)) {
      setSel((m) => {
        const n = new Map(m)
        n.delete(d.id)
        return n
      })
      return
    }
    const remembered = picked.current.get(d.id)
    const v = remembered !== undefined && approved(d.versions[remembered]) ? remembered : defaultVersion(d)
    if (v === undefined) {
      toast.error(`${titleOf(d)} has no approved version yet`)
      return
    }
    setSel((m) => new Map(m).set(d.id, v))
  }
  const pickVersion = (d: IntakeDocument, v: number) => {
    picked.current.set(d.id, v)
    setSel((m) => new Map(m).set(d.id, v))
  }

  const addPerson = (p: Recipient) => {
    if (!p.email) {
      toast.error(`${p.name} has no email address.`)
      return
    }
    setTo((t) => [...t, p.key])
  }

  const redraft = () => {
    setBody(null)
    setBodyFor('')
  }

  const openInOutlook = async () => {
    if (asking) return
    setError('')
    // opened inside the click, or the browser blocks it; pointed at the draft once it exists
    const win = window.open('about:blank', '_blank')
    if (win) win.opener = null
    setAsking(true)
    let res: EmailCreateResult | undefined
    try {
      res = await create({
        to: to.flatMap((k) => {
          const p = byKey(k)
          return p ? [{ name: p.name, email: p.email, userId: p.userId, kind: p.kind }] : []
        }),
        subject: subj,
        message: text,
        attachments,
      })
    } catch {
      res = undefined
    }
    setAsking(false)
    if (res?.ok) {
      // the draft exists from here on: never offer to make it again
      onDone(res.toast || 'Opened in Outlook as a draft')
      if (win && res.webLink) win.location.href = res.webLink
      else win?.close()
      // a blocked tab cannot be opened after the call; keep the dialog open on a link instead
      if (!win && res.webLink) setDraftLink(res.webLink)
      else onClose()
    } else {
      win?.close()
      setError(res?.error || 'Could not open it in Outlook. Try again.')
    }
  }

  const chip = (k: string, removable: boolean) => {
    const name = byKey(k)?.name ?? k
    return (
      <span className="mx-em-chip" key={k}>
        <Face name={name} className="pb-av mx-em-av" />
        {name}
        {removable && (
          <button className="mx-em-chip-x" type="button" aria-label={`Remove ${name}`} onClick={() => setTo((t) => t.filter((x) => x !== k))}>
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M7 7l10 10M17 7 7 17" />
            </svg>
          </button>
        )}
      </span>
    )
  }

  const notAdded = people.filter((p) => !to.includes(p.key))

  return (
    <>
      <ClaviaDialog
        label="Email with Outlook"
        className="mx-rqf mx-em"
        onClose={onClose}
        busy={asking || discard}
        // a click outside does nothing: only Cancel, × or Esc close it (G3)
        backdrop={false}
        // in the review, Escape goes back to compose; on compose it asks first when anything was typed
        onEscape={(close) => (draftLink ? close() : stage === 'review' ? setStage('compose') : edited ? setDiscard(true) : close())}
      >
        {(close) => {
          const leave = () => (edited && !draftLink ? setDiscard(true) : close())
          return stage === 'compose' ? (
            <>
              <header className="mx-rqf-head">
                <h2 className="pb-dlg-t mx-em-t">
                  <Logo />
                  Email with Outlook
                </h2>
                <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={leave}>
                  {X}
                </button>
              </header>
              <div className="mx-rqf-body mx-em-bd">
                <div className="mx-em-row">
                  <span className="mx-em-k">From</span>
                  <span className="mx-em-from">{from.mailbox ? `${from.name} <${from.mailbox}>` : from.name || 'Outlook is not connected yet'}</span>
                </div>
                <div className="mx-em-row">
                  <span className="mx-em-k">To</span>
                  <div className="mx-em-chips">
                    {to.map((k) => chip(k, true))}
                    {notAdded.length > 0 && (
                      <button className="mx-em-add" type="button" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'add' })}>
                        + Add
                      </button>
                    )}
                    {!people.length && <span className="mx-em-k">Nobody on this request can be emailed</span>}
                  </div>
                </div>
                <div className="mx-em-row">
                  <span className="mx-em-k">Subject</span>
                  <input
                    className="mx-rqf-in mx-em-subj"
                    type="text"
                    aria-label="Subject"
                    placeholder="Tick a document to attach"
                    value={subj}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="mx-rqf-f">
                  <span className="mx-rqf-l">
                    Attach<span className="mx-rqf-hint">{`${items.length} of ${docs.length}`}</span>
                  </span>
                  <div className="mx-em-docs">
                    {docs.map((d) => {
                      const on = sel.has(d.id)
                      const k = sel.get(d.id) ?? picked.current.get(d.id) ?? defaultVersion(d)
                      const v = k !== undefined ? d.versions[k] : undefined
                      return (
                        <div className={`mx-em-doc${on ? ' is-on' : ''}`} key={d.id}>
                          <button
                            className="mx-em-check"
                            type="button"
                            role="checkbox"
                            aria-checked={on}
                            aria-label={`Attach ${titleOf(d)}`}
                            onClick={() => toggle(d)}
                          >
                            {on && TICK}
                          </button>
                          <Tile kind="file" ext={extOf(v?.file || d.title)} />
                          <span className="mx-em-doc-t">
                            <span className="mx-em-doc-n">{titleOf(d)}</span>
                            <span className="mx-em-doc-s">{v ? v.name : 'No approved version yet'}</span>
                          </span>
                          {k !== undefined && (
                            <button
                              className="mx-em-ver"
                              type="button"
                              title="Choose the version to send"
                              disabled={!on}
                              onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'ver', d })}
                            >
                              v{numberOf(d, k)}
                              {CHEV}
                            </button>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
                {items.length > 0 && (
                  <div className="mx-em-sum">
                    <div className="mx-em-sum-h">
                      <span className="mx-em-spark">{SPARK}</span>
                      What changed, for them
                    </div>
                    {panel.status === 'loading' ? (
                      <div className="mx-em-sum-wait">Reading what changed…</div>
                    ) : (
                      <div className="mx-em-sum-b">
                        {panel.status === 'failed' && <div className="mx-em-sum-err">{panel.error}</div>}
                        {items.map((p) => {
                          const b = blockOf(p)
                          return (
                            <div className="mx-em-sum-doc" key={p.doc.id}>
                              <b>{b?.heading || `${shortTitle(p.doc)} v${numberOf(p.doc, p.v)}`}</b>
                              {b?.bullets?.length ? (
                                <ul>
                                  {b.bullets.map((t) => (
                                    <li key={t}>{t}</li>
                                  ))}
                                </ul>
                              ) : (
                                <div className="mx-em-sum-none">{b?.from === 'failed' ? 'Could not be read.' : 'Nothing to compare it with.'}</div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}
                <div className="mx-rqf-f">
                  <span className="mx-rqf-l">
                    Message
                    <span className="mx-rqf-hint">
                      {body === null ? (
                        'Drafted by Clavia'
                      ) : (
                        <>
                          Edited ·{' '}
                          <button className="mx-em-link" type="button" onClick={redraft}>
                            Redraft
                          </button>
                        </>
                      )}
                    </span>
                  </span>
                  {changedUnder && (
                    <div className="mx-em-warn" role="status">
                      <span>Attachments changed</span>
                      <button className="mx-em-link" type="button" onClick={redraft}>
                        Redraft
                      </button>
                      <button className="mx-em-link" type="button" onClick={() => setBodyFor(ticked)}>
                        Keep mine
                      </button>
                    </div>
                  )}
                  <textarea
                    className="mx-rqf-in mx-rqf-ta mx-em-body"
                    rows={9}
                    aria-label="Message"
                    value={text}
                    onChange={(e) => {
                      if (body === null) setBodyFor(ticked)
                      setBody(e.target.value)
                    }}
                  />
                  {stale.length > 0 && (
                    <div className="mx-em-err" role="alert">
                      {`The message names ${stale.join(', ')}, which ${stale.length === 1 ? 'is' : 'are'} not attached. Redraft, or change the message.`}
                    </div>
                  )}
                </div>
              </div>
              <footer className="mx-rqf-foot">
                <button className="pb-btn" type="button" onClick={leave}>
                  Cancel
                </button>
                <button className="pb-btn pb-btn--primary" type="button" disabled={!canReview} onClick={() => setStage('review')}>
                  Review
                </button>
              </footer>
              {menu?.kind === 'add' && (
                <PopMenu
                  anchor={menu.anchor}
                  onClose={() => setMenu(null)}
                  items={notAdded.map((p) => ({ label: `${p.name} · ${p.email ? p.role : 'no email address'}`, run: () => addPerson(p) }))}
                />
              )}
              {menu?.kind === 'ver' && (
                <ListFrom
                  anchor={menu.anchor}
                  label="Approved versions"
                  onClose={() => setMenu(null)}
                  rows={approvedVersions(menu.d)
                    .map((i) => {
                      const v = menu.d.versions[i]!
                      return {
                        key: String(i),
                        on: sel.get(menu.d.id) === i,
                        lead: <span className="rqp-ver-v">v{numberOf(menu.d, i)}</span>,
                        name: v.name,
                        sub: [v.by, v.when ? pbWhen(v.when) : ''].filter(Boolean).join(' · '),
                        run: () => pickVersion(menu.d, i),
                      }
                    })
                    .reverse()}
                />
              )}
            </>
          ) : (
            <>
              <header className="mx-rqf-head">
                <h2 className="pb-dlg-t mx-em-t">
                  <Logo />
                  Review before Outlook
                </h2>
                <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={leave}>
                  {X}
                </button>
              </header>
              {/* exactly what will go: who, what it says, and which files at which versions */}
              <div className="mx-rqf-body mx-em-bd">
                <div className="mx-em-mail">
                  <div className="mx-em-mail-h">
                    <div className="mx-em-mail-r">
                      <span className="mx-em-k">From</span>
                      <span>{from.mailbox ? `${from.name} <${from.mailbox}>` : from.name}</span>
                    </div>
                    <div className="mx-em-mail-r">
                      <span className="mx-em-k">To</span>
                      <div className="mx-em-chips">{to.map((k) => chip(k, false))}</div>
                    </div>
                    <div className="mx-em-mail-r">
                      <span className="mx-em-k">Subject</span>
                      <b>{subj}</b>
                    </div>
                  </div>
                  <div className="mx-em-mail-b">{text}</div>
                  <div className="mx-em-atts">
                    {items.map(({ doc, v }) => {
                      const ver = doc.versions[v]
                      return (
                        <span className="mx-em-att" key={doc.id}>
                          <Tile kind="file" ext="docx" />
                          <span className="mx-em-doc-t">
                            <span className="mx-em-doc-n">{`${titleOf(doc)} v${numberOf(doc, v)}.docx`}</span>
                            <span className="mx-em-doc-s">{ver?.name ?? ''}</span>
                          </span>
                        </span>
                      )
                    })}
                  </div>
                </div>
                {error && (
                  <div className="mx-em-err" role="alert">
                    {error}
                  </div>
                )}
                {draftLink && (
                  <div className="mx-em-warn" role="status">
                    <span>The draft is in Outlook. Your browser blocked the new tab.</span>
                    <a className="mx-em-link" href={draftLink} target="_blank" rel="noopener noreferrer">
                      Open the draft
                    </a>
                  </div>
                )}
              </div>
              <footer className="mx-rqf-foot">
                <button className="pb-btn" type="button" disabled={asking || !!draftLink} onClick={() => setStage('compose')}>
                  Back
                </button>
                <button className="pb-btn pb-btn--primary mx-em-go" type="button" disabled={asking || !!draftLink} onClick={() => void openInOutlook()}>
                  <Logo />
                  {asking ? 'Opening…' : 'Open in Outlook'}
                </button>
              </footer>
            </>
          )
        }}
      </ClaviaDialog>
      {discard && (
        <ClaviaConfirm
          title="Discard this email?"
          lead="What you typed is lost. Nothing has gone to Outlook."
          action="Discard"
          onConfirm={onClose}
          onClose={() => setDiscard(false)}
        />
      )}
    </>
  )
}

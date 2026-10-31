// Email with Outlook: send one or more of the request's documents out, each at the version
// you pick. Two steps, as the reference draws them (proto:src/modules-work.js emailDoc):
// compose — who, the subject, what goes, what changed, the message — then a review of
// exactly what will go, and "Open in Outlook".
//
// THIS IS THE SCREEN ONLY. What "Open in Outlook" does — and how the app knows the person
// has an Outlook connection at all — is the PM's to decide (messages sent to real people
// are a one-way door: prd-work/pm/request-2026-10-31-email-with-outlook.md). Until then the
// last button hands the finished email to `onOpen` and nothing leaves the app.
import { useMemo, useState } from 'react'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import PopMenu from '@/clavia/chat/PopMenu'
import { ListFrom } from '@/clavia/shared/Menus'
import { Face } from '@/clavia/shared/Face'
import { Tile, extOf } from '@/clavia/shared/cells'
import { pbWhen } from '@/clavia/data/playbookStore'
import type { DocVersion, IntakeDocument } from '@/clavia/data/intake'
import type { RequestRow } from '@/data'
import outlook from '@/clavia/icons/brand/outlook.svg'

/** Someone the email can go to: a person on the request who has an email address. */
export interface Recipient {
  email: string
  name: string
  role: string
  /** the counterparty's own person — who the email goes to first */
  theirs: boolean
}

/** What "Open in Outlook" is handed: the email exactly as the review showed it. */
export interface OutlookEmail {
  to: Recipient[]
  subject: string
  body: string
  attach: { doc: IntakeDocument; v: number }[]
}

const titleOf = (d: IntakeDocument) => d.title.replace(/\.(docx?|pdf|txt|md)$/i, '')
const first = (name?: string) => (name ?? '').trim().split(/\s+/)[0] ?? ''

/**
 * The people on the request who can be emailed, each once (by address): the counterparty's
 * contact, then the person who asked, then the deal team. Someone with no email is left out,
 * because there is nowhere to send to.
 */
export function recipientsOf(r: RequestRow): Recipient[] {
  const all: Recipient[] = [
    ...(r.contact?.email ? [{ email: r.contact.email, name: r.contact.name || r.contact.email, role: r.contact.role || 'Counterparty', theirs: true }] : []),
    ...(r.submitter_email ? [{ email: r.submitter_email, name: r.submitter_name || r.submitter_email, role: 'Asked for it', theirs: false }] : []),
    ...(r.deal_team ?? []).flatMap((p) =>
      p.email
        ? [{ email: p.email, name: p.name || p.email, role: p.title || (p.side === 'legal' ? 'Legal' : p.side === 'business' ? 'Business' : 'Deal team'), theirs: false }]
        : [],
    ),
  ]
  const seen = new Set<string>()
  return all.filter((p) => {
    const k = p.email.toLowerCase()
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

/** Who it goes to before anyone is picked: the counterparty's people, else the first person. */
export const defaultTo = (people: Recipient[]) => {
  const theirs = people.filter((p) => p.theirs)
  return (theirs.length ? theirs : people.slice(0, 1)).map((p) => p.email)
}

/** What changed in a version, for the other side: its note, when it has one; its name otherwise. */
export const changesOf = (v: DocVersion | undefined, k: number) => (v?.note ? [v.note] : v ? [`${v.name}, v${k + 1}`] : [])

/** The subject before anyone types one: "{counterparty}: {doc} v{k}, …". */
export function draftSubject(cpName: string | null | undefined, items: { doc: IntakeDocument; v: number }[], shortTitle: (d: IntakeDocument) => string) {
  const side = first(cpName ?? '') || 'Them'
  return `${side}: ${items.map(({ doc, v }) => `${shortTitle(doc)} v${v + 1}`).join(', ')}`
}

/** The message before anyone types one, in the reference's words. */
export function draftBody(toName: string, fromName: string, items: { doc: IntakeDocument; v: number }[]) {
  const lead =
    items.length > 1
      ? 'Please find attached our latest versions.'
      : `Please find attached v${(items[0]?.v ?? 0) + 1} of ${items[0] ? titleOf(items[0].doc) : 'the document'}.`
  const lines = items.flatMap(({ doc, v }) => [`${titleOf(doc)}, v${v + 1}:`, ...changesOf(doc.versions[v], v).map((t) => `- ${t}`), ''])
  const hi = first(toName)
  return `Hi${hi ? ` ${hi}` : ''},\n\n${lead} In short:\n\n${lines.join('\n').trim()}\n\nHappy to take any of these on a call.\n\nBest,\n${first(fromName)}`
}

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
  docs,
  docId,
  at,
  from,
  cpName,
  shortTitle,
  onOpen,
  onClose,
}: {
  r: RequestRow
  docs: IntakeDocument[]
  /** the document being read, and the version on screen: what goes unless changed */
  docId: string
  at: number
  /** the signed-in person, who the email is from */
  from: { name: string; email?: string }
  cpName?: string | null
  shortTitle: (d: IntakeDocument) => string
  onOpen: (email: OutlookEmail) => void
  onClose: () => void
}) {
  const people = useMemo(() => recipientsOf(r), [r])
  const [to, setTo] = useState<string[]>(() => defaultTo(people))
  // what goes: document id → version index, in the order they were picked
  const [sel, setSel] = useState<Map<string, number>>(() => new Map(docs.some((d) => d.id === docId) ? [[docId, at]] : []))
  const [stage, setStage] = useState<'compose' | 'review'>('compose')
  const [subject, setSubject] = useState<string | null>(null)
  const [body, setBody] = useState<string | null>(null)
  const [menu, setMenu] = useState<{ anchor: HTMLElement; kind: 'add' } | { anchor: HTMLElement; kind: 'ver'; d: IntakeDocument } | null>(null)

  const items = [...sel].flatMap(([id, v]) => {
    const doc = docs.find((d) => d.id === id)
    return doc ? [{ doc, v }] : []
  })
  const byEmail = (e: string) => people.find((p) => p.email === e)
  const toName = byEmail(to[0] ?? '')?.name ?? ''
  // a subject or message that has been typed in is the person's; until then it follows the picks
  const subj = subject ?? draftSubject(cpName, items, shortTitle)
  const text = body ?? draftBody(toName, from.name, items)

  const toggle = (d: IntakeDocument) =>
    setSel((m) => {
      const n = new Map(m)
      if (n.has(d.id)) n.delete(d.id)
      else n.set(d.id, d.versions.length - 1)
      return n
    })

  const chip = (email: string, removable: boolean) => {
    const name = byEmail(email)?.name ?? email
    return (
      <span className="mx-em-chip" key={email}>
        <Face name={name} className="pb-av mx-em-av" />
        {name}
        {removable && (
          <button className="mx-em-chip-x" type="button" aria-label={`Remove ${name}`} onClick={() => setTo((t) => t.filter((x) => x !== email))}>
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M7 7l10 10M17 7 7 17" />
            </svg>
          </button>
        )}
      </span>
    )
  }

  const notAdded = people.filter((p) => !to.includes(p.email))

  return (
    <ClaviaDialog
      label="Email with Outlook"
      className="mx-rqf mx-em"
      onClose={onClose}
      // in the review, Escape goes back to compose, as the reference's does
      onEscape={(close) => (stage === 'review' ? setStage('compose') : close())}
    >
      {(close) =>
        stage === 'compose' ? (
          <>
            <header className="mx-rqf-head">
              <h2 className="pb-dlg-t mx-em-t">
                <Logo />
                Email with Outlook
              </h2>
              <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
                {X}
              </button>
            </header>
            <div className="mx-rqf-body mx-em-bd">
              <div className="mx-em-row">
                <span className="mx-em-k">To</span>
                <div className="mx-em-chips">
                  {to.map((e) => chip(e, true))}
                  {notAdded.length > 0 && (
                    <button className="mx-em-add" type="button" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'add' })}>
                      + Add
                    </button>
                  )}
                  {!people.length && <span className="mx-em-k">Nobody on this request has an email address</span>}
                </div>
              </div>
              <div className="mx-em-row">
                <span className="mx-em-k">Subject</span>
                <input className="mx-rqf-in mx-em-subj" type="text" aria-label="Subject" value={subj} onChange={(e) => setSubject(e.target.value)} />
              </div>
              <div className="mx-rqf-f">
                <span className="mx-rqf-l">
                  Attach<span className="mx-rqf-hint">{`${items.length} of ${docs.length}`}</span>
                </span>
                <div className="mx-em-docs">
                  {docs.map((d) => {
                    const on = sel.has(d.id)
                    const k = sel.get(d.id) ?? d.versions.length - 1
                    const v = d.versions[k]
                    return (
                      <div className={`mx-em-doc${on ? ' is-on' : ''}`} key={d.id}>
                        <button
                          className="mx-em-check"
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          aria-label={`Attach ${titleOf(d)}`}
                          disabled={!d.versions.length}
                          onClick={() => toggle(d)}
                        >
                          {on && TICK}
                        </button>
                        <Tile kind="file" ext={extOf(v?.file || d.title)} />
                        <span className="mx-em-doc-t">
                          <span className="mx-em-doc-n">{titleOf(d)}</span>
                          <span className="mx-em-doc-s">{v?.name ?? 'No versions yet'}</span>
                        </span>
                        <button
                          className="mx-em-ver"
                          type="button"
                          title="Choose the version to send"
                          disabled={!on}
                          onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'ver', d })}
                        >
                          v{k + 1}
                          {CHEV}
                        </button>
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
                  <div className="mx-em-sum-b">
                    {items.map(({ doc, v }) => (
                      <div className="mx-em-sum-doc" key={doc.id}>
                        <b>{`${shortTitle(doc)} v${v + 1}`}</b>
                        <ul>
                          {changesOf(doc.versions[v], v).map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <label className="mx-rqf-f">
                <span className="mx-rqf-l">
                  Message<span className="mx-rqf-hint">Drafted by Clavia</span>
                </span>
                <textarea className="mx-rqf-in mx-rqf-ta mx-em-body" rows={9} aria-label="Message" value={text} onChange={(e) => setBody(e.target.value)} />
              </label>
            </div>
            <footer className="mx-rqf-foot">
              <button className="pb-btn" type="button" onClick={close}>
                Cancel
              </button>
              <button className="pb-btn pb-btn--primary" type="button" disabled={!items.length || !to.length} onClick={() => setStage('review')}>
                Review
              </button>
            </footer>
            {menu?.kind === 'add' && (
              <PopMenu
                anchor={menu.anchor}
                onClose={() => setMenu(null)}
                items={notAdded.map((p) => ({ label: `${p.name} · ${p.role}`, run: () => setTo((t) => [...t, p.email]) }))}
              />
            )}
            {menu?.kind === 'ver' && (
              <ListFrom
                anchor={menu.anchor}
                label="Versions"
                onClose={() => setMenu(null)}
                rows={menu.d.versions
                  .map((v, i) => ({
                    key: String(i),
                    on: sel.get(menu.d.id) === i,
                    lead: <span className="rqp-ver-v">v{i + 1}</span>,
                    name: v.name,
                    sub: [v.by, v.when ? pbWhen(v.when) : ''].filter(Boolean).join(' · '),
                    run: () => setSel((m) => new Map(m).set(menu.d.id, i)),
                  }))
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
              <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
                {X}
              </button>
            </header>
            {/* exactly what will go: who, what it says, and which files at which versions */}
            <div className="mx-rqf-body mx-em-bd">
              <div className="mx-em-mail">
                <div className="mx-em-mail-h">
                  <div className="mx-em-mail-r">
                    <span className="mx-em-k">From</span>
                    <span>{from.email ? `${from.name} <${from.email}>` : from.name}</span>
                  </div>
                  <div className="mx-em-mail-r">
                    <span className="mx-em-k">To</span>
                    <div className="mx-em-chips">{to.map((e) => chip(e, false))}</div>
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
                        <Tile kind="file" ext={extOf(ver?.file || doc.title)} />
                        <span className="mx-em-doc-t">
                          <span className="mx-em-doc-n">{ver?.file || `${titleOf(doc)}.docx`}</span>
                          <span className="mx-em-doc-s">{`v${v + 1} · ${ver?.name ?? ''}`}</span>
                        </span>
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
            <footer className="mx-rqf-foot">
              <button className="pb-btn" type="button" onClick={() => setStage('compose')}>
                Back
              </button>
              <button
                className="pb-btn pb-btn--primary mx-em-go"
                type="button"
                onClick={() => {
                  onOpen({ to: to.flatMap((e) => (byEmail(e) ? [byEmail(e)!] : [])), subject: subj, body: text, attach: items })
                  close()
                }}
              >
                <Logo />
                Open in Outlook
              </button>
            </footer>
          </>
        )
      }
    </ClaviaDialog>
  )
}

// Area D — the Share dialog, laid out as Playbook's (playbooks/playbookRowDialogs.tsx, after the prototype's
// artifacts.js publishDialog), with Copy link: the owner first, then each person as Editor or Commenter; anyone in
// the company is picked from the list under the field, and the picked people wait in a second screen (Back, the
// role for all of them, Cancel and Invite) until Invite (feat.template-review.scope.share and
// one-share-list, legal-template.share). Opened from the page header (ShareButton) and the list's row ⋯.
// Every change is saved the moment it is made (r.anyone-in-the-company-with-a-role, r.a-removal-takes-access-at-once).
//
// Two sources draw the one dialog (ShareView): a template the server holds (`server`, LB-1588) reads its list from
// Read shares and picks people from the platform's users (api/shareServer.ts); a template only the in-memory store
// holds keeps the store's list and people (api/review.ts).
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Avatar, Dropdown, LINK_IC, TICK, X_IC, useSettled, type Pop } from '@/clavia/chat/ShareChat'
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
import type { ShareRole } from '@/clavia/data/templates'
import { appUrl } from '@/data/playbookAccess'
import { useSignedInUser } from '@/data/signedInUser'
import { UNKNOWN_USER, usePeoplePicker, useUserNames } from '@/data/users'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { RingNote } from '@/clavia/shared/Ring'
import { sameChatTemplates, shareTemplate } from '@/clavia/templates/api/review'
import { shareOnServer, sharesWritten, useServerShares } from '@/clavia/templates/api/shareServer'
import { sayError } from '@/clavia/templates/page/review/reviewUi'
import { can, useViewer } from '@/clavia/templates/who'
import '@/clavia/templates/page/review/review.css'

export const ROLES: Record<ShareRole, { label: string; sub: string }> = {
  editor: { label: 'Editor', sub: 'Changes the draft, in Word and in Clavia, and comments' },
  commenter: { label: 'Commenter', sub: 'Reads the draft and comments, in Clavia only' },
}

/**
 * The words of the shared-chat warning, as the book gives them, names bare and joined by commas
 * (legal-template.share.t.shared-chat-warning, r.the-warning-words-on-the-chats-share-and-for-a-removal).
 */
export function sharedChatWarning(kind: 'add' | 'change', thisName: string, others: string[]): string {
  const names = others.join(', ')
  return kind === 'add' ? `Sharing ${thisName} also shares ${names}, made in the same chat.` : `This also changes access to ${names}, made in the same chat.`
}

/** A template the server holds: its record id is `templateId`; its key names its page; `mayShare` is its rights.share. */
export interface ServerShareTarget {
  key: string
  name: string
  mayShare: boolean
}

export default function ShareDialog({ templateId, onClose, server }: { templateId: string; onClose: () => void; server?: ServerShareTarget }) {
  return server ? <ServerShare templateId={templateId} target={server} onClose={onClose} /> : <StoreShare templateId={templateId} onClose={onClose} />
}

/* ------------------------------------------------------------------ what the one dialog draws */

/** A person the list under the field offers, or one picked from it. */
interface Offer {
  id: string
  name: string
  sub?: string
}

/** One row of "People with access". `fixed`: a link grant, shown with its role and no menu. */
interface Entry {
  id: string
  name: string
  email?: string
  role: ShareRole
  fixed?: boolean
}

type PickerProps = { query: string; exclude: string[]; picked: string[]; onToggle: (o: Offer) => void; style: CSSProperties }

interface Source {
  /** null: the template is gone */
  name: string | null
  /** the template page's address, for Copy link */
  path: string
  mayShare: boolean
  /** the list as read: its words when the read failed, with Try again */
  state: 'ready' | 'loading' | { error: string; retry: () => void }
  owner?: { id: string; name: string; email?: string }
  people: Entry[]
  /** the names of the other templates made in the same chat (dec.2026-11-29.the-template-share-list-is-the-chat-share) */
  others: string[]
  me?: string
  write: (userId: string, role: ShareRole | null) => Promise<void>
  /** after a run of writes, landed or not: read again, and wait for it (the server's list) */
  after?: () => Promise<unknown>
  Picker: (p: PickerProps) => ReactNode
}

/** One person in the list under the field, as Playbook's people list: a tick, the face, the name and the email. */
function PickRow({ o, on, onToggle }: { o: Offer; on: boolean; onToggle: (o: Offer) => void }) {
  return (
    <button className="sh-sugg sh-pick" type="button" role="option" aria-selected={on} onMouseDown={(e) => e.preventDefault()} onClick={() => onToggle(o)}>
      <span className="set-box sh-pick-box" data-on={on} aria-hidden="true">
        {TICK}
      </span>
      <Avatar p={{ name: o.name }} />
      <span className="sh-sugg-main">
        <span className="sh-name">{o.name}</span>
        {o.sub ? <span className="sh-sub">{o.sub}</span> : null}
      </span>
    </button>
  )
}

/** The store's people, filtered by what was typed: everyone not on the list yet, the picked ones ticked. */
function StorePicker({ query, exclude, picked, onToggle, style }: PickerProps) {
  const people = useTemplateStore((s) => s.people)
  const q = query.trim().toLowerCase()
  const offers = people.filter((p) => !exclude.includes(p.id) && (!q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q)))
  return (
    <div className="sh-suggest sh-picker tpl-sh-pick" role="listbox" aria-multiselectable="true" aria-label="People" style={style}>
      {offers.length ? (
        offers.map((p) => <PickRow key={p.id} o={{ id: p.id, name: p.name, sub: p.email }} on={picked.includes(p.id)} onToggle={onToggle} />)
      ) : (
        <div className="sh-pick-state">{q ? `Your search “${query.trim()}” did not match any users` : 'No users found'}</div>
      )}
    </div>
  )
}

/**
 * The platform's people, as the chat's Share picks them (chat/ShareChat.tsx PeopleList): 30 at a time and more as the
 * list is scrolled to its end, searched once typing pauses, without the people already on the list
 * (r.anyone-in-the-company-with-a-role).
 */
function ServerPicker({ query, exclude, picked, onToggle, style }: PickerProps) {
  const settled = useSettled(query)
  const { people, loading, error, fetchNextPage } = usePeoplePicker(settled, exclude, true)
  let inner: ReactNode
  if (loading) inner = <RingNote label="Loading people…" />
  else if (error) inner = <div className="sh-pick-state">Couldn’t load people</div>
  else if (!people.length) inner = <div className="sh-pick-state">{settled.trim() ? `Your search “${settled.trim()}” did not match any users` : 'No users found'}</div>
  else inner = people.map((u) => <PickRow key={u.id} o={{ id: u.id, name: u.name, sub: u.subtitle }} on={picked.includes(u.id)} onToggle={onToggle} />)
  return (
    <div
      className="sh-suggest sh-picker tpl-sh-pick"
      role="listbox"
      aria-multiselectable="true"
      aria-label="People"
      style={style}
      onScroll={(e) => {
        const el = e.currentTarget
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) fetchNextPage()
      }}
    >
      {inner}
    </div>
  )
}

/* ------------------------------------------------------------------ the two sources */

function StoreShare({ templateId, onClose }: { templateId: string; onClose: () => void }) {
  const t = useTemplateStore((s) => findTemplate(s, templateId))
  const templates = useTemplateStore((s) => s.templates)
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const viewer = useViewer()
  // the other templates made in the same chat share this one list (dec.2026-11-29.the-template-share-list-is-the-chat-share)
  const others = useMemo(() => {
    void templates
    if (!t) return []
    try {
      return sameChatTemplates(t.id)
        .filter((x) => x.id !== t.id)
        .map((x) => x.name)
    } catch {
      return []
    }
  }, [t, templates])
  const person = (id: string) => {
    const p = people.find((x) => x.id === id)
    return { id, name: p?.name ?? UNKNOWN_USER, ...(p?.email ? { email: p.email } : {}) }
  }
  const source: Source = {
    name: t ? t.name : null,
    path: `/templates/${templateId}`,
    mayShare: !!t && can('share', t, viewer),
    state: 'ready',
    ...(t ? { owner: person(t.owner) } : {}),
    people: (t?.sharedWith ?? []).map((s) => ({ ...person(s.userId), role: s.role })),
    others,
    me,
    write: (userId, role) => shareTemplate(templateId, userId, role),
    Picker: StorePicker,
  }
  return <ShareView source={source} onClose={onClose} />
}

/** The words a failed Read shares shows: the server's own (a refusal, an op it does not know yet), else ours. */
const readFailWords = (e: unknown) => (e instanceof Error && e.message ? e.message : 'Couldn’t load who has access')

function ServerShare({ templateId, target, onClose }: { templateId: string; target: ServerShareTarget; onClose: () => void }) {
  const read = useServerShares(templateId, target.key)
  const list = read.data
  const me = useSignedInUser().userId
  // a person the server named with no name is looked up, as every other server person is; else "Unknown user"
  const ids = list ? [list.owner?.id, ...list.people.filter((p) => !p.link).map((p) => p.id)] : []
  const { names, emails, loading: naming } = useUserNames(ids)
  const queryClient = useQueryClient()
  const person = (id: string, name: string) => {
    const email = emails.get(id)
    // no "Unknown user" while the names are still being looked up
    return { id, name: name || names.get(id) || (naming ? '' : UNKNOWN_USER), ...(email ? { email } : {}) }
  }
  const source: Source = {
    name: target.name,
    path: `/templates/${encodeURIComponent(target.key)}`,
    mayShare: target.mayShare,
    state: list ? 'ready' : read.isError ? { error: readFailWords(read.error), retry: () => void read.refetch() } : 'loading',
    ...(list?.owner ? { owner: person(list.owner.id, list.owner.name) } : {}),
    // a link grant (everyone with the link) is shown with its role, and changed nowhere here
    people: (list?.people ?? []).map((p) => (p.link ? { id: p.id, name: p.name || 'Anyone with the link', role: p.role, fixed: true } : { ...person(p.id, p.name), role: p.role })),
    others: list?.sameChat ?? [],
    ...(me ? { me } : {}),
    write: (userId, role) => shareOnServer(templateId, userId, role),
    after: () => sharesWritten(queryClient),
    Picker: ServerPicker,
  }
  return <ShareView source={source} onClose={onClose} />
}

/* ------------------------------------------------------------------ the dialog */

type Pending = { userIds: string[]; role: ShareRole | null; kind: 'add' | 'change'; done?: () => void }

function ShareView({ source: src, onClose }: { source: Source; onClose: () => void }) {
  const mayShare = src.mayShare && src.state === 'ready'
  const [query, setQuery] = useState('')
  const [listOpen, setListOpen] = useState(false)
  const [staged, setStaged] = useState<Offer[]>([])
  const [stagedRole, setStagedRole] = useState<ShareRole>('commenter')
  const [pop, setPop] = useState<Pop | null>(null)
  const [busy, setBusy] = useState(false)
  const [pending, setPending] = useState<Pending | null>(null)
  const [copied, setCopied] = useState(false)
  const [fieldEl, setFieldEl] = useState<HTMLDivElement | null>(null)
  const [at, setAt] = useState<{ left: number; top: number; width: number } | null>(null)
  // the list floats over the dialog under the field, as Playbook's people list does, so the dialog's body never clips it
  useLayoutEffect(() => {
    if (!listOpen || !fieldEl) return
    const place = () => {
      const r = fieldEl.getBoundingClientRect()
      setAt({ left: r.left, top: r.bottom + 5, width: r.width })
    }
    place()
    const settle = setTimeout(place, 220)
    addEventListener('resize', place)
    addEventListener('scroll', place, true)
    return () => {
      clearTimeout(settle)
      removeEventListener('resize', place)
      removeEventListener('scroll', place, true)
    }
  }, [listOpen, fieldEl, staged.length])
  const search = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 3000)
    return () => clearTimeout(id)
  }, [copied])

  const { others } = src

  const write = async (p: Pending) => {
    setBusy(true)
    const saved: string[] = []
    let failed: unknown
    try {
      for (const id of p.userIds) {
        await src.write(id, p.role)
        saved.push(id)
      }
    } catch (e) {
      failed = e
    }
    // one read again for the whole run, waited for, so the list shows what was saved (a lost answer may have landed too)
    await src.after?.().catch(() => undefined)
    setBusy(false)
    if (failed) {
      // r.a-share-changes-only-the-list (k.part-done): the people already saved are listed, the rest stay picked to try again
      if (saved.length) setStaged((s) => s.filter((x) => !saved.includes(x.id)))
      // PM: the book gives no words for a share that was not saved (proof.template-share-a-share-that-is-not-saved)
      return sayError(failed, 'The change was not saved. Try again.')
    }
    // who took themselves off, or down to Commenter, may share no more: the dialog closes on what they can still do
    if (src.after && src.me && saved.includes(src.me) && p.role !== 'editor') return onClose()
    p.done?.()
  }
  /** A change on a template that shares its chat warns first, with Share and Cancel (r.the-shared-chat-warning, r.a-removal-or-role-change-in-a-shared-chat). */
  const ask = (p: Pending) => (others.length ? setPending(p) : void write(p))

  // the people the list under the field leaves out: everyone on the share list already
  const listed = [...(src.owner ? [src.owner.id] : []), ...src.people.filter((p) => !p.fixed).map((p) => p.id)]
  const toggle = (o: Offer) => {
    setStaged((s) => (s.some((x) => x.id === o.id) ? s.filter((x) => x.id !== o.id) : [...s, o]))
    setQuery('')
    search.current?.focus()
  }
  const resetCompose = () => {
    setStaged([])
    setQuery('')
    setListOpen(false)
    setPending(null)
  }

  const copy = () =>
    void navigator.clipboard?.writeText(appUrl(src.path)).then(
      () => {
        setCopied(true)
        toast('Link copied.')
      },
      () => toast('Could not reach the clipboard.'),
    )

  const title = src.name !== null ? `Share “${src.name}”` : 'Share'
  // the name in its own span, so a long one ends in an ellipsis before the close button
  const heading = (
    <h2 className="sh-title">
      {src.name !== null ? (
        <>
          Share <span title={src.name}>“{src.name}”</span>
        </>
      ) : (
        'Share'
      )}
    </h2>
  )
  const closeBtn = (close: () => void) => (
    <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" onClick={close}>
      {X_IC}
    </button>
  )
  const copyBtn = (
    <button className="btn sh-copy" type="button" onClick={copy} data-copied={copied}>
      {copied ? <span className="sh-copied">{TICK}</span> : LINK_IC}
      Copy link
    </button>
  )
  const rolePop = (anchor: HTMLElement, current: ShareRole, onPick: (k: ShareRole) => void, extra?: Pop['extra']) =>
    setPop({ anchor, opts: ROLES, current, align: 'right', onPick: (k) => onPick(k as ShareRole), extra })
  const roleBtn = (e: Entry) =>
    e.fixed ? (
      <span className="sh-owner">{ROLES[e.role].label}</span>
    ) : (
      <button
        className="sh-role tpl-sh-role"
        type="button"
        aria-haspopup="menu"
        aria-label={`${e.name}: ${ROLES[e.role].label}`}
        disabled={!mayShare || busy}
        onClick={(ev) => {
          ev.stopPropagation()
          rolePop(ev.currentTarget, e.role, (k) => k !== e.role && ask({ userIds: [e.id], role: k, kind: 'change' }), {
            label: 'Remove access',
            run: () => ask({ userIds: [e.id], role: null, kind: 'change' }),
          })
        }}
      >
        {ROLES[e.role].label}
        {mayShare && <span className="caret" aria-hidden="true" />}
      </button>
    )

  const warning =
    pending && src.name !== null ? (
      <div className="tpl-sh-warn" role="alert">
        {sharedChatWarning(pending.kind, src.name, others)}
        <div className="tpl-sh-warn-act">
          <button className="btn btn-quiet" type="button" onClick={() => setPending(null)}>
            Cancel
          </button>
          <button
            className="btn btn--primary"
            type="button"
            disabled={busy}
            onClick={() => {
              const p = pending
              setPending(null)
              void write(p)
            }}
          >
            Share
          </button>
        </div>
      </div>
    ) : null

  const Picker = src.Picker
  const picker = listOpen ? (
    <Picker
      query={query}
      exclude={listed}
      picked={staged.map((x) => x.id)}
      onToggle={toggle}
      style={at ? { position: 'fixed', left: at.left, top: at.top, width: at.width, right: 'auto' } : { visibility: 'hidden' }}
    />
  ) : null

  const field = (chips: boolean) => (
    <div className="sh-add tpl-sh-field">
      <div className={chips ? 'sh-add-field sh-add-chips' : 'sh-add-field'} ref={setFieldEl} onMouseDown={() => setListOpen(true)}>
        {chips &&
          staged.map((o) => (
            <span key={o.id} className="sh-person">
              <Avatar p={{ name: o.name }} small />
              {o.name}
              <button className="sh-person-x" type="button" aria-label={`Remove ${o.name}`} onClick={() => setStaged((s) => s.filter((x) => x.id !== o.id))}>
                {X_IC}
              </button>
            </span>
          ))}
        <input
          ref={search}
          className="sh-search"
          type="search"
          value={query}
          placeholder={chips ? '' : 'Invite people'}
          aria-label="Invite people"
          role="combobox"
          aria-expanded={listOpen}
          autoFocus={chips}
          onFocus={() => setListOpen(true)}
          onBlur={() => setListOpen(false)}
          onChange={(e) => {
            setQuery(e.target.value)
            setListOpen(true)
          }}
        />
        {!chips && <span className="sh-pick-caret caret" aria-hidden="true" />}
      </div>
      {picker && createPortal(picker, document.querySelector('.cv-app') ?? document.body)}
    </div>
  )

  const dropdown = pop && createPortal(<Dropdown pop={pop} onClose={() => setPop(null)} />, document.querySelector('.cv-app') ?? document.body)

  const row = (e: Pick<Entry, 'id' | 'name' | 'email'>, end: ReactNode) => (
    <div key={e.id} className="sh-row">
      <Avatar p={{ name: e.name }} />
      <span className="sh-row-main">
        <span className="sh-name">
          {e.name}
          {e.id === src.me ? <span className="sh-you">you</span> : null}
        </span>
        {e.email ? <span className="sh-sub">{e.email}</span> : null}
      </span>
      {end}
    </div>
  )

  const people = () => {
    const st = src.state
    if (st === 'loading') return <RingNote label="Loading…" />
    // a read the server refused (or an op it does not know yet) says so in its words, with Try again: never a made-up list
    if (st !== 'ready')
      return (
        <div className="sh-pick-state tpl-sh-fail" role="alert">
          <p>{st.error}</p>
          <button className="btn" type="button" onClick={st.retry}>
            Try again
          </button>
        </div>
      )
    return (
      <>
        {warning}
        {mayShare && field(false)}
        <div className="sh-sec">People with access ({(src.owner ? 1 : 0) + src.people.length})</div>
        <div className="sh-list">
          {/* the owner first, with no role choice and no Remove (r.the-owner-is-first-and-stays) */}
          {src.owner && row(src.owner, <span className="sh-owner">Owner</span>)}
          {src.people.map((e) => row(e, roleBtn(e)))}
        </div>
      </>
    )
  }

  return (
    <ClaviaDialog label={title} className="sh-card sh-card-pub" onClose={onClose} busy={busy}>
      {(close) =>
        src.name !== null && mayShare && staged.length ? (
          <>
            <header className="sh-head">
              <button className="icon-btn icon-btn-canvas sh-back" type="button" aria-label="Back" onClick={resetCompose}>
                <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              {heading}
              <div className="sh-head-act">{closeBtn(close)}</div>
            </header>
            <div className="sh-body">
              {warning}
              <div className="sh-compose">
                {field(true)}
                <div className="sh-compose-role">
                  <button
                    className="sh-role"
                    type="button"
                    aria-haspopup="menu"
                    aria-label={`Invite as ${ROLES[stagedRole].label}`}
                    onClick={(e) => rolePop(e.currentTarget, stagedRole, setStagedRole)}
                  >
                    {ROLES[stagedRole].label}
                    <span className="caret" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
            <footer className="sh-foot">
              {copyBtn}
              <span className="sh-foot-end">
                <button className="btn btn-quiet" type="button" onClick={resetCompose}>
                  Cancel
                </button>
                <button
                  className="btn btn--primary"
                  type="button"
                  disabled={busy}
                  onClick={() => ask({ userIds: staged.map((x) => x.id), role: stagedRole, kind: 'add', done: resetCompose })}
                >
                  Invite
                </button>
              </span>
            </footer>
            {dropdown}
          </>
        ) : (
          <>
            <header className="sh-head">
              {heading}
              <div className="sh-head-act">{closeBtn(close)}</div>
            </header>
            <div className="sh-body">{src.name === null ? <p className="sh-pick-state">This template has been deleted.</p> : people()}</div>
            <footer className="sh-foot">{copyBtn}</footer>
            {dropdown}
          </>
        )
      }
    </ClaviaDialog>
  )
}

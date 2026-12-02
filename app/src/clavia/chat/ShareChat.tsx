// Share this chat: the enterprise chat's "Share Chat" dialog (`www` carbon
// `ShareEntityRecordModal/components/ShareRecordModal`), in Clavia's look. Who has access and
// with which role, General access (Restricted, or anyone with the link), Copy Link, and the
// invite step the first pick opens. The header's Share button wears the answer — a lock, people
// or a globe — and shows only to someone the chat lets share (`SHARE` or `ALL`).
//
// Every change is a real grant on the chat's `service_hub_case`, sent the moment it is made, the
// way the enterprise chat sends it: `@/data/chatShare` has the calls and why each is shaped so.
// Book: chat-thread.r.only-the-starter-may-read-it and
// prd/decisions/dec.2026-10-31.chat-sharing-follows-the-enterprise-chat.md.
import { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import Ring, { RingNote } from '@/clavia/shared/Ring'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { usePeoplePicker, useUserNames, type PickerPerson } from '@/data/users'
import {
  CHAT_ROLES,
  DEFAULT_CHAT_ROLE,
  accessLevelOf,
  buildInvite,
  buildLevelChange,
  DEFAULT_LINK_ROLE,
  buildPersonRemoval,
  buildPersonRoleChange,
  linkMapping,
  peopleGrants,
  roleLabel,
  shareFaceOf,
  useCaseAccess,
  useChatRoleMappings,
  useChatShare,
  type AccessLevel,
  type ShareWrite,
} from '@/data/chatShare'
import ClaviaDialog, { DialogEscapeOwner } from '@/clavia/shared/ClaviaDialog'
import { useSignedInUser } from '@/data/signedInUser'

export interface Person {
  key: string
  name: string
  email?: string
  photo?: string
}

const PUB_IC: Record<string, string> = {
  me: '<path d="M16 10V7a4 4 0 0 0-8 0v3"/><rect x="5" y="10" width="14" height="10" rx="2.4"/>',
  people:
    '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.4 19.2a5.6 5.6 0 0 1 11.2 0"/>' +
    '<path d="M15.6 5.6a3.2 3.2 0 0 1 0 6"/><path d="M17.6 13.9a5.6 5.6 0 0 1 3 5.3"/>',
  link: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6a13 13 0 0 1 0 16.8 13 13 0 0 1 0-16.8"/>',
}
export const Ic = ({ k }: { k: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: PUB_IC[k] ?? '' }} />
)
export const X_IC = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
export const LINK_IC = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7L11.4 6.4" />
    <path d="M14 10.5a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1.4-1.4" />
  </svg>
)
export const TICK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
)

/** The enterprise chat's two levels for a chat, in its words (a space level needs a space). */
const GENERAL: Record<AccessLevel, { label: string; sub: string }> = {
  restricted: { label: 'Restricted', sub: 'Only the people above can view it' },
  link: { label: 'Shared via link', sub: 'Anyone with the link can view' },
}
const ROLE_OPTS: Record<string, { label: string }> = Object.fromEntries(CHAT_ROLES.map((r) => [r.id, { label: r.label }]))

/** The enterprise chat's failure line for any share write; the screen goes back as it was. */
const FAILED = 'Something went wrong'

const tintOf = (n: string) => {
  let h = 0
  for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 6
  return String(h)
}
const initials = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export function Avatar({ p, small }: { p: Pick<Person, 'name' | 'photo'>; small?: boolean }) {
  // the prototype's face: a round peer-av holding the photo, or the initials when there is none
  return (
    <span className={small ? 'peer-av sh-av sh-av-sm' : 'peer-av sh-av'} data-tint={tintOf(p.name)} aria-hidden="true">
      {p.photo ? <img src={p.photo} alt="" /> : initials(p.name)}
    </span>
  )
}

/* ── one dropdown, used by every choice in the dialog ── */
export interface Pop {
  anchor: HTMLElement
  opts: Record<string, { label: string; sub?: string }>
  current: string
  onPick: (k: string) => void
  align: 'left' | 'right'
  extra?: { label: string; run: () => void }
}

export function Dropdown({ pop, onClose }: { pop: Pop; onClose: () => void }) {
  const owner = useContext(DialogEscapeOwner)
  const card = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState<{ left: number; top: number; flip: boolean } | null>(null)
  useLayoutEffect(() => {
    const el = card.current
    if (!el) return
    const r = pop.anchor.getBoundingClientRect()
    const GAP = 6
    const SAFE = 12
    const w = el.offsetWidth
    const left = Math.max(SAFE, Math.min(pop.align === 'right' ? r.right - w : r.left, innerWidth - w - SAFE))
    const flip = innerHeight - r.bottom < el.offsetHeight + SAFE && r.top > el.offsetHeight + SAFE
    setAt({ left, top: flip ? r.top - GAP - el.offsetHeight : r.bottom + GAP, flip })
    ;(el.querySelector<HTMLElement>('.dd-opt.is-on') ?? el.querySelector<HTMLElement>('.dd-opt'))?.focus()
  }, [pop])
  // Escape closes the menu wherever focus is; the dialog under it stands aside while the menu is up
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      onClose()
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [onClose])
  return (
    <div>
      <div className="dd-shield" onClick={onClose} />
      <div
        ref={card}
        className="dd-card"
        role="menu"
        data-own-escape={owner ?? undefined}
        data-flip={String(at?.flip ?? false)}
        style={at ? { left: at.left, top: at.top } : { visibility: 'hidden' }}
        onKeyDown={(e) => {
          const all = [...(card.current?.querySelectorAll<HTMLElement>('.dd-opt') ?? [])]
          const i = all.indexOf(document.activeElement as HTMLElement)
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            all[(i + 1) % all.length]?.focus()
          }
          if (e.key === 'ArrowUp') {
            e.preventDefault()
            all[(i - 1 + all.length) % all.length]?.focus()
          }
        }}
      >
        {Object.entries(pop.opts).map(([k, o]) => (
          <button
            key={k}
            className={`dd-opt${k === pop.current ? ' is-on' : ''}`}
            type="button"
            role="menuitemradio"
            aria-checked={k === pop.current}
            onClick={() => {
              onClose()
              pop.onPick(k)
            }}
          >
            <span className="dd-opt-main">
              <span className="sh-name">{o.label}</span>
              {o.sub ? <span className="sh-sub">{o.sub}</span> : null}
            </span>
            <span className="dd-tick" aria-hidden="true">
              {TICK}
            </span>
          </button>
        ))}
        {pop.extra && (
          <>
            <div className="dd-rule" />
            <button
              className="dd-opt dd-danger"
              type="button"
              role="menuitem"
              onClick={() => {
                onClose()
                pop.extra!.run()
              }}
            >
              <span className="dd-opt-main">
                <span className="sh-name">{pop.extra.label}</span>
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

/** A picked person, as the people list holds one. */
export const personOfUser = (u: PickerPerson): Person => ({
  key: `u:${u.id}`,
  name: u.name,
  email: u.subtitle,
})

/** What was typed, once typing has paused — the enterprise chat's picker waits 400ms too. */
export function useSettled(value: string, ms = 400) {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setSettled(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return settled
}

/**
 * After a person is picked from the list: the search text goes, and the field takes focus
 * back, so the next name can be typed at once (LB-222). The focus waits a frame because the
 * first pick swaps the field for the one with chips, a new input.
 */
export function readyForNextName(setQuery: (q: string) => void, input: React.RefObject<HTMLInputElement | null>) {
  setQuery('')
  requestAnimationFrame(() => input.current?.focus())
}

/**
 * The enterprise chat's "Invite people" list (`www` carbon `UsersSelectWidget`): it opens on a
 * click with the app's people already listed, 30 at a time and more as it is scrolled to its end;
 * each row is a tick box, a face, the name and under it the email (else the username); a tick
 * adds the person and a second tick takes them off again, and the list stays open for more.
 * Nobody is given anything here — that waits for the button under the list.
 */
export function PeopleList({
  query,
  selfId,
  picked,
  onToggle,
  onClose,
  anchor,
  listRef,
}: {
  query: string
  selfId: string | undefined
  picked: ReadonlySet<string>
  onToggle: (u: PickerPerson) => void
  onClose: () => void
  /** the field it hangs under: the list floats over the dialog, as the chat's popper does */
  anchor: HTMLElement | null
  listRef: React.RefObject<HTMLDivElement | null>
}) {
  const [at, setAt] = useState<{ left: number; top: number; width: number } | null>(null)
  useLayoutEffect(() => {
    if (!anchor) return
    const place = () => {
      const r = anchor.getBoundingClientRect()
      setAt({ left: r.left, top: r.bottom + 5, width: r.width })
    }
    place()
    // the dialog grows in as it opens, so measure again once it has settled
    const settle = setTimeout(place, 220)
    const grown = new ResizeObserver(place)
    grown.observe(anchor)
    addEventListener('resize', place)
    addEventListener('scroll', place, true)
    return () => {
      clearTimeout(settle)
      grown.disconnect()
      removeEventListener('resize', place)
      removeEventListener('scroll', place, true)
    }
  }, [anchor])
  // Escape closes the list, not the dialog under it
  const owner = useContext(DialogEscapeOwner)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      onClose()
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [onClose])
  const settled = useSettled(query)
  const { people, loading, error, fetchNextPage } = usePeoplePicker(settled, selfId ? [selfId] : [], true)
  let inner: ReactNode
  if (loading) inner = <RingNote label="Loading people…" />
  else if (error) inner = <div className="sh-pick-state">Couldn’t load people</div>
  else if (!people.length)
    inner = (
      <div className="sh-pick-state">{settled.trim() ? `Your search “${settled.trim()}” did not match any users` : 'No users found'}</div>
    )
  else
    inner = people.map((u) => {
      const on = picked.has(`u:${u.id}`)
      return (
        <button key={u.id} className="sh-sugg sh-pick" type="button" role="option" aria-selected={on} onMouseDown={(e) => e.preventDefault()} onClick={() => onToggle(u)}>
          <span className="set-box sh-pick-box" data-on={on} aria-hidden="true">
            {TICK}
          </span>
          <Avatar p={{ name: u.name }} />
          <span className="sh-sugg-main">
            <span className="sh-name">{u.name}</span>
            {u.subtitle ? <span className="sh-sub">{u.subtitle}</span> : null}
          </span>
        </button>
      )
    })
  return createPortal(
    <div
      ref={listRef}
      className="sh-suggest sh-picker"
      style={at ? { position: 'fixed', left: at.left, top: at.top, width: at.width, right: 'auto' } : { visibility: 'hidden' }}
      role="listbox"
      aria-multiselectable="true"
      data-own-escape={owner ?? undefined}
      onScroll={(e) => {
        const el = e.currentTarget
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) fetchNextPage()
      }}
    >
      {inner}
    </div>,
    document.querySelector('.cv-app') ?? document.body,
  )
}

/** Copy Link: the address of this page; the icon is a tick for 3 seconds after, as the chat's is. */
function useCopyLink() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 3000)
    return () => clearTimeout(t)
  }, [copied])
  const copy = () =>
    void navigator.clipboard?.writeText(window.location.href).then(
      () => setCopied(true),
      () => toast('Could not reach the clipboard.'),
    )
  return { copied, copy }
}

function ShareDialog({ caseId, ownerId, onClose }: { caseId: string; ownerId: string | undefined; onClose: () => void }) {
  const session = useSignedInUser()
  const selfId = session.userId != null ? String(session.userId) : undefined
  const { mappings, loading, error } = useChatRoleMappings(caseId)
  const share = useChatShare(caseId)
  const grants = peopleGrants(mappings).filter((g) => g.principalId !== ownerId)
  const { names, emails, loading: namesLoading } = useUserNames([ownerId, ...grants.map((g) => g.principalId)])
  const level = accessLevelOf(mappings)
  const levelRole = linkMapping(mappings)?.roleIds?.[0]
  const { copied, copy } = useCopyLink()

  /** One write, sent now. `current` is the list the platform has, so the diff is against it. */
  const send = (write: ShareWrite, done?: () => void) =>
    share.mutate({ write, current: mappings }, { onSuccess: () => done?.(), onError: () => toast(FAILED) })

  const [query, setQuery] = useState('')
  // the invite step opens on the first pick and stays until Back, Cancel or the invite lands
  const [inviting, setInviting] = useState(false)
  const [pending, setPending] = useState<string>(DEFAULT_CHAT_ROLE)
  const [staged, setStaged] = useState<Person[]>([])
  const [invalid, setInvalid] = useState<string | null>(null)
  const [pop, setPop] = useState<Pop | null>(null)

  // the people list is open from a click in the field until a click outside it, or Escape
  const [listOpen, setListOpen] = useState(false)
  const addRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [fieldEl, setFieldEl] = useState<HTMLDivElement | null>(null)
  useEffect(() => {
    if (!listOpen) return
    const away = (e: MouseEvent) => {
      const t = e.target as Node
      if (!addRef.current?.contains(t) && !listRef.current?.contains(t)) setListOpen(false)
    }
    addEventListener('mousedown', away)
    return () => removeEventListener('mousedown', away)
  }, [listOpen])
  const pickedKeys = new Set(staged.map((p) => p.key))

  const roleBtn = (value: string | undefined, onPick: (roleId: string) => void, onRemove?: () => void) => (
    <button
      className="sh-role"
      type="button"
      aria-haspopup="menu"
      aria-expanded={false}
      onClick={(e) => {
        e.stopPropagation()
        setPop({
          anchor: e.currentTarget,
          opts: ROLE_OPTS,
          current: value ?? '',
          onPick,
          align: 'right',
          extra: onRemove ? { label: 'Remove access', run: onRemove } : undefined,
        })
      }}
    >
      {roleLabel(value) ?? 'Select role'}
      <span className="caret" aria-hidden="true" />
    </button>
  )

  const suggestions = (): ReactNode =>
    listOpen ? <PeopleList query={query} selfId={selfId} picked={pickedKeys} onToggle={toggle} onClose={closeList} anchor={fieldEl} listRef={listRef} /> : null

  // a tick adds the person, a second tick takes them off; the list stays open for more
  const toggle = (u: PickerPerson) => {
    const key = `u:${u.id}`
    setInviting(true)
    setInvalid(null)
    setStaged((s) => (s.some((p) => p.key === key) ? s.filter((p) => p.key !== key) : [...s, personOfUser(u)]))
    readyForNextName(setQuery, searchRef)
  }
  const resetCompose = () => {
    setInviting(false)
    setStaged([])
    setQuery('')
    setInvalid(null)
    setPending(DEFAULT_CHAT_ROLE)
    setListOpen(false)
  }
  const openList = () => setListOpen(true)
  const closeList = useCallback(() => setListOpen(false), [])

  const invite = () => {
    if (!staged.length) return setInvalid('Please select at least one user or team')
    if (!pending) return setInvalid('Role cannot be empty')
    const ids = staged.map((p) => p.key.slice(2))
    send(buildInvite(mappings, ids, pending), resetCompose)
  }

  const close = (
    <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" onClick={onClose}>
      {X_IC}
    </button>
  )
  const copyBtn = (
    <button className="btn sh-copy" type="button" onClick={copy} data-copied={copied}>
      {copied ? <span className="sh-copied">{TICK}</span> : LINK_IC}
      Copy Link
    </button>
  )

  // the people with access: the owner first (they hold no grant of their own), then each grant
  const ownerRow: (Person & { roleId: 'owner' }) | undefined = ownerId
    ? { key: ownerId, name: names.get(ownerId) ?? (namesLoading ? '…' : 'Unknown user'), email: emails.get(ownerId), roleId: 'owner' }
    : undefined
  const grantRows = grants.flatMap((g) => {
    const name = names.get(g.principalId)
    // a person the platform will not name is left off, as the chat does; their grant stays
    if (!name && !namesLoading) return []
    return [{ key: g.principalId, name: name ?? '…', email: emails.get(g.principalId), roleId: g.roleId }]
  })
  const rows = [...(ownerRow ? [ownerRow] : []), ...grantRows]

  let head: ReactNode
  let body: ReactNode
  let foot: ReactNode

  if (inviting) {
    head = (
      <>
        <button className="icon-btn icon-btn-canvas sh-back" type="button" aria-label="Back" onClick={resetCompose}>
          <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <h2 className="sh-title">Share Chat</h2>
        <div className="sh-head-act">{close}</div>
      </>
    )
    body = (
      <>
        <div className="sh-compose">
          <div className="sh-add" ref={addRef}>
            <div className="sh-add-field sh-add-chips" ref={setFieldEl} onMouseDown={openList}>
              {staged.map((p) => (
                <span key={p.key} className="sh-person">
                  <Avatar p={p} small />
                  {p.name}
                  <button className="sh-person-x" type="button" aria-label={`Remove ${p.name}`} onClick={() => setStaged((s) => s.filter((x) => x.key !== p.key))}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </span>
              ))}
              <input
                ref={searchRef}
                className="sh-search"
                type="search"
                value={query}
                placeholder=""
                aria-label="Invite people"
                role="combobox"
                aria-expanded={listOpen}
                onFocus={openList}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setListOpen(true)
                }}
              />
            </div>
            {suggestions()}
          </div>
          {/* one role for everyone in this invite, the way the chat asks it */}
          <div className="sh-compose-role">
            {roleBtn(pending, (r) => {
              setPending(r)
              setInvalid(null)
            })}
          </div>
        </div>
        {invalid ? (
          <p className="sh-invalid" role="alert">
            {invalid}
          </p>
        ) : null}
      </>
    )
    foot = (
      <>
        {copyBtn}
        <span className="sh-foot-end">
          {/* Cancel leaves the dialog, as the chat's does; Back is the way to the list */}
          <button className="btn btn-quiet" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn--primary" type="button" disabled={share.isPending} onClick={invite}>
            Invite
          </button>
        </span>
      </>
    )
  } else {
    head = (
      <>
        <h2 className="sh-title">Share Chat</h2>
        <div className="sh-head-act">{close}</div>
      </>
    )
    body = error ? (
      <p className="sh-pick-state">Couldn’t load who has access</p>
    ) : loading ? (
      <RingNote label="Loading…" />
    ) : (
      <>
        <div className="sh-add" ref={addRef}>
          <div className="sh-add-field" ref={setFieldEl} onMouseDown={openList}>
            <input
              ref={searchRef}
              className="sh-search"
              type="search"
              value={query}
              placeholder="Invite people"
              aria-label="Invite people"
              role="combobox"
              aria-expanded={listOpen}
              onFocus={openList}
              onChange={(e) => {
                setQuery(e.target.value)
                setListOpen(true)
              }}
            />
            <span className="sh-pick-caret caret" aria-hidden="true" />
          </div>
          {suggestions()}
        </div>
        {rows.length ? (
          <>
            <div className="sh-sec">People with access ({rows.length})</div>
            <div className="sh-list">
              {rows.map((p) => (
                <div key={p.key} className="sh-row">
                  <Avatar p={p} />
                  <span className="sh-row-main">
                    <span className="sh-name">
                      {p.name}
                      {p.key === selfId ? <span className="sh-you">you</span> : null}
                    </span>
                    {p.email && p.email !== p.name ? <span className="sh-sub">{p.email}</span> : null}
                  </span>
                  {p.roleId === 'owner' ? (
                    <span className="sh-owner">Owner</span>
                  ) : (
                    roleBtn(
                      p.roleId,
                      (r) => send(buildPersonRoleChange(mappings, p.key, r)),
                      () => send(buildPersonRemoval(mappings, p.key)),
                    )
                  )}
                </div>
              ))}
            </div>
          </>
        ) : null}
        <div className="sh-sec">General access</div>
        <div className="sh-general">
          <button
            className="sh-gen"
            type="button"
            aria-haspopup="menu"
            aria-expanded={false}
            onClick={(e) => {
              e.stopPropagation()
              setPop({
                anchor: e.currentTarget,
                opts: GENERAL,
                current: level,
                onPick: (k) => {
                  if (k !== level) send(buildLevelChange(mappings, k as AccessLevel, DEFAULT_LINK_ROLE))
                },
                align: 'left',
              })
            }}
          >
            <span className="sh-gen-ic" data-scope={level === 'link' ? 'link' : 'me'} aria-hidden="true">
              <Ic k={level === 'link' ? 'link' : 'me'} />
            </span>
            <span className="sh-gen-main">
              <span className="sh-gen-name">
                {GENERAL[level].label}
                <span className="caret" aria-hidden="true" />
              </span>
              <span className="sh-sub">{GENERAL[level].sub}</span>
            </span>
          </button>
          {level === 'restricted' ? null : roleBtn(levelRole, (r) => send(buildLevelChange(mappings, 'link', r)))}
        </div>
      </>
    )
    foot = copyBtn
  }

  return (
    <ClaviaDialog label="Share Chat" className="sh-card sh-card-pub" onClose={onClose}>
      {() => (
        <>
          <header className="sh-head">{head}</header>
          <div className="sh-body">{body}</div>
          <footer className="sh-foot">{foot}</footer>
          {/* in the app's root, beside the dialog, so it reads the app's colours and is
              never clipped by the dialog's scrolling body */}
          {pop && createPortal(<Dropdown pop={pop} onClose={() => setPop(null)} />, document.querySelector('.cv-app') ?? document.body)}
        </>
      )}
    </ClaviaDialog>
  )
}

const FACE_TITLE = { me: 'Restricted · only the people with access can open this chat', people: 'Shared with people', link: 'Shared via link' } as const

/** The header's Share button, wearing who can see the chat. Only someone the chat lets share sees it. */
export function ShareButton({ caseId }: { caseId: string }) {
  const [open, setOpen] = useState(false)
  const { canShare, ownerId } = useCaseAccess(caseId)
  const { mappings, loading } = useChatRoleMappings(canShare ? caseId : '')
  if (!canShare) return null
  const face = shareFaceOf(mappings)
  // who can see it is still being read: the ring on the lock's place, not Restricted (LB-571)
  const reading = loading && mappings.length === 0
  return (
    <>
      <button
        className="xp-btn xp-share"
        type="button"
        data-scope={face}
        data-state={face === 'me' ? 'off' : 'live'}
        title={reading ? undefined : FACE_TITLE[face]}
        onClick={(e) => {
          e.stopPropagation()
          setOpen(true)
        }}
      >
        <span className="xp-lock" aria-hidden="true">
          {reading ? <Ring /> : <Ic k={face} />}
        </span>
        Share
      </button>
      {open && <ShareDialog caseId={caseId} ownerId={ownerId} onClose={() => setOpen(false)} />}
    </>
  )
}

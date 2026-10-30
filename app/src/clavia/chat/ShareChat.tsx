// Share this chat (the prototype's publishDialog in artifacts.js, as a chat's header opens it):
// people with access and their roles, general access, a note to the people you add, and the
// link. The header's Share button wears the answer — a lock, a building or a globe.
//
// NOTHING HERE GRANTS ACCESS YET. The choices live in this browser for as long as the page is
// open, and the dialog says so. Real sharing is the platform's (the enterprise chat's "Share
// Chat" does it), and wiring it is a permissions decision the PM makes — see the book.
import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { create } from 'zustand'
import { useMemberNames, type MemberRow } from '@/data'
import ClaviaDialog, { DialogEscapeOwner } from '@/clavia/shared/ClaviaDialog'
import { useSignedInUser } from '@/data/signedInUser'

type Role = 'view' | 'edit'
type Scope = 'me' | 'org' | 'link'

interface Person {
  key: string
  name: string
  email?: string
  photo?: string
  role: Role | 'owner'
}

interface ShareState {
  people: Person[]
  general: Scope
  generalRole: Role
  published: boolean
}

const PUB_IC: Record<string, string> = {
  me: '<path d="M16 10V7a4 4 0 0 0-8 0v3"/><rect x="5" y="10" width="14" height="10" rx="2.4"/>',
  org:
    '<path d="M3 20h18M5 20V5.2a1.2 1.2 0 0 1 1.2-1.2h7.6A1.2 1.2 0 0 1 15 5.2V20"/>' +
    '<path d="M15 20v-9h3.8A1.2 1.2 0 0 1 20 12.2V20"/><path d="M8 8h4M8 12h4M8 16h4"/>',
  link: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6a13 13 0 0 1 0 16.8 13 13 0 0 1 0-16.8"/>',
}
const Ic = ({ k }: { k: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: PUB_IC[k] ?? '' }} />
)
const X_IC = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
const LINK_IC = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7L11.4 6.4" />
    <path d="M14 10.5a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1.4-1.4" />
  </svg>
)
const TICK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
)

const GENERAL: Record<Scope, { label: string; sub: string }> = {
  me: { label: 'Restricted', sub: 'Only the people above can view it' },
  org: { label: 'Everyone at UnifyApps', sub: 'Anyone signed in to your workspace' },
  link: { label: 'Anyone with the link', sub: 'Anyone on the internet with the link can view' },
}
const ROLES: Record<Role, { label: string; sub: string }> = {
  view: { label: 'Viewer', sub: 'Can read it and download a copy' },
  edit: { label: 'Editor', sub: 'Can change it, and open the chat behind it' },
}

/** What the header button says under its lock — the audience in one phrase. */
const scopeSummary = (s: ShareState) => {
  if (s.general !== 'me') return GENERAL[s.general].label
  const n = s.people.filter((x) => x.role !== 'owner').length
  return n ? `${n} invited ${n === 1 ? 'person' : 'people'}` : 'Only you'
}

/** Each chat's sharing, for as long as the page is open. */
const useShareStore = create<{ byThread: Record<string, ShareState>; set: (id: string, s: ShareState) => void }>((set) => ({
  byThread: {},
  set: (id, s) => set((st) => ({ byThread: { ...st.byThread, [id]: s } })),
}))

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

function Avatar({ p, small }: { p: Pick<Person, 'name' | 'photo'>; small?: boolean }) {
  // the prototype's face: a round peer-av holding the photo, or the initials when there is none
  return (
    <span className={small ? 'peer-av sh-av sh-av-sm' : 'peer-av sh-av'} data-tint={tintOf(p.name)} aria-hidden="true">
      {p.photo ? <img src={p.photo} alt="" /> : initials(p.name)}
    </span>
  )
}

const personOf = (m: MemberRow, role: Person['role']): Person => ({
  key: m.member_key,
  name: m.full_name?.trim() || m.email || m.member_key,
  email: m.email,
  photo: m.photo_url,
  role,
})

/* ── one dropdown, used by every choice in the dialog ── */
interface Pop {
  anchor: HTMLElement
  opts: Record<string, { label: string; sub?: string }>
  current: string
  onPick: (k: string) => void
  align: 'left' | 'right'
  extra?: { label: string; run: () => void }
}

function Dropdown({ pop, onClose }: { pop: Pop; onClose: () => void }) {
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

function ShareDialog({ threadId, name, onClose }: { threadId: string; name: string; onClose: () => void }) {
  const { members, currentMember } = useMemberNames()
  const saved = useShareStore((s) => s.byThread[threadId])
  const save = useShareStore((s) => s.set)
  // the owner is the person looking: their member row when one is theirs, else their sign-in
  const session = useSignedInUser()
  const me: Person | undefined = currentMember
    ? personOf(currentMember, 'owner')
    : session.userId
      ? { key: `user:${session.userId}`, name: session.name || session.email || 'You', email: session.email, role: 'owner' }
      : undefined
  const base: ShareState = saved ?? { people: [], general: 'me', generalRole: 'view', published: false }
  const S: ShareState = me && !base.people.some((p) => p.role === 'owner') ? { ...base, people: [me, ...base.people] } : base
  const commit = (next: Partial<ShareState>) => save(threadId, { ...S, ...next })

  const [query, setQuery] = useState('')
  // Editor by default: the reason to add someone to a conversation is so they can work on it
  const [pending, setPending] = useState<Role>('edit')
  const [staged, setStaged] = useState<Person[]>([])
  const [notify, setNotify] = useState(true)
  const [message, setMessage] = useState('')
  const [pop, setPop] = useState<Pop | null>(null)

  const taken = new Set([...S.people, ...staged].map((p) => p.key))
  const q = query.toLowerCase()
  const matches = q
    ? members.filter((m) => !taken.has(m.member_key) && `${m.full_name ?? ''} ${m.email ?? ''}`.toLowerCase().includes(q)).slice(0, 8)
    : []

  const copyLink = () =>
    navigator.clipboard?.writeText(window.location.href).then(
      () => toast('Link copied.'),
      () => toast('Could not reach the clipboard.'),
    )

  const roleBtn = (value: Role, onPick: (r: Role) => void, onRemove?: () => void) => (
    <button
      className="sh-role"
      type="button"
      aria-haspopup="menu"
      aria-expanded={false}
      onClick={(e) => {
        e.stopPropagation()
        setPop({
          anchor: e.currentTarget,
          opts: ROLES,
          current: value,
          onPick: (k) => onPick(k as Role),
          align: 'right',
          extra: onRemove ? { label: 'Remove access', run: onRemove } : undefined,
        })
      }}
    >
      {ROLES[value].label}
      <span className="caret" aria-hidden="true" />
    </button>
  )

  const suggestions = (onPick: (m: MemberRow) => void): ReactNode =>
    matches.length ? (
      <div className="sh-suggest">
        {matches.map((m) => {
          const p = personOf(m, pending)
          return (
            <button key={m.member_key} className="sh-sugg" type="button" onClick={() => onPick(m)}>
              <Avatar p={p} />
              <span className="sh-sugg-main">
                <span className="sh-name">{p.name}</span>
                {p.email && p.email !== p.name ? <span className="sh-sub">{p.email}</span> : null}
              </span>
            </button>
          )
        })}
      </div>
    ) : null

  const stage = (m: MemberRow) => {
    setStaged((s) => [...s, personOf(m, pending)])
    setQuery('')
  }
  const resetCompose = () => {
    setStaged([])
    setQuery('')
    setMessage('')
  }

  const close = (
    <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" onClick={onClose}>
      {X_IC}
    </button>
  )

  let head: ReactNode
  let body: ReactNode
  let foot: ReactNode

  if (staged.length) {
    // the note, once someone is picked: nobody gets access until Send
    head = (
      <>
        <button className="icon-btn icon-btn-canvas sh-back" type="button" aria-label="Back" onClick={resetCompose}>
          <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <h2 className="sh-title">
          Share <span>“{name}”</span>
        </h2>
        <div className="sh-head-act">{close}</div>
      </>
    )
    body = (
      <>
        <div className="sh-compose">
          <div className="sh-add">
            <div className="sh-add-field sh-add-chips">
              {staged.map((p, i) => (
                <span key={p.key} className="sh-person">
                  <Avatar p={p} small />
                  {p.name}
                  <button
                    className="sh-person-x"
                    type="button"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => setStaged((s) => s.filter((_, j) => j !== i))}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </span>
              ))}
              <input
                className="sh-search"
                type="search"
                value={query}
                placeholder="Add more"
                aria-label="Add more people"
                onChange={(e) => setQuery(e.target.value.trim())}
              />
            </div>
            {suggestions(stage)}
          </div>
          {/* one role for everyone in this batch, the way it is asked */}
          <div className="sh-compose-role">
            {roleBtn(pending, (r) => {
              setPending(r)
              setStaged((s) => s.map((p) => ({ ...p, role: r })))
            })}
          </div>
        </div>
        <button className="set-row sh-notify" type="button" role="checkbox" aria-checked={notify} onClick={() => setNotify((n) => !n)}>
          <span className="set-box" aria-hidden="true">
            {TICK}
          </span>
          <span>Notify people</span>
        </button>
        {notify ? (
          <textarea className="sh-message" rows={4} placeholder="Message" aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
        ) : null}
      </>
    )
    foot = (
      <>
        <button className="icon-btn icon-btn-canvas" type="button" title="Copy link" aria-label="Copy link" onClick={copyLink}>
          {LINK_IC}
        </button>
        <span className="sh-foot-end">
          <button className="btn btn-quiet" type="button" onClick={resetCompose}>
            Cancel
          </button>
          <button
            className="btn btn--primary"
            type="button"
            onClick={() => {
              commit({ people: [...S.people, ...staged], published: true })
              resetCompose()
              toast('Added here. Sharing is not live yet, so nobody was sent anything.')
            }}
          >
            Send
          </button>
        </span>
      </>
    )
  } else {
    head = (
      <>
        <h2 className="sh-title">
          Share <span>“{name}”</span>
        </h2>
        <div className="sh-head-act">{close}</div>
      </>
    )
    body = (
      <>
        <div className="sh-add">
          <div className="sh-add-field">
            <input
              className="sh-search"
              type="search"
              value={query}
              autoFocus
              placeholder="Add people and groups"
              aria-label="Add people and groups"
              onChange={(e) => setQuery(e.target.value.trim())}
            />
            {query ? roleBtn(pending, setPending) : null}
          </div>
          {suggestions(stage)}
        </div>
        <div className="sh-sec">People with access</div>
        <div className="sh-list">
          {S.people.map((p, i) => (
            <div key={p.key} className="sh-row">
              <Avatar p={p} />
              <span className="sh-row-main">
                <span className="sh-name">
                  {p.name}
                  {p.key === me?.key ? <span className="sh-you">you</span> : null}
                </span>
                {p.email && p.email !== p.name ? <span className="sh-sub">{p.email}</span> : null}
              </span>
              {p.role === 'owner' ? (
                <span className="sh-owner">Owner</span>
              ) : (
                roleBtn(
                  p.role,
                  (r) => commit({ people: S.people.map((x, j) => (j === i ? { ...x, role: r } : x)) }),
                  () => {
                    commit({ people: S.people.filter((_, j) => j !== i) })
                    toast(`${p.name} removed.`)
                  },
                )
              )}
            </div>
          ))}
        </div>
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
                current: S.general,
                // a page anyone can reach is one anyone can only read
                onPick: (k) => commit({ general: k as Scope, ...(k === 'link' ? { generalRole: 'view' as Role } : {}) }),
                align: 'left',
              })
            }}
          >
            <span className="sh-gen-ic" data-scope={S.general} aria-hidden="true">
              <Ic k={S.general} />
            </span>
            <span className="sh-gen-main">
              <span className="sh-gen-name">
                {GENERAL[S.general].label}
                <span className="caret" aria-hidden="true" />
              </span>
              <span className="sh-sub">{GENERAL[S.general].sub}</span>
            </span>
          </button>
          {S.general === 'me' ? null : S.general === 'link' ? (
            <span className="sh-owner">Viewer</span>
          ) : (
            roleBtn(S.generalRole, (r) => commit({ generalRole: r }))
          )}
        </div>
      </>
    )
    foot = (
      <>
        <button className="btn sh-copy" type="button" onClick={copyLink}>
          {LINK_IC}
          Copy link
        </button>
        <span className="sh-foot-end">
          <button
            className="btn btn--primary"
            type="button"
            onClick={() => {
              if (!S.published) commit({ published: true })
              onClose()
            }}
          >
            Done
          </button>
        </span>
      </>
    )
  }

  return (
    <ClaviaDialog label="Share" className="sh-card sh-card-pub" onClose={onClose}>
      {() => (
        <>
          <header className="sh-head">{head}</header>
          <div className="sh-body">
            {body}
            {/* nothing here reaches /api/governance/share yet, and the dialog says so */}
            <p className="sh-note">Sharing is not live yet: these choices stay in this browser and give nobody access.</p>
          </div>
          <footer className="sh-foot">{foot}</footer>
          {/* in the app's root, beside the dialog, so it reads the app's colours and is
              never clipped by the dialog's scrolling body */}
          {pop && createPortal(<Dropdown pop={pop} onClose={() => setPop(null)} />, document.querySelector('.cv-app') ?? document.body)}
        </>
      )}
    </ClaviaDialog>
  )
}

/** The header's Share button, wearing who can see the chat. */
export function ShareButton({ threadId, name }: { threadId: string; name: string }) {
  const [open, setOpen] = useState(false)
  const saved = useShareStore((s) => s.byThread[threadId])
  const scope: Scope = saved?.published ? saved.general : 'me'
  return (
    <>
      <button
        className="xp-btn xp-share"
        type="button"
        data-scope={scope}
        data-state={saved?.published ? 'live' : 'off'}
        title={saved?.published ? `Shared · ${scopeSummary(saved)}` : 'Only the people here can view this chat'}
        onClick={(e) => {
          e.stopPropagation()
          setOpen(true)
        }}
      >
        <span className="xp-lock" aria-hidden="true">
          <Ic k={scope} />
        </span>
        Share
      </button>
      {open && <ShareDialog threadId={threadId} name={name} onClose={() => setOpen(false)} />}
    </>
  )
}

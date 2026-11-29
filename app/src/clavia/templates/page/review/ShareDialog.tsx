// Area D — the Share dialog, laid out as Playbook's, with Copy link: the owner first, then each person as
// Editor or Commenter; anyone in the company is added by name (feat.template-review.scope.share and
// one-share-list, legal-template.share). Opened from the page header (ShareButton) and the list's row ⋯ (area A).
// Every change is saved the moment it is made (r.anyone-in-the-company-with-a-role, r.a-removal-takes-access-at-once).
import { useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { Avatar, Dropdown, LINK_IC, X_IC, type Pop } from '@/clavia/chat/ShareChat'
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
import type { ShareRole } from '@/clavia/data/templates'
import { appUrl } from '@/data/playbookAccess'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { sameChatTemplates, shareTemplate } from '@/clavia/templates/api/review'
import { sayError } from '@/clavia/templates/page/review/reviewUi'
import { can, useViewer } from '@/clavia/templates/who'
import '@/clavia/templates/page/review/review.css'

export const ROLES: Record<ShareRole, { label: string; sub: string }> = {
  editor: { label: 'Editor', sub: 'Changes the draft, in Word and in Clavia, and comments' },
  commenter: { label: 'Commenter', sub: 'Reads the draft and comments, in Clavia only' },
}

/** The words of the shared-chat warning (legal-template.share.t.shared-chat-warning, r.the-warning-words-on-the-chats-share-and-for-a-removal). */
export function sharedChatWarning(kind: 'add' | 'change', thisName: string, others: string[]): string {
  const names = others.map((n) => `“${n}”`).join(', ')
  return kind === 'add' ? `Sharing “${thisName}” also shares ${names}, made in the same chat.` : `This also changes access to ${names}, made in the same chat.`
}

type Pending = { userIds: string[]; role: ShareRole | null; kind: 'add' | 'change'; done?: () => void }

export default function ShareDialog({ templateId, onClose }: { templateId: string; onClose: () => void }) {
  const t = useTemplateStore((s) => findTemplate(s, templateId))
  const templates = useTemplateStore((s) => s.templates)
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const viewer = useViewer()
  const mayShare = !!t && can('share', t, viewer)

  const [query, setQuery] = useState('')
  const [listOpen, setListOpen] = useState(false)
  const [staged, setStaged] = useState<string[]>([])
  const [stagedRole, setStagedRole] = useState<ShareRole>('commenter')
  const [pop, setPop] = useState<Pop | null>(null)
  const [busy, setBusy] = useState(false)
  const [pending, setPending] = useState<Pending | null>(null)
  const search = useRef<HTMLInputElement>(null)

  // the other templates made in the same chat share this one list (dec.2026-11-29.the-template-share-list-is-the-chat-share)
  const others = useMemo(() => {
    void templates
    if (!t) return []
    try {
      return sameChatTemplates(t.id).filter((x) => x.id !== t.id)
    } catch {
      return []
    }
  }, [t, templates])

  const nameOf = (id: string) => people.find((p) => p.id === id)?.name ?? 'Unknown user'
  const emailOf = (id: string) => people.find((p) => p.id === id)?.email

  const write = async (p: Pending) => {
    if (!t) return
    setBusy(true)
    try {
      for (const id of p.userIds) await shareTemplate(t.id, id, p.role)
      p.done?.()
    } catch (e) {
      sayError(e, 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }
  /** A change on a template that shares its chat warns first, with Share and Cancel (r.the-shared-chat-warning, r.a-removal-or-role-change-in-a-shared-chat). */
  const ask = (p: Pending) => (others.length ? setPending(p) : void write(p))

  const listed = new Set([t?.owner, ...(t?.sharedWith.map((s) => s.userId) ?? [])])
  const q = query.trim().toLowerCase()
  const offers = people.filter((p) => !listed.has(p.id) && !staged.includes(p.id) && (!q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q)))

  const copy = () =>
    void navigator.clipboard?.writeText(appUrl(`/templates/${templateId}`)).then(
      () => toast('Link copied.'),
      () => toast('Could not reach the clipboard.'),
    )

  const title = t ? `Share “${t.name}”` : 'Share'
  const closeBtn = (close: () => void) => (
    <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" onClick={close}>
      {X_IC}
    </button>
  )
  const copyBtn = (
    <button className="btn sh-copy" type="button" onClick={copy}>
      {LINK_IC}
      Copy Link
    </button>
  )
  const roleBtn = (userId: string, role: ShareRole) => (
    <button
      className="sh-role tpl-sh-role"
      type="button"
      aria-haspopup="menu"
      aria-label={`${nameOf(userId)}: ${ROLES[role].label}`}
      disabled={!mayShare || busy}
      onClick={(e) => {
        e.stopPropagation()
        setPop({
          anchor: e.currentTarget,
          opts: ROLES,
          current: role,
          align: 'right',
          onPick: (k) => k !== role && ask({ userIds: [userId], role: k as ShareRole, kind: 'change' }),
          extra: { label: 'Remove access', run: () => ask({ userIds: [userId], role: null, kind: 'change' }) },
        })
      }}
    >
      {ROLES[role].label}
      {mayShare && <span className="caret" aria-hidden="true" />}
    </button>
  )

  const warning = pending && t ? (
    <div className="tpl-sh-warn" role="alert">
      {sharedChatWarning(
        pending.kind,
        t.name,
        others.map((x) => x.name),
      )}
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

  const picker = listOpen && offers.length ? (
    <div className="tpl-sh-pick" role="listbox" aria-label="People">
      {offers.map((p) => (
        <button
          key={p.id}
          type="button"
          role="option"
          aria-selected={false}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setStaged((s) => [...s, p.id])
            setQuery('')
            search.current?.focus()
          }}
        >
          <Avatar p={{ name: p.name }} small />
          <span className="sh-name">{p.name}</span>
          <span className="sh-sub">{p.level}</span>
        </button>
      ))}
    </div>
  ) : listOpen && q ? (
    <p className="sh-pick-state">No one in the company matches “{query.trim()}”.</p>
  ) : null

  const field = (
    <div className="sh-add">
      <div className={staged.length ? 'sh-add-field sh-add-chips' : 'sh-add-field'} onMouseDown={() => setListOpen(true)}>
        {staged.map((id) => (
          <span key={id} className="sh-person">
            <Avatar p={{ name: nameOf(id) }} small />
            {nameOf(id)}
            <button className="sh-person-x" type="button" aria-label={`Remove ${nameOf(id)}`} onClick={() => setStaged((s) => s.filter((x) => x !== id))}>
              {X_IC}
            </button>
          </span>
        ))}
        <input
          ref={search}
          className="sh-search"
          type="search"
          value={query}
          placeholder={staged.length ? '' : 'Invite people'}
          aria-label="Invite people"
          role="combobox"
          aria-expanded={listOpen}
          onFocus={() => setListOpen(true)}
          onBlur={() => setListOpen(false)}
          onChange={(e) => {
            setQuery(e.target.value)
            setListOpen(true)
          }}
        />
      </div>
    </div>
  )

  return (
    <ClaviaDialog label={title} className="sh-card sh-card-pub" onClose={onClose} busy={busy}>
      {(close) => (
        <>
          <header className="sh-head">
            <h2 className="sh-title">
              {t ? (
                <>
                  Share <span title={t.name}>“{t.name}”</span>
                </>
              ) : (
                'Share'
              )}
            </h2>
            <div className="sh-head-act">{closeBtn(close)}</div>
          </header>
          <div className="sh-body">
            {!t ? (
              <p className="sh-pick-state">This template has been deleted.</p>
            ) : (
              <>
                {warning}
                {mayShare && (
                  <div className="tpl-sh-field">
                    {field}
                    {picker}
                  </div>
                )}
                {staged.length ? (
                  <div className="tpl-sh-compose">
                    <span className="sh-sub">Invite as</span>
                    <button
                      className="sh-role tpl-sh-role"
                      type="button"
                      aria-haspopup="menu"
                      onClick={(e) =>
                        setPop({ anchor: e.currentTarget, opts: ROLES, current: stagedRole, align: 'left', onPick: (k) => setStagedRole(k as ShareRole) })
                      }
                    >
                      {ROLES[stagedRole].label}
                      <span className="caret" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
                <div className="sh-sec">People with access ({1 + t.sharedWith.length})</div>
                <div className="sh-list">
                  <div className="sh-row">
                    <Avatar p={{ name: nameOf(t.owner) }} />
                    <span className="sh-row-main">
                      <span className="sh-name">
                        {nameOf(t.owner)}
                        {t.owner === me ? <span className="sh-you">you</span> : null}
                      </span>
                      {emailOf(t.owner) ? <span className="sh-sub">{emailOf(t.owner)}</span> : null}
                    </span>
                    <span className="sh-owner">Owner</span>
                  </div>
                  {t.sharedWith.map((s) => (
                    <div key={s.userId} className="sh-row">
                      <Avatar p={{ name: nameOf(s.userId) }} />
                      <span className="sh-row-main">
                        <span className="sh-name">
                          {nameOf(s.userId)}
                          {s.userId === me ? <span className="sh-you">you</span> : null}
                        </span>
                        {emailOf(s.userId) ? <span className="sh-sub">{emailOf(s.userId)}</span> : null}
                      </span>
                      {roleBtn(s.userId, s.role)}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
          <footer className="sh-foot">
            {copyBtn}
            {staged.length ? (
              <span className="sh-foot-end">
                <button
                  className="btn btn-quiet"
                  type="button"
                  onClick={() => {
                    setStaged([])
                    setQuery('')
                  }}
                >
                  Cancel
                </button>
                <button
                  className="btn btn--primary"
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    ask({
                      userIds: staged,
                      role: stagedRole,
                      kind: 'add',
                      done: () => {
                        setStaged([])
                        setQuery('')
                      },
                    })
                  }
                >
                  Invite
                </button>
              </span>
            ) : null}
          </footer>
          {pop && createPortal(<Dropdown pop={pop} onClose={() => setPop(null)} />, document.querySelector('.cv-app') ?? document.body)}
        </>
      )}
    </ClaviaDialog>
  )
}

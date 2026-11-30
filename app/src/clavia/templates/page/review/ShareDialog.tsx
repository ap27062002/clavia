// Area D — the Share dialog, laid out as Playbook's (playbooks/playbookRowDialogs.tsx, after the prototype's
// artifacts.js publishDialog), with Copy link: the owner first, then each person as Editor or Commenter; anyone in
// the company is picked from the list under the field, and the picked people wait in a second screen (Back, the
// role for all of them, Cancel and Invite) until Invite (feat.template-review.scope.share and
// one-share-list, legal-template.share). Opened from the page header (ShareButton) and the list's row ⋯ (area A).
// Every change is saved the moment it is made (r.anyone-in-the-company-with-a-role, r.a-removal-takes-access-at-once).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { Avatar, Dropdown, LINK_IC, TICK, X_IC, type Pop } from '@/clavia/chat/ShareChat'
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

/**
 * The words of the shared-chat warning, as the book gives them, names bare and joined by commas
 * (legal-template.share.t.shared-chat-warning, r.the-warning-words-on-the-chats-share-and-for-a-removal).
 */
export function sharedChatWarning(kind: 'add' | 'change', thisName: string, others: string[]): string {
  const names = others.join(', ')
  return kind === 'add' ? `Sharing ${thisName} also shares ${names}, made in the same chat.` : `This also changes access to ${names}, made in the same chat.`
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
    const saved: string[] = []
    try {
      for (const id of p.userIds) {
        await shareTemplate(t.id, id, p.role)
        saved.push(id)
      }
      p.done?.()
    } catch (e) {
      // r.a-share-changes-only-the-list (k.part-done): the people already saved are listed, the rest stay picked to try again
      if (saved.length) setStaged((s) => s.filter((x) => !saved.includes(x)))
      // PM: the book gives no words for a share that was not saved (proof.template-share-a-share-that-is-not-saved)
      sayError(e, 'The change was not saved. Try again.')
    } finally {
      setBusy(false)
    }
  }
  /** A change on a template that shares its chat warns first, with Share and Cancel (r.the-shared-chat-warning, r.a-removal-or-role-change-in-a-shared-chat). */
  const ask = (p: Pending) => (others.length ? setPending(p) : void write(p))

  const listed = new Set([t?.owner, ...(t?.sharedWith.map((s) => s.userId) ?? [])])
  const q = query.trim().toLowerCase()
  // the people the list under the field offers: everyone not on the share list yet, the picked ones ticked
  const offers = people.filter((p) => !listed.has(p.id) && (!q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q)))
  const toggle = (id: string) => {
    setStaged((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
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
    void navigator.clipboard?.writeText(appUrl(`/templates/${templateId}`)).then(
      () => {
        setCopied(true)
        toast('Link copied.')
      },
      () => toast('Could not reach the clipboard.'),
    )

  const title = t ? `Share “${t.name}”` : 'Share'
  // the name in its own span, so a long one ends in an ellipsis before the close button
  const heading = (
    <h2 className="sh-title">
      {t ? (
        <>
          Share <span title={t.name}>“{t.name}”</span>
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
  const roleBtn = (userId: string, role: ShareRole) => (
    <button
      className="sh-role tpl-sh-role"
      type="button"
      aria-haspopup="menu"
      aria-label={`${nameOf(userId)}: ${ROLES[role].label}`}
      disabled={!mayShare || busy}
      onClick={(e) => {
        e.stopPropagation()
        rolePop(e.currentTarget, role, (k) => k !== role && ask({ userIds: [userId], role: k, kind: 'change' }), {
          label: 'Remove access',
          run: () => ask({ userIds: [userId], role: null, kind: 'change' }),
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

  // the list under the field, as Playbook's people list: a tick, the face, the name and the email
  const picker = listOpen ? (
    <div
      className="sh-suggest sh-picker tpl-sh-pick"
      role="listbox"
      aria-multiselectable="true"
      aria-label="People"
      style={at ? { position: 'fixed', left: at.left, top: at.top, width: at.width, right: 'auto' } : { visibility: 'hidden' }}
    >
      {offers.length ? (
        offers.map((p) => {
          const on = staged.includes(p.id)
          return (
            <button key={p.id} className="sh-sugg sh-pick" type="button" role="option" aria-selected={on} onMouseDown={(e) => e.preventDefault()} onClick={() => toggle(p.id)}>
              <span className="set-box sh-pick-box" data-on={on} aria-hidden="true">
                {TICK}
              </span>
              <Avatar p={{ name: p.name }} />
              <span className="sh-sugg-main">
                <span className="sh-name">{p.name}</span>
                <span className="sh-sub">{p.email}</span>
              </span>
            </button>
          )
        })
      ) : (
        <div className="sh-pick-state">{q ? `Your search “${query.trim()}” did not match any users` : 'No users found'}</div>
      )}
    </div>
  ) : null

  const field = (chips: boolean) => (
    <div className="sh-add tpl-sh-field">
      <div className={chips ? 'sh-add-field sh-add-chips' : 'sh-add-field'} ref={setFieldEl} onMouseDown={() => setListOpen(true)}>
        {chips &&
          staged.map((id) => (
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

  return (
    <ClaviaDialog label={title} className="sh-card sh-card-pub" onClose={onClose} busy={busy}>
      {(close) =>
        t && mayShare && staged.length ? (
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
                  onClick={() => ask({ userIds: staged, role: stagedRole, kind: 'add', done: resetCompose })}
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
            <div className="sh-body">
              {!t ? (
                <p className="sh-pick-state">This template has been deleted.</p>
              ) : (
                <>
                  {warning}
                  {mayShare && field(false)}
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
            <footer className="sh-foot">{copyBtn}</footer>
            {dropdown}
          </>
        )
      }
    </ClaviaDialog>
  )
}

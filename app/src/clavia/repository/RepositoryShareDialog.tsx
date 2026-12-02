// Share for one Repository document (screen.repository-share-dialog, legal-repository-document.share):
// a copy of Playbook Share (playbookRowDialogs.tsx SharePlaybookDialog) in design and flow, without
// its Publish band. Invite people, People with access (the Owner, then each Viewer), General access
// (Restricted, or Everyone at the workspace) and Copy Link. Every change is one call to
// `Legal Repository | Share`, sent the moment it is made; the server answers who has access now.
//
// The dialog is opened from a row's ⋯ menu anywhere in the list (a group's rows too) through
// `openRepositoryShare`, and drawn once by `<RepositoryShareHost />`, so the list hands no prop down
// through its groups.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { RingNote } from '@/clavia/shared/Ring'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'

import { appUrl, personLabel, useSignedInUser, useUserNames, type PickerPerson } from '@/data'
import {
  repositoryDocumentPath,
  useRepositoryShare,
  type RepositoryGeneralAccess,
  type RepositoryShareAnswer,
  type RepositoryShareParams,
} from '@/data/repository'
import { Avatar, Dropdown, Ic, LINK_IC, PeopleList, TICK, X_IC, personOfUser, readyForNextName, type Person as SharePerson, type Pop } from '@/clavia/chat/ShareChat'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'

// ─── Which document's Share is open ────────────────────────────────────────────

export interface ShareTarget {
  id: string
  name: string
}

let target: ShareTarget | null = null
const listeners = new Set<() => void>()
const tell = () => listeners.forEach((l) => l())

/** Opens Share for one document (a row's ⋯ menu, screen.repository-list.row-share). */
export function openRepositoryShare(t: ShareTarget) {
  target = { id: t.id, name: t.name }
  tell()
}
export function closeRepositoryShare() {
  target = null
  tell()
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
const snapshot = () => target

/** Draws the open Share dialog, if any. One per list screen. */
export function RepositoryShareHost() {
  const t = useSyncExternalStore(subscribe, snapshot, snapshot)
  // a list left with Share open does not open it again on the way back
  useEffect(() => () => closeRepositoryShare(), [])
  return t ? <RepositoryShareDialog key={t.id} documentId={t.id} name={t.name} onClose={closeRepositoryShare} /> : null
}

// ─── What the dialog shows ─────────────────────────────────────────────────────

export const GENERAL: Record<RepositoryGeneralAccess, { label: string; sub: string }> = {
  restricted: { label: 'Restricted', sub: 'Only the people above can view it' },
  everyone: { label: 'Everyone at the workspace', sub: 'Anyone at the workspace can view it' },
}
const VIEWER = { view: { label: 'Viewer' } }

/** The words "Everyone at <workspace>", or the plain words when the workspace has no name. */
export const everyoneLabel = (workspace: string | undefined) => (workspace ? `Everyone at ${workspace}` : GENERAL.everyone.label)

/** "People with access (n)": the Owner and each Viewer listed (legal-repository-document.share.r.the-dialog-lists-who-has-access). */
export const peopleCount = (a: Pick<RepositoryShareAnswer, 'owner' | 'viewers'>) => (a.owner ? 1 : 0) + a.viewers.length

/**
 * What Invite sends: the people picked, never the owner or someone who is already a Viewer
 * (legal-repository-document.share.r.invite-adds-viewers), each once.
 */
export function inviteIds(picked: readonly string[], a: Pick<RepositoryShareAnswer, 'owner' | 'viewers'>): string[] {
  return [...new Set(picked)].filter((id) => id && id !== a.owner && !a.viewers.includes(id))
}

/** The state shown at once after a change is sent, before the server answers. */
export function afterChange(a: RepositoryShareAnswer, p: RepositoryShareParams): RepositoryShareAnswer {
  if (p.op === 'remove') return { ...a, viewers: a.viewers.filter((id) => id !== p.userId) }
  if (p.op === 'access' && p.access) return { ...a, generalAccess: p.access }
  // Invite sets General access back to Restricted, as Playbook Share's Invite does
  if (p.op === 'invite') return { ...a, viewers: [...a.viewers, ...inviteIds(p.userIds ?? [], a)], generalAccess: 'restricted' }
  return a
}

type Read = { state: 'loading' } | { state: 'failed'; error: string } | { state: 'ready'; data: RepositoryShareAnswer }

export function RepositoryShareDialog({ documentId, name, onClose }: { documentId: string; name: string; onClose: () => void }) {
  const { available, run } = useRepositoryShare()
  const session = useSignedInUser()
  const selfId = session.userId != null ? String(session.userId) : undefined
  const workspace = session.workspace

  const [read, setRead] = useState<Read>({ state: 'loading' })
  // read once on open: a ring until it answers, "Couldn’t load who has access" if it fails
  useEffect(() => {
    let live = true
    void run({ documentId, op: 'read' }).then((res) => {
      if (!live) return
      setRead(res.ok ? { state: 'ready', data: res } : { state: 'failed', error: res.error })
    })
    return () => {
      live = false
    }
    // one read per open dialog; `run` is a new function each render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentId])

  const data = read.state === 'ready' ? read.data : undefined
  const { emails, lookup, loading: namesLoading } = useUserNames([data?.owner, ...(data?.viewers ?? [])])

  const [query, setQuery] = useState('')
  const [staged, setStaged] = useState<SharePerson[]>([])
  const [invalid, setInvalid] = useState<string | null>(null)
  const [pop, setPop] = useState<Pop | null>(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 3000)
    return () => clearTimeout(t)
  }, [copied])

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
  const closeList = useCallback(() => setListOpen(false), [])

  /**
   * One write, sent now. The dialog shows the change at once, then what the server says is true;
   * a refusal or a failed call puts it back and says "Something went wrong", or the server's own
   * words, as Playbook Share does (legal-repository-document.share.x.a-write-fails).
   */
  const write = async (p: Omit<RepositoryShareParams, 'documentId'>, done?: () => void) => {
    if (!data) return
    const was = data
    setRead({ state: 'ready', data: afterChange(data, { ...p, documentId }) })
    setBusy(true)
    const res = await run({ ...p, documentId })
    setBusy(false)
    if (!res.ok) {
      setRead({ state: 'ready', data: was })
      toast(res.error || 'Something went wrong')
      return
    }
    setRead({ state: 'ready', data: res })
    if (res.message) toast(res.message)
    done?.()
  }

  const viewers = data?.viewers ?? []
  // a person picked already, or already holding access, is not offered twice
  const have = new Set([...(data?.owner ? [`u:${data.owner}`] : []), ...viewers.map((id) => `u:${id}`), ...staged.map((p) => p.key)])
  const toggle = (u: PickerPerson) => {
    const key = `u:${u.id}`
    setInvalid(null)
    const id = String(u.id)
    setStaged((s) => (s.some((p) => p.key === key) ? s.filter((p) => p.key !== key) : viewers.includes(id) || id === data?.owner ? s : [...s, personOfUser(u)]))
    readyForNextName(setQuery, searchRef)
  }
  const resetCompose = () => {
    setStaged([])
    setQuery('')
    setInvalid(null)
    setListOpen(false)
  }
  const invite = () => {
    if (!data) return
    // the Repository shares with people only, so "or team" is left out of Playbook Share's words
    const ids = inviteIds(
      staged.map((p) => p.key.slice(2)),
      data,
    )
    if (!ids.length) return setInvalid('Please select at least one user')
    void write({ op: 'invite', userIds: ids }, resetCompose)
  }

  const link = appUrl(repositoryDocumentPath(documentId))
  const copy = () =>
    void navigator.clipboard?.writeText(link).then(
      () => setCopied(true),
      () => toast('Could not reach the clipboard.'),
    )

  const shown = name.trim() || 'this document'
  const title = `Share “${shown}”`
  const heading = (
    <h2 className="sh-title">
      Share <span title={shown}>“{shown}”</span>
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
      Copy Link
    </button>
  )
  const viewerBtn = (onRemove: () => void) => (
    <button
      className="sh-role"
      type="button"
      aria-haspopup="menu"
      aria-expanded={false}
      disabled={busy}
      onClick={(e) => {
        e.stopPropagation()
        setPop({ anchor: e.currentTarget, opts: VIEWER, current: 'view', onPick: () => {}, align: 'right', extra: { label: 'Remove access', run: onRemove } })
      }}
    >
      Viewer
      <span className="caret" aria-hidden="true" />
    </button>
  )
  const field = (chips: boolean) => (
    <div className="sh-add" ref={addRef}>
      <div className={chips ? 'sh-add-field sh-add-chips' : 'sh-add-field'} ref={setFieldEl} onMouseDown={() => setListOpen(true)}>
        {chips &&
          staged.map((p) => (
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
          placeholder={chips ? '' : 'Invite people'}
          aria-label="Invite people"
          role="combobox"
          aria-expanded={listOpen}
          onFocus={() => setListOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setListOpen(true)
          }}
        />
        {!chips && <span className="sh-pick-caret caret" aria-hidden="true" />}
      </div>
      {listOpen ? <PeopleList query={query} selfId={selfId} picked={have} onToggle={toggle} onClose={closeList} anchor={fieldEl} listRef={listRef} /> : null}
    </div>
  )

  const ownerRow: SharePerson | undefined = data?.owner ? { key: data.owner, name: personLabel(lookup, data.owner), email: emails.get(data.owner) } : undefined
  const rows = viewers.map((id) => ({ key: id, name: personLabel(lookup, id), email: emails.get(id) }))
  const access: RepositoryGeneralAccess = data?.generalAccess ?? 'restricted'
  const generalOpts: Record<string, { label: string; sub: string }> = {
    restricted: GENERAL.restricted,
    everyone: { ...GENERAL.everyone, label: everyoneLabel(workspace) },
  }

  return (
    <ClaviaDialog label={title} className="sh-card sh-card-pub" onClose={onClose} busy={busy}>
      {(close) =>
        staged.length ? (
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
              <div className="sh-compose">
                {field(true)}
                {/* the level reads Viewer, with no other choice (screen.repository-share-dialog.invite) */}
                <div className="sh-compose-role">
                  <span className="sh-owner">Viewer</span>
                </div>
              </div>
              {invalid ? (
                <p className="sh-invalid" role="alert">
                  {invalid}
                </p>
              ) : null}
            </div>
            <footer className="sh-foot">
              {copyBtn}
              <span className="sh-foot-end">
                <button className="btn btn-quiet" type="button" onClick={close}>
                  Cancel
                </button>
                <button className="btn btn--primary" type="button" disabled={busy} onClick={invite}>
                  Invite
                </button>
              </span>
            </footer>
            {pop && createPortal(<Dropdown pop={pop} onClose={() => setPop(null)} />, document.querySelector('.cv-app') ?? document.body)}
          </>
        ) : (
          <>
            <header className="sh-head">
              {heading}
              <div className="sh-head-act">{closeBtn(close)}</div>
            </header>
            <div className="sh-body">
              {!available ? (
                <p className="sh-pick-state">Share is not connected yet.</p>
              ) : read.state === 'loading' || namesLoading ? (
                // who has access, then their names (LB-571: never a row with a blank name)
                <RingNote label="Loading…" />
              ) : read.state === 'failed' || !data ? (
                <p className="sh-pick-state">Couldn’t load who has access</p>
              ) : (
                <>
                  {field(false)}
                  <div className="sh-sec">People with access ({peopleCount(data)})</div>
                  <div className="sh-list">
                    {[...(ownerRow ? [{ ...ownerRow, owner: true }] : []), ...rows.map((r) => ({ ...r, owner: false }))].map((p) => (
                      <div key={p.key} className="sh-row">
                        <Avatar p={p} />
                        <span className="sh-row-main">
                          <span className="sh-name">
                            {p.name}
                            {p.key === selfId ? <span className="sh-you">you</span> : null}
                          </span>
                          {p.email && p.email !== p.name ? <span className="sh-sub">{p.email}</span> : null}
                        </span>
                        {p.owner ? <span className="sh-owner">Owner</span> : viewerBtn(() => void write({ op: 'remove', userId: p.key }))}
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
                      disabled={busy}
                      onClick={(e) => {
                        e.stopPropagation()
                        setPop({
                          anchor: e.currentTarget,
                          opts: generalOpts,
                          current: access,
                          onPick: (k) => {
                            if (k !== access) void write({ op: 'access', access: k as RepositoryGeneralAccess })
                          },
                          align: 'left',
                        })
                      }}
                    >
                      <span className="sh-gen-ic" data-scope={access === 'everyone' ? 'link' : 'me'} aria-hidden="true">
                        <Ic k={access === 'everyone' ? 'people' : 'me'} />
                      </span>
                      <span className="sh-gen-main">
                        <span className="sh-gen-name">
                          {generalOpts[access].label}
                          <span className="caret" aria-hidden="true" />
                        </span>
                        <span className="sh-sub">{GENERAL[access].sub}</span>
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
            <footer className="sh-foot">{copyBtn}</footer>
            {pop && createPortal(<Dropdown pop={pop} onClose={() => setPop(null)} />, document.querySelector('.cv-app') ?? document.body)}
          </>
        )
      }
    </ClaviaDialog>
  )
}

// The two dialogs the Playbooks list's row menu opens over the list, as the prototype's do
// (playbooks.js renamePlaybook, sharePlaybook): Rename Playbook, and Share, in the Share
// Chat dialog's look.
import { useCallback, useEffect, useRef, useState } from 'react'
import { RingNote, RingWords } from '@/clavia/shared/Ring'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'

import {
  ENTITY,
  detailsUrl,
  playbookPageUrl,
  setAudienceInput,
  usePlaybook,
  usePlaybookEdit,
  useRefresh,
  useSharingConfig,
  useSignedInUser,
  personLabel,
  useUserNames,
  workspaceOffered,
  failureMessage,
  type Audience,
  type PickerPerson,
  type PlaybookRow,
} from '@/data'
import { Avatar, Dropdown, Ic, LINK_IC, PeopleList, TICK, X_IC, personOfUser, readyForNextName, type Person as SharePerson, type Pop } from '@/clavia/chat/ShareChat'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import PublishPlaybookDialog from '@/clavia/playbooks/PublishPlaybookDialog'
import { usePlaybookEditor } from '@/clavia/playbooks/usePlaybookEditor'
import { flash } from '@/clavia/playbooks/deletePlaybook'
import { rowFailureWords } from '@/clavia/playbooks/playbookListRules'

const UNTITLED = 'Untitled playbook'

/**
 * Rename Playbook: the name in one field, selected, so typing replaces it. Rename is held
 * back until the name is new and not blank; Enter keeps it, Escape or a click outside leaves
 * it as it was. Kept, the row glows and "Renamed to “name”" offers Undo.
 */
export function RenamePlaybookDialog({ row, onClose }: { row: PlaybookRow; onClose: () => void }) {
  const was = row.name || ''
  const [name, setName] = useState(was)
  const [busy, setBusy] = useState(false)
  const { edit } = usePlaybookEdit()
  const refresh = useRefresh()
  const typed = name.trim()
  const can = !!typed && typed !== was && !busy

  // through `LB | playbook.edit`, which writes the name alone and refuses anyone but the
  // owner, an archived playbook and a blank name, with its own words (shown below)
  const write = async (to: string) => {
    await edit({ playbook_key: row.playbook_key, op: 'rename', name: to })
    await refresh(ENTITY.playbook)
    flash(row.playbook_key)
  }

  const keep = async (close: () => void) => {
    if (!can) return
    setBusy(true)
    try {
      await write(typed)
      close()
      toast(`Renamed to “${typed}”`, {
        action: {
          label: 'Undo',
          onClick: () => void write(was).catch((f) => toast(rowFailureWords(f, 'The old name could not be put back.'))),
        },
      })
    } catch (failure) {
      setBusy(false)
      // a refusal's own words, else this sentence (never the browser's "Failed to fetch")
      toast(rowFailureWords(failure, "Couldn't rename this playbook. Try again."))
    }
  }

  // the name selected on opening, ready to be typed over. The ref is stable: an inline one is
  // a new function each render, so React detached and re-attached it on every key, `input`
  // went back to null in between, and each key selected the whole name again — the next key
  // then replaced it, leaving one character (LB-219)
  const input = useRef<HTMLInputElement>(null)
  const selectOnOpen = useCallback((el: HTMLInputElement | null) => {
    if (el && !input.current) requestAnimationFrame(() => (el.focus(), el.select()))
    input.current = el
  }, [])
  return (
    <ClaviaDialog label="Rename playbook" className="pb-confirm pb-rename" onClose={onClose} busy={busy}>
      {(close) => (
        <>
          <h2 className="pb-dlg-t">Rename Playbook</h2>
          <input
            ref={selectOnOpen}
            className="pb-rename-in"
            type="text"
            value={name}
            placeholder={UNTITLED}
            aria-label="Playbook name"
            spellCheck={false}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && void keep(close)}
          />
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" onClick={close}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--primary" type="button" disabled={!can} onClick={() => void keep(close)}>
              Rename
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}

/** Publish from the share modal: the playbook read in full, then its Publish dialog, as on its page. */
function PublishFromList({ playbookKey, onClose }: { playbookKey: string; onClose: () => void }) {
  const editor = usePlaybookEditor(playbookKey)
  const refresh = useRefresh()
  const failed = !!editor.error || (!editor.loading && !editor.row)
  useEffect(() => {
    if (!failed) return
    toast('This playbook could not be opened. Try again.')
    onClose()
  }, [failed, onClose])
  // the playbook is still being read before its Publish dialog can open: the ring and words (LB-571)
  if (!editor.playbook || !editor.row)
    return failed ? null : (
      <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'grid', placeItems: 'center' }}>
        <RingWords size="md" label="Opening the playbook…" />
      </div>
    )
  return (
    <PublishPlaybookDialog
      pb={editor.playbook}
      row={editor.row}
      saveNow={editor.saveNow}
      onPublished={() => {
        editor.reload()
        void refresh(ENTITY.playbook)
      }}
      onClose={onClose}
    />
  )
}

const GENERAL: Record<Audience, { label: string; sub: string }> = {
  restricted: { label: 'Restricted', sub: 'Only the people above can view it' },
  workspace: { label: 'Everyone at the workspace', sub: 'Anyone at the workspace can view it' },
}
const VIEWER = { view: { label: 'Viewer' } }

/**
 * Share, the prototype's way (artifacts.js publishDialog, opened by the list's Share): the
 * Share Chat dialog's look, for a playbook. Invite people, the people with access (the owner,
 * then each person it is shared with, who may view it), General access (Restricted, or
 * everyone at the workspace), and Copy Link. Every change is written the moment it is made,
 * to the playbook's own `audience` and `shared_with` (the app's rule, `@/data/playbookAccess`).
 * Nobody but the owner sees a draft, so on one the people added get it once it is published,
 * and the dialog says so, with Publish.
 */
export function SharePlaybookDialog({ playbookKey, onClose }: { playbookKey: string; onClose: () => void }) {
  const { playbook: row, loading } = usePlaybook(playbookKey)
  const { edit } = usePlaybookEdit()
  const refresh = useRefresh()
  const session = useSignedInUser()
  const selfId = session.userId != null ? String(session.userId) : undefined
  const workspace = session.workspace
  // LB-768: the sharing settings now live in Settings (`playbookSharing`), read live
  const sharing = useSharingConfig()

  // what is stored, shown at once after a change is sent (the row's re-read follows)
  const [mine, setMine] = useState<{ audience: Audience; people: string[] } | null>(null)
  const ownerId = row?.ownerUserId
  const audience: Audience = mine?.audience ?? (row?.audience === 'workspace' || (row?.status === 'live' && !row?.audience) ? 'workspace' : 'restricted')
  const people = mine?.people ?? (row?.shared_with ?? []).filter((id) => id && id !== ownerId)
  const { emails, lookup } = useUserNames([ownerId, ...people])

  const [query, setQuery] = useState('')
  const [staged, setStaged] = useState<SharePerson[]>([])
  const [invalid, setInvalid] = useState<string | null>(null)
  const [pop, setPop] = useState<Pop | null>(null)
  const [publishing, setPublishing] = useState(false)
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
   * One write, sent now, through `LB | playbook.edit`'s `set_audience` op
   * (obj-lb-playbook.r.every-write-checks-the-editor, LB-765). Owner only; an archived
   * playbook is refused, with its own words — shown here as other edit refusals are.
   */
  const write = async (next: { audience: Audience; people: string[] }, done?: () => void) => {
    const was = mine
    setMine(next)
    setBusy(true)
    try {
      await edit(setAudienceInput(playbookKey, next.audience, next.people))
      await refresh(ENTITY.playbook)
      done?.()
    } catch (failure) {
      setMine(was)
      toast(failureMessage(failure, 'Something went wrong'))
    } finally {
      setBusy(false)
    }
  }

  // a person picked already, or already holding access, is not offered twice
  const have = new Set([...people.map((id) => `u:${id}`), ...staged.map((p) => p.key)])
  const toggle = (u: PickerPerson) => {
    const key = `u:${u.id}`
    setInvalid(null)
    setStaged((s) => (s.some((p) => p.key === key) ? s.filter((p) => p.key !== key) : people.includes(String(u.id)) ? s : [...s, personOfUser(u)]))
    readyForNextName(setQuery, searchRef)
  }
  const resetCompose = () => {
    setStaged([])
    setQuery('')
    setInvalid(null)
    setListOpen(false)
  }
  // people are invited to a restricted playbook; one shared with the workspace is narrowed to them
  const invite = () => {
    if (!staged.length) return setInvalid('Please select at least one user or team')
    const added = staged.map((p) => p.key.slice(2))
    void write({ audience: 'restricted', people: [...people, ...added.filter((id) => !people.includes(id))] }, resetCompose)
  }

  const link = row?.unique_name ? detailsUrl(row.unique_name) : playbookPageUrl(playbookKey)
  const copy = () =>
    void navigator.clipboard?.writeText(link).then(
      () => setCopied(true),
      () => toast('Could not reach the clipboard.'),
    )

  const name = row?.name?.trim() || 'Untitled playbook'
  // while the row is read there is no name yet: say Share alone, never Untitled (LB-571)
  const naming = loading && !row
  const title = naming ? 'Share' : `Share “${name}”`
  // the name in its own span, so a long one ends in an ellipsis before the close button
  // (the prototype's `Share <span>“name”</span>`); the whole name is its tooltip
  const heading = (
    <h2 className="sh-title">
      {naming ? (
        'Share'
      ) : (
        <>
          Share <span title={name}>“{name}”</span>
        </>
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
      Copy Link
    </button>
  )
  const viewerBtn = (onRemove: () => void) => (
    <button
      className="sh-role"
      type="button"
      aria-haspopup="menu"
      aria-expanded={false}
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

  // a person the lookup gives no name reads Unknown user and stays listed, so the owner can still
  // take them off; while the names load the row shows no name (conv.deleted-link.r.a-person-with-
  // no-name-reads-unknown-user, conv.deleted-link.r.a-name-still-loading-shows-no-name)
  const ownerRow: SharePerson | undefined = ownerId
    ? { key: ownerId, name: personLabel(lookup, ownerId), email: emails.get(ownerId) }
    : undefined
  const rows = people.map((id) => ({ key: id, name: personLabel(lookup, id), email: emails.get(id) }))
  const generalOpts: Record<string, { label: string; sub: string }> = workspaceOffered(sharing)
    ? { restricted: GENERAL.restricted, workspace: { ...GENERAL.workspace, label: workspace ? `Everyone at ${workspace}` : GENERAL.workspace.label } }
    : { restricted: GENERAL.restricted }

  if (publishing) return <PublishFromList playbookKey={playbookKey} onClose={onClose} />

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
              {loading && !row ? (
                <RingNote label="Loading…" />
              ) : !row ? (
                <p className="sh-pick-state">Couldn’t load who has access</p>
              ) : (
                <>
                  {row.status !== 'live' && (
                    <div className="sh-stale">
                      <span className="sh-stale-main">
                        <span className="sh-name">Not published yet</span>
                        <span className="sh-sub">Only you can see a draft. The people here get it once it’s published.</span>
                      </span>
                      <button className="btn" type="button" onClick={() => setPublishing(true)}>
                        Publish
                      </button>
                    </div>
                  )}
                  {field(false)}
                  <div className="sh-sec">People with access ({(ownerRow ? 1 : 0) + rows.length})</div>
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
                        {p.owner ? (
                          <span className="sh-owner">Owner</span>
                        ) : (
                          viewerBtn(() => void write({ audience, people: people.filter((id) => id !== p.key) }))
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
                          opts: generalOpts,
                          current: audience,
                          onPick: (k) => {
                            if (k !== audience) void write({ audience: k as Audience, people })
                          },
                          align: 'left',
                        })
                      }}
                    >
                      <span className="sh-gen-ic" data-scope={audience === 'workspace' ? 'link' : 'me'} aria-hidden="true">
                        <Ic k={audience === 'workspace' ? 'people' : 'me'} />
                      </span>
                      <span className="sh-gen-main">
                        <span className="sh-gen-name">
                          {generalOpts[audience]?.label ?? GENERAL[audience].label}
                          <span className="caret" aria-hidden="true" />
                        </span>
                        <span className="sh-sub">{GENERAL[audience].sub}</span>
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

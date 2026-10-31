// Publish Playbook, the enterprise chat's way (its "Publish Playbook" dialog): one step gives
// a playbook its link, chooses who can see it, and puts it live.
//
//   * Playbook URL — the link name, offered as the title plus the end of the key, editable
//     until the first publish and locked after it; checked against every other playbook as
//     it is typed ("Checking availability…", "This URL is available", "This URL is already
//     taken. Try another slug"). Copy link waits for the first publish.
//   * Visible to — opens "Who can view this?": everyone at the workspace (the default), or
//     Restricted, only the owner and the people they add, found by name. Everyone added
//     gets the one role there is: they can view it and clone it.
//   * Publish, and once it is out, Publish Changes — live only when the playbook or its
//     audience changed since. Then "Published" says who can see it now.
//
// Publishing in Legal Brain also does what it always did: the publish automation snapshots
// the clauses as a new version and every new review uses it. A change of audience alone
// takes no new version.
//
// The audience is the app's own rule (see `@/data/playbookAccess`): the platform's role
// lets every user of the app read every row, so the screens are what hide a playbook.
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'

import {
  cleanLinkName,
  copyPlaybookLink,
  defaultLinkName,
  failureMessage,
  failureResult,
  isLinkName,
  toPayload,
  useArchivePlaybook,
  usePlaybook,
  usePlaybookByUniqueName,
  usePublishPlaybook,
  useSignedInUser,
  useUpdatePlaybook,
  useUserNames,
  useUserSearch,
  type Audience,
  type PlaybookRow,
  type PublishResult,
} from '@/data'
import type { Playbook } from '@/clavia/data/playbooks'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import { Face } from '@/clavia/shared/Face'
import { hasUnpublishedChanges } from '@/clavia/playbooks/playbookModel'

const LINK_IC = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7L11.4 6.4" />
    <path d="M14 10.5a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1.4-1.4" />
  </svg>
)
const ORG_IC = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 20h18M5 20V5.2a1.2 1.2 0 0 1 1.2-1.2h7.6A1.2 1.2 0 0 1 15 5.2V20" />
    <path d="M15 20v-9h3.8A1.2 1.2 0 0 1 20 12.2V20" />
    <path d="M8 8h4M8 12h4M8 16h4" />
  </svg>
)
const LOCK_IC = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 10V7a4 4 0 0 0-8 0v3" />
    <rect x="5" y="10" width="14" height="10" rx="2.4" />
  </svg>
)
const BACK_IC = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 3.5 5.5 8l4.5 4.5" />
  </svg>
)
const X_SM = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)

/** The words for an audience, as the dialog and the Published panel say them. */
export function audienceWords(audience: Audience, workspace: string, others: number) {
  if (audience === 'workspace')
    return { label: `Everyone at ${workspace}`, sub: 'Anyone signed in to your workspace', published: `Everyone at ${workspace} can view this playbook.` }
  return {
    label: 'Restricted',
    sub: 'Only you and the people you choose',
    published:
      others === 0
        ? 'Only you can view this playbook. Everything else stays private.'
        : `You and ${others} ${others === 1 ? 'person' : 'people'} you chose can view this playbook.`,
  }
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x))

type Screen = 'main' | 'audience' | 'done'

export default function PublishPlaybookDialog({
  pb,
  row,
  flush,
  onPublished,
  onClose,
}: {
  pb: Playbook
  row: PlaybookRow
  flush: () => Promise<void>
  onPublished: () => void
  onClose: () => void
}) {
  const me = useSignedInUser()
  const workspace = me.workspace || 'your workspace'
  const { publish } = usePublishPlaybook()
  const { archive } = useArchivePlaybook()
  const updatePlaybook = useUpdatePlaybook()

  const live = pb.status === 'live'
  // what is stored: a playbook published before anyone could choose reads as the workspace
  const storedAudience: Audience | undefined = row.audience ?? (live ? 'workspace' : undefined)
  const storedPeople = useMemo(() => (row.shared_with ?? []).filter((id) => id && id !== row.ownerUserId), [row.shared_with, row.ownerUserId])
  // Locked by the link the playbook had when the dialog opened. Only a publish from this dialog
  // gives it one, and a refused publish takes it back, so the row's passing state is not read.
  const [locked] = useState(() => !!row.unique_name)

  const [screen, setScreen] = useState<Screen>('main')
  const [audience, setAudience] = useState<Audience>(storedAudience ?? 'workspace')
  const [people, setPeople] = useState<string[]>(storedPeople)
  const [link, setLink] = useState(row.unique_name ?? defaultLinkName(pb.name, pb.id))
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<{ message: string; clauses: string[] } | null>(null)
  // names of the people picked from the search, until the lookup by id has them
  const [picked, setPicked] = useState<Record<string, string>>({})

  // the link name, checked once typing stops
  const [checking, setChecking] = useState(link)
  useEffect(() => {
    const t = setTimeout(() => setChecking(link), 350)
    return () => clearTimeout(t)
  }, [link])
  const { playbook: holder, loading: lookingUp, reread: rereadHolders } = usePlaybookByUniqueName(locked ? undefined : checking)
  const { reread } = usePlaybook(pb.id)
  // a name another playbook took between the check and the write
  const [lost, setLost] = useState<string | null>(null)
  const pending = !locked && (checking !== link || lookingUp)
  const valid = locked || isLinkName(link)
  const taken = !locked && !pending && ((!!holder && holder.playbook_key !== pb.id) || lost === link)
  const linkState = locked
    ? null
    : !link
      ? { tone: 'quiet', text: 'Enter a name for the link' }
      : !valid
        ? { tone: 'bad', text: 'Use 3 to 40 letters, numbers and dashes.' }
        : pending
          ? { tone: 'quiet', text: 'Checking availability…' }
          : taken
            ? { tone: 'bad', text: 'This URL is already taken. Try another slug' }
            : { tone: 'good', text: 'This URL is available' }

  const contentChanged = !live || hasUnpublishedChanges(pb)
  const audienceChanged =
    !live || audience !== storedAudience || (audience === 'restricted' && !sameSet(people, storedPeople)) || !locked
  const canPublish = !busy && valid && !pending && !taken && (contentChanged || audienceChanged)

  // the names of the people on the list, and of the owner
  const { names } = useUserNames([row.ownerUserId, ...people])
  const { users: found, searching } = useUserSearch(query, screen === 'audience' && audience === 'restricted')
  const suggestions = found.filter((u) => u.id !== row.ownerUserId && !people.includes(u.id)).slice(0, 6)

  const words = audienceWords(audience, workspace, people.length)

  const copyLink = (name: string | undefined) => name && void copyPlaybookLink(name, toast)

  const run = async () => {
    if (!canPublish) return
    setBusy(true)
    setProblem(null)
    // what the row held before this publish, written back if the publish does not happen
    let before: PlaybookRow | null = null
    try {
      // the automation snapshots the stored clause rows, so the draft is written first
      await flush()
      if (audienceChanged) {
        // The update REPLACES the properties map, so it starts from the row as stored now —
        // after the save just above, which stamped it — not the one this dialog opened with.
        before = (await reread()) ?? row
        await updatePlaybook(before.id, {
          ...toPayload(before),
          audience,
          shared_with: audience === 'restricted' ? people : [],
          unique_name: before.unique_name ?? link,
        })
        // Nothing on the store keeps a link name to one playbook, so it is checked again now
        // that it is written: if another playbook holds it too, this one lets it go.
        if (!before.unique_name) {
          const holders = await rereadHolders()
          if (holders.some((h) => h.playbook_key !== pb.id)) {
            setLost(link)
            throw new Error('This URL is already taken. Try another slug')
          }
        }
      }
      if (contentChanged) {
        const result = await publish({ playbookKey: pb.id })
        if (result.version_number != null) toast(`v${result.version_number} is published. Every new review uses it.`)
      }
      onPublished()
      setScreen('done')
    } catch (failure) {
      // A publish that did not happen keeps no link and no audience: a link name written for
      // it would lock the field and hold the name for a playbook that never went out.
      if (before) {
        try {
          await updatePlaybook(before.id, toPayload(before))
        } catch {
          // the problem below is still the one to show
        }
      }
      // a refusal carries the clauses it refused, not just a sentence
      const problems = failureResult<PublishResult>(failure)?.problems ?? []
      setProblem({
        message: failureMessage(failure, 'This playbook could not be published.'),
        clauses: problems.map((p) => p.clause_key),
      })
      onPublished()
    } finally {
      setBusy(false)
    }
  }

  const takeOut = async (close: () => void) => {
    try {
      await archive({ playbookKey: pb.id, action: 'archive' })
      onPublished()
      close()
      toast('Archived. Reviews no longer use this playbook.')
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be archived.'))
    }
  }

  return (
    <ClaviaDialog label="Publish Playbook" className="sh-card sh-card-pub pbp" onClose={onClose}>
      {(close) => {
        if (screen === 'done') {
          return (
            <>
              <header className="sh-head">
                <h2 className="sh-title">Published</h2>
                <div className="sh-head-act">
                  <CloseX onClick={close} />
                </div>
              </header>
              <div className="sh-body">
                <p className="pbp-done">{words.published}</p>
                <div className="pbp-url is-locked">
                  <span className="pbp-url-pre">{location.host}/playbooks/</span>
                  <span className="pbp-url-name">{row.unique_name ?? link}</span>
                  <span className="pbp-url-pre">/details</span>
                </div>
              </div>
              <footer className="sh-foot">
                <button className="btn sh-copy" type="button" onClick={() => copyLink(row.unique_name ?? link)}>
                  {LINK_IC}
                  Copy link
                </button>
                <span className="sh-foot-end">
                  <button className="btn btn--primary" type="button" onClick={close}>
                    Done
                  </button>
                </span>
              </footer>
            </>
          )
        }

        if (screen === 'audience') {
          return (
            <>
              <header className="sh-head">
                <button className="pb-icon-btn sh-back" type="button" aria-label="Back" onClick={() => setScreen('main')}>
                  {BACK_IC}
                </button>
                <h2 className="sh-title">Who can view this?</h2>
                <div className="sh-head-act">
                  <CloseX onClick={close} />
                </div>
              </header>
              <div className="sh-body">
                <div className="pbp-choices" role="radiogroup" aria-label="Who can view this?">
                  {(['workspace', 'restricted'] as Audience[]).map((a) => {
                    const w = audienceWords(a, workspace, people.length)
                    return (
                      <button key={a} className="pbp-choice" type="button" role="radio" aria-checked={audience === a} onClick={() => setAudience(a)}>
                        <span className="pbp-radio" aria-hidden="true" />
                        <span className="sh-gen-ic" data-scope={a === 'workspace' ? 'org' : 'me'} aria-hidden="true">
                          {a === 'workspace' ? ORG_IC : LOCK_IC}
                        </span>
                        <span className="sh-gen-main">
                          <span className="sh-gen-name">{w.label}</span>
                          <span className="sh-sub">{w.sub}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
                {audience === 'restricted' && (
                  <>
                    <div className="sh-sec">Add people</div>
                    <div className="sh-add">
                      <div className="sh-add-field">
                        <input
                          className="sh-search"
                          type="search"
                          value={query}
                          autoFocus
                          placeholder="Search people by name"
                          aria-label="Add people"
                          onChange={(e) => setQuery(e.target.value)}
                        />
                      </div>
                      {query.trim() && (
                        <div className="sh-suggest" role="listbox" aria-label="People">
                          {suggestions.length === 0 ? (
                            <p className="sh-sub pbp-none">{searching ? 'Searching…' : 'Nobody by that name.'}</p>
                          ) : (
                            suggestions.map((u) => (
                              <button
                                key={u.id}
                                className="sh-sugg"
                                type="button"
                                role="option"
                                aria-selected={false}
                                onClick={() => {
                                  setPeople((p) => [...p, u.id])
                                  setPicked((m) => ({ ...m, [u.id]: u.name }))
                                  setQuery('')
                                }}
                              >
                                <Face name={u.name} className="sh-av" />
                                <span className="sh-sugg-main">
                                  <span className="sh-name">{u.name}</span>
                                  {u.email ? <span className="sh-sub">{u.email}</span> : null}
                                </span>
                              </button>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                    <div className="sh-sec">Who has access</div>
                    <div className="sh-list">
                      <div className="sh-row">
                        <Face name={names.get(row.ownerUserId ?? '') ?? me.name ?? 'You'} className="sh-av" />
                        <span className="sh-row-main">
                          <span className="sh-name">
                            {names.get(row.ownerUserId ?? '') ?? me.name ?? 'You'}
                            <span className="sh-you">you</span>
                          </span>
                        </span>
                        <span className="sh-owner">Owner</span>
                      </div>
                      {people.map((id) => {
                        const name = names.get(id) ?? picked[id] ?? 'Unknown user'
                        return (
                          <div key={id} className="sh-row">
                            <Face name={name} className="sh-av" />
                            <span className="sh-row-main">
                              <span className="sh-name">{name}</span>
                            </span>
                            <button className="pb-icon-btn" type="button" aria-label={`Remove ${name}`} title="Remove access" onClick={() => setPeople((p) => p.filter((x) => x !== id))}>
                              {X_SM}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>
              <footer className="sh-foot">
                <span className="sh-foot-end">
                  <button className="btn btn--primary" type="button" onClick={() => setScreen('main')}>
                    Done
                  </button>
                </span>
              </footer>
            </>
          )
        }

        return (
          <>
            <header className="sh-head">
              <h2 className="sh-title">Publish Playbook</h2>
              <div className="sh-head-act">
                <CloseX onClick={close} />
              </div>
            </header>
            <div className="sh-body">
              <div className="sh-sec">Playbook URL</div>
              <label className={`pbp-url${locked ? ' is-locked' : ''}`}>
                <span className="pbp-url-pre">{location.host}/playbooks/</span>
                {locked ? (
                  <span className="pbp-url-name">{row.unique_name}</span>
                ) : (
                  <input
                    className="pbp-url-in"
                    value={link}
                    aria-label="Link name"
                    spellCheck={false}
                    maxLength={40}
                    onChange={(e) => setLink(cleanLinkName(e.target.value))}
                  />
                )}
                <span className="pbp-url-pre">/details</span>
              </label>
              {linkState && (
                <p className="pbp-url-state" data-tone={linkState.tone} aria-live="polite">
                  {linkState.text}
                </p>
              )}
              {!locked && <p className="sh-sub pbp-url-note">The link will be available once the playbook is published. Its name cannot be changed after that.</p>}

              <div className="sh-sec">Visible to</div>
              <button className="sh-gen pbp-aud" type="button" onClick={() => setScreen('audience')}>
                <span className="sh-gen-ic" data-scope={audience === 'workspace' ? 'org' : 'me'} aria-hidden="true">
                  {audience === 'workspace' ? ORG_IC : LOCK_IC}
                </span>
                <span className="sh-gen-main">
                  <span className="sh-gen-name">
                    {words.label}
                    <span className="caret" aria-hidden="true" />
                  </span>
                  <span className="sh-sub">
                    {audience === 'restricted' && people.length > 0
                      ? `You and ${people.length} ${people.length === 1 ? 'person' : 'people'}`
                      : words.sub}
                  </span>
                </span>
              </button>

              <p className="sh-sub pbp-what">
                {contentChanged
                  ? 'Publishing snapshots the playbook as it reads now, and every new review checks contracts against it. Earlier versions stay in the history.'
                  : 'Nothing in the playbook has changed since it was published. A change of who can see it takes no new version.'}
              </p>
              {problem && (
                <div className="pbp-problem" role="alert">
                  <strong>{problem.message}</strong>
                  {problem.clauses.length > 0 && <> Finish {problem.clauses.length === 1 ? 'this clause' : `these ${problem.clauses.length} clauses`}: {problem.clauses.join(', ')}.</>}
                </div>
              )}
            </div>
            <footer className="sh-foot">
              <button
                className="btn sh-copy"
                type="button"
                disabled={!locked}
                title={locked ? 'Copy link' : 'The link will be available once the playbook is published'}
                onClick={() => copyLink(row.unique_name)}
              >
                {LINK_IC}
                Copy link
              </button>
              <span className="sh-foot-end">
                {live && (
                  <button className="btn btn-quiet" type="button" onClick={() => void takeOut(close)}>
                    Archive
                  </button>
                )}
                <button className="btn btn-quiet" type="button" onClick={close}>
                  Cancel
                </button>
                <button className="btn btn--primary" type="button" disabled={!canPublish} onClick={() => void run()}>
                  {busy ? 'Publishing…' : live ? 'Publish Changes' : 'Publish'}
                </button>
              </span>
            </footer>
          </>
        )
      }}
    </ClaviaDialog>
  )
}

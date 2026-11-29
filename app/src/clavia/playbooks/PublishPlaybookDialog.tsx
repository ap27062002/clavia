// Publish Playbook, the enterprise chat's way: its Publish dialog for a playbook, view for
// view (PublishArtifactModal there). One step gives a playbook its link, chooses who can see
// it, and puts it live.
//
//   * Playbook URL — [tile][/playbooks/][name][/details][copy]. The name is editable until the first
//     publish and fixed after it. The name offered counts as free; once edited it is checked
//     against every other playbook ("Checking availability…", "This URL is available", "This
//     URL is already taken. Try another slug"). The row shows the path the link opens,
//     /details included: /playbooks/<name> alone is read as a playbook key and opens nothing.
//     Copy waits for the first publish.
//   * Visible to — opens "Who can view this?": Restricted, only the owner and the people they
//     add, or everyone at the workspace (the app's default, sharingConfig.ts, unless it
//     already has an audience).
//   * One action: Publish, then Done right after it (with the Published banner on top),
//     then, on a later open, Publish Changes, held back until the playbook or who can view
//     it changed. Changing who can view it after a publish drops the Done again.
//
// Publishing in Legal Brain also does what it always did: the publish automation snapshots
// the clauses as a new version and every new review uses it. A change of audience alone
// takes no new version.
//
// The audience is the app's own rule (see `@/data/playbookAccess`): the platform's role
// lets every user of the app read every row, so the screens are what hide a playbook.
import { useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import Ring, { RingNote } from '@/clavia/shared/Ring'
import { toast } from 'sonner'

import {
  LINK_PATH_AFTER,
  LINK_PATH_BEFORE,
  LINK_STATUS_WORDS,
  linkHost,
  CLIPBOARD_FAILED,
  audienceChanged,
  copyPlaybookLink,
  defaultAudience,
  defaultLinkName,
  failureMessage,
  failureResult,
  isOwner,
  linkCandidate,
  linkNameWrites,
  linkStatusOf,
  normalizeLinkInput,
  publishGate,
  publishedWords,
  samePeople,
  setAudienceInput,
  setLinkNameInput,
  usePlaybookByUniqueName,
  usePlaybookEdit,
  usePublishPlaybook,
  workspaceOffered,
  useSharingConfig,
  useSignedInUser,
  personLabel,
  useUserNames,
  useUserSearch,
  type Audience,
  type LinkStatus,
  type PlatformUser,
  type PlaybookRow,
  type PublishResult,
} from '@/data'
import type { Playbook } from '@/clavia/data/playbooks'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Tip } from '@/clavia/shared/Tip'
import ClaviaDialog, { DialogEscapeOwner } from '@/clavia/shared/ClaviaDialog'
import { Face } from '@/clavia/shared/Face'
import { hasUnpublishedChanges, refusedClauseNames, refusalWords } from '@/clavia/playbooks/playbookModel'

const TITLE = 'Publish Playbook'
const WHO_CAN_VIEW = 'Who can view this?'
const LINK_AFTER_PUBLISH = 'The link will be available once the playbook is published'
const COPIED_FOR_MS = 3000
const NAME_SETTLES_MS = 400
const SEARCH_SETTLES_MS = 300
/** chips shown in the people field while it is not focused; the rest read "+N" */
const CHIPS_AT_REST = 3
/** faces on the Visible to row; the rest read "+N" */
const FACES_ON_ROW = 2

const SCOPES: Record<Audience, { title: (workspace: string) => string; sub: string }> = {
  workspace: { title: (workspace) => `Everyone at ${workspace}`, sub: 'Anyone signed in to your workspace' },
  restricted: { title: () => 'Restricted', sub: 'Only you and the people you choose' },
}
/** Restricted first, then "Everyone at …" when the app's settings offer it (a workspace
 *  group is set), as the enterprise chat's ArtifactsHelper.isScopeAvailable has it */
const SCOPE_ORDER: Audience[] = ['restricted', 'workspace']
/** `offered` is `workspaceOffered(useSharingConfig())`, read live from Settings (LB-768) */
const scopesOffered = (offered: boolean) => SCOPE_ORDER.filter((scope) => scope !== 'workspace' || offered)

const svg = (d: ReactNode, viewBox = '0 0 24 24', width = 1.7) => (
  <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)
const CUBE_IC = svg(
  <>
    <path d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2z" />
    <path d="M4.2 7.3 12 11.6l7.8-4.3M12 11.6v9.5" />
  </>,
)
const ORG_IC = svg(
  <>
    <path d="M3 20h18M5 20V5.2a1.2 1.2 0 0 1 1.2-1.2h7.6A1.2 1.2 0 0 1 15 5.2V20" />
    <path d="M15 20v-9h3.8A1.2 1.2 0 0 1 20 12.2V20" />
    <path d="M8 8h4M8 12h4M8 16h4" />
  </>,
  '0 0 24 24',
  1.6,
)
const LOCK_IC = svg(
  <>
    <path d="M16 10V7a4 4 0 0 0-8 0v3" />
    <rect x="5" y="10" width="14" height="10" rx="2.4" />
  </>,
  '0 0 24 24',
  1.6,
)
const COPY_IC = svg(
  <>
    <rect x="8" y="8" width="12" height="12" rx="2.2" />
    <path d="M16 8V6.2A2.2 2.2 0 0 0 13.8 4H6.2A2.2 2.2 0 0 0 4 6.2v7.6A2.2 2.2 0 0 0 6.2 16H8" />
  </>,
)
const CHECK_IC = svg(<path d="M5 12.5 9.5 17 19 7.5" />, '0 0 24 24', 2)
const ALERT_IC = svg(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4.5M12 16h.01" />
  </>,
  '0 0 24 24',
  2,
)
const BACK_IC = svg(<path d="M10 3.5 5.5 8l4.5 4.5" />, '0 0 16 16', 1.6)
const NEXT_IC = svg(<path d="M6 3.5 10.5 8 6 12.5" />, '0 0 16 16', 1.6)
const X_IC = svg(<path d="M4 4l8 8M12 4l-8 8" />, '0 0 16 16', 1.5)
const X_SM = svg(<path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />, '0 0 16 16', 1.6)
const TRASH_IC = svg(
  <>
    <path d="M4 7h16M10 11v6M14 11v6" />
    <path d="M6 7l1 12a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </>,
)
const DONE_IC = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path d="M7.5 12.3 10.6 15.4 16.5 9.3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

type View = 'main' | 'whoCanView' | 'restricted'

export default function PublishPlaybookDialog({
  pb,
  row,
  saveNow,
  onPublished,
  onClose,
}: {
  pb: Playbook
  row: PlaybookRow
  /** writes the draft now; the failure's words, or null when it saved */
  saveNow: () => Promise<string | null>
  onPublished: () => void
  onClose: () => void
}) {
  const me = useSignedInUser()
  // blank when it has no name, as the enterprise chat's orgName is: "Everyone at "
  const workspace = me.workspace ?? ''
  // who the audience is, and the link name, stay the OWNER's alone
  // (q.obj-lb-playbook-who-sets-the-audience, open): a Legal Admin who is not the owner may
  // open this dialog (`mayPublishPlaybook`) and publish, but the URL and "Visible to" sections
  // below show the stored values read only, never editable, for them
  const viewerIsOwner = isOwner(row, me.userId)
  const { publish } = usePublishPlaybook()
  const { edit } = usePlaybookEdit()
  // LB-768: the app's sharing settings, read live from Settings (`playbookSharing`) instead
  // of the fixed copy in sharingConfig.ts, so the same switch governs the agent's tools too
  const sharing = useSharingConfig()
  const workspaceAllowed = workspaceOffered(sharing)

  const live = pb.status === 'live'
  // what is stored: a playbook published before anyone could choose reads as the workspace
  const storedAudience: Audience | undefined = row.audience ?? (live ? 'workspace' : undefined)
  const storedPeople = useMemo(() => (row.shared_with ?? []).filter((id) => id && id !== row.ownerUserId), [row.shared_with, row.ownerUserId])
  // The link the playbook had when the dialog opened. Only a publish from this dialog gives
  // it one (`publishedLink`), and a refused publish takes it back, so the row's passing state
  // is not read.
  const [openedLink] = useState(() => row.unique_name || undefined)
  const [publishedLink, setPublishedLink] = useState<string>()
  const link = openedLink ?? publishedLink
  const linkSet = !!link
  // a publish from this dialog by someone who may not name the link (not the owner) puts it live with none
  const [publishedNoLink, setPublishedNoLink] = useState(false)
  const published = live || !!publishedLink || publishedNoLink
  // a publish that landed in THIS dialog: the Published banner and Done, until the audience is edited
  const [justPublished, setJustPublished] = useState(false)

  const defaultName = defaultLinkName(pb.name, pb.id)
  const [view, setView] = useState<View>('main')
  const [name, setName] = useState(() => link ?? defaultName)
  // the line under the field: shown after an edit, hidden on leaving the main view
  const [showStatus, setShowStatus] = useState(false)
  // the name offered counts as free until it is edited (the enterprise chat's isUniqueNameDirty);
  // one edit is enough, even back to the offered name
  const [nameEdited, setNameEdited] = useState(false)
  // a first publish starts on the app's default audience (LB-768: Settings' `playbookSharing`)
  const [audience, setAudience] = useState<Audience>(storedAudience ?? defaultAudience(sharing))
  const [people, setPeople] = useState<string[]>(storedPeople)
  // who could see it as last published, which Publish Changes compares the draft against
  const [baseline, setBaseline] = useState(() => ({ audience: storedAudience, people: storedPeople }))
  const [busy, setBusy] = useState(false)
  // the clauses a refused publish named, which the enterprise chat has no check for
  const [problem, setProblem] = useState<string[] | null>(null)
  // a refusal that names no clause (no clauses at all, over 500, the playbook gone): its own words,
  // kept in the dialog (obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes)
  const [refusal, setRefusal] = useState<string | null>(null)

  // the link name, checked once typing stops
  const [settled, setSettled] = useState(name)
  useEffect(() => {
    const t = setTimeout(() => setSettled(name), NAME_SETTLES_MS)
    return () => clearTimeout(t)
  }, [name])
  const settledName = linkCandidate(settled)
  // the link name is the owner's alone (LB-1356): a viewer who is not the owner never sends one,
  // so for them the name is neither looked up nor gates Publish
  const namesLink = viewerIsOwner && !linkSet
  const { playbook: holder, loading: lookingUp } = usePlaybookByUniqueName(namesLink ? settledName || undefined : undefined)
  // the offered name is still looked up, so Publish can be held back on it, but its answer
  // is not shown or waited on until the name is edited. The publish itself refuses a name
  // another playbook holds before it writes a version (LB-1299), so a race between this check
  // and the write is the automation's refusal to catch, not a client-side recheck.
  const checked = nameEdited && !!settledName
  const status: LinkStatus = linkStatusOf({
    name,
    settled: nameEdited ? settled : name,
    checking: checked && lookingUp,
    available: !nameEdited ? true : !checked || lookingUp ? undefined : !holder || holder.playbook_key === pb.id,
  })

  const contentChanged = !published || hasUnpublishedChanges(pb)
  const audienceDirty = audienceChanged({ audience, people }, baseline)
  const gate = publishGate({ linkSet: !namesLink, linkStatus: status, contentChanged, audienceChanged: audienceDirty })
  const canPublish = gate.canPublish && !busy
  // the URL's status, as the line under the field shows it
  const lineStatus = namesLink && !busy && showStatus ? status : undefined
  // why Publish is held back, in its tooltip — unless the line under the URL already says it
  // ("Checking availability…" twice was redundant, Slack 20 Nov)
  const holdReason = gate.reason && !(lineStatus && gate.reason === LINK_STATUS_WORDS[lineStatus]) ? gate.reason : undefined

  /** The name as it is published: no dash at the end, and the offered name back when it was erased. */
  const commitName = (raw: string) => {
    const committed = linkCandidate(raw) || defaultName
    if (committed !== raw) {
      setName(committed)
      setShowStatus(true)
    }
    return committed
  }

  const run = async () => {
    if (!canPublish) return
    setBusy(true)
    setProblem(null)
    setRefusal(null)
    const name_ = link ?? (viewerIsOwner ? commitName(name) : name)
    // whether the publish itself went through: until it does nothing was written, so a refusal
    // reads nothing again — a re-read of a playbook deleted elsewhere unmounts this dialog and
    // takes its message with it (LB-1279)
    let landed = false
    try {
      // the automation snapshots the stored clause rows, so the draft is written first
      const unsaved = await saveNow()
      if (unsaved) throw new Error(unsaved)
      // The link name is the owner's alone, Legal Admin included (LB-1356): a viewer who is not
      // the owner publishes with none. An owner's first publish carries it inside the publish
      // call, which claims it before any version is written, so a taken name refuses the whole
      // publish and the playbook stays a draft (LB-1299) — a playbook that never goes live never
      // claims a link name. Only when nothing is published (a live playbook with no link yet)
      // does `set_link_name` on `LB | playbook.edit` send it on its own, after.
      const linkWrites = linkNameWrites({ viewerIsOwner, linkSet, contentChanged, name: name_ })
      if (contentChanged) await publish({ playbookKey: pb.id, linkName: linkWrites.withPublish })
      landed = true
      if (linkWrites.separately) await edit(setLinkNameInput(pb.id, linkWrites.separately))
      // `set_audience` goes through `LB | playbook.edit` (obj-lb-playbook.r.every-write-checks-the-editor,
      // LB-765) once the publish has landed, and only when it changed.
      // who can view is the owner's alone (q.obj-lb-playbook-who-sets-the-audience, open): a
      // Legal Admin publishing someone else's playbook never sends it — on a first publish the
      // empty stored audience reads as changed, and the automation refuses the Admin (QA, 18 Nov);
      // left empty, a published row reads as the workspace (obj-lb-playbook.f.audience)
      if (audienceDirty && viewerIsOwner) await edit(setAudienceInput(pb.id, audience, people))
      setBaseline({ audience, people: audience === 'restricted' ? people : [] })
      const claimed = linkWrites.withPublish ?? linkWrites.separately
      if (claimed) setPublishedLink(claimed)
      else if (!linkSet) setPublishedNoLink(true)
      // success stays on this view: the banner is the feedback
      setJustPublished(true)
      onPublished()
    } catch (failure) {
      // said the enterprise chat's way (onMutationError): a toast with the failure's own words,
      // the dialog kept open on the playbook, and its input (the name typed, the audience
      // picked) untouched, as other `LB | playbook.edit` refusals leave their dialog
      toast.error(failureMessage(failure, 'Something went wrong. Please try again'))
      // a refusal carries the clauses it refused, not just a sentence: they stay listed here;
      // one that names none keeps its own sentence here instead (LB-1297, LB-1298, LB-1279)
      const problems = failureResult<PublishResult>(failure)?.problems ?? []
      setProblem(problems.length > 0 ? refusedClauseNames(problems) : null)
      setRefusal(problems.length > 0 ? null : refusalWords(failureMessage(failure, 'Something went wrong. Please try again')))
      if (landed) onPublished()
    } finally {
      setBusy(false)
    }
  }

  // an audience edit after a publish drops the Done, or Done would close without saving it
  const selectWorkspace = () => {
    if (audience !== 'workspace') setJustPublished(false)
    setAudience('workspace')
  }
  const confirmRestricted = (ids: string[]) => {
    if (!(audience === 'restricted' && samePeople(ids, people))) setJustPublished(false)
    setAudience('restricted')
    setPeople(ids)
    setView('main')
  }

  return (
    <ClaviaDialog
      label={TITLE}
      className="sh-card sh-card-pub pbp"
      onClose={onClose}
      busy={busy}
      // Escape closes the whole dialog from any panel, as the enterprise chat's Modal does;
      // `busy` holds it while a publish runs
    >
      {(close) => {
        if (view === 'whoCanView') {
          return (
            <>
              <PanelHeader onBack={() => setView('main')} onClose={close} autoFocusBack />
              <div className="sh-body pbp-body pbp-body--panel">
                <div className="pbp-scopes" role="group" aria-label={WHO_CAN_VIEW}>
                  {scopesOffered(workspaceAllowed).map((scope) => (
                    <button
                      key={scope}
                      className="pbp-box pbp-scope"
                      type="button"
                      aria-pressed={audience === scope}
                      onClick={scope === 'restricted' ? () => setView('restricted') : selectWorkspace}
                    >
                      <ScopeIcon scope={scope} />
                      <ScopeWords scope={scope} workspace={workspace} />
                      {scope === 'restricted' ? (
                        <span className="pbp-next">{NEXT_IC}</span>
                      ) : (
                        <span className="pbp-radio" data-on={audience === scope} aria-hidden="true" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              <DoneFooter onDone={() => setView('main')} />
            </>
          )
        }

        if (view === 'restricted') {
          return (
            <RestrictedPanel
              ownerId={row.ownerUserId ?? me.userId}
              viewerIsOwner={viewerIsOwner}
              meName={me.name}
              meEmail={me.email}
              selected={people}
              onBack={() => setView('whoCanView')}
              onClose={close}
              onConfirm={confirmRestricted}
            />
          )
        }

        return (
          <>
            <header className="sh-head pbp-head">
              <h2 className="sh-title">{TITLE}</h2>
              <div className="sh-head-act">
                <IconButton label="Close" locked={busy} onClick={close}>
                  {X_IC}
                </IconButton>
              </div>
            </header>
            <div className={`sh-body pbp-body${published ? ' is-published' : ''}`}>
              {problem && (
                <p className="pbp-notice" role="alert">
                  Finish {problem.length === 1 ? 'this clause' : `these ${problem.length} clauses`}: {problem.join(', ')}.
                </p>
              )}
              {refusal && (
                <p className="pbp-notice" role="alert">
                  {refusal}
                </p>
              )}
              {justPublished && <PublishedBanner words={publishedWords(audience, people.length)} />}
              <section className="pbp-sec">
                <div className="pbp-label" id="pbp-url-label">
                  Playbook URL
                </div>
                <UrlField
                  name={link ?? name}
                  // the link name stays the owner's alone (q.obj-lb-playbook-who-sets-the-audience,
                  // open): a Legal Admin publishing someone else's playbook sees it, read only
                  readOnly={linkSet || busy || !viewerIsOwner}
                  copyName={linkSet ? link : undefined}
                  status={lineStatus}
                  onChange={(typed) => {
                    setName(normalizeLinkInput(typed))
                    setNameEdited(true)
                    setShowStatus(true)
                  }}
                  onCommit={() => commitName(name)}
                />
              </section>
              <section className="pbp-sec">
                <div className="pbp-label">Visible to</div>
                <VisibleToRow
                  audience={audience}
                  people={people}
                  workspace={workspace}
                  // who can view stays the owner's alone too: a Legal Admin sees it, read only
                  readOnly={busy || !viewerIsOwner}
                  onOpen={() => {
                    setView('whoCanView')
                    setShowStatus(false)
                  }}
                />
              </section>
            </div>
            <footer className={`sh-foot pbp-foot${published ? ' is-published' : ''}`}>
              <span className="sh-foot-end">
                {justPublished ? (
                  <button className="btn btn--primary" type="button" onClick={close}>
                    Done
                  </button>
                ) : (
                  // the reason it is held back, in a tooltip (the enterprise chat's
                  // publishUnavailableReason); a running publish has none
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        className="btn btn--primary"
                        type="button"
                        aria-disabled={!canPublish || undefined}
                        onClick={canPublish ? () => void run() : undefined}
                      >
                        {busy && <Ring />}
                        {busy ? 'Publishing…' : published ? 'Publish Changes' : 'Publish'}
                      </button>
                    </TooltipTrigger>
                    {!busy && holdReason && <TooltipContent className="z-[200]">{holdReason}</TooltipContent>}
                  </Tooltip>
                )}
              </span>
            </footer>
          </>
        )
      }}
    </ClaviaDialog>
  )
}

/** An icon button that stays focusable while locked, so its tooltip can still be read. */
function IconButton({ label, title, locked = false, onClick, children }: { label: string; title?: string; locked?: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      className="pb-icon-btn pbp-icon-btn"
      type="button"
      aria-label={label}
      aria-disabled={locked || undefined}
      title={title ?? label}
      onClick={locked ? undefined : onClick}
    >
      {children}
    </button>
  )
}

/** Back steps one panel toward the main view; X closes the whole dialog. */
function PanelHeader({ onBack, onClose, autoFocusBack = false }: { onBack: () => void; onClose: () => void; autoFocusBack?: boolean }) {
  const back = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (autoFocusBack) back.current?.focus()
  }, [autoFocusBack])
  return (
    <header className="sh-head pbp-head pbp-head--panel">
      <button ref={back} className="pb-icon-btn pbp-back" type="button" aria-label="Back" title="Back" onClick={onBack}>
        {BACK_IC}
      </button>
      <h2 className="sh-title">{WHO_CAN_VIEW}</h2>
      <div className="sh-head-act">
        <IconButton label="Close" onClick={onClose}>
          {X_IC}
        </IconButton>
      </div>
    </header>
  )
}

function DoneFooter({ onDone, separator = false }: { onDone: () => void; separator?: boolean }) {
  return (
    <footer className={`sh-foot pbp-foot${separator ? ' is-published' : ''}`}>
      <span className="sh-foot-end">
        <button className="btn btn--primary" type="button" onClick={onDone}>
          Done
        </button>
      </span>
    </footer>
  )
}

function ScopeIcon({ scope }: { scope: Audience }) {
  return (
    <span className="sh-gen-ic pbp-tile" data-scope={scope === 'workspace' ? 'org' : 'me'} aria-hidden="true">
      {scope === 'workspace' ? ORG_IC : LOCK_IC}
    </span>
  )
}

function ScopeWords({ scope, workspace }: { scope: Audience; workspace: string }) {
  return (
    <span className="pbp-words">
      <span className="pbp-words-t">{SCOPES[scope].title(workspace)}</span>
      <span className="pbp-words-s">{SCOPES[scope].sub}</span>
    </span>
  )
}

/** [tile][/playbooks/][name][/details][copy], and the availability line under it while the name can change. */
function UrlField({
  name,
  readOnly,
  copyName,
  status,
  onChange,
  onCommit,
}: {
  name: string
  readOnly: boolean
  /** set once published: the link Copy puts on the clipboard */
  copyName: string | undefined
  status: LinkStatus | undefined
  onChange: (typed: string) => void
  onCommit: () => void
}) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), COPIED_FOR_MS)
    return () => clearTimeout(t)
  }, [copied])
  const copy = async () => {
    if (!copyName) return
    // the tick is the success feedback; a refused write says so in the Share dialog's own
    // words (dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard)
    const say = (words: string) => {
      if (words === CLIPBOARD_FAILED) toast(words)
    }
    if (await copyPlaybookLink(copyName, say)) setCopied(true)
  }
  const bad = status === 'empty' || status === 'taken'
  return (
    <div className="pbp-url-wrap">
      <div className="pbp-box pbp-url">
        <span className="sh-gen-ic pbp-tile" data-scope="org" aria-hidden="true">
          {CUBE_IC}
        </span>
        {/* a link reads left to right in every language */}
        <span className="pbp-url-addr" dir="ltr">
          {/* the whole link, host first (Slack, 20 Nov: the field showed a bare path); the host gives
              way to the name when the row is short */}
          <span className="pbp-url-pre pbp-url-host" title={linkHost()}>
            {linkHost()}
          </span>
          <span className="pbp-url-pre">{LINK_PATH_BEFORE}</span>
          {readOnly ? (
            <span className="pbp-url-name">{name}</span>
          ) : (
            <input
              className="pbp-url-in"
              value={name}
              aria-labelledby="pbp-url-label"
              aria-describedby={status ? 'pbp-url-status' : undefined}
              aria-invalid={bad || undefined}
              spellCheck={false}
              autoComplete="off"
              onFocus={(e) => e.currentTarget.select()}
              onChange={(e) => onChange(e.target.value)}
              // a dash at the end is kept while typing (so "bad slug" can be typed through its
              // space) and dropped on leaving the field, or on Enter (PB-15)
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  e.currentTarget.blur()
                }
              }}
              onBlur={onCommit}
            />
          )}
          {/* the path Copy link copies (`detailsPath`): /playbooks/<name> alone opens nothing */}
          <span className="pbp-url-pre">{LINK_PATH_AFTER}</span>
        </span>
        {copyName === undefined ? (
          <IconButton label="Copy link" title={LINK_AFTER_PUBLISH} locked>
            {COPY_IC}
          </IconButton>
        ) : (
          // the same copy icon as before the first publish, now live; its words in the tooltip,
          // not on a button of their own beside the link (Slack, 20 Nov: "why is it copy link")
          <Tip label={copied ? 'Copied' : 'Copy link'}>
            <button className="pb-icon-btn pbp-icon-btn pbp-copy" type="button" aria-label={copied ? 'Copied' : 'Copy link'} data-copied={copied || undefined} disabled={!copyName} onClick={() => void copy()}>
              {copied ? CHECK_IC : COPY_IC}
            </button>
          </Tip>
        )}
      </div>
      {status && (
        <p className="pbp-status" id="pbp-url-status" data-tone={status} role="status">
          {status === 'available' ? CHECK_IC : status === 'checking' ? null : ALERT_IC}
          {LINK_STATUS_WORDS[status]}
        </p>
      )}
    </div>
  )
}

/** The summary under "Visible to": the scope, its people, and the way into "Who can view this?". */
function VisibleToRow({
  audience,
  people,
  workspace,
  readOnly,
  onOpen,
}: {
  audience: Audience
  people: string[]
  workspace: string
  readOnly: boolean
  onOpen: () => void
}) {
  const shown = people.slice(0, FACES_ON_ROW)
  const { names } = useUserNames(audience === 'restricted' ? shown : [])
  const more = people.length - shown.length
  const inner = (
    <>
      <ScopeIcon scope={audience} />
      <ScopeWords scope={audience} workspace={workspace} />
      <span className="pbp-row-end">
        {audience === 'restricted' && people.length > 0 && (
          <span className="pbp-faces">
            {shown.map((id) => (
              <Face key={id} name={names.get(id) ?? ''} className="pbp-face" />
            ))}
            {more > 0 && <span className="peer-av pbp-face pbp-face-more">+{more}</span>}
          </span>
        )}
        {!readOnly && <span className="pbp-next">{NEXT_IC}</span>}
      </span>
    </>
  )
  return readOnly ? (
    <div className="pbp-box pbp-scope" role="status">
      {inner}
    </div>
  ) : (
    <button className="pbp-box pbp-scope is-open" type="button" onClick={onOpen}>
      {inner}
    </button>
  )
}

function PublishedBanner({ words }: { words: string }) {
  return (
    <div className="pbp-banner" role="status">
      <span className="pbp-banner-ic">{DONE_IC}</span>
      <span className="pbp-banner-main">
        <span className="pbp-banner-t">Published</span>
        <span className="pbp-banner-s">{words}</span>
      </span>
    </div>
  )
}

// never the raw id: a person with no name reads Unknown user, and no words while the names load
// (conv.deleted-link.r.a-person-with-no-name-reads-unknown-user)
const label = (u: { name?: string; email?: string; id: string }) => u.name || u.email || ''

/**
 * Restricted: the people field, then "Who has access". What is picked stays here until Done;
 * Back throws it away, so opening the panel never changes who can view it. People already on
 * the list are rows that can be removed, the field holds only this visit's picks, and the
 * owner is never offered: they already have access.
 */
function RestrictedPanel({
  ownerId,
  viewerIsOwner,
  meName,
  meEmail,
  selected,
  onBack,
  onClose,
  onConfirm,
}: {
  ownerId: string | undefined
  /** is the signed-in person the playbook's owner? A Legal Admin publishing someone else's
   *  playbook is not, and must never be shown "(you)" beside the real owner's name, or the
   *  owner's own name as a fallback for the owner's (`meName`, LB-913-round-6) */
  viewerIsOwner: boolean
  meName: string | undefined
  meEmail: string | undefined
  selected: string[]
  onBack: () => void
  onClose: () => void
  onConfirm: (ids: string[]) => void
}) {
  const dialogId = useContext(DialogEscapeOwner)
  const notOwner = (id: string | undefined): id is string => !!id && id !== ownerId
  const [committed, setCommitted] = useState(() => selected.filter(notOwner))
  const [picked, setPicked] = useState<string[]>([])
  const [cache, setCache] = useState<Record<string, PlatformUser>>({})
  const [query, setQuery] = useState('')
  const [settledQuery, setSettledQuery] = useState('')
  useEffect(() => {
    const t = setTimeout(() => setSettledQuery(query), SEARCH_SETTLES_MS)
    return () => clearTimeout(t)
  }, [query])
  const [open, setOpen] = useState(false)
  const field = useRef<HTMLInputElement>(null)
  const { users, searching, fetchNextPage } = useUserSearch(settledQuery, open)
  // keystrokes ahead of the settled term: a search is coming
  const isSearching = open && (searching || query.trim() !== settledQuery.trim())
  const { names, emails, lookup } = useUserNames([ownerId, ...committed, ...picked])

  const user = (id: string): PlatformUser => {
    const found = cache[id] ?? users.find((u) => u.id === id)
    return { id, name: names.get(id) ?? found?.name ?? personLabel(lookup, id), email: emails.get(id) ?? found?.email }
  }
  const options = users.filter((u) => notOwner(u.id) && !committed.includes(u.id))
  const toggle = (u: PlatformUser) => {
    setPicked((p) => (p.includes(u.id) ? p.filter((x) => x !== u.id) : [...p, u.id]))
    setCache((c) => ({ ...c, [u.id]: u }))
    setQuery('')
    field.current?.focus()
  }
  const chips = open ? picked : picked.slice(0, CHIPS_AT_REST)
  const hidden = picked.length - chips.length
  // the owner's name: looked up first, "me" only as a fallback when the viewer IS the owner —
  // never the Admin's own name for someone else's playbook (LB-913 round 6)
  const ownerName = names.get(ownerId ?? '') ?? (viewerIsOwner ? meName : undefined) ?? personLabel(lookup, ownerId ?? '')

  return (
    <>
      <PanelHeader onBack={onBack} onClose={onClose} />
      <div className="sh-body pbp-body pbp-body--panel">
        <div
          className="pbp-people"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
          }}
        >
          <div className="pbp-people-field" data-open={open || undefined} onClick={() => field.current?.focus()}>
            {chips.map((id) => {
              const u = user(id)
              return (
                <span key={id} className="pbp-chip">
                  <Face name={u.name ?? ''} className="pbp-chip-av" />
                  <span className="pbp-chip-t">{label(u)}</span>
                  <button className="pbp-chip-x" type="button" aria-label={`Remove ${label(u)}`} onClick={() => setPicked((p) => p.filter((x) => x !== id))}>
                    {X_SM}
                  </button>
                </span>
              )
            })}
            {hidden > 0 && <span className="pbp-chip-more">+{hidden}</span>}
            <input
              ref={field}
              className="pbp-people-in"
              value={query}
              placeholder={picked.length ? undefined : 'Add people'}
              aria-label="Add people"
              role="combobox"
              aria-expanded={open}
              aria-controls="pbp-people-list"
              autoComplete="off"
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value)
                setOpen(true)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && open) setOpen(false)
                if (e.key === 'Backspace' && !query && picked.length) setPicked((p) => p.slice(0, -1))
              }}
            />
          </div>
          {open && (
            <div
              className="pbp-list"
              id="pbp-people-list"
              role="listbox"
              aria-multiselectable="true"
              aria-label="Add people"
              data-own-escape={dialogId ?? undefined}
              onScroll={(e) => {
                const el = e.currentTarget
                if (el.scrollTop + el.clientHeight >= el.scrollHeight - 8) fetchNextPage()
              }}
            >
              {options.length === 0 ? (
                isSearching ? <RingNote label="Loading options..." /> : <p className="pbp-list-empty">No options found</p>
              ) : (
                options.map((u) => {
                  const on = picked.includes(u.id)
                  return (
                    <button
                      key={u.id}
                      className="pbp-opt"
                      type="button"
                      role="option"
                      aria-selected={on}
                      // keep the focus in the field, so the list stays open
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => toggle(u)}
                    >
                      <Face name={u.name} className="pbp-av" />
                      <span className="pbp-person">
                        <span className="pbp-person-t">{label(u)}</span>
                        {u.email ? <span className="pbp-person-s">{u.email}</span> : null}
                      </span>
                      {on && <span className="pbp-opt-tick">{CHECK_IC}</span>}
                    </button>
                  )
                })
              )}
            </div>
          )}
        </div>
        <div className="pbp-access" role="group" aria-labelledby="pbp-access-label">
          <div className="pbp-label" id="pbp-access-label">
            Who has access
          </div>
          {ownerId && (
            <div className="pbp-access-row">
              <Face name={ownerName} className="pbp-av" />
              <span className="pbp-person">
                <span className="pbp-person-t">
                  {ownerName}
                  {viewerIsOwner ? ' (you)' : ''}
                </span>
                {(() => {
                  const email = emails.get(ownerId) ?? (viewerIsOwner ? meEmail : undefined)
                  return email ? <span className="pbp-person-s">{email}</span> : null
                })()}
              </span>
              <span className="pbp-owner">Owner</span>
            </div>
          )}
          {committed.map((id) => {
            const u = user(id)
            return (
              <div key={id} className="pbp-access-row">
                <Face name={u.name ?? ''} className="pbp-av" />
                <span className="pbp-person">
                  <span className="pbp-person-t">{label(u)}</span>
                  {u.email ? <span className="pbp-person-s">{u.email}</span> : null}
                </span>
                <IconButton label={`Remove ${label(u)}`} onClick={() => setCommitted((c) => c.filter((x) => x !== id))}>
                  {TRASH_IC}
                </IconButton>
              </div>
            )
          })}
        </div>
      </div>
      <DoneFooter separator onDone={() => onConfirm([...new Set([...committed, ...picked])].filter(notOwner))} />
    </>
  )
}

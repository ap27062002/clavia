// The canvas column and its chrome (the reference's artifacts.js openArtifact):
// the name, typed into where it is written; the version history; Edit with
// Chat; Publish; full screen and close. Beside a conversation it is a panel the
// split can resize; opened from a list it takes the window, and the name
// carries the menu (Rename, Versions, Delete) as well. The version button is in
// both layouts: it is the only version history a lawyer can see is there.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  failureMessage,
  failureResult,
  useArchivePlaybook,
  useMemberNames,
  usePublishPlaybook,
  useRefresh,
  useRestorePlaybookVersion,
  type PublishResult,
} from '@/data'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import EmptyState from '@/clavia/shared/EmptyState'
import { useChatStore } from '@/clavia/chat/chatStore'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import type { Playbook } from '@/clavia/data/playbooks'
import PlaybookView from '@/clavia/playbooks/PlaybookView'
import { deleteWithUndo } from '@/clavia/playbooks/deleteWithUndo'
import { hasUnpublishedChanges } from '@/clavia/playbooks/playbookModel'
import { usePlaybookEditor, type PlaybookEditor } from '@/clavia/playbooks/usePlaybookEditor'
import RequestArtifact, { SubmitButton } from '@/clavia/intake/RequestArtifact'
import { useDraftStore } from '@/clavia/intake/draftStore'

const Ic = ({ d }: { d: string }) => (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
// one button, two jobs: arrows out to take the window, arrows in to give it back
const EXPAND_D = '<path d="M14 4.5h5.5V10"/><path d="M10 19.5H4.5V14"/><path d="M19.5 4.5l-7 7"/><path d="M4.5 19.5l7-7"/>'
const CONTRACT_D = '<path d="M19.5 10H14V4.5"/><path d="M4.5 14H10v5.5"/><path d="M14 10l5.5-5.5"/><path d="M10 14l-5.5 5.5"/>'
const CLOSE_D = '<path d="M6 6l12 12M18 6L6 18"/>'
const BUBBLE = '<path d="M6.8 4.8h10.4a3 3 0 0 1 3 3v5.9a3 3 0 0 1-3 3h-5.1L8 20.2v-3.5H6.8a3 3 0 0 1-3-3V7.8a3 3 0 0 1 3-3z"/>'
const PLAY = '<path d="M8 5.6a1 1 0 0 1 1.52-.85l8.1 5.4a1 1 0 0 1 0 1.7l-8.1 5.4A1 1 0 0 1 8 16.4z"/>'
const ORG = '<path d="M3 20h18M5 20V5.2a1.2 1.2 0 0 1 1.2-1.2h7.6A1.2 1.2 0 0 1 15 5.2V20"/><path d="M15 20v-9h3.8A1.2 1.2 0 0 1 20 12.2V20"/><path d="M8 8h4M8 12h4M8 16h4"/>'

/** A playbook drawn as it is in the Playbooks list: a sheet of paper, ruled. */
export const PlaybookMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4.6" y="1.9" width="14.8" height="20.2" rx="2.6" fill="#FCFCFB" stroke="#D8D3CC" strokeWidth="1" />
    <path d="M7.8 7.6h8.4M7.8 10.6h8.4M7.8 13.6h8.4" stroke="#DDD8D1" strokeWidth="1" strokeLinecap="round" />
  </svg>
)

/**
 * What the Publish button says, and the three states it says it in.
 *
 * `stale` — live, with work no version holds — is the one a lawyer has to be
 * able to see without opening the dialog, and it is decided by
 * `hasUnpublishedChanges`, never by comparing the published version against the
 * newest one: editing a clause adds no version row, so that comparison stays
 * equal for ever and `stale` was unreachable.
 */
function pubInfo(pb: Playbook) {
  // the number, not the index: a state that cannot name the version reviews use
  // would read "vundefined", so it falls back to the plain Publish wording
  const number = publishedNumberOf(pb)
  const live = pb.status === 'live' && number != null
  if (live && !hasUnpublishedChanges(pb))
    return { state: 'live', label: 'Published', title: `v${number} is the version reviews use` }
  if (live)
    return { state: 'stale', label: 'Publish', title: `This playbook has changes v${number} does not — publish them and every new review uses them` }
  return { state: 'off', label: 'Publish', title: 'Publish this playbook so reviews can use it' }
}

/** The NUMBER of the version reviews use (`published` is an index into `versions`). */
function publishedNumberOf(pb: Playbook) {
  return pb.published != null ? (pb.versions ?? [])[pb.published]?.number : undefined
}

/** The name, renamed where it is written and saved as it is typed, like the sheet's own fields;
 *  Escape puts back the name it had when the field was entered. */
function NameField({ pb, onRename, autoFocus, onDone }: { pb: Playbook; onRename: (v: string) => void; autoFocus?: boolean; onDone?: () => void }) {
  const el = useRef<HTMLSpanElement>(null)
  const was = useRef(pb.name)
  // the text is set here, never rendered as children: it is renamed on every keystroke, and
  // React writing the name back into the span it is typed in would move the cursor
  useLayoutEffect(() => {
    if (el.current && document.activeElement !== el.current) el.current.textContent = pb.name
  }, [pb.name])
  useEffect(() => {
    if (!autoFocus || !el.current) return
    el.current.focus()
    const r = document.createRange()
    r.selectNodeContents(el.current)
    r.collapse(false)
    getSelection()?.removeAllRanges()
    getSelection()?.addRange(r)
  }, [autoFocus])
  const typed = () => (el.current?.textContent ?? '').replace(/\s+/g, ' ').trim()
  const settle = (keep: boolean) => {
    const next = typed()
    const name = keep && next ? next : was.current
    if (name !== pb.name) onRename(name)
    if (el.current) el.current.textContent = name
    onDone?.()
  }
  return (
    <span
      ref={el}
      className="deck-title-name"
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck={false}
      role="textbox"
      aria-label="Name"
      title="Rename"
      onFocus={(e) => {
        was.current = pb.name
        e.currentTarget.dataset.editing = 'true'
      }}
      onInput={() => {
        // an emptied name is not saved; leaving puts the last one back
        const next = typed()
        if (next && next !== pb.name) onRename(next)
      }}
      onBlur={(e) => {
        delete e.currentTarget.dataset.editing
        settle(true)
      }}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur()
        } else if (e.key === 'Escape') {
          settle(false)
          e.currentTarget.blur()
        }
      }}
    />
  )
}

function VersionMenu({ anchor, pb, current, onPick, onClose }: { anchor: HTMLElement; pb: Playbook; current: number; onPick: (i: number) => void; onClose: () => void }) {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const m = el.current
    if (!m) return
    const r = anchor.getBoundingClientRect()
    m.style.top = `${Math.min(r.bottom + 6, innerHeight - m.offsetHeight - 12)}px`
    m.style.left = `${Math.max(12, Math.min(r.left, innerWidth - m.offsetWidth - 12))}px`
    m.classList.add('opening')
    const close = () => onClose()
    const t = setTimeout(() => document.addEventListener('click', close))
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
    }
  }, [anchor, onClose])
  const versions = pb.versions ?? []
  return (
    <div className="cv-app menu ver-menu" role="dialog" aria-label="Version history" ref={el} style={{ position: 'fixed' }} onClick={(e) => e.stopPropagation()}>
      <div className="ver-head">Version history</div>
      <div className="ver-list">
        {/* A PLAYBOOK THAT HAS NEVER BEEN PUBLISHED HAS NO VERSIONS, and every playbook made
            through New Playbook starts that way — so this was an empty box on the first
            playbook anyone creates. It says what is true instead, and what to do about it. */}
        {versions.length === 0 && (
          <EmptyState size="inline" icon="history" title="No versions yet." line="Publishing this playbook takes the first one." className="ver-none" />
        )}
        {versions
          .map((v, i) => (
            <button
              key={i}
              className={`ver-row${i === current ? ' is-on' : ''}`}
              type="button"
              onClick={() => {
                onClose()
                onPick(i)
              }}
            >
              <span className="ver-row-tag">v{v.number ?? i + 1}</span>
              <span className="ver-row-main">
                <span className="ver-row-when">{v.when}</span>
                <span className="ver-row-by">{v.by}</span>
              </span>
              {i === versions.length - 1 && <span className="ver-row-flag">Latest</span>}
            </button>
          ))
          .reverse()}
      </div>
    </div>
  )
}

/**
 * Publish.
 *
 * The publish automation validates every clause first and REFUSES a playbook
 * with an incomplete one — a refusal that arrives as HTTP 200, which is why the
 * wrapper throws it. The message it throws is the automation's own and names the
 * count; `problems` names the clauses and which wordings are empty, so they are
 * listed here rather than left for the person to hunt for.
 *
 * There is no unpublish automation, so what used to be an Unpublish button is now
 * Archive, which is the real way to take a playbook out of reviews.
 *
 * Three cases, and the middle one is the whole point of `hasUnpublishedChanges`:
 * a draft publishes; a live playbook with work no version holds publishes that
 * work (and can still be archived); a live playbook with nothing waiting has
 * nothing to publish, so it offers only Archive.
 */
function PublishPop({
  anchor,
  pb,
  onClose,
  onPublished,
  flush,
}: {
  anchor: HTMLElement
  pb: Playbook
  onClose: () => void
  onPublished: () => void
  flush: () => Promise<void>
}) {
  const { publish, isPending } = usePublishPlaybook()
  const { archive } = useArchivePlaybook()
  // `loading` matters since LB-106: the signed-in member is resolved from the platform
  // session, so it is absent while that read is in flight AND permanently absent for a
  // session no member row claims. Publishing records WHO published, so neither state may
  // be allowed to send `byMemberKey: undefined` and have the version attributed to nobody.
  const { currentMember, loading: meLoading } = useMemberNames()
  const [problem, setProblem] = useState<{ message: string; clauses: string[] } | null>(null)
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const m = el.current
    if (!m) return
    const r = anchor.getBoundingClientRect()
    m.style.top = `${r.bottom + 8}px`
    m.style.left = `${Math.max(12, Math.min(r.right - m.offsetWidth, innerWidth - m.offsetWidth - 12))}px`
    m.classList.add('opening')
    const close = () => onClose()
    const t = setTimeout(() => document.addEventListener('click', close))
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
    }
  }, [anchor, onClose])
  // `already` means there is nothing left to publish — live, and no edit since
  // the newest version was taken. A live playbook that HAS been edited since is
  // not "already published": it is the one case that most needs the button.
  const publishedNumber = publishedNumberOf(pb)
  const already = pb.status === 'live' && publishedNumber != null && !hasUnpublishedChanges(pb)
  const prev = !already && publishedNumber != null ? `v${publishedNumber}` : null

  const run = async () => {
    setProblem(null)
    // Say who, or do not publish. A version carries the person who published it, and an
    // unattributed one cannot be undone into an attributed one afterwards. The sentence is
    // the same thing the authority gate says for a caller with no member row, because it is
    // the same cause and the same remedy.
    if (!currentMember) {
      setProblem({
        message: meLoading
          ? 'Still working out who you are. Try again in a moment.'
          : 'You have no member record in this workspace, so a published version could not record who published it. An administrator must add you to the team.',
        clauses: [],
      })
      return
    }
    try {
      // the automation snapshots the stored CLAUSE ROWS, so anything still only
      // in the draft has to be written before it runs or it is left out of the
      // version that goes live
      await flush()
      const result = await publish({
        playbookKey: pb.id,
        byMemberKey: currentMember.member_key,
      })
      onClose()
      onPublished()
      toast(
        result.version_number != null
          ? `v${result.version_number} is published. Every new review uses it.`
          : 'Published. Every new review uses it.',
      )
    } catch (failure) {
      // a refusal carries the clauses it refused, not just a sentence
      const problems = failureResult<PublishResult>(failure)?.problems ?? []
      setProblem({
        message: failureMessage(failure, 'This playbook could not be published.'),
        clauses: problems.map((p) => p.clause_key),
      })
      onPublished()
    }
  }

  const takeOut = async () => {
    try {
      await archive({ playbookKey: pb.id, action: 'archive' })
      onClose()
      onPublished()
      toast('Archived. Reviews no longer use this playbook.')
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be archived.'))
    }
  }

  return (
    <div className="cv-app menu pb-pub" role="dialog" aria-label="Publish" ref={el} style={{ position: 'fixed' }} onClick={(e) => e.stopPropagation()}>
      <div className="pb-pub-t">
        {already ? `v${publishedNumber} is published` : prev ? `Publish the changes since ${prev}` : 'Publish this playbook'}
      </div>
      <p className="pb-pub-p">
        {already
          ? 'Every new review checks contracts against this version. Change it here and publish again when it is ready.'
          : prev
            ? `Reviews use ${prev} today. Publishing snapshots the playbook as it reads now and every new review uses that instead; ${prev} stays in the history.`
            : 'Publishing snapshots the playbook as it reads now, and reviews start checking contracts against it. Earlier versions stay in the history.'}
      </p>
      {problem && (
        <div className="pb-pub-p" role="alert">
          <strong>{problem.message}</strong>
          {problem.clauses.length > 0 && (
            <>
              {' '}
              Finish{' '}
              {problem.clauses.length === 1
                ? 'this clause'
                : `these ${problem.clauses.length} clauses`}
              : {problem.clauses.join(', ')}.
            </>
          )}
        </div>
      )}
      <div className="pb-pub-acts">
        {already ? (
          <button className="btn btn-quiet" type="button" onClick={() => void takeOut()}>
            Archive
          </button>
        ) : (
          <>
            {/* a live playbook is still taken out of reviews from here, changes
                waiting or not — Archive is the only way out there has ever been */}
            {prev && (
              <button className="btn btn-quiet" type="button" onClick={() => void takeOut()}>
                Archive
              </button>
            )}
            <button className="btn btn-quiet" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn--primary" type="button" disabled={isPending} onClick={() => void run()}>
              {isPending ? 'Publishing…' : 'Publish'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function PlaybookArtifact({ pb, editor }: { pb: Playbook; editor: PlaybookEditor }) {
  const open = useArtifactStore((s) => s.open)!
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded, setVersion, openPlaybook } = useArtifactStore.getState()
  const { change, newClause, reload, flush, saving, saveError } = editor
  const { restore } = useRestorePlaybookVersion()
  const { archive } = useArchivePlaybook()
  const refresh = useRefresh()
  // See the note on the other `useMemberNames` call in this file: since LB-106 the member
  // is resolved from the platform session, so `loading` is load-bearing and an absent
  // member is a permanent state for a session no row claims — not just a brief one.
  const { currentMember, loading: meLoading } = useMemberNames()
  const playbookThread = useChatStore((s) => s.playbookThread)
  const navigate = useNavigate()
  const [pop, setPop] = useState<{ kind: 'ver' | 'pub' | 'title'; anchor: HTMLElement } | null>(null)
  const [renaming, setRenaming] = useState(false)
  const [working, setWorking] = useState(false)
  const closePop = useCallback(() => setPop(null), [])

  const versions = pb.versions ?? []
  const current = open.vi ?? versions.length - 1
  const latest = current === versions.length - 1
  const full = open.fromList && expanded
  const pub = pubInfo(pb)
  const rename = (v: string) => change((p) => void (p.name = v))

  const doClose = () => {
    close()
    if (open.fromList) navigate('/playbooks')
  }
  // the conversation it is edited in, with the playbook docked beside it — the
  // editor goes along, because the turn writes through this panel's save path
  const editWithChat = () => {
    const id = playbookThread(pb)
    const route = `/chat/${id}`
    navigate(route)
    openPlaybook(pb.id, { route })
  }
  // What the Playbooks list's row menu asked for on the way in: Edit with Chat or Rename,
  // done once, as this header's own buttons do them
  const location = useLocation()
  const then = (location.state as { then?: 'edit' | 'rename' } | null)?.then
  useEffect(() => {
    if (!then) return
    navigate(location.pathname, { replace: true, state: null })
    if (then === 'edit') editWithChat()
    else setRenaming(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [then])
  const toggleFull = () => {
    if (!expanded) return setExpanded(true)
    if (open.fromList) return editWithChat()
    setExpanded(false)
  }

  // Escape leaves full screen, then closes — never while typing
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.('textarea, input, [contenteditable]')) return
      if (e.key !== 'Escape' || document.querySelector('.menu')) return
      if (expanded && !open.fromList) setExpanded(false)
      else doClose()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })

  /**
   * Delete, the prototype's way: the page closes back to the list at once and
   * Undo is offered; the archive automation goes out only when the window
   * passes, and its answer — which may be an archive, not a delete — is read
   * then (deleteWithUndo.ts). The editor's unmount flushes unsaved edits, so an
   * Undo brings back what was typed.
   */
  const onDelete = () => {
    if (working) return
    const { fromList, route } = open
    deleteWithUndo({
      key: pb.id,
      name: pb.name,
      archive,
      refresh,
      // back to where it was: its page over the list, or docked beside the chat
      onUndo: () => {
        if (fromList) navigate(`/playbooks/${pb.id}`)
        else openPlaybook(pb.id, { route })
      },
    })
    doClose()
  }

  const onRestore = async () => {
    const number = versions[current]?.number
    if (working || number == null) return
    // Say who, or do not restore — a restore is recorded against the person who did it, and
    // since LB-106 the member is absent both while the session read is in flight and for
    // good when no row claims it. Same cause and same remedy as the authority gate's words.
    if (!currentMember) {
      toast(
        meLoading
          ? 'Still working out who you are. Try again in a moment.'
          : 'You have no member record in this workspace, so a restore could not record who did it. An administrator must add you to the team.',
      )
      return
    }
    setWorking(true)
    try {
      // the restore rewrites the clause rows, so unsaved edits are written first
      // — otherwise they would be re-seeded away by the reload that follows
      await flush()
      const result = await restore({
        playbookKey: pb.id,
        number,
        byMemberKey: currentMember.member_key,
      })
      setVersion(null)
      reload()
      const kept = result.kept_cited ?? []
      toast(
        `v${number} is back in the playbook.` +
          (kept.length
            ? ` ${kept.length === 1 ? '1 clause was kept' : `${kept.length} clauses were kept`} because a review cites ${kept.length === 1 ? 'it' : 'them'}.`
            : ' Publish it when it is ready.'),
      )
    } catch (failure) {
      toast(failureMessage(failure, 'This version could not be restored.'))
    } finally {
      setWorking(false)
    }
  }

  const titleMenu: MenuEntry[] = [
    { label: 'Rename', icon: 'rename', run: () => setRenaming(true) },
    // The reference's Versions cascade (artifacts.js titleMenu): oldest first, each a number
    // and a date, the one on screen marked. Who made it is left off, as the reference does:
    // it is the same answer on nearly every row.
    {
      label: 'Versions',
      icon: 'files',
      run: () => {},
      sub: (closeAll) =>
        versions.length === 0 ? (
          <p className="ver-none">No versions yet. Publishing this playbook takes the first one.</p>
        ) : (
          versions.map((v, i) => (
            <button
              key={i}
              className={`ver-row${i === current ? ' is-on' : ''}`}
              type="button"
              role="menuitem"
              onClick={() => {
                closeAll()
                setVersion(i === versions.length - 1 ? null : i)
              }}
            >
              <span className="ver-row-tag">v{v.number ?? i + 1}</span>
              <span className="ver-row-main">
                <span className="ver-row-when">{v.when}</span>
              </span>
            </button>
          ))
        ),
    },
    { rule: true },
    { label: 'Delete', icon: 'trash', danger: true, run: () => onDelete() },
  ]

  return (
    <div className="deck-view" data-kind="playbook" data-banner={String(!latest)}>
      <header className="deck-top">
        <div className="deck-top-lead">
          {open.fromList ? (
            <button className="pbv-back" type="button" aria-label="Back to Playbooks" title="Back to Playbooks" onClick={doClose}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
            </button>
          ) : (
            <span className="pbv-kind" aria-hidden="true">
              <PlaybookMark />
            </span>
          )}
        </div>
        <div className="deck-top-l">
          <div className="deck-title">
            {full && !renaming ? (
              <button
                className="deck-title-btn"
                type="button"
                aria-haspopup="menu"
                onClick={(e) => {
                  e.stopPropagation()
                  setPop({ kind: 'title', anchor: e.currentTarget })
                }}
              >
                <span className="deck-title-name">{pb.name}</span>
                <span className="caret" aria-hidden="true" />
              </button>
            ) : (
              <NameField pb={pb} onRename={rename} autoFocus={renaming} onDone={() => setRenaming(false)} />
            )}
          </div>
          {full && (
            <button className="xp-btn xp-edit" type="button" title="Open the conversation and change this" onClick={editWithChat}>
              <span className="xp-lock" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: BUBBLE }} />
              </span>
              Edit with Chat
            </button>
          )}
        </div>
        <div className="deck-top-actions">
          {saving && (
            <span className="xp-btn" aria-live="polite" data-state="off">
              Saving…
            </span>
          )}
          {/* Beside a conversation only, as the reference has it (artifacts.js: `full ? null
              : vBtn`). On the full page the versions are the name menu's Versions cascade,
              which opens under the pointer, so they are one hover away, not two clicks. */}
          {!full && (
          <button
            className="ver-btn"
            type="button"
            aria-haspopup="dialog"
            aria-label="Version history"
            onClick={(e) => {
              e.stopPropagation()
              setPop({ kind: 'ver', anchor: e.currentTarget })
            }}
          >
            <span className="ver-tag">v{versions[current]?.number ?? pb.version}</span>
            <span className="caret" aria-hidden="true" />
          </button>
          )}
          <button
            className="xp-btn xp-publish"
            type="button"
            data-scope={pub.state === 'off' ? 'off' : 'org'}
            data-state={pub.state}
            title={pub.title}
            onClick={(e) => {
              e.stopPropagation()
              setPop(pop?.kind === 'pub' ? null : { kind: 'pub', anchor: e.currentTarget })
            }}
          >
            <span className="xp-lock" aria-hidden="true">
              {pub.state === 'off' ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PLAY }} />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ORG }} />
              )}
            </span>
            {pub.label}
          </button>
          {!full && (
            <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={toggleFull}>
              <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
            </button>
          )}
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={doClose}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>

      {/* a save that failed must not be silent: the text is on screen but not
          in the records, and only the editor knows that */}
      {saveError && (
        <div className="ver-banner" role="alert">
          <span className="ver-banner-t">{saveError} Your changes are still on screen — edit again to retry.</span>
        </div>
      )}

      {/* viewing an older version is read-only, and says so */}
      {!latest && (
        <div className="ver-banner">
          <span className="ver-banner-t">
            Viewing <b>v{versions[current]?.number ?? current + 1}</b> · {versions[current]?.when} · {versions[current]?.by}
          </span>
          <div className="ver-banner-a">
            <button className="btn btn-quiet" type="button" onClick={() => setVersion(null)}>
              Back to latest
            </button>
            <button className="btn btn--primary" type="button" disabled={working} onClick={() => void onRestore()}>
              {working ? 'Restoring…' : 'Restore this version'}
            </button>
          </div>
        </div>
      )}

      <div className="artifact-shell" data-readonly={String(!latest)}>
        <PlaybookView
          key={`${pb.id}:${current}`}
          pb={pb}
          vi={latest ? null : current}
          change={change}
          newClause={newClause}
        />
      </div>

      {pop?.kind === 'ver' && <VersionMenu anchor={pop.anchor} pb={pb} current={current} onPick={(i) => setVersion(i === versions.length - 1 ? null : i)} onClose={closePop} />}
      {pop?.kind === 'pub' && <PublishPop anchor={pop.anchor} pb={pb} onClose={closePop} onPublished={reload} flush={flush} />}
      {pop?.kind === 'title' && <PopMenu anchor={pop.anchor} items={titleMenu} onClose={closePop} />}
    </div>
  )
}

/**
 * The playbook the panel is showing, read live.
 *
 * `open.id` is a `playbook_key`, which is the handle the whole app and all four
 * automations use — not a record id. Its own component, so the editor's hooks
 * only run while a playbook is actually open.
 */
function PlaybookArtifactLive({ playbookKey }: { playbookKey: string }) {
  const editor = usePlaybookEditor(playbookKey)
  const { playbook, loading, error } = editor

  if (error) {
    return <div className="pbv-gone">This playbook could not be loaded. Check your connection and try again.</div>
  }
  if (playbook) {
    return <PlaybookArtifact key={playbookKey} pb={playbook} editor={editor} />
  }
  if (loading) {
    return <div className="pbv-gone">Opening the playbook…</div>
  }
  return <div className="pbv-gone">This playbook no longer exists.</div>
}

/** The panel in the main grid, and the split before it that resizes it. */
export default function ArtifactPanel() {
  const open = useArtifactStore((s) => s.open)
  const close = useArtifactStore((s) => s.close)
  const setWidth = useArtifactStore((s) => s.setWidth)
  const { pathname } = useLocation()

  // moving to another page closes it, as the reference's go() does
  // only a change of page counts: opening for a route the router has not reached yet is not one
  useEffect(() => {
    const o = useArtifactStore.getState().open
    if (o && pathname !== o.route) close()
  }, [pathname, close])

  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const main = e.currentTarget.closest<HTMLElement>('.main')
    if (!main || e.button !== 0) return
    e.preventDefault()
    main.dataset.dragging = 'true'
    const right = main.getBoundingClientRect().right
    const move = (ev: PointerEvent) => {
      const w = Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360))
      main.style.setProperty('--artifact-w', `${w}px`)
    }
    const up = (ev: PointerEvent) => {
      delete main.dataset.dragging
      setWidth(Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360)))
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
  }

  return (
    <>
      <div className="split" role="separator" aria-orientation="vertical" aria-label="Resize artifact panel" tabIndex={0} onPointerDown={drag} />
      <aside className="artifact-panel" aria-label="Artifact">
        {/* keyed, so opening another playbook starts its editor fresh rather
            than carrying the last one's draft across */}
        {open?.kind === 'playbook' && <PlaybookArtifactLive key={open.id} playbookKey={open.id} />}
        {open?.kind === 'request' && <RequestPanel draftId={open.id} />}
      </aside>
    </>
  )
}

/** A request being put together in chat: its name, Submit, full screen and close. */
function RequestPanel({ draftId }: { draftId: string }) {
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded } = useArtifactStore.getState()
  const title = useDraftStore((s) => s.drafts[draftId]?.d.title) ?? 'New request'
  return (
    <div className="deck-view" data-kind="request" data-banner="false">
      <header className="deck-top">
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">{title}</span>
          </div>
        </div>
        <div className="deck-top-actions">
          <SubmitButton draftId={draftId} threadId={`rq-ses-${draftId}`} />
          <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={() => setExpanded(!expanded)}>
            <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
          </button>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={close}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="artifact-shell" data-readonly="false">
        <RequestArtifact draftId={draftId} />
      </div>
    </div>
  )
}

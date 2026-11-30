// A playbook in the canvas, as the enterprise chat's artifact canvas has it: the name, renamed
// where it is written; the versions; Edit with chat; Publish; full screen and close.
// Beside a conversation it is a panel the split can resize; opened from a list it takes the
// window, and the name carries the menu (Rename, Versions, Archive, Delete) as well.
//
// The versions follow the enterprise chat's two menus (CanvasVersionSwitcher, and the
// Versions row of ArtifactTitleMenu): newest first, each row its number, its own title and
// when it was taken, "Latest" on the newest. On the full page the owner reaches them from
// the name menu; the header switcher is beside the chat, and for anyone who is not the owner,
// and only once there are two versions to switch between. An older version is read-only; the
// enterprise chat's says nothing more, as there; the latest is picked from the same list.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { usePlaybookChatAccess } from '@/clavia/playbooks/usePlaybookChatAccess'
import { canEdit, canSee, ENTITY, failureMessage, isLegalAdmin, isOwner, mayArchiveOrDeletePlaybook, mayPublishPlaybook, mayRestorePlaybook, sharingOn, useArchivePlaybook, useRefresh, useRestorePlaybookVersion, useSharingConfig, useSignedInUser } from '@/data'
import { useArtifactStore, type OpenArtifact } from '@/clavia/artifact/artifactStore'
import { leadButton } from '@/clavia/artifact/viewers/leadButton'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import { BUBBLE, CLOSE_D, CONTRACT_D, EXPAND_D, Ic, PLAY, PlaybookMark } from '@/clavia/artifact/components/icons'
import { useChatStore } from '@/clavia/chat/chatStore'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import type { Playbook, PlaybookVersion } from '@/clavia/data/playbooks'
import PlaybookView from '@/clavia/playbooks/PlaybookView'
import { onVersion, openCount, PlaybookCommentButton, PlaybookCommentsPane, SelectionButton, useClauseSelection, type CommentClause, type PlaybookCommentDraft } from '@/clavia/playbooks/PlaybookComments'
import { usePlaybookComments } from '@/data/playbookComments'
import { useConfirmDeletePlaybook } from '@/clavia/playbooks/ConfirmDeletePlaybook'
import { deletePlaybook } from '@/clavia/playbooks/deletePlaybook'
import { commentsBeside, listedVersionNumber, playbookIsGone, snapshotClauseKeys, versionTimestamp, viewedVersionIndex, viewedVersionNumber } from '@/clavia/playbooks/playbookModel'
import { usePlaybookEditor, type PlaybookEditor } from '@/clavia/playbooks/usePlaybookEditor'
import PublishPlaybookDialog from '@/clavia/playbooks/PublishPlaybookDialog'
import { VIEWING_COPY } from '@/clavia/playbooks/useClonePlaybook'
import ArtifactBlocked from '@/clavia/playbooks/ArtifactBlocked'
import PlaybookOpening, { openingShown } from '@/clavia/playbooks/PlaybookOpening'
import { saveCanBeRetried } from '@/clavia/playbooks/saveFailureWords'
import { archiveWords, NOT_CHANGED, oneAtATime, restoredVersionWords, titleMenuItems, unarchiveWords, type TitleMenuItem } from '@/clavia/playbooks/playbookTitleMenu'

const PLACEHOLDER = 'Untitled playbook'

// the enterprise chat's words (blocks.json CopilotCanvas.RenameArtifact, .Versions)
export const RENAME_FAILED = "Couldn't rename this artifact. Try again."
export const OPEN_VERSION_FAILED = "Couldn't open this version"

/** An archived playbook's way back; it always comes back as a draft (`unarchiveWords`). */
export const RESTORE = 'Restore'

/**
 * The name, renamed where it is written. Nothing is saved while it is typed: Enter or
 * clicking away saves it once, Escape puts back the name it had, and an emptied name keeps
 * the old one — the enterprise chat's rename field (ArtifactRenameField).
 */
function NameField({ pb, onRename, autoFocus, onDone }: { pb: Playbook; onRename: (v: string) => void; autoFocus?: boolean; onDone?: () => void }) {
  const el = useRef<HTMLSpanElement>(null)
  const was = useRef(pb.name)
  // Escape settles the field, and the blur that follows must not save
  const closed = useRef(false)
  // the text is set here, never rendered as children: React writing the name back into the
  // span it is typed in would move the cursor. A playbook with no name yet reads as its placeholder
  const shown = pb.name || PLACEHOLDER
  useLayoutEffect(() => {
    if (el.current && document.activeElement !== el.current) el.current.textContent = shown
  }, [shown])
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
    if (closed.current) return
    closed.current = true
    const next = typed()
    // leaving the placeholder of a playbook with no name as it was is not naming it
    // "Untitled playbook": the test is the name it had on entry, never `shown`
    const untouched = !was.current && next === PLACEHOLDER
    const name = keep && next && !untouched ? next : was.current
    if (name !== was.current) onRename(name)
    // the typed name stays on screen; the draft carries it from here
    if (el.current) el.current.textContent = name || PLACEHOLDER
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
      aria-label="Artifact name"
      title="Rename"
      onFocus={(e) => {
        was.current = pb.name
        closed.current = false
        e.currentTarget.dataset.editing = 'true'
      }}
      onBlur={(e) => {
        // switching to another window blurs the field too; it is still open on return
        if (!document.hasFocus()) return
        delete e.currentTarget.dataset.editing
        settle(true)
      }}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === 'Enter') {
          e.preventDefault()
          settle(true)
          e.currentTarget.blur()
        } else if (e.key === 'Escape') {
          settle(false)
          e.currentTarget.blur()
        }
      }}
    />
  )
}

/**
 * The versions, newest first (the enterprise chat's VersionMenu and VersionMenuRow): the
 * number; the version's own title; the day it was taken and the time, or "Latest" on the
 * newest, and who wrote it (obj-lb-playbook-version.f.author). The one on screen is marked.
 */
export function VersionRows({ versions, current, onPick, role }: { versions: PlaybookVersion[]; current: number; onPick: (i: number) => void; role?: 'menuitem' }) {
  const last = versions.length - 1
  return (
    <>
      {versions
        .map((v, i) => {
          const at = v.createdAt ? versionTimestamp(v.createdAt) : undefined
          return (
            <button key={i} className={`ver-row${i === current ? ' is-on' : ''}`} type="button" role={role} onClick={() => onPick(i)}>
              <span className="ver-row-tag">v{v.number ?? i + 1}</span>
              <span className="ver-row-main">
                <span className="ver-row-when">{v.name}</span>
                <span className="ver-row-by">
                  {at?.date}
                  {at ? ' • ' : null}
                  {i === last ? <span className="ver-row-latest">Latest</span> : at?.time}
                  {(at || i === last) && v.by ? ' • ' : null}
                  {v.by}
                </span>
              </span>
            </button>
          )
        })
        .reverse()}
    </>
  )
}

/** The header's version switcher, under its "vN" button. */
function VersionMenu({ anchor, versions, current, onPick, onClose }: { anchor: HTMLElement; versions: PlaybookVersion[]; current: number; onPick: (i: number) => void; onClose: () => void }) {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const m = el.current
    if (!m) return
    const r = anchor.getBoundingClientRect()
    m.style.top = `${Math.min(r.bottom + 6, innerHeight - m.offsetHeight - 12)}px`
    m.style.left = `${Math.max(12, Math.min(r.right - m.offsetWidth, innerWidth - m.offsetWidth - 12))}px`
    m.classList.add('opening')
    const close = () => onClose()
    const t = setTimeout(() => document.addEventListener('click', close))
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
    }
  }, [anchor, onClose])
  return (
    <div className="cv-app menu ver-menu" role="dialog" aria-label="Switch version" ref={el} style={{ position: 'fixed' }} onClick={(e) => e.stopPropagation()}>
      <div className="ver-list">
        <VersionRows
          versions={versions}
          current={current}
          onPick={(i) => {
            onClose()
            onPick(i)
          }}
        />
      </div>
    </div>
  )
}

function PlaybookArtifact({ pb, editor }: { pb: Playbook; editor: PlaybookEditor }) {
  // drawn over its opening frame: no fade-in of its own, or it blinks out and back (PlaybookOpening)
  const [afterOpening] = useState(openingShown)
  const open = useArtifactStore((s) => s.open)!
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded, setVersion, openArtifact } = useArtifactStore.getState()
  const { change, newClause, reload, saveNow, clearSaveError, saving, saveError, row, clauseRecordId } = editor
  const me = useSignedInUser()
  // LB-768: the sharing switch lives in Settings (`playbookSharing`) now, read live, so it
  // and the agent's tools turn off together
  const sharing = useSharingConfig()
  // Who edits it and works on it in its chat (the enterprise chat's useCanEditArtifact): the
  // owner, or anyone who can open its chat. Anyone else it is shared with reads its versions;
  // and on its link page nobody edits: that page is the published version.
  // an Admin or a Contributor on the playbook's own chat edits it too (LB-637) — including the
  // URL-case fallback (LB-913), read the one way `usePlaybookChatAccess` reads it everywhere,
  // so this panel never disagrees with the chat page's own gate beside it
  const chat = usePlaybookChatAccess(row, pb.id, me.userId)
  const admin = isLegalAdmin(me)
  // may edit the playbook in place: the owner, an actual chat editor, OR a Legal Admin on any
  // playbook (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 17 Nov);
  // never on its link page, which is the published version, read only
  const owner = !!row && canEdit(row, { userId: me.userId, admin, chat: chat.rights }) && !open.published
  // the literal owner, not on the link page — used only where the Admin must NOT be treated the
  // same: opening the chat, and the "(you)" wording
  const mine = !!row && isOwner(row, me.userId) && !open.published
  // opens the playbook's OWN CHAT: the owner, an actual chat editor, or a Legal Admin on every
  // playbook, without a share (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, LB-997)
  const canOpenChat = !!row && (isOwner(row, me.userId) || !!chat.rights?.canSend || admin) && !open.published
  // gets the full title menu directly (Rename, Versions, Restore): the owner, or a Legal Admin
  // on any playbook; never on its link page
  const ownerOrAdmin = (mine || admin) && !open.published
  // Publish is the owner's or a Legal Admin's now (obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes)
  const publisher = !!row && mayPublishPlaybook(row, me) && !open.published
  // Archive and Delete are a Legal Admin's ALONE now, its own owner included among those
  // refused (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives,
  // obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes, decided 2026-11-17,
  // reversing PR #773's owner-archive); never on its link page
  const archiverOrDeleter = !!row && !open.published && mayArchiveOrDeletePlaybook(me)
  // Restore stayed the owner's too: the owner, or a Legal Admin on any playbook
  // (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores)
  const restorer = !!row && !open.published && mayRestorePlaybook(row, me)
  const { archive } = useArchivePlaybook()
  const { restore: restoreVersion } = useRestorePlaybookVersion()
  // Archive, Restore or Restore version while its call is out (`oneAtATime`)
  const busy = useRef(false)
  const [running, setRunning] = useState<'archive' | 'restore' | 'restore-version' | null>(null)
  // The archive call has answered but the re-read that shows the playbook as archived has not
  // landed yet: Archive must not run again in that gap. Cleared once it reads archived.
  const [archiveLanding, setArchiveLanding] = useState(false)
  const refresh = useRefresh()
  const playbookThread = useChatStore((s) => s.playbookThread)
  const navigate = useNavigate()
  const [pop, setPop] = useState<{ kind: 'ver' | 'title'; anchor: HTMLElement } | null>(null)
  const [publishing, setPublishing] = useState(false)
  const [renaming, setRenaming] = useState(false)
  const closePop = useCallback(() => setPop(null), [])
  const confirmDelete = useConfirmDeletePlaybook()

  const versions = pb.versions ?? []
  const last = versions.length - 1
  // the owner opens on the playbook as it reads now; anyone else on the version published —
  // or, for a draft that has never been published (`pb.published` null, no version row exists
  // at all), on the DRAFT itself, read-only (LB-913 round 3, found on QA by Sujal: a chat-shared
  // Commenter, and the same way a Legal Admin who is not an editor, used to fall through to
  // `?? last` here, which is -1 on a never-published playbook — an index into an EMPTY versions
  // array, so PlaybookView's `vi` was neither null (the live draft) nor a real version, and it
  // showed the "published before any clause was written" empty state on a playbook that was
  // never published at all). `current: null` means exactly that case: show the draft, not a
  // version index that does not exist.
  const current = viewedVersionIndex({ requested: open.vi, owner, published: pb.published ?? null, last })
  // whoever may see it but not edit it, on a draft that was never published, reads the live
  // draft, the same content the owner sees, just not the fields to change it
  // (obj-lb-playbook.c.may-see: the chat it is shared with, or an Admin, is let in whatever the
  // state; obj-lb-playbook.r.an-admin-reads-drafts-too)
  const viewingDraft = current == null
  // only the owner, on the newest, edits; an older version is read-only
  const latest = owner && current === last
  // the number a read-only canvas marks in its header: the version on screen, falling back to the
  // same number the Playbooks list's Version cell shows, so the open playbook and its row agree
  // (canvas.open-playbook.r.always-starts-at-the-latest-version, dec.2026-11-29.a-read-only-playbook-shows-its-version)
  const readOnlyVersion = latest ? null : viewedVersionNumber({ index: current, versions, fallback: row ? listedVersionNumber(row) : 1 })
  // an archived playbook reads only, and Restore is the way back to work on it (PB-10)
  const archived = row?.status === 'archived'
  useEffect(() => {
    if (archived) setArchiveLanding(false)
  }, [archived])
  const editable = latest && !archived
  // the owner reading an older version is told so, with the way back (PB-16)
  const viewingOld = owner && current !== last
  // Comments (LB-267, the ChargePoint way): on the version the reader is meant to be on — the
  // newest for the owner, the published one for anyone else (or the draft itself, the only
  // "version" there is, when nothing has been published yet) — and read-only on any other.
  const onLatest = owner ? current === last : (pb.published != null ? current === pb.published : true)
  // the pane beside the sheet, as a request's document has it; a comment being written in it
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [commentDraft, setCommentDraft] = useState<PlaybookCommentDraft | null>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  // too narrow for the playbook and the comments side by side (docked beside the chat, or a
  // small window), the pane is laid over the sheet instead of crushing it (PB-04, PB-05)
  const [shellNarrow, setShellNarrow] = useState(false)
  useLayoutEffect(() => {
    const el = shellRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => entry && setShellNarrow(commentsBeside(entry.contentRect.width) === 'over'))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const comments = usePlaybookComments(row?.id)
  // the version on view, whose threads alone the pane and the badge hold (LB-602): the newest is the
  // server's own number, an older one the number it was stored as
  const viewNewest = viewingDraft || current === last
  const viewVersion = viewNewest ? (comments.currentVersion ?? versions[last]?.number) : versions[current ?? last]?.number
  const shownClauses = latest || viewingDraft ? pb.clauses : (versions[current ?? last]?.snap.clauses ?? pb.clauses)
  const commentClauses: CommentClause[] = useMemo(
    () =>
      shownClauses.map((c) => ({
        key: c.id,
        // a clause of a published version names its stored row without the playbook key in front (PB-23)
        recordId: snapshotClauseKeys(c.id, pb.id).map(clauseRecordId).find(Boolean),
        title: c.topic,
        text: [c.covers, c.preferred, c.preferred_language, c.walkaway, c.walkaway_language, ...c.fallbacks.flatMap((f) => [f.text, f.language])].filter(Boolean).join('\n'),
      })),
    [shownClauses, clauseRecordId, pb.id],
  )
  // select words in a clause and a Comment button appears beside them (the request page's way)
  const selection = useClauseSelection(shellRef, !!row && onLatest)
  const jumpTo = (key: string) =>
    document.querySelector(`.pbv-cl[data-id="${CSS.escape(key)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  // Send to Clavia: the owner's chat on this playbook, started with the thread as its brief —
  // opening the chat, never a bare Legal Admin (`canOpenChat`). An archived playbook's chat takes
  // no message at all (chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message,
  // LB-1359), so there is nothing to send a thread into and the control is not offered.
  const sendToClavia = (brief: string) => {
    if (!canOpenChat || archived) return
    const route = `/chat/${playbookThread(pb)}`
    navigate(route, { state: { brief } })
    openArtifact(playbookArtifact(pb.id), { route })
  }

  // a page of its own (the link's details page) is drawn full, its name menu and all
  const full = (open.fromList && expanded) || !!open.page

  // Opening a version. The versions come in with the playbook, so the one thing that can
  // fail is a snapshot that cannot be read.
  const pick = (i: number) => {
    if (i === current) return
    if (versions[i]?.snap.unreadable) return void toast(OPEN_VERSION_FAILED)
    // for the owner the newest is the playbook itself, editable; nobody else edits
    setVersion(owner && i === last ? null : i)
  }

  // Rename saves once, and says so if it did not, with Retry (the enterprise chat's
  // useRenameArtifact). An older version is never renamed. The header keeps the STORED name
  // until the new one is saved, and Retry marks the name changed again so a rename is sent
  // (obj-lb-playbook.rename.r.a-failed-rename-says-so, LB-1373).
  const renameAttempt = useRef<{ typed: string; back: string } | null>(null)
  const saveRename = async () => {
    const failed = await saveNow()
    if (!failed) {
      renameAttempt.current = null
      return
    }
    // a failed rename keeps the STORED name: the draft goes back to the name it had, so the
    // header shows that one; what was typed is kept for Retry. Putting it back leaves nothing
    // for the save to send, so the debounced pass that follows writes nothing.
    const attempt = renameAttempt.current
    if (attempt) change((p) => void (p.name = attempt.back))
    // this toast is the failure's one notice, not the save banner as well
    clearSaveError()
    toast(RENAME_FAILED, { action: { label: 'Retry', onClick: () => retryRename() } })
  }
  // Retry puts the typed name back in the draft — which is what marks it changed, so the save
  // sends the rename op — and saves again
  const retryRename = () => {
    const attempt = renameAttempt.current
    if (!attempt) return
    change((p) => void (p.name = attempt.typed))
    void saveRename()
  }
  // only the newest is renamed: the name field is drawn for it alone
  const rename = (v: string) => {
    renameAttempt.current = { typed: v, back: pb.name }
    change((p) => void (p.name = v))
    void saveRename()
  }

  const doClose = () => {
    closeTo(open, close, navigate)
  }
  // the conversation it is edited in, with the playbook docked beside it — the
  // editor goes along, because the turn writes through this panel's save path. Opening the
  // CHAT, never a bare Legal Admin (`canOpenChat`)
  const editWithChat = () => {
    if (!canOpenChat || archived) return
    const id = playbookThread(pb)
    const route = `/chat/${id}`
    navigate(route)
    openArtifact(playbookArtifact(pb.id), { route })
  }
  // What the way in asked for: the Playbooks list's row click, and
  // the owner's own link page, open the owner's playbook in its chat
  const location = useLocation()
  const then = (location.state as { then?: 'edit' } | null)?.then
  // a copy just cloned says so once it is on screen (the enterprise chat's useAnnounceClonedCopy)
  const copied = !!(location.state as { copied?: boolean } | null)?.copied
  // who is asking is known only once the row and the signed-in user are read: until then the
  // way in waits, rather than being spent on a panel that does not yet know it is the owner's
  const known = !!row && !me.loading
  useEffect(() => {
    if (copied) {
      navigate(location.pathname, { replace: true, state: null })
      toast(VIEWING_COPY)
      return
    }
    if (!then || !known) return
    navigate(location.pathname, { replace: true, state: null })
    if (then === 'edit') editWithChat()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [then, copied, known])
  const toggleFull = () => {
    if (!expanded) return setExpanded(true)
    if (open.fromList) return editWithChat()
    setExpanded(false)
  }

  // Escape leaves full screen, then closes — never while typing
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.('textarea, input, [contenteditable]')) return
      // an open menu or question takes its own Escape
      if (e.key !== 'Escape' || document.querySelector('.menu, [role="alertdialog"]')) return
      if (publishing || open.page) return
      if (expanded && !open.fromList) setExpanded(false)
      else doClose()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })

  /**
   * Delete: the dialog has asked, so the page closes back to the list and the
   * archive automation goes out at once, with no Undo (LB-599). Its answer — a
   * refusal brings the playbook back — is read then (deletePlaybook.ts).
   */
  const onDelete = () => {
    if (!archiverOrDeleter) return
    deletePlaybook({ key: pb.id, name: pb.name, archive, refresh })
    doClose()
  }

  // Restore on an archived playbook: the archive automation's unarchive always brings it back as
  // a draft (obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft),
  // and the screen says so only when the answer says it unarchived (`unarchiveWords`); the
  // playbook and the list are read again either way (.r.the-screen-reads-it-again-and-says-so).
  const restore = () =>
    oneAtATime(busy, setRunning, 'restore', async () => {
      // the owner, or a Legal Admin on any playbook (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores)
      if (!restorer || !archived) return
      try {
        const result = await archive({ playbookKey: pb.id, action: 'unarchive' })
        toast(unarchiveWords(result).words)
      } catch (failure) {
        toast(failureMessage(failure, NOT_CHANGED))
      }
      refresh(ENTITY.playbook)
      reload()
    })

  // Archive, on purpose, from the title menu (obj-lb-playbook.lb-playbook-archive-archive): a
  // Legal Admin's ALONE now, its own owner included among those refused (decided 2026-11-17,
  // reversing PR #773's owner-archive), on a playbook not archived. What is typed and not saved
  // yet is written first, so nothing lands in the playbook after it is read-only. Only the
  // status changes; the sheet then reads as archived, with Restore as the way back. One press
  // runs once, and the item reads "Archiving…".
  const onArchive = () =>
    oneAtATime(busy, setRunning, 'archive', async () => {
      // a Legal Admin alone (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives)
      if (!archiverOrDeleter || archived || archiveLanding) return
      if (await saveNow()) {
        clearSaveError()
        return void toast("Couldn't save your last changes, so the playbook was not archived. Try again.")
      }
      try {
        const result = await archive({ playbookKey: pb.id, action: 'archive' })
        const said = archiveWords(result, pb.name)
        if (said.ok) setArchiveLanding(true)
        toast(said.words)
      } catch (failure) {
        toast(failureMessage(failure, NOT_CHANGED))
      }
      refresh(ENTITY.playbook)
      reload()
    })

  // Restore version (obj-lb-playbook.lb-playbook-restore-version): the older version on screen
  // is written back into the draft. Typing not saved yet is saved first (.r.two-restores-at-once);
  // nothing is published, so the version number stays and Publish offers the change. Then the
  // sheet goes back to the newest, which now holds that version's clauses. A refusal (an archived
  // playbook: "Restore it to a draft first.") shows the automation's own words.
  const onRestoreVersion = () =>
    oneAtATime(busy, setRunning, 'restore-version', async () => {
      const n = versions[current ?? last]?.number
      if (!owner || archived || !viewingOld || n == null) return
      if (await saveNow()) {
        clearSaveError()
        return void toast("Couldn't save your last changes, so the version was not restored. Try again.")
      }
      // the clause titles as they read before the restore, to name any the automation kept
      const titles = new Map(pb.clauses.map((c) => [c.id, c.topic]))
      try {
        const result = await restoreVersion({ playbookKey: pb.id, number: n })
        setVersion(null)
        toast(restoredVersionWords(n, result, (key) => titles.get(key)))
      } catch (failure) {
        toast(failureMessage(failure, 'This version could not be restored.'))
      }
      refresh(ENTITY.playbook, ENTITY.playbookClause)
      reload()
    })

  const versionsItem: MenuEntry = {
    label: 'Versions',
    icon: 'files',
    run: () => {},
    sub: (closeAll) => (
      <VersionRows
        versions={versions}
        current={current ?? last}
        role="menuitem"
        onPick={(i) => {
          closeAll()
          pick(i)
        }}
      />
    ),
  }
  // The enterprise chat's title menu (ArtifactTitleMenuRows), with the book's own items: the
  // owner gets Rename (not on an older version), Versions (once there is one), Restore version
  // (on an older version), Archive or Restore, then Delete below a rule; no Clone (LB-600)
  // (`titleMenuItems` holds the rules).
  const entries: Record<TitleMenuItem, MenuEntry[]> = {
    rename: [{ label: 'Rename', icon: 'rename', run: () => setRenaming(true) }],
    versions: [versionsItem],
    'restore-version': [
      {
        label: running === 'restore-version' ? 'Restoring…' : 'Restore version',
        icon: 'retry',
        disabled: running != null,
        run: () => void onRestoreVersion(),
      },
    ],
    archive: [
      {
        label: running === 'archive' || archiveLanding ? 'Archiving…' : 'Archive',
        icon: 'archive',
        disabled: running != null || archiveLanding,
        run: () => void onArchive(),
      },
    ],
    // an archived playbook's way back; the list's row menu has no Restore
    restore: [{ label: running === 'restore' ? 'Restoring…' : RESTORE, icon: 'retry', disabled: running != null, run: () => void restore() }],
    delete: [{ rule: true }, { label: 'Delete', icon: 'trash', danger: true, run: () => confirmDelete.ask(pb.name, onDelete) }],
  }
  const titleMenu: MenuEntry[] = titleMenuItems({
    editor: owner,
    ownerOrAdmin,
    editable,
    hasVersions: versions.length > 0,
    viewingOld,
    archived,
    archiverOrDeleter,
  })
    .flatMap((item) => entries[item])
    // Delete alone (a legal admin's menu on someone else's playbook) needs no rule above it
    .filter((entry, i) => !(i === 0 && 'rule' in entry))
  // beside the chat, and for anyone but the owner, once there are two versions to switch
  // between; never on the link page, which is one version
  const switcher = versions.length >= 2 && !open.published && (!full || !owner)

  const lead = leadButton(open)
  // the line or lines under the header: a failed save, an archive. An older version shows no
  // banner, no way back and no restore beside it (canvas.set-version.r.an-older-version-is-read-only),
  // so an archived playbook's band shows on its latest only, as before
  const banner = !!saveError || (archived && !viewingOld)

  return (
    <div className="deck-view" data-kind="playbook" data-banner={String(banner)} data-in={afterOpening ? 'none' : undefined}>
      <header className="deck-top">
        <div className="deck-top-lead">
          {/* Home or Back on the link page, Back to Playbooks over the list (`leadButton`) */}
          {lead && (
            <button className="pbv-back" type="button" aria-label={lead.label} title={lead.label} onClick={doClose}>
              <LeadIcon icon={lead.icon} />
            </button>
          )}
          {/* the artifact's mark beside its name, on the link page and beside a chat */}
          {(open.page || !open.fromList) && (
            <span className="pbv-kind" aria-hidden="true">
              <PlaybookMark />
            </span>
          )}
        </div>
        <div className="deck-top-l">
          <div className="deck-title">
            {full && !renaming && titleMenu.length > 0 ? (
              <button
                className="deck-title-btn"
                type="button"
                title={pb.name || undefined}
                aria-haspopup="menu"
                onClick={(e) => {
                  e.stopPropagation()
                  // the press that opened the title menu is the press that closes it
                  // (chat-thread.r.the-name-menu-closes-on-a-second-press)
                  const el = e.currentTarget
                  setPop((p) => (p?.kind === 'title' && p.anchor === el ? null : { kind: 'title', anchor: el }))
                }}
              >
                <span className="deck-title-name">{pb.name || PLACEHOLDER}</span>
                <span className="caret" aria-hidden="true" />
              </button>
            ) : editable ? (
              <NameField pb={pb} onRename={rename} autoFocus={renaming} onDone={() => setRenaming(false)} />
            ) : (
              <span className="deck-title-name" title={pb.name || undefined}>
                {pb.name || PLACEHOLDER}
              </span>
            )}
          </div>
          {/* opens the playbook's own CHAT: the owner, or an actual chat editor — not a bare
              Legal Admin (`canOpenChat`); steps aside while the name is being renamed */}
          {full && canOpenChat && !renaming && (
            // an archived playbook is restored before it is worked on (PB-10)
            !archived && (
            // its hint, as the book has it (chat-thread.playbook-thread.t.edit-with-chat)
            <button className="xp-btn xp-edit" type="button" title="Open the conversation and change this" onClick={editWithChat}>
              <span className="xp-lock" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: BUBBLE }} />
              </span>
              Edit with chat
            </button>
            )
          )}
        </div>
        <div className="deck-top-actions">
          {saving && (
            <span className="xp-btn" aria-live="polite" data-state="off">
              Saving…
            </span>
          )}
          {switcher && (
            <button
              className="ver-btn"
              type="button"
              aria-haspopup="dialog"
              aria-label="Switch version"
              onClick={(e) => {
                e.stopPropagation()
                setPop({ kind: 'ver', anchor: e.currentTarget })
              }}
            >
              <span className="ver-tag">v{versions[current ?? last]?.number ?? (current ?? last) + 1}</span>
              <span className="caret" aria-hidden="true" />
            </button>
          )}
          {/* a read-only canvas marks the version it is reading, the number the Playbooks list's
              Version cell shows for this playbook; the owner's own canvas shows none, since the
              newest is what they edit (canvas.open-playbook.r.always-starts-at-the-latest-version,
              dec.2026-11-29.a-read-only-playbook-shows-its-version) */}
          {!switcher && readOnlyVersion != null && (
            <span className="ver-mark" data-version-mark="">
              <span className="ver-tag">v{readOnlyVersion}</span>
            </span>
          )}
          {/* the document bar's Comment button; anyone who can see it comments (LB-267) */}
          {row && (
            <PlaybookCommentButton
              open={commentsOpen}
              count={openCount(comments.threads.filter((t) => onVersion(t, viewVersion, viewNewest)))}
              onToggle={() => {
                setCommentsOpen((v) => !v)
                setCommentDraft(null)
              }}
            />
          )}
          {/* the owner's, or a Legal Admin's (`publisher`,
              obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes),
              and always "Publish", as the enterprise chat's header has it; gone while the
              app's settings turn sharing off, as its CanvasPublishButton is */}
          {/* not on an archived playbook (Restore it first), nor on an older version (PB-10, PB-16) */}
          {publisher && sharingOn(sharing) && !archived && !viewingOld && (
            <button
              className="xp-btn xp-publish"
              type="button"
              data-scope="off"
              data-state="off"
              onClick={(e) => {
                e.stopPropagation()
                setPop(null)
                setPublishing(true)
              }}
            >
              <span className="xp-lock" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PLAY }} />
              </span>
              Publish
            </button>
          )}
          {!full && !open.page && (
            <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={toggleFull}>
              <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
            </button>
          )}
          {!open.page && (
            <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={doClose}>
              <Ic d={CLOSE_D} />
            </button>
          )}
        </div>
      </header>

      {/* a save that failed must not be silent: the text is on screen but not
          in the records, and only the editor knows that */}
      {banner && (
        <div className="deck-banners">
          {saveError && (
            <div className="ver-banner" role="alert">
              <span className="ver-banner-t">
                {saveError}
                {saveCanBeRetried(saveError) ? ' Your changes are still on screen — edit again to retry.' : ''}
              </span>
            </div>
          )}
          {/* an archived playbook says so; Restore is the way back to working on it (PB-10),
              for the owner or a Legal Admin (`restorer`) */}
          {archived && !viewingOld && (
            <div className="ver-banner" role="status">
              <span className="ver-banner-t">
                <b>Archived</b> · read-only{restorer ? '. Restore it to edit or publish it.' : ''}
              </span>
              {restorer && (
                <span className="ver-banner-a">
                  <button className="btn" type="button" disabled={running != null} onClick={() => void restore()}>
                    {running === 'restore' ? 'Restoring…' : RESTORE}
                  </button>
                </span>
              )}
            </div>
          )}
        </div>
      )}

      <div
        className="artifact-shell"
        ref={shellRef}
        data-readonly={String(!latest)}
        data-comments={commentsOpen && row ? (shellNarrow ? 'over' : 'on') : undefined}
      >
        <PlaybookView key={`${pb.id}:${current}`} pb={pb} vi={latest || viewingDraft ? null : current} change={change} newClause={newClause} readOnly={archived || viewingDraft} />
        {commentsOpen && row && (
          <PlaybookCommentsPane
            playbookId={row.id}
            comments={comments}
            clauses={commentClauses}
            canComment={onLatest}
            version={viewVersion}
            newest={viewNewest}
            // gates Send to Clavia, which opens the playbook's own chat — never a bare Legal
            // Admin (`canOpenChat`), and never on an archived playbook, whose chat takes no
            // message (LB-1359)
            isOwner={canOpenChat && !archived}
            editing={editable}
            draft={commentDraft}
            onDraft={setCommentDraft}
            onJump={jumpTo}
            onSendToClavia={sendToClavia}
          />
        )}
      </div>
      {selection.selected && (
        <SelectionButton
          at={selection.selected}
          onPick={() => {
            const at = selection.selected!
            setCommentDraft({ clauseKey: at.clauseKey, quote: at.quote })
            setCommentsOpen(true)
            selection.clear()
          }}
        />
      )}

      {pop?.kind === 'ver' && <VersionMenu anchor={pop.anchor} versions={versions} current={current ?? last} onPick={pick} onClose={closePop} />}
      {publishing && publisher && row && (
        <PublishPlaybookDialog pb={pb} row={row} saveNow={saveNow} onPublished={reload} onClose={() => setPublishing(false)} />
      )}
      {pop?.kind === 'title' && <PopMenu anchor={pop.anchor} items={titleMenu} onClose={closePop} />}
      {confirmDelete.dialog}
    </div>
  )
}

/**
 * The playbook the panel is showing, read live.
 *
 * `entityId` is a `playbook_key`, which is the handle the whole app and all four
 * automations use — not a record id. Its own component, so the editor's hooks
 * only run while a playbook is actually open.
 */
export default function PlaybookArtifactLive({ entityId: playbookKey }: { entityId: string }) {
  const editor = usePlaybookEditor(playbookKey)
  const { playbook, loading, error, row } = editor
  const me = useSignedInUser()
  // anyone the playbook's chat is shared with sees it (LB-637), the URL-case fallback (LB-913)
  // included — the same `usePlaybookChatAccess` the chat page's own gate reads, so this panel
  // never shows "you need access" beside a chat that let the person in
  const chat = usePlaybookChatAccess(row, playbookKey, me.userId)

  if (error) {
    return <PlaybookGone>This playbook could not be loaded. Check your connection and try again.</PlaybookGone>
  }
  // a playbook this person may not see is not shown, however they got here (the app's
  // rule: see `@/data/playbookAccess`); a Legal Admin sees every playbook
  // (obj-lb-playbook.r.an-admin-reads-drafts-too)
  // nothing of the playbook shows until it is known whether this person may see it: drawn
  // while their chat rights load, a playbook they may not see flashed before the block
  if (playbook && (me.loading || (row && chat.loading))) {
    return <PlaybookOpening closable>Opening the playbook…</PlaybookOpening>
  }
  if (playbook && row && !canSee(row, { userId: me.userId, admin: isLegalAdmin(me), chat: chat.rights })) {
    return <ArtifactBlocked kind="access" />
  }
  if (playbook && me.loading) {
    return <PlaybookOpening closable>Opening the playbook…</PlaybookOpening>
  }
  if (playbook) {
    return <PlaybookArtifact key={playbookKey} pb={playbook} editor={editor} />
  }
  if (!playbookIsGone({ loading, row })) {
    return <PlaybookOpening closable>Opening the playbook…</PlaybookOpening>
  }
  return <PlaybookGone>This playbook no longer exists.</PlaybookGone>
}

/** Close the canvas, and leave the page it was opened on: a playbook opened full screen — from a
 *  list or from its link — goes back to the Playbooks list, and so does the canvas over the list;
 *  one beside a chat goes nowhere (canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list). */
export function closeTo(open: Pick<OpenArtifact, 'page' | 'fromList'>, close: () => void, navigate: (to: string) => void) {
  close()
  if (open.page || open.fromList) navigate('/playbooks')
}

function LeadIcon({ icon }: { icon: 'home' | 'back' }) {
  return icon === 'home' ? (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 7.2 8 2.8l5.5 4.4V13a.8.8 0 0 1-.8.8H9.6V10H6.4v3.8H3.3a.8.8 0 0 1-.8-.8z" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

/**
 * The words for a playbook that is gone or could not be read, inside the canvas's own header, so
 * the page always has its way out: Back to Playbooks (Back or Home on the link page) and Close,
 * as on any open playbook (canvas.close, LB-1151). The canvas still stays open on its handle until
 * the person leaves (canvas.r.the-frame-never-checks-what-it-points-at).
 */
function PlaybookGone({ children }: { children: ReactNode }) {
  const open = useArtifactStore((s) => s.open)
  const navigate = useNavigate()
  if (!open) return <div className="pbv-gone">{children}</div>
  const lead = leadButton(open)
  const doClose = () => closeTo(open, useArtifactStore.getState().close, navigate)
  return (
    <div className="deck-view" data-kind="playbook">
      <header className="deck-top">
        <div className="deck-top-lead">
          {lead && (
            <button className="pbv-back" type="button" aria-label={lead.label} title={lead.label} onClick={doClose}>
              <LeadIcon icon={lead.icon} />
            </button>
          )}
        </div>
        <div className="deck-top-l" />
        <div className="deck-top-actions">
          {!open.page && (
            <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={doClose}>
              <Ic d={CLOSE_D} />
            </button>
          )}
        </div>
      </header>
      <div className="pbv-gone">{children}</div>
    </div>
  )
}

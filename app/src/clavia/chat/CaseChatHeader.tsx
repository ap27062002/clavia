// The header of a saved conversation on New Chat and /chat/c/<id>: the enterprise chat's chat
// header — the title with its menu (Pin, Rename, Delete), Share, and the Comment button with its
// panel. Each control shows only to someone the chat gives the right for it, as there:
// Rename needs EDIT, Delete needs DELETE, Share needs SHARE, the composer needs CREATE.
//
// A chat the platform will not show the person (no VIEW) quietly becomes a new chat, as the
// enterprise chat's does: no message, no request for access.
import type { ChatCapabilities } from '@/data/chatShare'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import PopMenu, { MI, type MenuEntry } from '@/clavia/chat/PopMenu'
import RenameChatDialog from '@/clavia/chat/RenameChatDialog'
import { ShareButton } from '@/clavia/chat/ShareChat'
import { ChatCommentsPanel, CommentsButton } from '@/clavia/chat/ChatComments'
import { useCaseControls } from '@/clavia/chat/caseControls'
import { hideConversationWhile, useCaseAccess } from '@/data/chatShare'

/** One of the chat's outputs, listed under "Outputs and files": its name and how to open it. */
export interface ChatOutput {
  label: string
  open: () => void
}

/** Whether the header draws Outputs and files: only while it lists two or more. With one, Open <the name> already opens
 *  it, and two controls doing one thing read as two things (dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more,
 *  LB-2129). */
export const showsOutputs = (outputs: ChatOutput[] | undefined): outputs is ChatOutput[] => (outputs?.length ?? 0) >= 2

/** The header's quick link to the one thing this chat is about: its name, and how to open it
 *  beside the conversation. The same control the main chat's header draws (LB-1152). */
export interface ChatQuickLink {
  name: string
  open: () => void
}

export default function CaseChatHeader({
  onCanSend,
  onGone,
  outputs,
  back,
  onHide,
  resumeId,
  grant,
  quickLink,
}: {
  /** what the app lets the person do in this chat on top of its sharing (a Legal Admin in a playbook's chat, LB-997) */
  grant?: ChatCapabilities
  onCanSend: (canSend: boolean) => void
  /** the saved chat this copilot was opened on, known before the copilot's own status reports
   *  it. Without it the first renders read as a brand-new chat — send allowed, nothing hidden —
   *  so a Commenter saw the message box for about a second (found on local/QA, 18 Nov) */
  resumeId?: string
  /** where to go once the conversation is deleted; Home when left out */
  onGone?: () => void
  /** what the chat has made, when it has a header button for them (LB-229); drawn only for two or more (LB-2129) */
  outputs?: ChatOutput[]
  /** the one thing this chat is about, when it has a header shortcut to it (LB-1152); none, none */
  quickLink?: ChatQuickLink
  /** the way back to what the chat is about, before its title (LB-604); none, nothing */
  back?: ReactNode
  /** whether the conversation beside this header should stay off screen right now — its access
   *  is still loading, or it came back denied and the redirect below has not landed yet. The
   *  caller owns the turns themselves (this header does not), so it is told, not shown */
  onHide?: (hidden: boolean) => void
}) {
  const { chatId, isGenerating } = useCopilotStatus()
  const navigate = useNavigate()
  const caseId = chatId && chatId !== 'new' ? chatId : resumeId && resumeId !== 'new' ? resumeId : undefined
  const chatCase = useCaseControls(caseId, { busy: isGenerating, onGone: onGone ?? (() => navigate('/')), grant })
  const [menu, setMenu] = useState<{ anchor: HTMLElement; items: MenuEntry[] } | null>(null)
  const [renaming, setRenaming] = useState(false)
  const [commenting, setCommenting] = useState(false)

  const canSend = chatCase?.can.canSend ?? true
  useEffect(() => onCanSend(canSend), [canSend, onCanSend])

  const denied = !!chatCase?.denied
  // a chat that reads back as nothing was deleted: it goes where `onGone` says, as after a
  // delete here (a playbook's chat goes back to its playbook, LB-1171); one refused goes Home
  const gone = !!chatCase?.gone
  // the sharing read can come back empty before the record read says the chat is gone: wait
  // for it when there is somewhere better than Home to go
  const waiting = !!onGone && !!chatCase?.reading
  const leave = useRef(onGone)
  useEffect(() => {
    leave.current = onGone
  })
  useEffect(() => {
    if (gone && leave.current) leave.current()
    else if (denied && !waiting) navigate('/', { replace: true })
  }, [denied, gone, waiting, navigate])

  const hiding = hideConversationWhile(caseId, { loading: !!chatCase?.loading, denied })
  useEffect(() => onHide?.(hiding), [hiding, onHide])

  // a new chat has no header until its first message has made it a saved conversation; a
  // resumed one has none while its conversation is hidden either, so a person the chat is not
  // shared with never sees its title before the redirect (found on local/QA, 18 Nov)
  if (!chatCase || hiding) return null
  const title = chatCase.title ?? 'New chat'
  const items: MenuEntry[] = [
    // a reopened chat keeps Pin, as the request chat's header has it (LB-354), and its menu is
    // drawn the same way: the P / R / D key hints, and a rule above Delete
    { label: chatCase.pinned ? 'Unpin' : 'Pin', icon: 'pin', keyHint: 'P', run: chatCase.togglePin },
    ...(chatCase.can.canEdit ? [{ label: 'Rename', icon: 'rename' as const, keyHint: 'R', run: () => setRenaming(true) }] : []),
    ...(chatCase.can.canDelete
      ? [{ rule: true as const }, { label: 'Delete', icon: 'trash' as const, keyHint: 'D', danger: true, run: chatCase.askDelete }]
      : []),
  ]

  return (
    <>
      <header className="thread-head cv-case-head">
        {back}
        <button
          className="thread-title"
          type="button"
          aria-haspopup="menu"
          onClick={(e) => {
            e.stopPropagation()
            const el = e.currentTarget
            // the press that opened the name menu is the press that closes it
            // (chat-thread.r.the-name-menu-closes-on-a-second-press)
            setMenu((m) => (m?.anchor === el ? null : { anchor: el, items }))
          }}
        >
          <span className="thread-title-text">{title}</span>
          <span className="caret" aria-hidden="true" />
        </button>
        <div className="thread-share">
          <ShareButton key={chatCase.caseId} caseId={chatCase.caseId} />
        </div>
        {quickLink ? (
          <button
            className="icon-btn icon-btn-canvas"
            type="button"
            aria-label={`Open ${quickLink.name}`}
            title={quickLink.name}
            onClick={quickLink.open}
          >
            <MI g="files" />
          </button>
        ) : null}
        {showsOutputs(outputs) ? (
          <button
            className="icon-btn icon-btn-canvas"
            type="button"
            aria-label="Outputs and files"
            title="Outputs and files"
            aria-haspopup="menu"
            onClick={(e) => {
              e.stopPropagation()
              setMenu({ anchor: e.currentTarget, items: outputs.map((o) => ({ label: o.label, icon: 'files' as const, run: o.open })) })
            }}
          >
            <MI g="files" />
          </button>
        ) : null}
        <CommentsButton open={commenting} onToggle={() => setCommenting((o) => !o)} />
      </header>
      {menu && <PopMenu anchor={menu.anchor} items={menu.items} onClose={() => setMenu(null)} />}
      {renaming && <RenameChatDialog name={title} onClose={() => setRenaming(false)} onSave={(name) => chatCase.rename(name)} />}
      {commenting ? (
        <ChatCommentsPanel caseId={chatCase.caseId} ownerId={chatCase.ownerId} canComment={chatCase.can.canComment} onClose={() => setCommenting(false)} />
      ) : null}
      {chatCase.dialog}
    </>
  )
}

/**
 * A chat shown with no header (an Ask About Request chat reopened by `?case=`): no controls,
 * only whether the person may write in it, so a Commenter gets no composer there either
 * (LB-621) — and, same as the header above, whether the platform will show them the chat at
 * all (chat-thread.r.only-the-starter-may-read-it). `onDenied` is told once, so the caller can
 * open a new chat instead, as the decision says; `onHide` while that has not landed yet, or the
 * access is still being read, so the caller never shows a stranger's turns in the meantime.
 */
export function CaseSendWatch({
  onCanSend,
  onDenied,
  onHide,
}: {
  onCanSend: (canSend: boolean) => void
  onDenied?: () => void
  onHide?: (hidden: boolean) => void
}) {
  const { chatId } = useCopilotStatus()
  const caseId = chatId && chatId !== 'new' ? chatId : undefined
  const access = useCaseAccess(caseId)
  useEffect(() => onCanSend(access.canSend), [access.canSend, onCanSend])
  useEffect(() => {
    if (caseId && access.denied) onDenied?.()
  }, [caseId, access.denied, onDenied])
  const hiding = hideConversationWhile(caseId, access)
  useEffect(() => onHide?.(hiding), [hiding, onHide])
  return null
}

// The header of a saved conversation on New Chat and /chat/c/<id>: the enterprise chat's chat
// header — the title with its menu (Pin, Rename, Delete), Share, and the Comment button with its
// panel. Each control shows only to someone the chat gives the right for it, as there:
// Rename needs EDIT, Delete needs DELETE, Share needs SHARE, the composer needs CREATE.
//
// A chat the platform will not show the person (no VIEW) quietly becomes a new chat, as the
// enterprise chat's does: no message, no request for access.
import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import { toast } from 'sonner'
import PopMenu, { MI, type MenuEntry } from '@/clavia/chat/PopMenu'
import RenameChatDialog from '@/clavia/chat/RenameChatDialog'
import { ShareButton } from '@/clavia/chat/ShareChat'
import { ChatCommentsPanel, CommentsButton } from '@/clavia/chat/ChatComments'
import { useCaseControls } from '@/clavia/chat/caseControls'
import { useCaseAccess } from '@/data/chatShare'

/** One of the chat's outputs, listed under "Outputs and files": its name and how to open it. */
export interface ChatOutput {
  label: string
  open: () => void
}

export default function CaseChatHeader({
  onCanSend,
  onGone,
  outputs,
  back,
}: {
  onCanSend: (canSend: boolean) => void
  /** where to go once the conversation is deleted; Home when left out */
  onGone?: () => void
  /** what the chat has made, when it has a header button for them (LB-229); none, no button */
  outputs?: ChatOutput[]
  /** the way back to what the chat is about, before its title (LB-604); none, nothing */
  back?: ReactNode
}) {
  const { chatId, isGenerating } = useCopilotStatus()
  const navigate = useNavigate()
  const caseId = chatId && chatId !== 'new' ? chatId : undefined
  const chatCase = useCaseControls(caseId, { busy: isGenerating, onGone: onGone ?? (() => navigate('/')) })
  const [menu, setMenu] = useState<{ anchor: HTMLElement; items: MenuEntry[] } | null>(null)
  const [renaming, setRenaming] = useState(false)
  const [commenting, setCommenting] = useState(false)

  const canSend = chatCase?.can.canSend ?? true
  useEffect(() => onCanSend(canSend), [canSend, onCanSend])

  const denied = !!chatCase?.denied
  useEffect(() => {
    if (denied) navigate('/', { replace: true })
  }, [denied, navigate])

  // a new chat has no header until its first message has made it a saved conversation
  if (!chatCase) return null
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
            setMenu({ anchor: e.currentTarget, items })
          }}
        >
          <span className="thread-title-text">{title}</span>
          <span className="caret" aria-hidden="true" />
        </button>
        <div className="thread-share">
          <ShareButton key={chatCase.caseId} caseId={chatCase.caseId} />
        </div>
        {outputs ? (
          <button
            className="icon-btn icon-btn-canvas"
            type="button"
            aria-label="Outputs and files"
            title="Outputs and files"
            aria-haspopup="menu"
            onClick={(e) => {
              e.stopPropagation()
              if (!outputs.length) return void toast('No files in this conversation yet.')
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
 * only whether the person may write in it, so a Commenter gets no composer there either (LB-621).
 */
export function CaseSendWatch({ onCanSend }: { onCanSend: (canSend: boolean) => void }) {
  const { chatId } = useCopilotStatus()
  const { canSend } = useCaseAccess(chatId && chatId !== 'new' ? chatId : undefined)
  useEffect(() => onCanSend(canSend), [canSend, onCanSend])
  return null
}

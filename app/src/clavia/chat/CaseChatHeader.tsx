// The header of a saved conversation on New Chat and /chat/c/<id>: the enterprise chat's chat
// header — the title with its menu (Rename, Delete), Share, and the Comment button with its
// panel. Each control shows only to someone the chat gives the right for it, as there:
// Rename needs EDIT, Delete needs DELETE, Share needs SHARE, the composer needs CREATE.
//
// A chat the platform will not show the person (no VIEW) quietly becomes a new chat, as the
// enterprise chat's does: no message, no request for access.
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import RenameChatDialog from '@/clavia/chat/RenameChatDialog'
import { ShareButton } from '@/clavia/chat/ShareChat'
import { ChatCommentsPanel, CommentsButton } from '@/clavia/chat/ChatComments'
import { useCaseControls } from '@/clavia/chat/caseControls'

export default function CaseChatHeader({
  onCanSend,
  onGone,
}: {
  onCanSend: (canSend: boolean) => void
  /** where to go once the conversation is deleted; Home when left out */
  onGone?: () => void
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
    ...(chatCase.can.canEdit ? [{ label: 'Rename', icon: 'rename' as const, run: () => setRenaming(true) }] : []),
    ...(chatCase.can.canDelete ? [{ label: 'Delete', icon: 'trash' as const, danger: true, run: chatCase.askDelete }] : []),
  ]

  return (
    <>
      <header className="thread-head cv-case-head">
        <button
          className="thread-title"
          type="button"
          aria-haspopup="menu"
          disabled={!items.length}
          onClick={(e) => {
            e.stopPropagation()
            setMenu({ anchor: e.currentTarget, items })
          }}
        >
          <span className="thread-title-text">{title}</span>
          {items.length ? <span className="caret" aria-hidden="true" /> : null}
        </button>
        <div className="thread-share">
          <ShareButton key={chatCase.caseId} caseId={chatCase.caseId} />
        </div>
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

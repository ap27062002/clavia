// Area F — Edit with Chat in the template page header: opens the template's conversation with the template
// beside it, the Playbook way; a template with no conversation gets a new empty chat, linked by its first
// message; a Commenter opens it to read; an archived template, or someone not shared, gets no button
// (feat.template-edit-with-chat.scope.open, legal-template.start-editing-with-chat.r.who-may-send).
import { useNavigate } from 'react-router-dom'
import { useBesideChat } from '@/clavia/templates/chat/beside'
import { CHAT_BUBBLE } from '@/clavia/templates/chat/marks'
import { usePage } from '@/clavia/templates/page/context'
import { editChatIdFor } from '@/clavia/templates/chat/templateChat'
import { chatRightsOf } from '@/clavia/templates/chat/rights'

export default function EditWithChatButton() {
  const { t, can, viewer, serverRead } = usePage()
  const navigate = useNavigate()
  // beside its own conversation the page has no Edit with Chat: the chat is already open (artifacts.js: "Beside a chat
  // the panel is too narrow to spend the width")
  const beside = useBesideChat()
  if (beside) return null
  if (t.status === 'archived' || t.deleted) return null
  // who may send: the page's `can` (pageRead's rightsSay for a template the server read, who.ts for one only the store
  // holds); who only reads: the same source the chat beside uses (chat/rights.ts), so the button and its chat agree
  const sends = can('edit-with-chat')
  // a Commenter reads the conversation; with none yet there is nothing to read
  // PM: the book says a Commenter "reads it and cannot send" but not whether they see the button before a chat exists
  const reads = !sends && chatRightsOf(t, viewer, serverRead ? { rights: serverRead.rights } : undefined).commenter && !!t.chatId
  if (!sends && !reads) return null
  return (
    <button className="xp-btn tc-ewc" type="button" title="Open the conversation and change this" onClick={() => navigate(`/chat/${editChatIdFor(t)}`, { state: { beside: t.id } })}>
      <span className="xp-lock tc-ewc-ic">{CHAT_BUBBLE}</span>
      Edit with Chat
    </button>
  )
}

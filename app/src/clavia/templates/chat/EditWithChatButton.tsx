// Area F — Edit with Chat in the template page header: opens the template's conversation with the template
// beside it, the Playbook way; a template with no conversation gets a new empty chat, linked by its first
// message; a Commenter opens it to read; an archived template, or someone not shared, gets no button
// (feat.template-edit-with-chat.scope.open, legal-template.start-editing-with-chat.r.who-may-send).
import { useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import { usePage } from '@/clavia/templates/page/context'
import { editChatIdFor } from '@/clavia/templates/chat/templateChat'
import { shareRoleOf } from '@/clavia/templates/who'

export default function EditWithChatButton() {
  const { t, can, viewer } = usePage()
  const navigate = useNavigate()
  if (t.status === 'archived' || t.deleted) return null
  const sends = can('edit-with-chat')
  // a Commenter reads the conversation; with none yet there is nothing to read
  // PM: the book says a Commenter "reads it and cannot send" but not whether they see the button before a chat exists
  const reads = !sends && shareRoleOf(t, viewer.person) === 'commenter' && !!t.chatId
  if (!sends && !reads) return null
  return (
    <button className="btn tc-ewc" type="button" onClick={() => navigate(`/chat/${editChatIdFor(t)}`, { state: { beside: t.id } })}>
      <ClaviaQuill tone="paper" className="tc-ewc-quill" />
      Edit with Chat
    </button>
  )
}

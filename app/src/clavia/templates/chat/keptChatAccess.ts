// LB-1992 — who the app lets into the chat a template keeps, from the template's own rights, on top of the chat's own
// sharing. A template's conversation is read by its owner, every Legal Admin and the people on its one share list,
// whoever started it; the owner, Legal Admins and Editors send in it, and a Commenter only reads
// (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people,
// legal-template.start-editing-with-chat.r.who-may-send, r.a-commenter-reads-and-cannot-send). The chat's own share is
// not that list for someone the chat itself never named, so without this the chat header sent them Home. The playbook
// chat does the same for a Legal Admin (PlaybookAgentThread's ADMIN_IN_PLAYBOOK_CHAT, LB-997).
//
// The grant is for the chat the template keeps only (legal-template.f.conversation): any other `?case=` is opened on
// its own sharing. Someone the server's rights do not let see the template's draft gets nothing, so the chat header
// keeps them out as before.
import type { ChatCapabilities } from '@/data/chatShare'
import { rightsSay, type PageRead } from '@/clavia/templates/page/pageRead'

/** legal-template.start-editing-with-chat.t.commenter-box */
export const COMMENTER_BOX = 'You can comment on this template but not change it.'
/** legal-template.edit-with-chat-land-the-change.t.archived-box */
export const ARCHIVED_BOX = 'This template is archived. Restore it to a draft to change it.'

export interface KeptChatAccess {
  /** the template's rights are known: until then the chat is not opened, so nobody is sent Home on a guess */
  settled: boolean
  /** what the template lets the person do in its kept chat; none, the chat's own sharing alone decides */
  grant?: ChatCapabilities
  /** the box is shut, and these words say why in its place */
  shut?: string
}

export function keptChatAccessOf(read: PageRead, chatId: string): KeptChatAccess {
  // a read still going, or one that did not land (a timeout, no answer): not known yet, so nobody is sent Home on a
  // guess and no grant is given on a failure; the gate reads again
  if (read.kind === 'loading' || read.kind === 'failed') return { settled: false }
  const t = read.kind === 'ready' && read.server ? read.answer?.template : undefined
  const rights = read.kind === 'ready' ? read.rights : undefined
  // refused, gone, or a template that keeps another chat (or none): the chat's own sharing decides
  if (!t || !rights || !t.chatId || t.chatId !== chatId) return { settled: true }
  // the owner, a Legal Admin, an Editor or a Commenter of the template (Read's `seeDraft`); anyone else gets nothing
  if (!rights.seeDraft) return { settled: true }
  const send = rightsSay('edit-with-chat', rights, t.status) ?? false
  return {
    settled: true,
    // reading and commenting for all of them, sending for who may change the template; never renaming, deleting or
    // sharing the chat itself, which stays its starter's
    grant: { canSend: send, canComment: true, canEdit: false, canDelete: false, canShare: false },
    shut: t.status === 'archived' ? ARCHIVED_BOX : send ? undefined : COMMENTER_BOX,
  }
}

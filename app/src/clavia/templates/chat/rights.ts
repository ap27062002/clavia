// Area F — who may see a template beside its conversation, send in that conversation, or only read it, from the
// same source the template page and its Edit with Chat button use: the server's rights for a template the server
// read (page/pageRead.ts rightsSay), who.ts for one only the store holds
// (legal-template.start-editing-with-chat.r.who-may-send, r.a-commenter-reads-and-cannot-send).
import { useEffect } from 'react'
import type { Template } from '@/clavia/data/templates'
import { setServerMaySend } from '@/clavia/templates/api/chat'
import { rightsSay, useTemplatePage, type PageRights } from '@/clavia/templates/page/pageRead'
import { can, maySee, shareRoleOf, useViewer, type Viewer } from '@/clavia/templates/who'

export interface ChatRights {
  /** the server is still answering: nothing is shut or refused on a guess */
  loading: boolean
  /** may see the template beside the chat */
  see: boolean
  /** may send in its conversation */
  send: boolean
  /** a Commenter: reads the conversation, its box shut */
  commenter: boolean
}

/** The decision itself. `rights`: the server's rights when the server read the template; `refused`: it would not. */
export function chatRightsOf(t: Template | undefined, viewer: Viewer, server?: { rights?: PageRights; refused?: boolean }): Omit<ChatRights, 'loading'> {
  if (!t) return { see: false, send: false, commenter: false }
  if (server?.refused) return { see: false, send: false, commenter: false }
  if (server) {
    const rights = server.rights ?? {}
    const send = rightsSay('edit-with-chat', rights, t.status) ?? false
    return { see: true, send, commenter: !send && rights.role === 'commenter' }
  }
  const send = can('edit-with-chat', t, viewer)
  return { see: maySee(t, viewer.person), send, commenter: !send && shareRoleOf(t, viewer.person) === 'commenter' }
}

/** The rights of the person on the template beside a chat; also tells the engine, so a send it would refuse is refused alike. */
export function useChatRights(t: Template | undefined): ChatRights {
  const viewer = useViewer()
  // the server knows a template by its key, as the page asks for it (PageShell)
  const read = useTemplatePage(t ? (t.serverKey ?? t.id) : undefined)
  const server = read.kind === 'ready' && read.server ? { rights: read.rights } : read.kind === 'no-access' ? { refused: true } : undefined
  const loading = read.kind === 'loading'
  const r = chatRightsOf(t, viewer, server)
  const id = t?.id
  const serverSend = server ? r.send : undefined
  useEffect(() => {
    if (!id) return
    setServerMaySend(id, serverSend)
  }, [id, serverSend])
  return { loading, ...r }
}

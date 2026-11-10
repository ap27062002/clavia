// When Clavia proposes edits to a request's document from a chat (LB-512,
// legal-document.propose-edits-by-chat), the request's own document opens beside the chat: the
// request page's editor and toolbar (RequestDocumentArtifact), never a separate doc. Mounted
// inside the copilot's provider in New Chat and in the request's Ask chat.
//
// The propose_edit tool posts a `legal_document` canvas the copilot cannot draw, and the copilot
// hands an app no tool events, so once a reply ends the conversation is read back and searched for
// that canvas (`proposalsIn`). A new proposal opens its document. A refusal posts none: Clavia says
// why in its reply. A chat reopened from History opens the document of its newest proposal.
// Each proposal is acted on once, so closing the panel keeps it closed until Clavia proposes again.
//
// LB-513: a document or comparison Clavia adds from the chat (the same canvas, `action: "added"`)
// opens the same way. It is new, so the request's documents are read again before the panel opens:
// a read made before it was added would say it is no longer on the request.
import { useEffect, useRef, useState } from 'react'
import { useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { requestDocumentArtifact } from '@/clavia/artifact/getArtifactState'
import { ENTITY, useRefreshCached } from '@/data'
import { useReadConversation } from '@/data/copilotCase'
import { proposalKey, proposalsIn, type ProposalInChat } from '@/data/proposeEdit'

const real = (id: string | undefined) => (id && id !== 'new' ? id : undefined)

/** Opens the answer's document beside the chat, for the address the chat is at now. */
function openDocument(p: ProposalInChat) {
  const { documentId, requestNumber } = p.doc
  useArtifactStore.getState().openArtifact(requestDocumentArtifact(documentId, requestNumber, proposalKey(p)), { route: window.location.pathname })
}

export default function ProposedEditPanel() {
  const { chatId, isGenerating } = useCopilotStatus()
  const read = useReadConversation()
  const refresh = useRefreshCached()
  // the chat on show now, for an answer that arrives after the person moved to another
  const onShow = useRef(chatId)
  onShow.current = chatId
  // a conversation this mount opened (History, a ?case= link) is a reopening: its answers are
  // not new. One the mount starts has none before its first reply.
  const [reopened] = useState(() => real(chatId))
  const seen = useRef<{ chatId?: string; keys: Set<string>; read: boolean }>({ keys: new Set(), read: false })
  // the copilot can say it stopped answering while the conversation is still going: read again
  // until the conversation itself says it is done (the platform's fast poll, 3s)
  const [again, setAgain] = useState(0)

  useEffect(() => {
    const id = real(chatId)
    if (!id || isGenerating) return
    const run: { gone: boolean; timer?: ReturnType<typeof setTimeout> } = { gone: false }
    // `read` changes once the copilot config is read: until then it answers nothing
    void read(id)
      .then((got) => {
        if (run.gone || !got) return
        if (got.generating) run.timer = setTimeout(() => setAgain((n) => n + 1), 3000)
        if (seen.current.chatId !== id) seen.current = { chatId: id, keys: new Set(), read: false }
        const s = seen.current
        const all = proposalsIn(got.messages)
        const fresh = all.filter((p) => !s.keys.has(proposalKey(p)))
        fresh.forEach((p) => s.keys.add(proposalKey(p)))
        const first = !s.read
        s.read = true
        if (first && reopened === id) {
          const last = all.at(-1)
          if (last) openDocument(last)
          return
        }
        const newest = fresh.at(-1)
        if (!newest) return
        // the documents and their Activity lines changed, on show or not; open once they are read
        void refresh(ENTITY.legalDocument, ENTITY.legalActivity)
          .catch(() => undefined)
          .then(() => {
            // only while this chat is still the one on show
            if (real(onShow.current) === id) openDocument(newest)
          })
      })
      .catch(() => undefined)
    return () => {
      run.gone = true
      clearTimeout(run.timer)
    }
  }, [chatId, isGenerating, read, refresh, reopened, again])
  return null
}

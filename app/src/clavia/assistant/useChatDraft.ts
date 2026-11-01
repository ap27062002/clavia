// The draft the open Submit with AI chat is building. The read is shared by every caller (the
// same query), so only the chat screen keeps it fresh (useChatDraftRefresh): read again when a
// reply ends and every few seconds while one runs, so the card and the chat's title follow the
// agent's update_draft calls as they land.
import { useEffect, useRef } from 'react'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { useDraftForChat, type RequestRow } from '@/data'

export function useChatDraft(): RequestRow | undefined {
  const caseId = useAssistantBridge((s) => s.caseId)
  const { data } = useDraftForChat(caseId)
  return caseId ? data?.[0] : undefined
}

/** Mounted once, by the chat screen. */
export function useChatDraftRefresh(): void {
  const caseId = useAssistantBridge((s) => s.caseId)
  const busy = useAssistantBridge((s) => s.busy)
  const replies = useAssistantBridge((s) => s.replies)
  const { refetch } = useDraftForChat(caseId)
  // only when a reply ends, not when caseId first appears: the query reads on a new key itself
  const seen = useRef(replies)
  useEffect(() => {
    if (seen.current === replies) return
    seen.current = replies
    if (caseId) refetch()
  }, [replies, caseId, refetch])
  useEffect(() => {
    if (!busy || !caseId) return
    const t = setInterval(refetch, 2500)
    return () => clearInterval(t)
  }, [busy, caseId, refetch])
}

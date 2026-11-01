// The draft the open Submit with AI chat is building, read again whenever a reply ends and
// every few seconds while one runs, so the card and the chat's title follow the agent's
// update_draft calls as they land.
import { useEffect } from 'react'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { useDraftForChat, type RequestRow } from '@/data'

export function useChatDraft(): RequestRow | undefined {
  const caseId = useAssistantBridge((s) => s.caseId)
  const busy = useAssistantBridge((s) => s.busy)
  const replies = useAssistantBridge((s) => s.replies)
  const { data, refetch } = useDraftForChat(caseId)
  useEffect(() => {
    if (caseId) refetch()
  }, [replies, caseId, refetch])
  useEffect(() => {
    if (!busy || !caseId) return
    const t = setInterval(refetch, 2500)
    return () => clearInterval(t)
  }, [busy, caseId, refetch])
  return caseId ? data?.[0] : undefined
}

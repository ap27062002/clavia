// The draft the open Submit with AI chat is building. The read is shared by every caller (the
// same query), so only the chat screen keeps it fresh (useChatDraftRefresh).
//
// `Legal Intake | Show Request` re-works the card (`legal_request.view`) on each update_draft
// and on Submit, and on every change after the first it sends `intake_changed_<artifactId>` on
// the app's realtime channel. That event is a hint, not the data: it says "read again". It
// names the card's artifact, which the row carries only once the first change made it, so the
// very first draft is found by the other two reads: when a reply ends, and every few seconds
// while one runs. Those stay as the fallback for an event that never arrives.
import { useCallback, useEffect, useRef } from 'react'
import { useMqttSubscribe } from '@unifyapps/app-builder-sdk'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { useDraftForChat, type RequestRow } from '@/data'

export function useChatDraft(): RequestRow | undefined {
  const caseId = useAssistantBridge((s) => s.caseId)
  const { data } = useDraftForChat(caseId)
  return caseId ? data?.[0] : undefined
}

/** Reads the open chat's draft again, such as after the card's own Submit. */
export function useChatDraftReread(): () => void {
  const caseId = useAssistantBridge((s) => s.caseId)
  const { refetch } = useDraftForChat(caseId)
  return useCallback(() => {
    if (caseId) refetch()
  }, [caseId, refetch])
}

/** Mounted once, by the chat screen. */
export function useChatDraftRefresh(): void {
  const caseId = useAssistantBridge((s) => s.caseId)
  const busy = useAssistantBridge((s) => s.busy)
  const replies = useAssistantBridge((s) => s.replies)
  const { data, refetch } = useDraftForChat(caseId)
  const artifactId = caseId ? data?.[0]?.artifact_id : undefined
  useMqttSubscribe(artifactId ? `intake_changed_${artifactId}` : undefined, () => refetch())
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

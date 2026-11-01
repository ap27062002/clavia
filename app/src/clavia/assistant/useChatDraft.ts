// The draft the open Submit with AI chat is building. The read is shared by every caller (the
// same query), so only the chat screen keeps it fresh (useChatDraftRefresh).
//
// `Legal Intake | Show Request` re-works the card (`legal_request.view`) on each update_draft
// and on Submit, and on every change after the first it sends `intake_changed_<artifactId>` on
// the app's realtime channel. That event is a hint, not the data: it says "read again". It
// names the card's artifact, which the row carries only once the first change made it (that
// first change posts the card into the chat instead of sending the event). So until then the
// draft is read every few seconds while a reply runs; after it, the event alone drives the card,
// and a read when each reply ends stays as the fallback for an event that never arrives.
//
// Show Request sends the event twice: bare, for the platform chat, and with this app's id
// (applicationId app-7d0745e1e831), because useMqttSubscribe hears only its own app's topics.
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
  // only until the card's artifact exists: from then on Show Request's event says when to read
  useEffect(() => {
    if (!busy || !caseId || artifactId) return
    const t = setInterval(refetch, 2500)
    return () => clearInterval(t)
  }, [busy, caseId, artifactId, refetch])
}

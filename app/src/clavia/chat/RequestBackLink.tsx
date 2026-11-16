// The way back from a conversation to the request it is about (LB-604), drawn as the request
// page's own way back to Intake (`.br-back`).
//
// A conversation started from a request's "Ask about RQ-…" bar is scoped to that request
// (`runtimeContext.legalRequestId`). Opened there it shows this link; reopened from History or
// the rail it opens in the home chat, whose header shows it too, before the chat's title.
import { Link } from 'react-router-dom'
import { useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import { useLegalRequestById } from '@/data'
import { useCaseRequestId } from '@/data/chatCase'

/** `state` carries the request page's own way back to the Intake list it was opened from (LB-898). */
export function BackToRequest({ requestKey, state }: { requestKey: string; state?: unknown }) {
  return (
    <Link className="br-back shrink-0" to={`/intake/${requestKey}`} state={state}>
      <span className="br-back-a">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      </span>
      {requestKey}
    </Link>
  )
}

/** Inside the copilot: the open conversation's way back to its request; nothing for any other. */
export function CaseRequestBackLink() {
  const { chatId } = useCopilotStatus()
  const requestRowId = useCaseRequestId(chatId && chatId !== 'new' ? chatId : undefined)
  // a deleted request is not read (LB-138), so its conversation shows no link
  const { data } = useLegalRequestById(requestRowId)
  const requestKey = data?.[0]?.request_key
  if (!requestKey) return null
  return (
    <span className="flex shrink-0 items-center text-[12.5px]">
      <BackToRequest requestKey={requestKey} />
      <span className="mt-sep">·</span>
    </span>
  )
}

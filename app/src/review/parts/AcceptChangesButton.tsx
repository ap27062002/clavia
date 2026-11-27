import { Loader2 } from 'lucide-react'
import { useState } from 'react'

import { useHostKind } from '@/documentHost/context'

import { inHost } from '../logic/hostWords'
import type { AcceptButtonState } from '../logic/wordRecords'
import type { AcceptResult } from '../session/useWordActions'

/** Takes the other side's tracked changes on this clause, or puts them back. */
export default function AcceptChangesButton({
  state,
  onPress,
}: {
  state: AcceptButtonState
  onPress: () => Promise<AcceptResult>
}) {
  const kind = useHostKind()
  const [isBusy, setIsBusy] = useState(false)
  const [message, setMessage] = useState<{ text: string; isError: boolean }>()

  const press = async () => {
    setIsBusy(true)
    setMessage(undefined)
    const result = await onPress().catch(
      (): AcceptResult => ({ ok: false, message: inHost('Word could not change this clause. Try again.', kind) }),
    )
    setIsBusy(false)
    if (result.message) setMessage({ text: result.message, isError: !result.ok })
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      {/* www AcceptChangesButton: the xs neutral outline Button, "Accept changes" or "Undo" */}
      <button className="word-rv-outline-button" disabled={isBusy} onClick={() => void press()} type="button">
        {isBusy ? <Loader2 aria-hidden className="animate-spin" /> : null}
        {state === 'accept' ? 'Accept changes' : 'Undo'}
      </button>
      {message ? (
        <p className="word-rv-message" data-error={message.isError} role="status">
          {message.text}
        </p>
      ) : null}
    </div>
  )
}

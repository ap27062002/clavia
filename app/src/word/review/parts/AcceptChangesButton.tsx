import { Loader2 } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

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
  const [isBusy, setIsBusy] = useState(false)
  const [message, setMessage] = useState<{ text: string; isError: boolean }>()

  const press = async () => {
    setIsBusy(true)
    setMessage(undefined)
    const result = await onPress().catch(
      (): AcceptResult => ({ ok: false, message: 'Word could not change this clause. Try again.' }),
    )
    setIsBusy(false)
    if (result.message) setMessage({ text: result.message, isError: !result.ok })
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <Button disabled={isBusy} onClick={() => void press()} size="xs" variant="outline">
        {isBusy ? <Loader2 className="size-3 animate-spin" /> : null}
        {state === 'accept' ? 'Accept their changes' : 'Undo accept'}
      </Button>
      {message ? (
        <p className={message.isError ? 'text-xs text-destructive' : 'text-xs text-warning-subtle-foreground'} role="status">
          {message.text}
        </p>
      ) : null}
    </div>
  )
}

import { Loader2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'

/**
 * A Word comment drafted on the card. The draft is kept if the comment does not land, so nothing
 * typed is lost. A Word comment is visible to anyone who opens the file.
 */
export default function CommentComposer({
  submitLabel,
  onSubmit,
  onCancel,
}: {
  submitLabel: string
  /** Answers whether the comment landed. */
  onSubmit: (text: string) => Promise<boolean>
  onCancel: () => void
}) {
  const [draft, setDraft] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string>()
  const boxRef = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    boxRef.current?.focus()
  }, [])

  const send = async () => {
    const text = draft.trim()
    if (!text || isSending) return
    setIsSending(true)
    setError(undefined)
    const landed = await onSubmit(text).catch(() => false)
    setIsSending(false)
    if (!landed) setError('The comment was not added to the document. Try again.')
  }

  return (
    <div className="flex flex-col gap-2 animate-in fade-in-0 slide-in-from-top-1 duration-150">
      <textarea
        aria-label="Comment"
        className="min-h-16 w-full resize-none rounded-lg border border-[var(--cv-line)] bg-[var(--cv-surface)] px-2.5 py-2 text-[13px] leading-[1.5] text-[var(--cv-text)] outline-none transition-colors placeholder:text-[var(--cv-text-faint)] focus:border-[var(--cv-line-strong)]"
        disabled={isSending}
        onChange={(event) => {
          setDraft(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onCancel()
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) void send()
        }}
        placeholder="Add a comment for the document"
        ref={boxRef}
        rows={2}
        value={draft}
      />
      {error ? <p className="text-xs text-destructive" role="alert">{error}</p> : null}
      <div className="flex items-center justify-end gap-1.5">
        <Button disabled={isSending} onClick={onCancel} size="xs" variant="ghost">
          Cancel
        </Button>
        <Button disabled={isSending || !draft.trim()} onClick={() => void send()} size="xs">
          {isSending ? <Loader2 className="size-3 animate-spin" /> : null}
          {submitLabel}
        </Button>
      </div>
    </div>
  )
}

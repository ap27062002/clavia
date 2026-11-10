import { Loader2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * A Word comment drafted on the card, as www's SuggestionComposer draws it: a bordered box with a
 * two-row field, then Cancel and a dark button on the right. The draft is kept if the comment does
 * not land, so nothing typed is lost. A Word comment is visible to anyone who opens the file.
 * Styles in review.css, `.word-rv-composer*`.
 */
export default function CommentComposer({
  submitLabel,
  onSubmit,
  onCancel,
}: {
  /** "Apply" while proposing, "Add comment" on an applied clause. */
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
    <div className="word-rv-composer">
      <div className="word-rv-composer-box">
        <textarea
          aria-label="Comment for the other side…"
          disabled={isSending}
          onChange={(event) => {
            setDraft(event.target.value)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') onCancel()
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) void send()
          }}
          placeholder="Comment for the other side…"
          ref={boxRef}
          rows={2}
          value={draft}
        />
      </div>
      {error ? <p className="word-rv-message" data-error="true" role="alert">{error}</p> : null}
      <div className="word-rv-composer-row">
        <button className="word-cp-ghost-button" disabled={isSending} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="word-cp-solid-button" disabled={isSending || !draft.trim()} onClick={() => void send()} type="button">
          {isSending ? <Loader2 aria-hidden className="animate-spin" /> : null}
          {submitLabel}
        </button>
      </div>
    </div>
  )
}

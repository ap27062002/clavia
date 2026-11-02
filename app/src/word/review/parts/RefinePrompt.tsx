import { ArrowUp } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { ClaviaQuill } from '@/clavia/Quill'

/**
 * The one-line box where the reader asks AI to change the wording, as www's RefinePrompt draws it:
 * a 30px pill with the AI glyph, the field and a 22px round send. Enter sends, Escape closes.
 * Styles in review.css, `.word-rv-refine`.
 */
export default function RefinePrompt({
  value,
  onChange,
  onSend,
  onClose,
}: {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  onClose: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const canSend = value.trim() !== ''
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="word-rv-refine">
      {/* the same quill as the closed control, as www passes one AI glyph to both (LB-251) */}
      <ClaviaQuill className="word-rv-ai-quill" size={14} tone="paper" />
      <input
        aria-label="What should change?"
        onChange={(event) => {
          onChange(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            onClose()
          }
          if (event.key !== 'Enter') return
          event.preventDefault()
          if (canSend) onSend()
        }}
        placeholder="What should change?"
        ref={inputRef}
        value={value}
      />
      <button aria-label="Rewrite with AI" className="word-rv-send" disabled={!canSend} onClick={onSend} type="button">
        <ArrowUp aria-hidden />
      </button>
    </div>
  )
}

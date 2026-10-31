import { ArrowUp, Sparkles } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'

/** The one-line box where the reader asks AI to change the wording. Enter sends, Escape closes. */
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
    <div className="flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-full border border-[var(--cv-line-strong)] bg-[var(--cv-surface)] ps-2.5 pe-1 animate-in fade-in-0 zoom-in-95 duration-150">
      <Sparkles aria-hidden className="size-3.5 shrink-0 text-[var(--cv-gold)]" />
      <input
        aria-label="Tell AI how to change the wording"
        className="min-w-0 flex-1 bg-transparent text-[13px] text-[var(--cv-text)] outline-none placeholder:text-[var(--cv-text-faint)]"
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
        placeholder="Make it shorter, add a cap…"
        ref={inputRef}
        value={value}
      />
      <Button aria-label="Send" className="rounded-full" disabled={!canSend} onClick={onSend} size="icon-xs">
        <ArrowUp className="size-3" />
      </Button>
    </div>
  )
}

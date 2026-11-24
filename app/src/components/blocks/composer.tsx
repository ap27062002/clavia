import * as React from "react"
import { SendHorizontal } from "lucide-react"

import { isImeKey } from "@/lib/ime"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Text } from "@/components/ui/text"

type ComposerProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  placeholder?: string
  /** The text box's name for screen readers. */
  label: string
  submitLabel?: string
  sending?: boolean
  /** Why sending is not possible now. Shown on the button. */
  disabledReason?: string
  error?: string
  maxLength?: number
  className?: string
}

/** A text box with a send button. Enter sends, Shift+Enter starts a new line. */
function Composer({
  value,
  onChange,
  onSubmit,
  placeholder,
  label,
  submitLabel = "Send",
  sending = false,
  disabledReason,
  error,
  maxLength,
  className,
}: ComposerProps) {
  const errorId = React.useId()
  const empty = value.trim().length === 0
  const reason = disabledReason ?? (empty ? "Write something first" : undefined)
  const blocked = sending || Boolean(reason)
  const nearLimit = maxLength !== undefined && value.length >= maxLength * 0.9

  const send = () => {
    if (!blocked) onSubmit()
  }

  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <Textarea
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        readOnly={sending}
        rows={1}
        className="max-h-36 min-h-9 resize-none overflow-y-auto bg-[var(--cv-surface)] text-[length:var(--cv-font-size-md)] leading-5"
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || isImeKey(event)) return
          event.preventDefault()
          send()
        }}
      />
      {error && (
        <Text id={errorId} role="alert" variant="caption" tone="danger">
          {error}
        </Text>
      )}
      <div className="flex min-w-0 items-center justify-end gap-2">
        {maxLength !== undefined && (
          <Text variant="caption" tone={nearLimit ? "danger" : "faint"} className="me-auto tabular-nums">
            {value.length} / {maxLength}
          </Text>
        )}
        {/* read out only near the limit, not after every key */}
        {maxLength !== undefined && (
          <span aria-live="polite" className="sr-only">
            {nearLimit ? `${maxLength - value.length} characters left` : ""}
          </span>
        )}
        <Button size="sm" loading={sending} disabledReason={sending ? undefined : reason} onClick={send}>
          {!sending && <SendHorizontal aria-hidden />}
          {submitLabel}
        </Button>
      </div>
    </div>
  )
}

export { Composer, type ComposerProps }

import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

type FieldControlProps = {
  id?: string
  required?: boolean
  disabled?: boolean
  "aria-describedby"?: string
  "aria-invalid"?: boolean
}

type FieldProps = {
  label: React.ReactNode
  /** One line under the control that helps fill it in. It hides while an error shows. */
  help?: React.ReactNode
  /** What is wrong, and how to fix it. Sets aria-invalid on the control. */
  error?: React.ReactNode
  required?: boolean
  disabled?: boolean
  /**
   * Why the control cannot be used now. It turns the control off and shows the reason in place
   * of the help text, wired as the control's description, so a screen reader says why.
   * Unlike Button, the control leaves the Tab order: a text box that only looks off would still
   * take typing, so the reason is shown as text a person reads on the way past.
   */
  disabledReason?: React.ReactNode
  className?: string
  /** One control that takes an id: an Input, Textarea, Select trigger or Combobox. */
  children: React.ReactElement<FieldControlProps>
}

/** A label, a control, and its help or error text, wired together for screen readers. */
function Field({ label, help, error, required, disabled, disabledReason, className, children }: FieldProps) {
  const baseId = React.useId()
  const controlId = children.props.id ?? `${baseId}-control`
  const noteId = `${baseId}-note`
  const note = error ?? disabledReason ?? help

  const control = React.cloneElement(children, {
    id: controlId,
    required: required ?? children.props.required,
    disabled: disabledReason ? true : (disabled ?? children.props.disabled),
    "aria-invalid": error ? true : children.props["aria-invalid"],
    "aria-describedby": [children.props["aria-describedby"], note ? noteId : null].filter(Boolean).join(" ") || undefined,
  })

  return (
    <div data-slot="field" data-invalid={error ? "" : undefined} className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <Label htmlFor={controlId} className="text-[length:var(--cv-font-size-sm)] text-[var(--cv-text)]">
        {label}
        {required && (
          <span aria-hidden className="text-[var(--cv-danger)]">
            *
          </span>
        )}
      </Label>
      {control}
      {note && (
        <p
          id={noteId}
          className={cn(
            "m-0 text-[length:var(--cv-font-size-sm)] leading-4",
            error ? "text-[var(--cv-danger)]" : "text-[var(--cv-text-soft)]"
          )}
        >
          {note}
        </p>
      )}
    </div>
  )
}

export { Field, type FieldProps }

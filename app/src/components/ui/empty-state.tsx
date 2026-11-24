import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const emptyStateVariants = cva("grid min-w-0 justify-items-center content-center gap-1.5 text-center", {
  variants: {
    size: {
      page: "w-full px-6 py-14",
      box: "my-2 rounded-xl border-[1.5px] border-dashed border-[var(--cv-line-strong)] px-6 py-7",
      inline: "block px-3 py-2.5 text-left",
    },
  },
  defaultVariants: { size: "box" },
})

type EmptyStateProps = {
  /** What is empty, in a few words: "No documents yet". */
  title: React.ReactNode
  /** What fills it, or why it is empty. One sentence that adds to the title, never repeats it. */
  description?: React.ReactNode
  /** A lucide icon. Hidden from screen readers. Not shown at the inline size. */
  icon?: React.ReactNode
  size?: "page" | "box" | "inline"
  /** `error` means a read failed. Say so in the title, so a failure never reads as "none". */
  tone?: "default" | "error"
  /** The one thing to do about it, normally a Button. */
  primaryAction?: React.ReactNode
  /** A quieter way out, normally a Link. */
  secondaryAction?: React.ReactNode
  className?: string
}

/** The empty space of a list, tab or pane: an icon, a title, one sentence, and at most two actions. */
function EmptyState({ title, description, icon, size = "box", tone = "default", primaryAction, secondaryAction, className }: EmptyStateProps) {
  const isError = tone === "error"
  const role = isError ? "alert" : undefined

  if (size === "inline") {
    return (
      <p
        data-slot="empty-state"
        role={role}
        className={cn(
          emptyStateVariants({ size }),
          "m-0 text-[length:var(--cv-font-size-md)] leading-5",
          isError ? "text-[var(--cv-danger)]" : "text-[var(--cv-text-soft)]",
          className
        )}
      >
        <b className="font-medium">{title}</b>
        {description && <> {description}</>}
      </p>
    )
  }

  return (
    <div data-slot="empty-state" role={role} className={cn(emptyStateVariants({ size }), className)}>
      {icon && (
        <span
          aria-hidden
          className={cn(
            "mb-1 grid size-9 place-items-center rounded-full [&>svg]:size-[18px]",
            isError
              ? "bg-[var(--cv-danger)]/10 text-[var(--cv-danger)]"
              : "bg-[var(--cv-bg-sunk)] text-[var(--cv-text-soft)]"
          )}
        >
          {icon}
        </span>
      )}
      <b className="text-[length:var(--cv-font-size-md)] font-medium text-[var(--cv-text)]">{title}</b>
      {description && (
        <p
          className={cn(
            "m-0 text-[length:var(--cv-font-size-md)] leading-5 text-[var(--cv-text-soft)]",
            size === "page" ? "max-w-[360px]" : "max-w-[300px]"
          )}
        >
          {description}
        </p>
      )}
      {(primaryAction || secondaryAction) && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          {primaryAction}
          {secondaryAction}
        </div>
      )}
    </div>
  )
}

export { EmptyState, emptyStateVariants, type EmptyStateProps }

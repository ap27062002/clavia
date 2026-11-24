import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

const dots = {
  neutral: "bg-[var(--cv-text-soft)]",
  info: "bg-[var(--cv-info)]",
  warning: "bg-[var(--cv-warning)]",
  success: "bg-[var(--cv-success)]",
  danger: "bg-[var(--cv-danger)]",
} as const

type Tone = keyof typeof dots

type StatusBadgeProps = Omit<React.ComponentProps<typeof Badge>, "variant" | "asChild" | "children"> & {
  tone?: Tone
  size?: "sm" | "md"
  /** The word. Each screen owns its own status words and picks the tone for each. */
  children: React.ReactNode
}

/** A small pill with a coloured dot and a word. The dot is for the eye, the word is what is read out. */
function StatusBadge({ tone = "neutral", size = "md", className, children, ...props }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      data-tone={tone}
      className={cn(
        "gap-1.5 border-[var(--cv-line)] font-medium text-[var(--cv-text)]",
        size === "sm" ? "h-5 px-1.5 text-[length:var(--cv-font-size-xs)]" : "h-6 px-2 text-[length:var(--cv-font-size-sm)]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", dots[tone])} />
      {children}
    </Badge>
  )
}

export { StatusBadge, type StatusBadgeProps, type Tone }

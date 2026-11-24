import * as React from "react"

import { cn } from "@/lib/utils"
import { Heading } from "@/components/ui/text"

type ContractPageProps = {
  title: string
  /** The clauses. */
  children: React.ReactNode
  /** "narrow" fills a small panel, such as the Word side panel. */
  width?: "narrow" | "normal"
  className?: string
}

/** The white paper a contract sits on, in serif type, on a sunk background. */
function ContractPage({ title, children, width = "normal", className }: ContractPageProps) {
  return (
    <div className={cn("min-w-0 bg-[var(--cv-bg-sunk)]", width === "normal" ? "p-6" : "p-2", className)}>
      <article
        className={cn(
          "mx-auto min-w-0 bg-[var(--cv-surface)] text-[var(--cv-text)] shadow-[var(--cv-shadow-sm)]",
          "font-[family-name:var(--cv-serif)] leading-7 break-words",
          width === "normal"
            ? "max-w-[44rem] px-12 py-10 text-[length:var(--cv-font-size-lg)]"
            : "max-w-full px-4 py-5 text-[length:var(--cv-font-size-md)]"
        )}
      >
        <Heading level={2} font="serif" className="mb-6 text-center">
          {title}
        </Heading>
        <div className="flex flex-col gap-4">{children}</div>
      </article>
    </div>
  )
}

export { ContractPage, type ContractPageProps }

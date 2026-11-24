import * as React from "react"

import { cn } from "@/lib/utils"
import { Heading, Text } from "@/components/ui/text"
import { HStack, VStack } from "@/components/ui/stack"

/** A piece of our wording. No `change` means the words are kept. */
type Change = { text: string; change?: "inserted" | "deleted" }

type ClauseCardProps = {
  /** The clause number in the contract, such as "9.2". */
  clauseRef: string
  title: string
  /** The screen's own badge for the clause, such as its playbook position. */
  badge?: React.ReactNode
  theirText: string
  /** Our wording as a list of kept, deleted and added pieces. The caller works out the diff. */
  changes?: Change[]
  note?: string
  /** Buttons such as Accept and Keep theirs. */
  actions?: React.ReactNode
  selected?: boolean
  className?: string
}

/** A contract clause with its badge, their wording, our proposed change and what to do about it. */
function ClauseCard({ clauseRef, title, badge, theirText, changes, note, actions, selected, className }: ClauseCardProps) {
  return (
    <section
      aria-label={`Clause ${clauseRef}, ${title}`}
      data-selected={selected ? "" : undefined}
      aria-current={selected ? "true" : undefined}
      className={cn(
        "min-w-0 rounded-[var(--cv-radius)] border bg-[var(--cv-surface)] p-3",
        selected
          ? "border-[var(--cv-primary)] ring-[length:var(--cv-focus-ring-width)] ring-[var(--cv-focus-ring)]"
          : "border-[var(--cv-line)]",
        className
      )}
    >
      <VStack gap={2}>
        <HStack gap={2} justify="between" align="start">
          <HStack gap={2} align="baseline" className="min-w-0">
            <Text variant="code" tone="soft" className="shrink-0">
              {clauseRef}
            </Text>
            <Heading level={4} as="h3" className="min-w-0 break-words text-[length:var(--cv-font-size-md)] leading-5">
              {title}
            </Heading>
          </HStack>
          {badge && <span className="shrink-0">{badge}</span>}
        </HStack>

        <VStack gap={1}>
          <Text variant="caption" tone="soft">
            Their text
          </Text>
          <Text variant="contract" className="text-[length:var(--cv-font-size-md)] leading-6 break-words">
            {theirText}
          </Text>
        </VStack>

        {changes && changes.length > 0 && (
          <VStack gap={1}>
            <Text variant="caption" tone="soft">
              Our change
            </Text>
            <Text variant="contract" className="text-[length:var(--cv-font-size-md)] leading-6 break-words">
              {changes.map((change, index) =>
                change.change === "deleted" ? (
                  <del key={index} className="text-[var(--cv-danger)] line-through">
                    {change.text}
                  </del>
                ) : change.change === "inserted" ? (
                  <ins key={index} className="text-[var(--cv-success)] underline">
                    {change.text}
                  </ins>
                ) : (
                  <React.Fragment key={index}>{change.text}</React.Fragment>
                )
              )}
            </Text>
          </VStack>
        )}

        {note && (
          <Text variant="caption" tone="soft" className="whitespace-pre-wrap break-words">
            {note}
          </Text>
        )}
        {actions && (
          <HStack gap={2} wrap>
            {actions}
          </HStack>
        )}
      </VStack>
    </section>
  )
}

export { ClauseCard, type Change, type ClauseCardProps }

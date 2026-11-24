import * as React from "react"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Text } from "@/components/ui/text"
import { HStack, VStack } from "@/components/ui/stack"

type RequestCardProps = {
  /** The request number, such as "REQ-214". */
  id: string
  title: string
  /** The screen's own status badge. Each screen owns its status words. */
  status: React.ReactNode
  /** The due date and its words. The screen decides what "late" means, for example never for a signed request. */
  due?: { date: Date; words: string; late: boolean }
  requester: { name: string }
  note?: string
  /** Makes the whole card one button. */
  onOpen?: () => void
  className?: string
}

/** A request in a list. With `onOpen` the whole card is one button, so its inner parts take no focus of their own. */
function RequestCard({ id, title, status, due, requester, note, onOpen, className }: RequestCardProps) {
  const Element = onOpen ? "button" : "div"

  return (
    <Element
      {...(onOpen ? { type: "button" as const, onClick: onOpen } : {})}
      className={cn(
        "block w-full min-w-0 rounded-[var(--cv-radius)] border border-[var(--cv-line)] bg-[var(--cv-surface)] p-3 text-start",
        onOpen &&
          "cursor-pointer transition-colors outline-none hover:bg-[var(--cv-hover)] focus-visible:ring-[length:var(--cv-focus-ring-width)] focus-visible:ring-[var(--cv-focus-ring)]",
        className
      )}
    >
      <VStack as="span" gap={2}>
        <HStack as="span" gap={2} justify="between" align="start">
          <Text as="span" variant="code" tone="soft" className="shrink-0">
            {id}
          </Text>
          <span className="shrink-0">{status}</span>
        </HStack>
        <Text as="span" variant="body" weight="medium" lineClamp={2} className="break-words">
          {title}
        </Text>
        {note && (
          <Text as="span" variant="caption" tone="soft" lineClamp={2} className="break-words">
            {note}
          </Text>
        )}
        <HStack as="span" gap={2} justify="between">
          <HStack as="span" gap={1} className="min-w-0">
            <Avatar size="sm">
              <AvatarFallback name={requester.name} aria-hidden />
            </Avatar>
            <Text as="span" variant="caption" tone="soft" truncate>
              {requester.name}
            </Text>
          </HStack>
          {due && (
            <Text
              as="time"
              variant="caption"
              tone={due.late ? "danger" : "soft"}
              weight={due.late ? "medium" : "regular"}
              dateTime={format(due.date, "yyyy-MM-dd")}
              className="shrink-0"
            >
              {due.words}
            </Text>
          )}
        </HStack>
      </VStack>
    </Element>
  )
}

export { RequestCard, type RequestCardProps }

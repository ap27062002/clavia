import * as React from "react"
import { ChevronLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HStack } from "@/components/ui/stack"
import { Heading, Text } from "@/components/ui/text"
import { Link } from "@/components/ui/link"

type PageHeaderProps = {
  title: string
  description?: React.ReactNode
  /** The way back. With an href it is a real link, with onClick a button. */
  back?: { label: string } & (
    | { href: string; onClick?: (event: React.MouseEvent<HTMLElement>) => void }
    | { href?: never; onClick: (event: React.MouseEvent<HTMLElement>) => void }
  )
  /** Buttons for the page. They wrap under the title on narrow screens. */
  actions?: React.ReactNode
  /** A small fact next to the title, such as a status badge. */
  meta?: React.ReactNode
  className?: string
}

/** The top of a page: way back, title, a fact or two, a line of description, and the page's actions. */
function PageHeader({ title, description, back, actions, meta, className }: PageHeaderProps) {
  return (
    <header data-slot="page-header" className={cn("flex min-w-0 flex-col gap-3 px-4 py-4 sm:px-6", className)}>
      {back &&
        (back.href ? (
          <Link href={back.href} onClick={back.onClick} tone="inherit" className="w-fit text-[var(--cv-text-soft)]">
            <ChevronLeft aria-hidden className="size-4" />
            {back.label}
          </Link>
        ) : (
          <Button variant="ghost" size="sm" onClick={back.onClick} className="-ms-2 w-fit text-[var(--cv-text-soft)]">
            <ChevronLeft aria-hidden />
            {back.label}
          </Button>
        ))}
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="flex min-w-0 flex-[1_1_16rem] flex-col gap-1">
          <HStack gap={3} wrap>
            <Heading level={1} title={title} className="line-clamp-2 min-w-0 break-words">
              {title}
            </Heading>
            {meta}
          </HStack>
          {description && (
            <Text tone="soft" className="break-words">
              {description}
            </Text>
          )}
        </div>
        {actions && (
          <HStack gap={2} wrap className="flex-none">
            {actions}
          </HStack>
        )}
      </div>
    </header>
  )
}

export { PageHeader, type PageHeaderProps }

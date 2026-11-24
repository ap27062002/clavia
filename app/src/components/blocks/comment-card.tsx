import * as React from "react"
import { format, formatDistanceToNowStrict } from "date-fns"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Text } from "@/components/ui/text"
import { HStack, VStack } from "@/components/ui/stack"

type CommentAuthor = { name: string; avatarUrl?: string }

type CommentCardProps = {
  author: CommentAuthor
  time: Date
  text: string
  /** Labels beside the name, such as who the comment is for. The screen picks the words. */
  labels?: React.ReactNode
  actions?: React.ReactNode
  resolved?: boolean
  edited?: boolean
  className?: string
}

/** One comment: who wrote it, when, and what it says. */
function CommentCard({ author, time, text, labels, actions, resolved, edited, className }: CommentCardProps) {
  return (
    <article data-resolved={resolved ? "" : undefined} className={cn("flex min-w-0 gap-2.5", className)}>
      <Avatar size="sm" className="mt-0.5">
        {author.avatarUrl && <AvatarImage src={author.avatarUrl} alt="" />}
        <AvatarFallback name={author.name} aria-hidden />
      </Avatar>
      <VStack gap={1} className="flex-1">
        <HStack gap={2} wrap>
          <Text variant="label" truncate className="max-w-full">
            {author.name}
          </Text>
          <Text as="time" variant="caption" tone="soft" dateTime={time.toISOString()} title={format(time, "d MMM yyyy, HH:mm")}>
            {formatDistanceToNowStrict(time, { addSuffix: true })}
          </Text>
          {edited && (
            <Text variant="caption" tone="soft">
              edited
            </Text>
          )}
          {labels}
          {resolved && <Badge variant="success">Resolved</Badge>}
        </HStack>
        <Text tone={resolved ? "soft" : undefined} className="whitespace-pre-wrap break-words">{text}</Text>
        {actions && <HStack gap={1}>{actions}</HStack>}
      </VStack>
    </article>
  )
}

export { CommentCard, type CommentAuthor, type CommentCardProps }

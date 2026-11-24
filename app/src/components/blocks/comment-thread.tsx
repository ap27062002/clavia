import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Text } from "@/components/ui/text"
import { VStack } from "@/components/ui/stack"
import { CommentCard, type CommentCardProps } from "@/components/blocks/comment-card"
import { Composer, type ComposerProps } from "@/components/blocks/composer"

type ThreadComment = CommentCardProps & { id: string }

type CommentThreadProps = {
  /** The first comment, then its replies in order. */
  comments: ThreadComment[]
  reply: ComposerProps
  emptyText: string
  className?: string
} & (
  | { collapsed?: false; onExpand?: never }
  /** Shows only the first comment and the last reply, with "N more replies" between. */
  | { collapsed: true; onExpand: () => void }
)

/** A comment with its replies and a box to answer. */
function CommentThread({ comments, reply, collapsed, onExpand, emptyText, className }: CommentThreadProps) {
  const hidden = collapsed && comments.length > 2 ? comments.length - 2 : 0
  const shown = hidden ? [comments[0], comments[comments.length - 1]] : comments

  return (
    <VStack gap={3} className={className}>
      {comments.length === 0 ? (
        <Text tone="soft">{emptyText}</Text>
      ) : (
        shown.map((comment, index) => (
          <React.Fragment key={comment.id}>
            <CommentCard {...comment} className={cn(index > 0 && "ps-4")} />
            {hidden > 0 && index === 0 && (
              <Button variant="ghost" size="sm" className="self-start ms-8" onClick={onExpand}>
                {hidden === 1 ? "1 more reply" : `${hidden} more replies`}
              </Button>
            )}
          </React.Fragment>
        ))
      )}
      <Composer {...reply} />
    </VStack>
  )
}

export { CommentThread, type CommentThreadProps, type ThreadComment }

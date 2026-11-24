import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"
import { subDays, subHours, subMinutes } from "date-fns"

import { CommentThread, type CommentThreadProps } from "@/components/blocks/comment-thread"
import { Button } from "@/components/ui/button"

const now = new Date()
const comments: CommentThreadProps["comments"] = [
  { id: "1", author: { name: "Priya Nair" }, time: subDays(now, 2), text: "Can we move the notice period in 9.2 from 30 to 60 days?" },
  { id: "2", author: { name: "Tomas Reyes" }, time: subHours(now, 20), text: "Yes. Their last NDA used 60 days." },
  { id: "3", author: { name: "Priya Nair" }, time: subHours(now, 3), text: "Great. I will change it and send it back." },
  { id: "4", author: { name: "Tomas Reyes" }, time: subMinutes(now, 8), text: "Thanks.", edited: true },
]

function Live(props: { collapsed?: boolean; comments?: CommentThreadProps["comments"]; reply?: Partial<CommentThreadProps["reply"]> }) {
  const [value, setValue] = React.useState("")
  const [collapsed, setCollapsed] = React.useState(props.collapsed)
  return (
    <div className="max-w-md">
      <CommentThread
        comments={props.comments ?? comments}
        emptyText="No comments yet. Start the thread below."
        {...(collapsed ? { collapsed: true as const, onExpand: () => setCollapsed(false) } : { collapsed: false as const })}
        reply={{ label: "Reply", placeholder: "Reply", value, onChange: setValue, onSubmit: () => setValue(""), submitLabel: "Reply", ...props.reply }}
      />
    </div>
  )
}

const meta: Meta = {
  title: "Blocks/CommentThread",
  component: CommentThread,
  parameters: { docs: { description: { component: "Click 'more replies' to expand a collapsed thread." } } },
}
export default meta
type Story = StoryObj

export const Default: Story = { render: () => <Live /> }
export const Collapsed: Story = { render: () => <Live collapsed /> }
export const Empty: Story = { render: () => <Live comments={[]} /> }
export const Resolved: Story = {
  render: () => (
    <Live
      comments={comments.map((c) => ({ ...c, resolved: true, actions: c.id === "1" ? <Button variant="ghost" size="xs">Reopen</Button> : undefined }))}
    />
  ),
}
export const Sending: Story = {
  render: () => <Live reply={{ label: "Reply", value: "Done in v3.", onChange: () => {}, onSubmit: () => {}, sending: true }} />,
}
export const ErrorState: Story = {
  render: () => <Live reply={{ label: "Reply", value: "Done in v3.", onChange: () => {}, onSubmit: () => {}, error: "The reply was not saved. Try again." }} />,
}
export const Narrow350: Story = {
  render: () => (
    <div style={{ width: 350 }}>
      <Live collapsed />
    </div>
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

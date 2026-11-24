import type { Meta, StoryObj } from "@storybook/react"
import { subDays, subHours, subMinutes } from "date-fns"

import { CommentCard } from "@/components/blocks/comment-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const now = new Date()
const meta = {
  title: "Blocks/CommentCard",
  component: CommentCard,
  args: {
    author: { name: "Priya Nair" },
    time: subMinutes(now, 12),
    text: "The notice period in 9.2 is 30 days. Our playbook asks for 60.",
  },
  render: (args) => (
    <div className="max-w-md">
      <CommentCard {...args} />
    </div>
  ),
} satisfies Meta<typeof CommentCard>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Internal: Story = { args: { labels: <Badge variant="secondary">Internal</Badge> } }
export const ForThem: Story = { args: { labels: <Badge variant="info">For them</Badge>, time: subHours(now, 5) } }
export const WithActions: Story = {
  args: {
    actions: (
      <>
        <Button variant="ghost" size="xs">Reply</Button>
        <Button variant="ghost" size="xs">Resolve</Button>
      </>
    ),
  },
}
export const Edited: Story = { args: { edited: true, time: subDays(now, 3) } }
export const Resolved: Story = { args: { resolved: true, labels: <Badge variant="info">For them</Badge>, time: subDays(now, 9) } }
export const LongText: Story = {
  args: {
    author: { name: "Alexandra Montgomery-Featherstonehaugh" },
    labels: <Badge variant="info">For them</Badge>,
    text: "Under the Master Services Agreement the supplier may suspend the service for non-payment after 10 days, but the Statement of Work says 30. Please confirm which one applies, because Supercalifragilisticexpialidocious_Indemnification_Schedule_Reference_2024_v7_FINAL is cited in both.",
  },
}
export const Narrow350: Story = {
  args: { labels: <Badge variant="info">For them</Badge>, edited: true, resolved: true },
  render: (args) => (
    <div style={{ width: 350 }}>
      <CommentCard {...args} />
    </div>
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

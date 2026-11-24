import type { Meta, StoryObj } from "@storybook/react"
import { addDays, subDays } from "date-fns"

import { RequestCard } from "@/components/blocks/request-card"
import { StatusBadge } from "@/components/ui/status-badge"

const now = new Date()
const meta = {
  title: "Blocks/RequestCard",
  component: RequestCard,
  args: {
    id: "REQ-214",
    title: "Review mutual NDA with Northwind Traders",
    status: <StatusBadge tone="info" size="sm">In review</StatusBadge>,
    due: { date: addDays(now, 2), words: "Due in 2 days", late: false },
    requester: { name: "Dana Whitfield" },
    note: "Needed before the Thursday call. Standard terms, but they added a non-solicit.",
    onOpen: () => {},
  },
  parameters: { docs: { description: { component: "The whole card is one button. Hover and keyboard focus are live: press Tab, then Enter." } } },
  render: (args) => (
    <div className="max-w-sm">
      <RequestCard {...args} />
    </div>
  ),
} satisfies Meta<typeof RequestCard>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const DueToday: Story = { args: { due: { date: now, words: "Due today", late: false }, status: <StatusBadge tone="warning" size="sm">Waiting</StatusBadge> } }
export const Late: Story = { args: { due: { date: subDays(now, 2), words: "2 days late", late: true } } }
export const NoDueDate: Story = { args: { due: undefined, note: undefined, status: <StatusBadge size="sm">Draft</StatusBadge> } }
export const NotClickable: Story = { args: { onOpen: undefined, status: <StatusBadge tone="success" size="sm">Signed</StatusBadge> } }
export const LongText: Story = {
  args: {
    title: "Review the amended and restated Master Services Agreement, Statement of Work 4 and Data Processing Addendum with Northwind Traders International Holdings",
    requester: { name: "Alexandra Montgomery-Featherstonehaugh" },
    note: "Needed before the board meeting. The supplier changed the liability cap, the audit rights, the sub-processor list, the breach notice period and the exit plan.",
  },
}
export const Narrow350: Story = {
  render: (args) => (
    <div style={{ width: 350 }}>
      <RequestCard {...args} due={{ date: subDays(now, 1), words: "1 day late", late: true }} />
    </div>
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

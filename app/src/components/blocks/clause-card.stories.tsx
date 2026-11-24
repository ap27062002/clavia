import type { Meta, StoryObj } from "@storybook/react"

import { ClauseCard } from "@/components/blocks/clause-card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"

const meta = {
  title: "Blocks/ClauseCard",
  component: ClauseCard,
  args: {
    clauseRef: "9.2",
    title: "Termination for convenience",
    badge: <StatusBadge tone="danger" size="sm">Unacceptable</StatusBadge>,
    theirText: "Either party may end this Agreement at any time by giving 30 days written notice.",
    changes: [
      { text: "Either party may end this Agreement at any time by giving " },
      { change: "deleted", text: "30" },
      { change: "inserted", text: "60" },
      { text: " days written notice." },
    ],
    note: "Our playbook asks for at least 60 days.",
    actions: (
      <>
        <Button size="sm">Accept</Button>
        <Button size="sm" variant="outline">Keep theirs</Button>
      </>
    ),
  },
  render: (args) => (
    <div className="max-w-lg">
      <ClauseCard {...args} />
    </div>
  ),
} satisfies Meta<typeof ClauseCard>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Fine: Story = {
  args: { clauseRef: "3.1", title: "Governing law", badge: <StatusBadge tone="success" size="sm">Preferred</StatusBadge>, theirText: "This Agreement is governed by the laws of England and Wales.", changes: undefined, note: undefined, actions: undefined },
}
export const Fallback: Story = { args: { clauseRef: "6.4", title: "Liability cap", badge: <StatusBadge tone="warning" size="sm">Fallback</StatusBadge> } }
export const Selected: Story = { args: { selected: true } }
export const NoChange: Story = { args: { changes: undefined, note: undefined } }
export const LongText: Story = {
  args: {
    clauseRef: "14.7.3",
    title: "Indemnification for third-party intellectual property infringement claims arising from use of the Services",
    theirText:
      "The Supplier shall indemnify, defend and hold harmless the Customer, its affiliates and their respective officers, directors and employees from and against any and all losses, liabilities, damages, costs and expenses (including reasonable legal fees) arising out of any claim that the Services infringe any patent, copyright, trade mark or other intellectual property right of a third party, Supercalifragilisticexpialidocious_Schedule_Reference_2024_v7_FINAL.",
    changes: [
      { text: "The Supplier shall indemnify, defend and hold harmless the Customer " },
      { change: "deleted", text: "up to the fees paid in the prior 12 months" },
      { change: "inserted", text: "without any limit on the amount" },
      { text: " from any claim that the Services infringe a third party's rights." },
    ],
  },
}
export const Narrow350: Story = {
  render: (args) => (
    <div style={{ width: 350 }}>
      <ClauseCard {...args} selected />
    </div>
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

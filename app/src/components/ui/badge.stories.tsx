import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'

const meta = {
  title: 'UI/Badge',
  component: Badge,
  args: { children: 'Under review' },
} satisfies Meta<typeof Badge>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="success">Signed</Badge>
      <Badge variant="warning">Expires in 7 days</Badge>
      <Badge variant="info">In negotiation</Badge>
      <Badge variant="destructive">3 clauses failed</Badge>
      <Badge variant="outline">NDA</Badge>
    </div>
  ),
}

export const LongText: Story = {
  parameters: { docs: { description: { story: 'A badge never wraps. In a narrow box it is cut off at the box edge.' } } },
  render: () => (
    <div className="w-40 overflow-hidden">
      <Badge variant="warning">Master services agreement awaiting counterparty signature</Badge>
    </div>
  ),
}

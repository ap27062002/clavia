import type { Meta, StoryObj } from '@storybook/react'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { HStack, VStack } from '@/components/ui/stack'

const meta = { title: 'UI/Button', component: Button, args: { children: 'Send for review' } } satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const
const sizes = ['xs', 'sm', 'default', 'lg'] as const

export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <HStack wrap gap={2}>
      {variants.map((v) => <Button key={v} variant={v}>{v}</Button>)}
    </HStack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <VStack gap={3}>
      {sizes.map((s) => (
        <HStack key={s} gap={2}>
          <Button size={s}>{s}</Button>
          <Button size={s} variant="outline"><Plus data-icon="inline-start" />New request</Button>
        </HStack>
      ))}
    </VStack>
  ),
}

export const Loading: Story = {
  render: () => (
    <HStack wrap gap={2}>
      {variants.map((v) => <Button key={v} variant={v} loading>Saving</Button>)}
    </HStack>
  ),
}

export const DisabledWithReason: Story = {
  parameters: { docs: { description: { story: 'Focus the button with Tab or hover it to read the reason. It stays focusable.' } } },
  render: () => (
    <HStack wrap gap={2}>
      <Button disabledReason="Add at least one contract first">Start review</Button>
      <Button variant="outline" disabledReason="You do not have the right to approve">Approve</Button>
    </HStack>
  ),
}

export const DisabledPlain: Story = {
  render: () => (
    <HStack wrap gap={2}>
      {variants.map((v) => <Button key={v} variant={v} disabled>{v}</Button>)}
    </HStack>
  ),
}

export const Interactive: Story = {
  parameters: { docs: { description: { story: 'Hover, press and Tab to see the hover, pressed and focus states.' } } },
}

export const LongText: Story = {
  args: { children: 'Send the master services agreement for legal review' },
  decorators: [(Story) => <div style={{ width: 200, overflow: 'hidden' }}><Story /></div>],
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

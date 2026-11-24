import type { Meta, StoryObj } from '@storybook/react'
import { MoreHorizontal, Trash2, X } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { HStack } from '@/components/ui/stack'

const meta = {
  title: 'UI/IconButton',
  component: IconButton,
  args: { label: 'Close', icon: <X /> },
} satisfies Meta<typeof IconButton>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Hover or Tab to it to see the label and focus ring.' } } },
}

export const Sizes: Story = {
  render: () => (
    <HStack gap={2}>
      {(['xs', 'sm', 'default', 'lg'] as const).map((s) => <IconButton key={s} size={s} label={`Close (${s})`} icon={<X />} />)}
    </HStack>
  ),
}

export const Variants: Story = {
  render: () => (
    <HStack gap={2}>
      <IconButton label="More" icon={<MoreHorizontal />} />
      <IconButton variant="outline" label="More" icon={<MoreHorizontal />} />
      <IconButton variant="secondary" label="More" icon={<MoreHorizontal />} />
      <IconButton variant="destructive" label="Delete request" icon={<Trash2 />} />
    </HStack>
  ),
}

export const Loading: Story = { args: { label: 'Deleting', icon: <Trash2 />, loading: true } }

export const DisabledWithReason: Story = {
  args: { label: 'Delete request', icon: <Trash2 />, disabledReason: 'Only the owner can delete a request' },
}

export const DisabledPlain: Story = { args: { disabled: true } }

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

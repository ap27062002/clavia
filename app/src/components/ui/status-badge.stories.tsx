import type { Meta, StoryObj } from '@storybook/react'

import { HStack, VStack } from '@/components/ui/stack'
import { StatusBadge } from '@/components/ui/status-badge'

const meta = {
  title: 'UI/StatusBadge',
  component: StatusBadge,
  args: { tone: 'info', children: 'In review' },
} satisfies Meta<typeof StatusBadge>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

const tones = [
  ['neutral', 'Draft'],
  ['info', 'In review'],
  ['warning', 'Waiting'],
  ['success', 'Signed'],
  ['danger', 'Blocked'],
] as const

export const AllTones: Story = {
  render: () => (
    <VStack gap={3}>
      {(['md', 'sm'] as const).map((size) => (
        <HStack key={size} gap={2} wrap>
          {tones.map(([tone, word]) => (
            <StatusBadge key={tone} tone={tone} size={size}>
              {word}
            </StatusBadge>
          ))}
        </HStack>
      ))}
    </VStack>
  ),
}

export const LongText: Story = {
  args: { tone: 'danger', children: 'Blocked until the counterparty returns the signed NDA' },
  decorators: [(Story) => <div style={{ width: 200 }}><Story /></div>],
}

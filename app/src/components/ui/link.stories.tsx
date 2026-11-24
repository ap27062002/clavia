import type { Meta, StoryObj } from '@storybook/react'

import { Link } from '@/components/ui/link'
import { VStack } from '@/components/ui/stack'

const meta = { title: 'UI/Link', component: Link, args: { href: '#requests', children: 'Open the request' } } satisfies Meta<typeof Link>
export default meta
type Story = StoryObj<typeof meta>

export const Internal: Story = {}

export const External: Story = {
  args: { href: 'https://example.com/terms', external: true, children: 'Read the supplier terms' },
}

export const Focus: Story = {
  parameters: { docs: { description: { story: 'Press Tab to move focus here and see the ring. Hover to see the underline.' } } },
  render: () => (
    <VStack gap={2}>
      <Link href="#one">First link</Link>
      <Link href="#two">Second link</Link>
    </VStack>
  ),
}

export const InheritTone: Story = {
  args: { tone: 'inherit', children: 'Link in the same colour as the text' },
}

export const Narrow: Story = {
  args: { href: 'https://example.com', external: true, children: 'Read the full master services agreement and its schedules' },
  decorators: [(Story) => <div style={{ width: 350 }}><Story /></div>],
}

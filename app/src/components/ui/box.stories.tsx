import type { Meta, StoryObj } from '@storybook/react'

import { Box } from '@/components/ui/box'

const meta = { title: 'UI/Box', component: Box } satisfies Meta<typeof Box>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Box className="rounded-lg border border-[var(--cv-line)] bg-[var(--cv-surface)] p-4">Mutual NDA with Acme Ltd</Box>,
}

export const AsOtherTag: Story = {
  name: 'As another tag',
  render: () => (
    <Box as="section" aria-label="Open requests" className="rounded-lg border border-[var(--cv-line)] p-4 text-[var(--cv-text)]">
      This Box renders a section element.
    </Box>
  ),
}

export const Narrow: Story = {
  render: () => (
    <Box className="w-[350px] rounded-lg border border-[var(--cv-line)] bg-[var(--cv-surface)] p-4 text-[var(--cv-text)]">
      Master services agreement, renewal terms and limit of liability under review.
    </Box>
  ),
}

import type { Meta, StoryObj } from '@storybook/react'

import { HStack, Stack, VStack } from '@/components/ui/stack'

const meta = { title: 'UI/Stack', component: Stack } satisfies Meta<typeof Stack>
export default meta
type Story = StoryObj<typeof meta>

const Chip = ({ children }: { children: string }) => (
  <span className="rounded-md border border-[var(--cv-line)] bg-[var(--cv-surface)] px-2 py-1 text-[length:var(--cv-font-size-sm)] text-[var(--cv-text)]">{children}</span>
)

export const Column: Story = {
  render: () => (
    <Stack gap={3}>
      <Chip>Mutual NDA</Chip>
      <Chip>Master services agreement</Chip>
      <Chip>Data processing addendum</Chip>
    </Stack>
  ),
}

export const Row: Story = {
  render: () => (
    <Stack direction="row" gap={2} align="center">
      <Chip>NDA</Chip>
      <Chip>MSA</Chip>
      <Chip>DPA</Chip>
    </Stack>
  ),
}

export const HStackAndVStack: Story = {
  render: () => (
    <VStack gap={4}>
      <HStack gap={2}>
        <Chip>HStack</Chip>
        <Chip>centres its items</Chip>
      </HStack>
      <VStack gap={1}>
        <Chip>VStack</Chip>
        <Chip>is a column</Chip>
      </VStack>
    </VStack>
  ),
}

export const SpaceBetween: Story = {
  render: () => (
    <HStack justify="between" className="w-[420px]">
      <Chip>Vendor NDA</Chip>
      <Chip>Due Friday</Chip>
    </HStack>
  ),
}

export const Wrap: Story = {
  render: () => (
    <HStack wrap gap={2} className="w-[200px]">
      {['NDA', 'MSA', 'DPA', 'SOW', 'Order form', 'Lease'].map((t) => <Chip key={t}>{t}</Chip>)}
    </HStack>
  ),
}

export const Narrow: Story = {
  render: () => (
    <HStack wrap gap={2} className="w-[350px]">
      {['Indemnity', 'Limit of liability', 'Governing law', 'Termination'].map((t) => <Chip key={t}>{t}</Chip>)}
    </HStack>
  ),
}

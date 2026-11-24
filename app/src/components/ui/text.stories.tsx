import type { Meta, StoryObj } from '@storybook/react'

import { Heading, Text } from '@/components/ui/text'
import { VStack } from '@/components/ui/stack'

const meta = { title: 'UI/Text', component: Text } satisfies Meta<typeof Text>
export default meta
type Story = StoryObj<typeof meta>

export const Variants: Story = {
  render: () => (
    <VStack gap={3}>
      <Text variant="body">Body: please review the limit of liability in clause 9.</Text>
      <Text variant="label">Label: Governing law</Text>
      <Text variant="caption">Caption: updated 2 days ago</Text>
      <Text variant="contract">Contract: Each party shall keep the other party's Confidential Information secret.</Text>
      <Text variant="code">Code: clause_9_2</Text>
    </VStack>
  ),
}

export const Tones: Story = {
  render: () => (
    <VStack gap={2}>
      {(['default', 'soft', 'faint', 'link', 'success', 'warning', 'danger', 'info'] as const).map((tone) => (
        <Text key={tone} tone={tone}>{tone}: NDA signed by both parties</Text>
      ))}
    </VStack>
  ),
}

export const Weights: Story = {
  render: () => (
    <VStack gap={2}>
      <Text weight="regular">Regular</Text>
      <Text weight="medium">Medium</Text>
      <Text weight="semibold">Semibold</Text>
    </VStack>
  ),
}

export const LongText: Story = {
  render: () => (
    <VStack gap={3} className="w-[240px]">
      <Text truncate>Truncated: Master services agreement between Acme Ltd and Northwind GmbH</Text>
      <Text lineClamp={2}>Clamped to 2 lines: Master services agreement between Acme Ltd and Northwind GmbH, including all order forms, addenda and schedules.</Text>
    </VStack>
  ),
}

export const Headings: Story = {
  render: () => (
    <VStack gap={3}>
      <Heading level={1}>Level 1: Requests</Heading>
      <Heading level={2}>Level 2: Open requests</Heading>
      <Heading level={3}>Level 3: Vendor NDA</Heading>
      <Heading level={4}>Level 4: Clauses</Heading>
      <Heading level={2} font="serif">Serif: Mutual Non-Disclosure Agreement</Heading>
    </VStack>
  ),
}

export const Narrow: Story = {
  render: () => (
    <VStack gap={2} className="w-[350px]">
      <Heading level={3}>Limit of liability</Heading>
      <Text>Each party's total liability is capped at the fees paid in the 12 months before the claim.</Text>
    </VStack>
  ),
}

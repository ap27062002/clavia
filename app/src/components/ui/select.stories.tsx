import type { Meta, StoryObj } from '@storybook/react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Field } from '@/components/ui/field'

const meta = {
  title: 'UI/Select',
  component: Select,
  decorators: [(Story) => <div style={{ width: 280, minHeight: 200 }}><Story /></div>],
} satisfies Meta<typeof Select>
export default meta
type Story = StoryObj<typeof meta>

const items = (
  <SelectContent>
    <SelectItem value="nda">NDA</SelectItem>
    <SelectItem value="msa">MSA</SelectItem>
    <SelectItem value="dpa">Data processing addendum</SelectItem>
  </SelectContent>
)

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger aria-label="Contract type"><SelectValue placeholder="Choose a type" /></SelectTrigger>
      {items}
    </Select>
  ),
}

export const WithValue: Story = {
  render: () => (
    <Select defaultValue="msa">
      <SelectTrigger aria-label="Contract type"><SelectValue /></SelectTrigger>
      {items}
    </Select>
  ),
}

export const Open: Story = {
  render: () => (
    <Select open defaultValue="nda">
      <SelectTrigger aria-label="Contract type"><SelectValue /></SelectTrigger>
      {items}
    </Select>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Select disabled defaultValue="nda">
      <SelectTrigger aria-label="Contract type"><SelectValue /></SelectTrigger>
      {items}
    </Select>
  ),
}

export const Error: Story = {
  render: () => (
    <Select>
      <SelectTrigger aria-label="Contract type" aria-invalid><SelectValue placeholder="Choose a type" /></SelectTrigger>
      {items}
    </Select>
  ),
}

export const LongText: Story = {
  render: () => (
    <Select defaultValue="long">
      <SelectTrigger aria-label="Contract type"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="long">Master services agreement with schedules and order forms</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const Narrow: Story = {
  ...Default,
  decorators: [(Story) => <div style={{ width: 350, minHeight: 200 }}><Story /></div>],
}

/** The trigger is off, and Field says why, as its description. */
export const DisabledWithReason: Story = {
  render: () => (
    <Field label="Playbook" disabledReason="The playbook is fixed once a review starts.">
      <SelectTrigger className="w-64">
        <SelectValue placeholder="Choose a playbook" />
      </SelectTrigger>
    </Field>
  ),
  decorators: [(Story) => <Select><Story /></Select>],
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

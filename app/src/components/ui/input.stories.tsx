import type { Meta, StoryObj } from '@storybook/react'

import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/field'

const meta = {
  title: 'UI/Input',
  component: Input,
  args: { 'aria-label': 'Counterparty', placeholder: 'Acme Ltd' },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
} satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Filled: Story = { args: { defaultValue: 'Northwind GmbH' } }
export const Focus: Story = {
  parameters: { docs: { description: { story: 'Click or press Tab to see the focus ring.' } } },
}
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Locked after review starts' } }
export const Error: Story = { args: { 'aria-invalid': true, defaultValue: '' } }
export const LongText: Story = {
  args: { defaultValue: 'Master services agreement between Acme Ltd and Northwind GmbH, renewal 2027' },
}
export const Narrow: Story = {
  args: { defaultValue: 'Master services agreement between Acme Ltd and Northwind GmbH' },
  decorators: [(Story) => <div style={{ width: 350 }}><Story /></div>],
}

/** The control is off, and Field says why, as its description. */
export const DisabledWithReason: Story = {
  render: () => (
    <Field label="Counterparty" disabledReason="Locked while the review is running. Stop the review to edit.">
      <Input defaultValue="Northwind GmbH" />
    </Field>
  ),
}

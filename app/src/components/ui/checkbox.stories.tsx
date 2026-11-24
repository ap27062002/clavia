import type { Meta, StoryObj } from '@storybook/react'

import { Checkbox } from '@/components/ui/checkbox'
import { Field } from '@/components/ui/field'
import { Label } from '@/components/ui/label'
import { HStack } from '@/components/ui/stack'

const meta = { title: 'UI/Checkbox', component: Checkbox } satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>

const Row = ({ id, label, ...props }: { id: string; label: string } & React.ComponentProps<typeof Checkbox>) => (
  <HStack gap={2}>
    <Checkbox id={id} {...props} />
    <Label htmlFor={id}>{label}</Label>
  </HStack>
)

export const Default: Story = { render: () => <Row id="c1" label="Send me a copy" /> }
export const Checked: Story = { render: () => <Row id="c2" label="Send me a copy" defaultChecked /> }
export const Indeterminate: Story = { render: () => <Row id="c3" label="Some clauses selected" checked="indeterminate" /> }
export const Focus: Story = {
  parameters: { docs: { description: { story: 'Press Tab to see the focus ring.' } } },
  render: () => <Row id="c4" label="Send me a copy" />,
}
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Row id="c5" label="Locked, off" disabled />
      <Row id="c6" label="Locked, on" disabled defaultChecked />
    </div>
  ),
}
export const Error: Story = { render: () => <Row id="c7" label="I accept the terms" aria-invalid /> }
export const LongText: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <HStack gap={2} align="start">
        <Checkbox id="c8" className="mt-0.5" />
        <Label htmlFor="c8" className="leading-5">I confirm that the counterparty has signed the master services agreement and all schedules.</Label>
      </HStack>
    </div>
  ),
}

/** The box is off, and Field says why, as its description. */
export const DisabledWithReason: Story = {
  render: () => (
    <Field label="Send the signed copy to the counterparty" disabledReason="Turned on by your legal admin for every request.">
      <Checkbox defaultChecked />
    </Field>
  ),
}

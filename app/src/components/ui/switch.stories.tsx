import type { Meta, StoryObj } from '@storybook/react'

import { Label } from '@/components/ui/label'
import { HStack } from '@/components/ui/stack'
import { Switch } from '@/components/ui/switch'
import { Field } from '@/components/ui/field'

const meta = { title: 'UI/Switch', component: Switch } satisfies Meta<typeof Switch>
export default meta
type Story = StoryObj<typeof meta>

const Row = ({ id, label, ...props }: { id: string; label: string } & React.ComponentProps<typeof Switch>) => (
  <HStack gap={2}>
    <Switch id={id} {...props} />
    <Label htmlFor={id}>{label}</Label>
  </HStack>
)

export const Default: Story = { render: () => <Row id="s1" label="Email me when a review ends" /> }
export const On: Story = { render: () => <Row id="s2" label="Email me when a review ends" defaultChecked /> }
export const Small: Story = { render: () => <Row id="s3" label="Small switch" size="sm" defaultChecked /> }
export const Focus: Story = {
  parameters: { docs: { description: { story: 'Press Tab to see the focus ring. Space toggles it.' } } },
  render: () => <Row id="s4" label="Email me when a review ends" />,
}
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Row id="s5" label="Locked, off" disabled />
      <Row id="s6" label="Locked, on" disabled defaultChecked />
    </div>
  ),
}
export const LongText: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <HStack gap={2} align="start">
        <Switch id="s7" className="mt-0.5" />
        <Label htmlFor="s7" className="leading-5">Email me when the counterparty replies to any clause in a contract under review.</Label>
      </HStack>
    </div>
  ),
}

/** The switch is off, and Field says why, as its description. */
export const DisabledWithReason: Story = {
  render: () => (
    <Field label="Email me when a review ends" disabledReason="Your workspace sends these to the whole legal team.">
      <Switch defaultChecked />
    </Field>
  ),
}

import type { Meta, StoryObj } from '@storybook/react'

import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Field } from '@/components/ui/field'
import { HStack } from '@/components/ui/stack'

const meta = { title: 'UI/RadioGroup', component: RadioGroup } satisfies Meta<typeof RadioGroup>
export default meta
type Story = StoryObj<typeof meta>

const Options = ({ disabledAll, invalid }: { disabledAll?: boolean; invalid?: boolean }) => (
  <RadioGroup defaultValue="standard" disabled={disabledAll} aria-label="Review speed" aria-invalid={invalid}>
    {[['standard', 'Standard, 3 days'], ['fast', 'Fast, 1 day'], ['rush', 'Rush, same day']].map(([v, l]) => (
      <HStack key={v} gap={2}>
        <RadioGroupItem id={`r-${v}`} value={v} />
        <Label htmlFor={`r-${v}`}>{l}</Label>
      </HStack>
    ))}
  </RadioGroup>
)

export const Default: Story = { render: () => <Options /> }
export const Focus: Story = {
  parameters: { docs: { description: { story: 'Press Tab, then use the arrow keys to move between options.' } } },
  render: () => <Options />,
}
export const Disabled: Story = { render: () => <Options disabledAll /> }
export const OneOptionDisabled: Story = {
  render: () => (
    <RadioGroup defaultValue="standard" aria-label="Review speed">
      <HStack gap={2}><RadioGroupItem id="d-a" value="standard" /><Label htmlFor="d-a">Standard</Label></HStack>
      <HStack gap={2}><RadioGroupItem id="d-b" value="rush" disabled /><Label htmlFor="d-b">Rush (not on your plan)</Label></HStack>
    </RadioGroup>
  ),
}
export const Error: Story = { render: () => <Options invalid /> }
export const Narrow: Story = {
  render: () => <div style={{ width: 350 }}><Options /></div>,
}

/** The group is off, and Field says why, as its description. */
export const DisabledWithReason: Story = {
  render: () => (
    <Field label="Who signs first" disabledReason="Set by the template this request was made from.">
      <RadioGroup defaultValue="us">
        <RadioGroupItem value="us" aria-label="We sign first" />
        <RadioGroupItem value="them" aria-label="They sign first" />
      </RadioGroup>
    </Field>
  ),
}

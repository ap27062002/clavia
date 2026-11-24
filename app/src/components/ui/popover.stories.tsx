import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { Field } from './field'
import { Input } from './input'
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from './popover'

const meta = {
  title: 'UI/Popover',
  component: Popover,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Popover>
export default meta
type Story = StoryObj<typeof meta>

const Body = () => (
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Renewal reminder</PopoverTitle>
      <PopoverDescription>We email you before the NDA ends.</PopoverDescription>
    </PopoverHeader>
    <Field label="Days before"><Input type="number" defaultValue={30} /></Field>
  </PopoverContent>
)

export const Default: Story = {
  parameters: { docs: { description: { story: 'Interactive. Click the button, press Escape to close.' } } },
  render: () => (
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">Set reminder</Button></PopoverTrigger>
      <Body />
    </Popover>
  ),
}

export const OpenOnLoad: Story = {
  render: () => (
    <div className="pb-56">
      <Popover defaultOpen>
        <PopoverTrigger asChild><Button variant="outline">Set reminder</Button></PopoverTrigger>
        <Body />
      </Popover>
    </div>
  ),
}

/** Open: on opening, it moves keyboard focus inside itself and keeps it there until it closes. */
export const Focus: Story = {
  ...OpenOnLoad,
  parameters: { docs: { description: { story: 'Open on load. Opening moves keyboard focus inside, Tab stays inside, Escape closes and gives focus back. Press Tab once to see the ring.' } } },
}

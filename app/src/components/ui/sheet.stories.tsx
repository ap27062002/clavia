import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from './sheet'

const meta = {
  title: 'UI/Sheet',
  component: Sheet,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Sheet>
export default meta
type Story = StoryObj<typeof meta>

const Panel = ({ side }: { side?: 'left' | 'right' | 'top' | 'bottom' }) => (
  <SheetContent side={side}>
    <SheetHeader>
      <SheetTitle>Clause details</SheetTitle>
      <SheetDescription>Limitation of liability, section 9</SheetDescription>
    </SheetHeader>
    {Array.from({ length: 12 }, (_, i) => (
      <p key={i} className="m-0 px-4 text-sm">Liability is capped at the fees paid in the 12 months before the claim (note {i + 1}).</p>
    ))}
    <SheetFooter>
      <Button>Approve clause</Button>
    </SheetFooter>
  </SheetContent>
)

export const Default: Story = {
  parameters: { docs: { description: { story: 'Interactive. Press Escape to close.' } } },
  render: () => (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Open clause</Button></SheetTrigger>
      <Panel />
    </Sheet>
  ),
}

export const OpenOnLoad: Story = {
  render: () => (
    <Sheet defaultOpen>
      <Panel />
    </Sheet>
  ),
}

export const LeftSide: Story = {
  render: () => (
    <Sheet defaultOpen>
      <Panel side="left" />
    </Sheet>
  ),
}

/** Open: on opening, it moves keyboard focus inside itself and keeps it there until it closes. */
export const Focus: Story = {
  ...OpenOnLoad,
  parameters: { docs: { description: { story: 'Open on load. Opening moves keyboard focus inside, Tab stays inside, Escape closes and gives focus back. Press Tab once to see the ring.' } } },
}

import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from './dropdown-menu'

const meta = {
  title: 'UI/DropdownMenu',
  component: DropdownMenu,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DropdownMenu>
export default meta
type Story = StoryObj<typeof meta>

const Items = () => (
  <DropdownMenuContent>
    <DropdownMenuLabel>Contract</DropdownMenuLabel>
    <DropdownMenuItem>Open<DropdownMenuShortcut>Enter</DropdownMenuShortcut></DropdownMenuItem>
    <DropdownMenuItem>Download as Word</DropdownMenuItem>
    <DropdownMenuItem disabledReason="Add a counterparty first">Send for signature</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
)

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Interactive. Keyboard: Tab to the button, Enter or Down arrow opens it, Up and Down move between items, Enter picks one, Escape closes. Disabled items are skipped. A disabled item shows its reason under its name (`disabledReason`).',
      },
    },
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">Actions</Button></DropdownMenuTrigger>
      <Items />
    </DropdownMenu>
  ),
}

export const OpenOnLoad: Story = {
  render: () => (
    <div className="pb-56">
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger asChild><Button variant="outline">Actions</Button></DropdownMenuTrigger>
        <Items />
      </DropdownMenu>
    </div>
  ),
}

/** Open, so the disabled item and the reason under its name show. */
export const DisabledWithReason: Story = OpenOnLoad

/** Open: on opening, it moves keyboard focus inside itself and keeps it there until it closes. */
export const Focus: Story = {
  ...OpenOnLoad,
  parameters: { docs: { description: { story: 'Open on load. Opening moves keyboard focus inside, Tab stays inside, Escape closes and gives focus back. Press Tab once to see the ring.' } } },
}

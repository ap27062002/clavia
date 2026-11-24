import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

const meta = {
  title: 'UI/Tooltip',
  component: Tooltip,
} satisfies Meta<typeof Tooltip>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Interactive. Hover or focus the button with the keyboard to see the tip.' } } },
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Download</Button>
      </TooltipTrigger>
      <TooltipContent>Download the signed NDA as a Word file</TooltipContent>
    </Tooltip>
  ),
}

export const OpenOnLoad: Story = {
  render: () => (
    <div className="pt-12">
      <Tooltip defaultOpen>
        <TooltipTrigger asChild>
          <Button variant="outline">Send for signature</Button>
        </TooltipTrigger>
        <TooltipContent>Sends the MSA to 2 people</TooltipContent>
      </Tooltip>
    </div>
  ),
}

export const DisabledWithReason: Story = {
  parameters: { docs: { description: { story: 'Use disabledReason on Button. Focus it with Tab to read the reason.' } } },
  render: () => <Button disabledReason="Add a counterparty first">Send request</Button>,
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

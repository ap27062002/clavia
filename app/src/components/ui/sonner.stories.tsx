import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { Toaster } from './sonner'
import { toast } from 'sonner'

const meta = {
  title: 'UI/Toast',
  component: Toaster,
} satisfies Meta<typeof Toaster>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Interactive. Click a button to show a toast. Each toast has a close button.' } } },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster />
      <Button variant="outline" onClick={() => toast.success('Contract saved')}>Success</Button>
      <Button variant="outline" onClick={() => toast.error('Could not send the NDA', { description: 'Check your connection and try again.' })}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.info('2 clauses changed since you last looked')}>Info</Button>
    </div>
  ),
}

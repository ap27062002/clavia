import type { Meta, StoryObj } from '@storybook/react'
import { Separator } from './separator'

const meta = {
  title: 'UI/Separator',
  component: Separator,
} satisfies Meta<typeof Separator>
export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="w-72">
      <p className="text-sm">Parties</p>
      <Separator className="my-3" />
      <p className="text-sm">Term and termination</p>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-5 items-center gap-3 text-sm">
      <span>NDA</span>
      <Separator orientation="vertical" />
      <span>Signed</span>
      <Separator orientation="vertical" />
      <span>2 years</span>
    </div>
  ),
}

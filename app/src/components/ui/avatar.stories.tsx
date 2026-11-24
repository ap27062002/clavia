import type { Meta, StoryObj } from '@storybook/react'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from './avatar'

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
} satisfies Meta<typeof Avatar>
export default meta
type Story = StoryObj<typeof meta>

export const Image: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="/icons.svg" alt="Priya Shah" />
      <AvatarFallback>PS</AvatarFallback>
    </Avatar>
  ),
}

export const InitialsFallback: Story = {
  parameters: { docs: { description: { story: 'The picture address is broken, so the initials show.' } } },
  render: () => (
    <Avatar>
      <AvatarImage src="/missing-picture.png" alt="Priya Shah" />
      <AvatarFallback>PS</AvatarFallback>
    </Avatar>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm"><AvatarFallback>PS</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>PS</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>PS</AvatarFallback></Avatar>
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <AvatarGroup>
      <Avatar><AvatarFallback>PS</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>LM</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>JK</AvatarFallback></Avatar>
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
}

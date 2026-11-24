import type { Meta, StoryObj } from '@storybook/react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog'
import { Button } from './button'

const meta = {
  title: 'UI/AlertDialog',
  component: AlertDialog,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof AlertDialog>
export default meta
type Story = StoryObj<typeof meta>

const Confirm = () => (
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this contract?</AlertDialogTitle>
      <AlertDialogDescription>
        Mutual NDA with Northwind and its 12 clause notes will be deleted. You cannot undo this.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Keep it</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
)

export const ConfirmDelete: Story = {
  parameters: { docs: { description: { story: 'Interactive. Focus starts on the safe button. Escape cancels.' } } },
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="destructive">Delete contract</Button></AlertDialogTrigger>
      <Confirm />
    </AlertDialog>
  ),
}

export const OpenOnLoad: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <Confirm />
    </AlertDialog>
  ),
}

/** Open: on opening, it moves keyboard focus inside itself and keeps it there until it closes. */
export const Focus: Story = {
  ...OpenOnLoad,
  parameters: { docs: { description: { story: 'Open on load. Opening moves keyboard focus inside, Tab stays inside, Escape closes and gives focus back. Press Tab once to see the ring.' } } },
}

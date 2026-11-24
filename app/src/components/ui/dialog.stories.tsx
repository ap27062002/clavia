import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './dialog'
import { Field } from './field'
import { Input } from './input'

const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Dialog>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Interactive. Press Escape to close. Focus stays inside while it is open.' } } },
  render: () => (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Rename contract</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename contract</DialogTitle>
          <DialogDescription>The new name shows for everyone on this request.</DialogDescription>
        </DialogHeader>
        <Field label="Name"><Input defaultValue="Mutual NDA with Northwind" /></Field>
        <DialogFooter showCloseButton>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const OpenWithForm: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a counterparty</DialogTitle>
          <DialogDescription>We use this to fill in the parties clause.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <Field label="Company name" required help="As written in the contract"><Input defaultValue="Northwind Traders" /></Field>
          <Field label="Contact email"><Input type="email" placeholder="legal@northwind.example" /></Field>
        </div>
        <DialogFooter showCloseButton>
          <Button>Add</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const ErrorState: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a counterparty</DialogTitle>
          <DialogDescription>We use this to fill in the parties clause.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <Field label="Company name" required error="Enter the company name."><Input defaultValue="" /></Field>
          <Field label="Contact email" error="This email has no @. Check it and try again."><Input defaultValue="legal.northwind" /></Field>
        </div>
        <DialogFooter showCloseButton>
          <Button disabledReason="Fix the 2 errors above">Add</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/** Open: on opening, it moves keyboard focus inside itself and keeps it there until it closes. */
export const Focus: Story = {
  ...OpenWithForm,
  parameters: { docs: { description: { story: 'Open on load. Opening moves keyboard focus inside, Tab stays inside, Escape closes and gives focus back. Press Tab once to see the ring.' } } },
}

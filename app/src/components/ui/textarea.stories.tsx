import type { Meta, StoryObj } from '@storybook/react'

import { Textarea } from '@/components/ui/textarea'
import { Field } from '@/components/ui/field'

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  args: { 'aria-label': 'Notes for the reviewer', placeholder: 'Check the limit of liability.' },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
} satisfies Meta<typeof Textarea>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Filled: Story = { args: { defaultValue: 'Please check the limit of liability and the governing law.' } }
export const Focus: Story = {
  parameters: { docs: { description: { story: 'Click or press Tab to see the focus ring.' } } },
}
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Locked after the review starts.' } }
export const Error: Story = { args: { 'aria-invalid': true } }
export const LongText: Story = {
  args: {
    defaultValue:
      'Please check the limit of liability, the governing law, the termination rights and the notice period. We also need the data protection terms compared with our standard addendum and any changes marked.',
  },
}
export const Narrow: Story = {
  args: LongText.args,
  decorators: [(Story) => <div style={{ width: 350 }}><Story /></div>],
}

/** The control is off, and Field says why, as its description. */
export const DisabledWithReason: Story = {
  render: () => (
    <Field label="Note to legal" disabledReason="Only the requester can edit this note.">
      <Textarea defaultValue="Please check the limit of liability." />
    </Field>
  ),
}

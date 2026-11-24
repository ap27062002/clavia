import type { Meta, StoryObj } from '@storybook/react'

import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const meta = {
  title: 'UI/Field',
  component: Field,
  args: { label: 'Counterparty', children: <Input placeholder="Acme Ltd" /> },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
} satisfies Meta<typeof Field>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHelp: Story = { args: { help: 'The company name as it appears on the contract.' } }
export const WithError: Story = {
  args: { error: 'Enter the counterparty name.', help: 'This help is hidden while an error shows.' },
}
export const Required: Story = { args: { required: true } }
export const Disabled: Story = { args: { disabled: true, help: 'Locked after the review starts.' } }

export const WithTextarea: Story = {
  args: {
    label: 'Notes for the reviewer',
    help: 'Say what you want checked first.',
    children: <Textarea placeholder="Check the limit of liability." />,
  },
}

export const WithSelect: Story = {
  args: {
    label: 'Contract type',
    required: true,
    children: (
      <Select>
        <SelectTrigger><SelectValue placeholder="Choose a type" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="nda">NDA</SelectItem>
          <SelectItem value="msa">MSA</SelectItem>
          <SelectItem value="dpa">DPA</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
}

export const SelectWithError: Story = {
  args: { ...WithSelect.args, error: 'Choose a contract type.' },
}

export const LongText: Story = {
  args: {
    label: 'Name of the counterparty as it appears in the signature block of the agreement',
    help: 'A long help line that goes on to explain exactly where on the contract this name can be found.',
  },
}

export const Narrow: Story = {
  args: { help: 'The company name as it appears on the contract.', required: true },
  decorators: [(Story) => <div style={{ width: 350 }}><Story /></div>],
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

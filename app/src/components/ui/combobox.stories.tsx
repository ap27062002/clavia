import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

import { Combobox, type ComboboxOption } from './combobox'
import { Field } from './field'

const meta: Meta<typeof Combobox> = {
  title: 'UI/Combobox',
  component: Combobox,
  parameters: { docs: { description: { component: 'A select with a search box. Hover, focus and arrow-key movement are live: open it and type to filter.' } } },
}
export default meta
type Story = StoryObj<typeof Combobox>

const types: ComboboxOption[] = [
  { value: 'nda', label: 'Non-disclosure agreement' },
  { value: 'msa', label: 'Master services agreement' },
  { value: 'dpa', label: 'Data processing agreement' },
  { value: 'sow', label: 'Statement of work' },
  { value: 'lease', label: 'Office lease', disabled: true, disabledReason: 'No playbook yet' },
]

function Controlled(props: Partial<React.ComponentProps<typeof Combobox>>) {
  const [value, setValue] = useState<string | undefined>(props.value)
  return (
    <div className="w-72">
      <Combobox
        options={types}
        placeholder="Choose a contract type"
        searchLabel="Search contract types"
        {...props}
        value={value}
        onChange={setValue}
      />
    </div>
  )
}

export const Default: Story = { render: () => <Controlled /> }

export const WithValue: Story = { name: 'With value', render: () => <Controlled value="msa" /> }

export const EmptySearch: Story = {
  name: 'Empty search',
  render: () => <Controlled options={[]} emptyText="No contract types match" />,
}

export const Loading: Story = { render: () => <Controlled loading /> }

export const DisabledWithReason: Story = {
  name: 'Disabled with reason',
  render: () => <Controlled disabledReason="Contract type is set by the playbook and cannot change." />,
}

export const LongLabels: Story = {
  name: 'Long labels',
  render: () => (
    <Controlled
      value="long"
      options={[
        { value: 'long', label: 'Amended and restated master services and professional services agreement with schedules' },
        { value: 'nda', label: 'Non-disclosure agreement' },
      ]}
    />
  ),
}

function FieldDemo() {
  const [value, setValue] = useState<string | undefined>()
  return (
    <div className="w-72">
      <Field label="Contract type" required error={value ? undefined : 'Choose a contract type to continue.'}>
        <Combobox options={types} value={value} onChange={setValue} placeholder="Choose a contract type" searchLabel="Search contract types" />
      </Field>
    </div>
  )
}

export const InFieldWithError: Story = {
  name: 'In a Field with an error',
  render: () => <FieldDemo />,
}

export const Narrow: Story = {
  name: 'Narrow, 350 px',
  render: () => (
    <div className="w-[350px]">
      <Controlled value="dpa" />
    </div>
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

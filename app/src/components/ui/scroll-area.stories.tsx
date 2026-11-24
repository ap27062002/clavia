import type { Meta, StoryObj } from '@storybook/react'
import { ScrollArea, ScrollBar } from './scroll-area'

const meta = {
  title: 'UI/ScrollArea',
  component: ScrollArea,
} satisfies Meta<typeof ScrollArea>
export default meta
type Story = StoryObj<typeof meta>

const clauses = Array.from({ length: 20 }, (_, i) => `Clause ${i + 1}. Confidentiality obligations continue for 2 years.`)

export const Vertical: Story = {
  render: () => (
    <ScrollArea className="h-48 w-72 rounded-md border border-border">
      <div className="flex flex-col gap-2 p-3 text-sm">
        {clauses.map((c) => <p key={c} className="m-0">{c}</p>)}
      </div>
    </ScrollArea>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-72 rounded-md border border-border">
      <p className="m-0 w-[900px] whitespace-nowrap p-3 text-sm">
        This agreement is made between Contoso Holdings and Northwind Traders and covers all services listed in Schedule 1.
      </p>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

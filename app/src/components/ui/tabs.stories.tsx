import type { Meta, StoryObj } from '@storybook/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

const meta = {
  title: 'UI/Tabs',
  component: Tabs,
} satisfies Meta<typeof Tabs>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Interactive. Focus the list, then use the arrow keys to move between tabs.' } } },
  render: () => (
    <Tabs defaultValue="clauses" className="w-96">
      <TabsList>
        <TabsTrigger value="clauses">Clauses</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
        <TabsTrigger value="notes">Notes</TabsTrigger>
      </TabsList>
      <TabsContent value="clauses">12 clauses found in this NDA.</TabsContent>
      <TabsContent value="history">Last edited 3 days ago by Priya Shah.</TabsContent>
      <TabsContent value="notes">No notes yet.</TabsContent>
    </Tabs>
  ),
}

export const DisabledTab: Story = {
  parameters: { docs: { description: { story: 'A disabled tab cannot be focused, so the reason is shown as text beside the list.' } } },
  render: () => (
    <Tabs defaultValue="clauses" className="w-96">
      <TabsList>
        <TabsTrigger value="clauses">Clauses</TabsTrigger>
        <TabsTrigger value="signatures" disabled>Signatures</TabsTrigger>
      </TabsList>
      <p className="my-2 text-sm text-muted-foreground">Signatures open once every clause is approved.</p>
      <TabsContent value="clauses">3 clauses still need approval.</TabsContent>
    </Tabs>
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

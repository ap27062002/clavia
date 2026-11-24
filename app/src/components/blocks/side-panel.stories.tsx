import type { Meta, StoryObj } from '@storybook/react'
import { Download } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { Text } from '@/components/ui/text'
import { VStack } from '@/components/ui/stack'
import { SidePanel } from '@/components/blocks/side-panel'

const clauses = ['Term and renewal', 'Limitation of liability', 'Governing law', 'Confidentiality']

const Notes = () => (
  <VStack gap={3}>
    {clauses.map((c) => (
      <Text key={c}>{c}: reviewed, no change needed.</Text>
    ))}
  </VStack>
)

const meta = {
  title: 'Blocks/SidePanel',
  component: SidePanel,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'A panel beside the page, not a modal. Close it with the X, which has the label "Close <title>". Below 768 px wide it opens as a Sheet.' } },
  },
  decorators: [
    (Story) => (
      <div className="flex h-[480px] overflow-hidden border border-[var(--cv-line)] bg-[var(--cv-bg-sunk)]">
        <div className="min-w-0 flex-1 p-4">
          <Text tone="soft">The page stays visible and usable next to the panel.</Text>
        </div>
        <Story />
      </div>
    ),
  ],
  args: { title: 'Review notes', onClose: () => {}, children: <Notes />, width: 'md' },
} satisfies Meta<typeof SidePanel>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithActions: Story = {
  args: { actions: <IconButton label="Download notes" icon={<Download />} size="sm" /> },
}

export const Small: Story = { args: { width: 'sm' } }

export const Large: Story = { args: { width: 'lg' } }

export const LongTitle: Story = {
  args: { title: 'Notes on the indemnification and limitation of liability clauses in the Northwind MSA' },
}

export const Empty: Story = {
  args: { children: <Text tone="soft">No notes yet. Select a clause to add one.</Text> },
}

export const Narrow390px: Story = {
  parameters: { docs: { description: { story: 'In a 390 px frame the panel is a Sheet over the page.' } } },
  render: () => (
    <iframe title="Side panel at 390 px wide" src="iframe.html?id=blocks-sidepanel--default&viewMode=story" style={{ width: 390, height: 520, border: '1px solid var(--cv-line)' }} />
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

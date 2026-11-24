import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { FileText, FolderOpen, MessageSquare, Scale, Settings } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/text'
import { VStack } from '@/components/ui/stack'
import { StatusBadge } from '@/components/ui/status-badge'
import { AppShell } from '@/components/blocks/app-shell'
import { PageHeader } from '@/components/blocks/page-header'
import { Rail, type RailItem } from '@/components/blocks/rail'
import { SidePanel } from '@/components/blocks/side-panel'

const meta = {
  title: 'Blocks/AppShell',
  component: AppShell,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Press Tab once on the page: the first stop is the "Skip to content" link. The page scrolls on its own, apart from the menu and the panel.' } },
  },
} satisfies Meta<typeof AppShell>
export default meta
type Story = StoryObj<typeof meta>

const items: RailItem[] = [
  { id: 'chat', label: 'Chat', icon: <MessageSquare />, href: '#chat' },
  { id: 'requests', label: 'Requests', icon: <FileText />, href: '#requests', current: true },
  { id: 'contracts', label: 'Contracts', icon: <Scale />, href: '#contracts' },
  { id: 'vault', label: 'Vault', icon: <FolderOpen />, href: '#vault' },
  { id: 'settings', label: 'Settings', icon: <Settings />, onSelect: () => {} },
]

const Brand = () => (
  <Text as="span" variant="contract" tone="inherit" weight="semibold" className="block whitespace-nowrap text-[var(--cv-cream)]">
    Clavia
  </Text>
)

function Demo({ withPanel = false, empty = false }: { withPanel?: boolean; empty?: boolean }) {
  const [collapsed, setCollapsed] = useState(false)
  const [panelOpen, setPanelOpen] = useState(withPanel)
  return (
    <AppShell
      className="h-[600px]"
      rail={<Rail brand={<Brand />} items={items} collapsed={collapsed} onToggleCollapsed={() => setCollapsed((c) => !c)} />}
      panel={
        panelOpen && (
          <SidePanel title="Review notes" onClose={() => setPanelOpen(false)}>
            <Text>Term and renewal: reviewed, no change needed.</Text>
          </SidePanel>
        )
      }
    >
      <PageHeader
        title="Acme MSA renewal"
        description="Master services agreement, renewal for 2027."
        back={{ label: 'All requests', href: '#requests' }}
        meta={<StatusBadge tone="info">In review</StatusBadge>}
        actions={
          <>
            <Button variant="outline" onClick={() => setPanelOpen((o) => !o)}>
              {panelOpen ? 'Hide notes' : 'Show notes'}
            </Button>
            <Button>Send for signature</Button>
          </>
        }
      />
      <div className="px-4 pb-6 sm:px-6">
        {empty ? (
          <Text tone="soft">Nothing here yet. Requests you create will show up on this page.</Text>
        ) : (
          <VStack gap={4}>
            {Array.from({ length: 12 }, (_, i) => (
              <Text key={i}>
                Clause {i + 1}: the supplier shall deliver the services described in Schedule 1 within the agreed time.
              </Text>
            ))}
          </VStack>
        )}
      </div>
    </AppShell>
  )
}

const noArgs = {} as never

export const Default: Story = { args: noArgs, render: () => <Demo /> }

export const EmptyPage: Story = { args: noArgs, render: () => <Demo empty /> }

export const WholeShell: Story = {
  args: noArgs,
  parameters: { docs: { description: { story: 'Rail, page header and a side panel together. The button in the header opens and closes the panel.' } } },
  render: () => <Demo withPanel />,
}

export const Narrow390px: Story = {
  args: noArgs,
  parameters: { docs: { description: { story: 'At 390 px wide the rail is a top bar with a menu button, and the panel is a Sheet.' } } },
  render: () => (
    <iframe title="Whole shell at 390 px wide" src="iframe.html?id=blocks-appshell--whole-shell&viewMode=story" style={{ width: 390, height: 640, border: '1px solid var(--cv-line)' }} />
  ),
}

export const Focus: Story = {
  ...WholeShell,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

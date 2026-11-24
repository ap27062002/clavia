import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { FileText, FolderOpen, MessageSquare, Scale, Settings } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Text } from '@/components/ui/text'
import { Rail, type RailItem } from '@/components/blocks/rail'

const meta = {
  title: 'Blocks/Rail',
  component: Rail,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The dark side menu. Hover and keyboard focus are live: tab to an item to see its focus ring, hover a collapsed icon to see its label. Below 768 px wide it becomes a top bar with a menu button that opens a Sheet.',
      },
    },
  },
} satisfies Meta<typeof Rail>
export default meta
type Story = StoryObj<typeof meta>

const items: RailItem[] = [
  { id: 'chat', label: 'Chat', icon: <MessageSquare />, href: '#chat', current: true },
  { id: 'requests', label: 'Requests', icon: <FileText />, href: '#requests' },
  { id: 'contracts', label: 'Contracts', icon: <Scale />, href: '#contracts' },
  { id: 'vault', label: 'Vault', icon: <FolderOpen />, href: '#vault' },
  { id: 'settings', label: 'Settings', icon: <Settings />, onSelect: () => {} },
]

const Brand = () => (
  <Text as="span" variant="contract" tone="inherit" weight="semibold" className="block whitespace-nowrap text-[var(--cv-cream)]">
    Clavia
  </Text>
)

const Person = ({ compact }: { compact: boolean }) => (
  <div className="flex items-center gap-2.5">
    <Avatar size="sm">
      <AvatarFallback>MR</AvatarFallback>
    </Avatar>
    {!compact && (
      <Text as="span" variant="label" tone="inherit" truncate className="min-w-0 text-[var(--cv-rail-text)]">
        Maya Rossi
      </Text>
    )}
  </div>
)

function Harness({ initialCollapsed = false, rows = items }: { initialCollapsed?: boolean; rows?: RailItem[] }) {
  const [collapsed, setCollapsed] = useState(initialCollapsed)
  return (
    <div className="flex h-[560px] flex-col overflow-hidden md:flex-row">
      <Rail
        brand={<Brand />}
        items={rows}
        footer={<Person compact={collapsed} />}
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((c) => !c)}
      />
    </div>
  )
}

export const Default: Story = { args: {} as never, render: () => <Harness /> }

export const CollapsedRail: Story = {
  args: {} as never,
  parameters: { docs: { description: { story: 'Icons only. Each label is the accessible name and shows in a tooltip on hover or focus.' } } },
  render: () => <Harness initialCollapsed />,
}

export const LongTitles: Story = {
  args: {} as never,
  parameters: { docs: { description: { story: 'Long labels are cut with an ellipsis, not wrapped.' } } },
  render: () => (
    <Harness
      rows={[
        { id: 'a', label: 'Master services agreements awaiting counterparty signature', icon: <FileText />, href: '#a', current: true },
        { id: 'b', label: 'Non-disclosure agreements for the Frankfurt office', icon: <Scale />, href: '#b' },
      ]}
    />
  ),
}

export const Narrow390px: Story = {
  args: {} as never,
  parameters: { docs: { description: { story: 'Shown in a 390 px frame, so the width rule applies. Tap the menu button to open the Sheet.' } } },
  render: () => (
    <iframe title="Rail at 390 px wide" src="iframe.html?id=blocks-rail--default&viewMode=story" style={{ width: 390, height: 600, border: '1px solid var(--cv-line)' }} />
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

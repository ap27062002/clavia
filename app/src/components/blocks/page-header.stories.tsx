import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/ui/status-badge'
import { PageHeader } from '@/components/blocks/page-header'

const meta = {
  title: 'Blocks/PageHeader',
  component: PageHeader,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Acme MSA renewal',
    description: 'Master services agreement, renewal for 2027. Owner: Maya Rossi.',
    meta: <StatusBadge tone="info">In review</StatusBadge>,
    actions: (
      <>
        <Button variant="outline">Share</Button>
        <Button>Send for signature</Button>
      </>
    ),
  },
} satisfies Meta<typeof PageHeader>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithBackLink: Story = {
  args: { back: { label: 'All requests', href: '#requests' } },
}

export const WithBackButton: Story = {
  args: { back: { label: 'All requests', onClick: () => {} } },
}

export const TitleOnly: Story = {
  args: { description: undefined, meta: undefined, actions: undefined },
}

export const LongTitles: Story = {
  parameters: { docs: { description: { story: 'A very long title is cut after 2 lines and shows in full as a tooltip.' } } },
  args: {
    title: 'Mutual non-disclosure agreement between Acme Industrial Holdings GmbH and Northwind Logistics Europe B.V. for the Rotterdam port expansion',
    description:
      'Covers confidential information shared during due diligence, including site plans, customer lists and pricing, for 3 years after the last disclosure.',
  },
}

export const Narrow390px: Story = {
  args: { back: { label: 'All requests', href: '#requests' } },
  render: () => (
    <iframe title="Page header at 390 px wide" src="iframe.html?id=blocks-pageheader--with-back-link&viewMode=story" style={{ width: 390, height: 280, border: '1px solid var(--cv-line)' }} />
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

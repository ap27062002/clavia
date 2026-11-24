import type { Meta, StoryObj } from '@storybook/react'
import { AlertCircle, FileText, Inbox } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Link } from '@/components/ui/link'
import { EmptyState } from '@/components/ui/empty-state'

const meta = {
  title: 'UI/EmptyState',
  component: EmptyState,
  args: {
    title: 'No requests yet',
    description: 'Requests from your team show up here once someone sends one.',
    icon: <Inbox />,
  },
} satisfies Meta<typeof EmptyState>
export default meta
type Story = StoryObj<typeof meta>

export const Box: Story = { args: { size: 'box' } }

export const Page: Story = {
  args: {
    size: 'page',
    title: 'No contracts in this project',
    description: 'Add an NDA or MSA to start a review.',
    icon: <FileText />,
    primaryAction: <Button>Add contract</Button>,
    secondaryAction: <Link href="#help">How reviews work</Link>,
  },
}

export const Inline: Story = {
  args: { size: 'inline', title: 'No matches.', description: 'Try a shorter search word.' },
}

export const WithActions: Story = {
  args: {
    title: 'No playbooks yet',
    description: 'A playbook tells the reviewer which clauses you accept.',
    primaryAction: <Button>New playbook</Button>,
    secondaryAction: <Link href="#import">Import one</Link>,
  },
}

export const Error: Story = {
  args: {
    tone: 'error',
    icon: <AlertCircle />,
    title: 'Could not load requests',
    description: 'The server did not answer. Check your connection and try again.',
    primaryAction: <Button variant="outline">Try again</Button>,
  },
}

export const InlineError: Story = {
  args: { size: 'inline', tone: 'error', title: 'Could not load.', description: 'Try again in a moment.' },
}

export const Narrow: Story = {
  args: WithActions.args,
  decorators: [(Story) => <div style={{ width: 350 }}><Story /></div>],
}

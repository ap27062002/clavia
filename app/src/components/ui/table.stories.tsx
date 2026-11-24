import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'
import { Skeleton } from './skeleton'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './table'

const meta = {
  title: 'UI/Table',
  component: Table,
} satisfies Meta<typeof Table>
export default meta
type Story = StoryObj<typeof meta>

const rows = [
  { name: 'Mutual NDA with Northwind', type: 'NDA', status: 'Signed' },
  { name: 'Master services agreement, Contoso', type: 'MSA', status: 'In review' },
  { name: 'Data processing addendum', type: 'DPA', status: 'Draft' },
]

const Header = () => (
  <TableHeader>
    <TableRow>
      <TableHead>Contract</TableHead>
      <TableHead>Type</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
)

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>Contracts for this request</TableCaption>
      <Header />
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            <TableCell>{r.name}</TableCell>
            <TableCell>{r.type}</TableCell>
            <TableCell><Badge variant="secondary">{r.status}</Badge></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

export const Empty: Story = {
  render: () => (
    <Table>
      <Header />
      <TableBody>
        <TableRow>
          <TableCell colSpan={3} className="py-8 text-center text-muted-foreground">
            No contracts yet. Upload an NDA to start.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const Loading: Story = {
  render: () => (
    <Table aria-busy="true">
      <Header />
      <TableBody>
        {[0, 1, 2].map((i) => (
          <TableRow key={i}>
            <TableCell><Skeleton className="h-4 w-48" /></TableCell>
            <TableCell><Skeleton className="h-4 w-10" /></TableCell>
            <TableCell><Skeleton className="h-5 w-16" /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

export const LongText: Story = {
  render: () => (
    <Table className="table-fixed">
      <Header />
      <TableBody>
        <TableRow>
          <TableCell className="truncate">
            Amended and restated master services agreement between Contoso Holdings and Northwind Traders, including all schedules
          </TableCell>
          <TableCell>MSA</TableCell>
          <TableCell>In review</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const Narrow: Story = {
  parameters: { docs: { description: { story: '350 px wide, like the Word side panel. The table scrolls sideways inside its box.' } } },
  render: () => (
    <div className="w-[350px] border border-border">
      <Table className="min-w-[520px]">
        <Header />
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.name}>
              <TableCell className="whitespace-nowrap">{r.name}</TableCell>
              <TableCell>{r.type}</TableCell>
              <TableCell>{r.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}

import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'
import { Button } from './button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'

const meta = {
  title: 'UI/Card',
  component: Card,
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Mutual NDA with Northwind</CardTitle>
        <CardDescription>Sent for review on 12 March</CardDescription>
        <CardAction><Badge variant="warning">In review</Badge></CardAction>
      </CardHeader>
      <CardContent>2 clauses need a decision before this can be signed.</CardContent>
      <CardFooter><Button size="sm">Open</Button></CardFooter>
    </Card>
  ),
}

export const Small: Story = {
  render: () => (
    <Card size="sm" className="w-64">
      <CardHeader><CardTitle>Data processing addendum</CardTitle></CardHeader>
      <CardContent>Draft</CardContent>
    </Card>
  ),
}

export const LongText: Story = {
  render: () => (
    <Card className="w-64">
      <CardHeader>
        <CardTitle>Amended and restated master services agreement between Contoso Holdings and Northwind Traders</CardTitle>
      </CardHeader>
      <CardContent>Wraps onto more lines instead of growing wider.</CardContent>
    </Card>
  ),
}

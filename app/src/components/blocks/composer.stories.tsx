import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Composer, type ComposerProps } from "@/components/blocks/composer"

function Live(props: Partial<ComposerProps> & { start?: string }) {
  const [value, setValue] = React.useState(props.start ?? "")
  return (
    <div className="max-w-md">
      <Composer
        label="Reply to the thread"
        placeholder="Write a reply"
        {...props}
        value={value}
        onChange={setValue}
        onSubmit={() => setValue("")}
      />
    </div>
  )
}

const meta: Meta = {
  title: "Blocks/Composer",
  component: Composer,
  parameters: { docs: { description: { component: "Enter sends. Shift+Enter starts a new line. Hover, focus and typing are live." } } },
}
export default meta
type Story = StoryObj

export const Default: Story = { render: () => <Live /> }
export const WithCount: Story = { render: () => <Live maxLength={280} start="Can we cap liability at 12 months of fees?" /> }
export const NearLimit: Story = { render: () => <Live maxLength={80} start="Please confirm the governing law is England and Wales before we sign." /> }
export const LongText: Story = {
  render: () => (
    <Live start={"Section 9.2 lets either side end the NDA with 30 days notice.\nWe want 60 days.\nThe other side also wants a carve-out for court orders.\nLegal asked that we keep the survival period at 3 years.\nPlease check the definition of Confidential Information in 1.1.\nThen reply here and tag me."} />
  ),
}
export const Sending: Story = { render: () => <Live sending start="Approved with one change to 4.1." /> }
export const Disabled: Story = { render: () => <Live start="Draft" disabledReason="This request is closed" /> }
export const ErrorState: Story = { render: () => <Live start="Approved with one change to 4.1." error="The reply was not saved. Try again." /> }
export const Narrow350: Story = {
  render: () => (
    <div style={{ width: 350 }}>
      <Live maxLength={280} start="Can we cap liability at 12 months of fees?" />
    </div>
  ),
}

export const Focus: Story = {
  ...Default,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}

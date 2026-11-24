import type { Meta, StoryObj } from "@storybook/react"

import { ContractPage } from "@/components/blocks/contract-page"

const clauses = [
  "1. Confidential Information means all non-public information that one party gives the other, in any form, that is marked confidential or that a reasonable person would see as confidential.",
  "2. The receiving party shall use Confidential Information only to decide whether to enter a business deal, and shall not share it with anyone except staff and advisers who need it and are bound by similar duties.",
  "9.2 Either party may end this Agreement at any time by giving 60 days written notice. The duties in clauses 1 and 2 continue for 3 years after the end.",
]

const meta = {
  title: "Blocks/ContractPage",
  component: ContractPage,
  args: {
    title: "Mutual Non-Disclosure Agreement",
    children: clauses.map((clause) => <p key={clause} className="m-0">{clause}</p>),
  },
} satisfies Meta<typeof ContractPage>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Empty: Story = { args: { children: <p className="m-0 text-center">This contract has no clauses yet.</p> } }
export const LongText: Story = {
  args: {
    title: "Amended and Restated Master Services Agreement between Northwind Traders International Holdings Limited and Contoso Legal Services",
    children: [...clauses, ...clauses, ...clauses].map((clause, index) => <p key={index} className="m-0">{clause}</p>),
  },
}
export const Narrow350: Story = {
  args: { width: "narrow" },
  render: (args) => (
    <div style={{ width: 350 }}>
      <ContractPage {...args} />
    </div>
  ),
}

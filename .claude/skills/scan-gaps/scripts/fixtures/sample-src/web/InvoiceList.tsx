// The list of invoices.
export function InvoiceList() {
  return <Button disabled={busy} onClick={() => api.createInvoice(customer.id, amount)}>New invoice</Button>
}

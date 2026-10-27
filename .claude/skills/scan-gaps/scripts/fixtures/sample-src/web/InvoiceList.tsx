// The list of invoices.
export function InvoiceList() {
  return <Button onClick={() => api.createInvoice(customer.id, amount)}>New invoice</Button>
}

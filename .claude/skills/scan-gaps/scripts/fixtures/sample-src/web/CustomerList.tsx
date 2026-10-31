// The list of customers.
export function CustomerList() {
  return <Button disabled={busy} onClick={() => api.createCustomer(name, email)}>New customer</Button>
}

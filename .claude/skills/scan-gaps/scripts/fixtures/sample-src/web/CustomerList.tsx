// The list of customers.
export function CustomerList() {
  return <Button onClick={() => api.createCustomer(name, email)}>New customer</Button>
}

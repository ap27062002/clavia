"""Customers and invoices for a small billing app."""
CUSTOMERS = "customers"
INVOICES = "invoices"
INVOICE_STATUSES = ["open", "paid"]


def create_customer(name, email):
    if not email:
        raise Refused("a customer needs an email")
    return db.insert(CUSTOMERS, {"name": name, "email": email})


def create_invoice(customer_id, amount):
    customer = db.get(CUSTOMERS, customer_id)
    if customer is None:
        raise Refused("no such customer")
    due_days = 30
    return db.insert(INVOICES, {"customer_id": customer_id, "amount": amount, "due_in_days": due_days, "status": "open"})


def merge_customers(keep_id, drop_id):
    db.update(INVOICES, {"customer_id": drop_id}, {"customer_id": keep_id})

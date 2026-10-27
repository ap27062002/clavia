---
id: book.slices
kind: slices
title: Slices
status: draft
---

# Slices

| id | trigger | actor | result you can see | rows | blocked by | status |
|---|---|---|---|---|---|---|
| slice.bill-a-customer | invoice.create | actor.clerk | a clerk makes an invoice and sees its due date | invoice.create.r.due-in-30 | n/a: nothing blocks it | ready |

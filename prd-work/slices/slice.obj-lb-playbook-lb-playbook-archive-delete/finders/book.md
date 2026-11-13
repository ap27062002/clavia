---
finder: book
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | a review that graded against the playbook loses its clause and version rows | the 2026-11-13 answer keeps nothing for it, so the review clause keeps a key that names nothing; the screens must read it as deleted, not fail | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete |
| book.2 | a legal admin who is not the owner now starts a delete | the screens and the server must use the same test, or a call round the screens gets through or a shown Delete is refused | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes |

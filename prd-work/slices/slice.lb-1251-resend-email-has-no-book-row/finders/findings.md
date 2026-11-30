---
finder: findings
slice: slice.lb-1251-resend-email-has-no-book-row
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | this card's own control was already written down as owed, and the row was pulled from a slice rather than dropped | the change is closing a debt a finding recorded, so the new row must be the one that finding named (screen.forgot-password.resend), not a fresh id, or the debt stays open | findings:before-2026-11-15.md "It needs a row of its own in a later slice" |
| findings.2 | the same finding left a second half open: whether a second press should wait before it asks again, as unify-apps/www's own page does | the new row must not settle that half: it names only what the control does today, and the wait stays for the PM | findings:before-2026-11-15.md "together with whether it should wait before resending as the platform's page does" |

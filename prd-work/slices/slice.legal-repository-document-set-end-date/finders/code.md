---
finder: code
slice: slice.legal-repository-document-set-end-date
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The `endDate` op shares one confirm gate with every other field edit on the document: when the edit would newly put the document past its 7 years, `n_plan` returns `needsConfirm` and a warning instead of saving, and only saves (and sets `eraseNotBefore`) on a second call with `confirm: true`. A UI built to call Update once with the picked day, read `ok`/`document` back and move on would silently drop every save that crosses into retention. | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (willBeDue && !wasDue) {" · "if (!isOn(p.confirm)) return out(needsConfirm: true, warning: warning, document: view(d, today))" · "set('eraseNotBefore', now + 24L * 3600 * 1000)" |
| code.2 | The clock-rework line is unconditional for both a picked day and a Clear: `unset('autoRenewalEndedOn')` runs right after either `set('endDate', ...)` or `unset('endDate')`, with no separate branch for Clear. This matches the book's "changes or clears" rule and the document's own decided part-way answer, so there is no second code path that a build could miss. | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (e != null) set('endDate', e.toString()) else unset('endDate')" · "if (day(d.autoRenewalEndedOn) != null) unset('autoRenewalEndedOn')" |
| code.3 | The same-day/already-blank no-op check runs before the clock-rework and retention-warning code, so re-picking today's own End date, or clicking Clear on a document with no End date, returns early and never re-bases the clock or re-triggers the warning. | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if ((e == null ? '' : e.toString()) == str(d.endDate)) return out(ok: true, document: view(d, today))" |

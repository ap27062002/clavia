---
finder: findings
slice: slice.legal-request-delete
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | A Senior or Junior assignee can now start a delete that the findings call not atomic and that leaves rows gone for good when it fails part way | Before this change only a legal admin could reach the part-way failure; now a person with less legal standing who holds the assignment reaches it, and a failure leaves the request half deleted with no Undo | findings:part-4-requests.md "hands that reach to a Senior or Junior assignee" |
| findings.2 | A request with a playbook run on one of its documents cannot be deleted at all, so the assignee sees Delete, confirms, and is refused | Delete Request refuses while any contract names the request, and the control now shows to more people who will meet that refusal; the open question about the run naming the request is still open | findings:before-2026-11-15.md "Sujal Aggarwal chose on 2026-11-10 not to fix this now" |
| findings.3 | A delete leaves each version's uploaded file in cloud storage, so a request deleted by its assignee keeps downloadable files | The delete removes rows only; with more people able to delete, more deleted requests keep files that still answer 200, which is a privacy gap for a legal app | findings:before-2026-11-15.md "The files of deleted documents still download" |
| findings.4 | "Assigned to" is stored two ways (an id in `assignee` with no `assigneeName`), so the person the gate treats as assignee may differ from the person the row shows | The new gate and the new row test compare the viewer to the assignee id; a request like RQ-1391 shows a person but counts as Unassigned, so the screen and server could disagree about who may delete it | findings:part-4-requests.md "stored with an app user's id" |
| findings.5 | The same finding says the old caller test refused anyone not on the Legal team holding its Admin role, so the assignee test must work for app users, not only the Legal team | The assignee may be a Senior or Junior who is not a legal admin; the old Delete Request check read team and role, and an assignee outside that check must pass by assignment alone on both screen and server | findings:part-4-requests.md "refuses anyone who is not both on the Legal team" |
| findings.6 | The gate was a deliberate reversal of a 2026-10-29 PM answer, and older findings rows still say the delete is legal-admin-only | Rows such as f.delete-gate-admits-a-lawyer say the code refuses anyone else, so a reader or a later check can bring the admin-only gate back as a fix | findings:before-2026-11-15.md "both Delete controls now show only to a legal admin" |

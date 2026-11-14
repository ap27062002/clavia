---
finder: findings
slice: slice.legal-email-create-documents-only
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | Create may still refuse a version with no approved state: the finding says `Legal Email \| Create` itself checks `approval.state == 'approved'`, and only the frontend gate was removed by LB-432 | this PR edits Create; if its `approvedOf` refusal is still in the deployed version, the one-page modal offers versions that Create then refuses | findings:findings.md "and the attach list both need" |
| findings.2 | removing the summary panel stops every call to `Legal Email \| What Changed`, which writes `legal_document` and has no book page | whatever that write keeps on the document (a cached summary) stops being refreshed, and the book cannot show a reader of it because the action is not in the book | findings:findings.md "writes legal_document and has no action page" |
| findings.3 | the deployed `Legal Email \| Check` (mark-sent, log-reply) reads `legal-email` rows that will now have `to: []` and an empty subject, but the book still says those actions are not built | a ripple of the empty To into the sent and replied lines is invisible to a book-only read of this change | findings:findings.md "is deployed, yet legal-email.mark-sent and log-reply" |
| findings.4 | the "emailed" and "replied" lines have never been seen working, so nobody knows whether they name recipients from the row (now empty) or from the sent message | an empty `to` on every new row could produce "emailed … to " lines, and no test exists to catch it | findings:findings.md "built but not seen working" |
| findings.5 | the modal still takes a typed To on a Review step and Create still refuses nobody in To; both halves must go together | the finding names the typed-To placeholder still in `EmailWithOutlook.tsx`; removing the screen half alone sends `to: []` into a refusal | findings:findings.md "still composes and addresses the mail" |
| findings.6 | an open finding still says the handoff must carry the chosen AI summary into the body, the opposite of this change | a builder or reviewer reading findings would rebuild the summary; the finding must be closed with this change | findings:findings.md "Nothing carries an AI summary into" |
| findings.7 | the Draft created line and the modal name documents and versions; a document deleted while the modal is open, or later, must show a plain deleted state, and part 4 has not had that hunt | the one-page modal sends the ticked document ids straight to Create with no Review step to re-read them | findings:findings.md "parts 1, 4 and the rest still need" |

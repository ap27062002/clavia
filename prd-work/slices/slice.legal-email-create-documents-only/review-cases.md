---
slice: slice.legal-email-create-documents-only
round: 2
status: done
checked: [legal-email.create~legal-email.history.activity-line, legal-email.create.k.no-request-ref-or-signature, legal-email.create.k.hand-sent-to-subject-message, legal-email.create.k.no-attachments-by-hand, legal-email.create.k.what-changed-left-unused, legal-email.create.k.book-words-of-the-old-modal, legal-email.create.k.document-gone-while-open]
skill_version: git:a264ba28 files:829bc25f
---

# Case review: slice.legal-email-create-documents-only, round 2

Rows checked: 7. One-way rows checked: 3 of 3. No `no one is part way through` line in section 1. Round 1's sample is kept (legal-email.create.k.no-attachments-by-hand, legal-email.create.k.what-changed-left-unused). Rows the decider changed since round 1, also checked: legal-email.create.k.hand-sent-to-subject-message (now one-way, `unknown`), legal-email.create~legal-email.history.activity-line and legal-email.create.k.book-words-of-the-old-modal. legal-email.create.k.document-gone-while-open is checked too: with hand-sent-to-subject-message now one-way it is number 10 of the other rows.

Blocking findings: 0 open (0 new). Non-blocking: 3 from round 1, all fixed; 0 new.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-email.create~legal-email.history.activity-line | unclear | Round 2: the reason now names both questions, slice:cases.md "the empty To itself rests on q.legal-email-outlook-prepares-and-sends", and the book's history row carries the note, book:part-4-requests/legal-email/00-about.md "since 2026-11-14 the Draft created line names no recipient, since To is empty" | no | fixed |
| r1.02 | legal-email.create.k.hand-sent-to-subject-message | wrong-fact | Round 2: the "same person" reason is gone; the row is now `unknown`, one-way, with q.legal-email-create-takes-only-attachments, slice:cases.md "whether Create must drop them on the server is for the PM" | no | fixed |
| r1.03 | legal-email.create.k.book-words-of-the-old-modal | unclear | Round 2: the reason now covers Create's tenant description, slice:cases.md "Create's own description on the tenant still says approved versions and is fixed with the next export of Create, outside the book"; the backend docs index no longer says approved, be:docs/README.md "a draft with any versions attached and nothing else, never sent" | no | fixed |

## Notes on rows that hold

- **legal-email.create.k.hand-sent-to-subject-message (one-way, new in round 2):** holds as `unknown`. Create v4 still copies the caller's values into the row, be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "subject: str(p.subject), message: str(p.message)", and its To field is only described as empty from the modal, be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "empty from the one-page modal, where the person addresses the draft in Outlook". The book rule has no exception for a caller, book:part-4-requests/legal-email/create.md "leave its body empty: no AI summary and no wording drafted by the app". So whether the server must drop them is a real PM decision, not a fact the decider could settle; the door is one-way (it decides what a draft for people outside the app can carry before the person sends it; the row's fields keep their shape). Given/When/Then tried: a tab opened before the release sends the old subject and summary; today Create writes both into the draft and the row. The question covers exactly this case.
- **legal-email.create~legal-email.history.activity-line (one-way):** holds; see r1.01.
- **legal-email.create.k.no-request-ref-or-signature (one-way):** holds, as in round 1; dec.2026-11-14.the-email-modal-picks-documents-only carries its question.
- **legal-email.create.k.no-attachments-by-hand:** holds, as in round 1; the empty check is before any write, be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "if (!asked) return fail('Attach at least one document.')".
- **legal-email.create.k.what-changed-left-unused:** holds, as in round 1.
- **legal-email.create.k.book-words-of-the-old-modal:** holds; see r1.03.
- **legal-email.create.k.document-gone-while-open:** holds. The check sits in the loop over the asked documents, before the row map is built, be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "if (!d) return fail('That document is not on this request.')".

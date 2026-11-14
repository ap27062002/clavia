---
slice: slice.legal-email-create-documents-only
round: 1
status: done
checked: [legal-email.create~legal-email.history.activity-line, legal-email.create.k.no-request-ref-or-signature, legal-email.create.k.no-attachments-by-hand, legal-email.create.k.what-changed-left-unused]
skill_version: git:a264ba28 files:829bc25f
---

# Case review: slice.legal-email-create-documents-only, round 1

Rows checked: 4. One-way rows checked: 2 of 2. No `no one is part way through` line in section 1. Sample of the 11 other rows (sections 3 to 7, in file order): number 5 (legal-email.create.k.no-attachments-by-hand) and number 10 (legal-email.create.k.what-changed-left-unused).

The history row was re-read after the decider changed its question to q.legal-email-the-modal-offers-a-summary.

Blocking findings: 0. Non-blocking: 3.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-email.create~legal-email.history.activity-line | unclear | The answer holds: with To empty, Create v4's line has no " to " part, be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "what: 'Draft created: ' + docs + (names ? ' to ' + names : '')". But the question named now covers the summary, and the PM words it quotes leave To out: pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject". The person adding To in Outlook comes from book:part-4-requests/legal-email/create.md "the handoff is directly done to outlook where we open a draft where user will add to", the answer of q.legal-email-outlook-prepares-and-sends (status answered, decided by Apoorva Ankit). The question cell should name both questions, or the reason should say plainly that the empty To rests on q.legal-email-outlook-prepares-and-sends. Also, the book's history row still reads book:part-4-requests/legal-email/00-about.md "the line keeps the recipient names and the document names and versions it copied" with no note that Create's line has named no recipient since 2026-11-14. A wording follow-up for write-back, not a wrong answer | no | fixed |
| r1.02 | legal-email.create.k.hand-sent-to-subject-message | wrong-fact | outside sample. Reason says the draft is one "that the same person checks and sends in Outlook". But Create writes every draft to the one workspace mailbox: be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "String conn = str(st.connectionId), mailbox = str(st.mailbox).toLowerCase()". So anyone with that mailbox can send a hand-filled draft (see hp.shared-mailbox-drafts-look-alike). The answer `keep` still holds, because Clavia never sends. The reason should say "a person with the workspace mailbox", not "the same person" | no | fixed |
| r1.03 | legal-email.create.k.book-words-of-the-old-modal | unclear | outside sample. Old-modal words are also left outside the book, and this row's clear list does not cover them. Create v4's own description still says be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "Clean copies of approved versions of this request's documents go into a draft". The backend docs index says be:docs/README.md "Create on Open in Outlook (a draft of approved versions, never sent)". There is no approval check in v4 (hp.approval-refusal). Either add these to the clear list or leave them to the backend export follow-up | no | fixed |

## Notes on rows that hold

- **legal-email.create.k.no-request-ref-or-signature (one-way):** holds. The removed frontend code built the [RQ-n] subject, the "our ref" line and "Best,". Create v4 passes subject and message through unchanged, `"subject": "{{ n_start.outputs.subject }}"`. Sync matches a sent draft by internetMessageId and its replies by conversationId, not by subject or tag: be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "filter: \"conversationId eq '\"". The question it names, q.legal-email-what-the-handed-off-body-carries, is answered by a person and carried by dec.2026-11-14.the-email-modal-picks-documents-only (`door: one-way`, `decided_by: Harshal Kotti`).
- **legal-email.create.k.no-attachments-by-hand:** holds. be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "if (!asked) return fail('Attach at least one document.')" comes before any row or draft is made. I tried one Given/When/Then: every docId in the call names a removed document. Then `docs` filters out `removed`, and the call is refused with "That document is not on this request.", so again nothing is written. The frontend keeps Open in Outlook off with nothing ticked: fe:clavia/intake/EmailWithOutlook.tsx "disabled={asking || !!draftLink || !attachments.length}".
- **legal-email.create.k.what-changed-left-unused:** holds. The only reference left in the app is the declaration, fe:data/callables.ts "export const LEGAL_EMAIL_WHAT_CHANGED = {". No other entity in backend/ names its id 6ae729e1659a54485df3983a. Nothing is deleted, so it stays two-way.

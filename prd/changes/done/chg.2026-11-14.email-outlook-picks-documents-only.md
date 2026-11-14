---
id: chg.2026-11-14.email-outlook-picks-documents-only
kind: change
title: Email with Outlook is one page of documents, and the draft opens with only the attachments
slice: slice.legal-email-create-documents-only
status: done
---

# Email with Outlook is one page of documents, and the draft opens with only the attachments

## 1. Why
Looking at the modal on a local build on 2026-11-14, Harshal Kotti asked to keep only the
attachments: no summary, no message, no subject, and Cancel and Open in Outlook on the first page
with no next step. The draft opens with only the attachments, and he adds To, the subject and the
body in Outlook.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-email.create.r.the-modal-picks-documents | added | part-4-requests/legal-email/create.md | one page of documents with Cancel and Open in Outlook; why: request |
| legal-email.create.x.the-modal-is-one-page-of-documents | added | part-4-requests/legal-email/create.md | its example; why: request |
| legal-email.create.x.nothing-ticked-nothing-opens | added | part-4-requests/legal-email/create.md | its empty case; why: request |
| q.legal-email-the-modal-offers-a-summary | added | part-4-requests/legal-email/create.md | the question, answered in chat; why: request |
| legal-email.create.r.the-modal-picks-documents-and-a-summary | changed | part-4-requests/legal-email/create.md | removed; why: request |
| legal-email.create.r.the-handoff-opens-a-draft-in-outlook | changed | part-4-requests/legal-email/create.md | the draft carries only the attachments, and Create takes no To and an empty subject; why: request |
| legal-email.create.r.what-the-body-carries | changed | part-4-requests/legal-email/create.md | unknown to decided: the body is empty; why: request |
| q.legal-email-what-the-handed-off-body-carries | changed | part-4-requests/legal-email/create.md | answered; why: request |
| legal-email.create.k.empty | changed | part-4-requests/legal-email/create.md | nothing ticked; why: request |
| legal-email.create.k.bad-input | changed | part-4-requests/legal-email/create.md | n/a, no typed input; why: request |
| legal-email.f.to | changed | part-4-requests/legal-email/00-about.md | empty since the change; why: request |
| screen.request-page.email-outlook | changed | screens/part-4-requests.md | opens the one page; why: request |
| screen.request-page.email-compose-review | changed | screens/part-4-requests.md | gone; why: request |
| screen.request-page.email-review-back | changed | screens/part-4-requests.md | gone; why: request |
| screen.request-page.email-review-open-in-outlook | changed | screens/part-4-requests.md | on the one page; why: request |
| screen.request-page.email-cancel | changed | screens/part-4-requests.md | closes at once; why: request |
| screen.request-page.email-backdrop | changed | screens/part-4-requests.md | no step to name; why: request |

Also carried, not as rows: journey steps 4 and 21 of the Outlook story in `journeys.md`, and the
setup of four proof rows in `proofs.md` that went through Review and typed To.

Also carried later the same day, from S2 of slice.legal-email-create-documents-only, not as rows and with no new
rule: the examples legal-email.create.x.a-successful-handoff (no recipient, a toast and a line with no " to "),
legal-email.create.x.a-failed-attachment-upload-cleans-up (the one page, not Review) and
legal-email.x.never-sends-only-drafts (no Compose step); the meanings of legal-email.f.subject,
legal-email.f.message (empty since 2026-11-14) and legal-email.f.external-id (set by the run); a note on
legal-email.history.activity-line; the G2 to G7 note on the create page (no longer owed); and journey steps 5 and
10 that still typed a recipient in the app.

## 3. New and changed rows in full

```change
id: chg.2026-11-14.email-outlook-picks-documents-only
why: Harshal Kotti asked on 2026-11-14 for Email with Outlook to keep only the attachments, on one page, with a draft that opens with nothing else
added: [legal-email.create.r.the-modal-picks-documents, legal-email.create.x.the-modal-is-one-page-of-documents, legal-email.create.x.nothing-ticked-nothing-opens, q.legal-email-the-modal-offers-a-summary]
changed: [legal-email.create.r.the-modal-picks-documents-and-a-summary, legal-email.create.r.the-handoff-opens-a-draft-in-outlook, legal-email.create.r.what-the-body-carries, q.legal-email-what-the-handed-off-body-carries, legal-email.create.k.empty, legal-email.create.k.bad-input, legal-email.f.to, screen.request-page.email-outlook, screen.request-page.email-compose-review, screen.request-page.email-review-back, screen.request-page.email-review-open-in-outlook, screen.request-page.email-cancel, screen.request-page.email-backdrop]
removed: []
decisions: [dec.2026-11-14.the-email-modal-picks-documents-only]
```

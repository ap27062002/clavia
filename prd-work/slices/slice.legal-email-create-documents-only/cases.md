---
id: cases.legal-email-create-documents-only
kind: cases
slice: slice.legal-email-create-documents-only
change: chg.2026-11-14.email-outlook-picks-documents-only-build
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.legal-email-create-documents-only

## 1. What changes
build the book change chg.2026-11-14.email-outlook-picks-documents-only; Harshal Kotti asked on 2026-11-14 for Email with Outlook to keep only the attachments, on one page

After the change the modal is one page of ticked documents with Cancel and Open in Outlook, and Create gets no To, an empty subject and an empty message, so the draft and its Draft created line name only the attachments.

The backend part is done and in this PR: Legal Email | Create was changed and deployed on UAT on 2026-11-14 (definition v4, deployment 5, export backend/entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json). It no longer refuses an empty To or an empty subject, its trigger requires only requestId and attachments, and the toast and the Draft created line add no " to <names>" when To is empty (d.10, d.11, d.12, o.01, o.02). Test run 6af8675e9dc78e2f47a98fcd made a draft with an empty To and subject, ok true.

o.03 is two-way: Legal Email | What Changed and its per-version cache are kept unused for later, nothing is deleted and they can be retired at any time.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-email.create | legal-email | create | chg names legal-email.create.r.the-modal-picks-documents | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-email.create~legal-email.l.request | ripple | legal-email.l.request | keep | keep | the change does not touch this link: Create still saves the request id on the new row and writes only an activity line on the request's thread; see legal-email.create.r.writes-the-draft-created-line | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "requestId: rq.id, documentId: docId" |
| legal-email.create~legal-email.l.document | ripple | legal-email.l.document | keep | keep | the change does not touch this link: the document the modal was opened on is still saved as documentId and only read; see legal-email.create.r.any-version-may-be-attached | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "requestId: rq.id, documentId: docId" |
| legal-email.create~legal-email.l.attachment-document | ripple | legal-email.l.attachment-document | keep | keep | the ticked documents and versions are saved exactly as before (h.02), and the one-page modal still sends them; only To, subject and message go empty; see legal-email.create.r.the-modal-picks-documents | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "attachments: items.collect { [docId: it.documentId" |
| legal-email.create~legal-email.l.created-by | ripple | legal-email.l.created-by | keep | keep | the change does not touch this link: the person who pressed Open in Outlook is still saved as createdBy and their mailbox is only read; see legal-email.create.r.writes-the-draft-created-line | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "createdBy: who, createdAt: now" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-email.create~legal-email.history.activity-line | history | legal-email.history.activity-line | copies legal-email.f.to, legal-email.f.attachments; personal legal-email.f.to | clear | after the change To is empty, so the Draft created line and the toast stop naming a recipient and the line copies only the attached documents and versions; old lines keep the names they copied, nothing is rewritten, and once sent Check still names Outlook's own recipients in the emailed line (h.04); the modal asks for no recipient under q.legal-email-the-modal-offers-a-summary, answered by a person in dec.2026-11-14.the-email-modal-picks-documents-only (the empty To itself rests on q.legal-email-outlook-prepares-and-sends, answered by Apoorva Ankit on 2026-11-11: the person adds To in Outlook), so no new question (o.01) | q.legal-email-the-modal-offers-a-summary | one-way | see legal-email.create.r.writes-the-draft-created-line |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-email.create.k.no-attachments-by-hand | other | legal-email.create.k.empty | none | block | a call made by hand with no attachment is still refused by Create with Attach at least one document., and no draft, row or line is made; the modal also keeps Open in Outlook off with nothing ticked (legal-email.create.r.the-modal-picks-documents) | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "if (!asked) return fail('Attach at least one document.')" |
| legal-email.create.k.hand-sent-to-subject-message | other | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | none | unknown | Create v4 still puts a caller's To, subject and message into the draft and the row; the app always sends to [], an empty subject and an empty message, but a direct call or a page opened before the release can still fill them, and legal-email.create.r.what-the-body-carries says the body is empty with no exception; whether Create must drop them on the server is for the PM | q.legal-email-create-takes-only-attachments | one-way | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "subject: str(p.subject), message: str(p.message)" |
| legal-email.create.k.old-rows-keep-their-to-and-subject | other | legal-email.f.subject | none | keep | rows made before the change keep the To, subject and message they hold; rows from now on hold an empty list and two empty strings; nothing on old rows changes; once an email is sent Check names Outlook's own recipients from the sent copy | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "set('sentAt', at), set('sentTo', to)" |
| legal-email.create.k.book-words-of-the-old-modal | other | legal-email.create.r.the-modal-picks-documents | none | clear | the words that still describe the old two-step modal are cleared in this slice: the G3 to G7 build items on the create page, the meanings of legal-email.f.subject and legal-email.f.message, the examples legal-email.create.x.a-successful-handoff and legal-email.create.x.a-failed-attachment-upload-cleans-up, journey steps that type a recipient, and the open findings that ask for the summary; Create's own description on the tenant still says approved versions and is fixed with the next export of Create, outside the book; nothing the app runs reads them | none | two-way | see legal-email.create.r.the-modal-picks-documents |
| legal-email.create.k.fresh-tick-takes-the-latest | other | legal-email.create.r.any-version-may-be-attached | none | keep | a document ticked fresh goes at its latest version, the opened one at the version on screen, and a version picked then unticked comes back when ticked again (G8); the book leaves the default to the developers | none | two-way | fe:clavia/intake/EmailWithOutlook.tsx "return d.versions.length ? d.versions.length - 1 : undefined" |
| legal-email.create.k.what-changed-left-unused | other | legal-email.create.r.the-modal-picks-documents | none | keep | Legal Email \| What Changed and the bullets it kept on versions stay as they are with no caller (o.03); nothing is deleted, and retiring them is its own slice | none | two-way | fe:data/callables.ts "export const LEGAL_EMAIL_WHAT_CHANGED = {" |
| legal-email.create.k.no-request-ref-or-signature | other | legal-email.create.r.what-the-body-carries | none | clear | the draft no longer carries the request tag in a subject, the our-ref line or a sign-off: the PM took the subject and the body out, so the person adds them in Outlook; replies still match by the sent copy's conversation, not by the tag. Decided: dec.2026-11-14.the-email-modal-picks-documents-only. | q.legal-email-what-the-handed-off-body-carries | one-way | pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject" |
| legal-email.create.k.document-gone-while-open | other | legal-email.l.attachment-document | none | block | a document deleted after the modal opened is refused by Create with That document is not on this request., and no draft or row is made; the modal stays open with that error | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "if (!d) return fail('That document is not on this request.')" |

## 8. Questions

```question
id: q.legal-email-create-takes-only-attachments
blocks: [legal-email.create.k.hand-sent-to-subject-message]
ask: The app now sends Legal Email | Create no To, an empty subject and an empty message. Create itself still puts any To, subject or message a caller sends into the draft (a direct call, or a page opened before the release that still sends the old subject and summary). Should Create drop them on the server, so every draft opens with only the attachments, or keep taking them?
options: [Create drops any To, subject and message it is sent, so every draft holds only the attachments; Create keeps taking them, and only the app's own call is empty]
recommended: Create drops any To, subject and message it is sent, so every draft holds only the attachments
default_if_no_answer: wait
door: one-way
who: the PM team (Harshal Kotti)
status: open
answer: none
```

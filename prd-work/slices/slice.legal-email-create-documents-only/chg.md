---
id: chg.2026-11-14.email-outlook-picks-documents-only-build
kind: change
title: Build Email with Outlook as one page of documents, with a draft that opens with only the attachments
slice: slice.legal-email-create-documents-only
status: open
skill_version: git:a264ba28 files:829bc25f
---

# Build Email with Outlook as one page of documents, with a draft that opens with only the attachments

## 1. Why
Harshal Kotti asked on 2026-11-14 for the Email with Outlook modal to keep only the attachments, with Cancel and Open
in Outlook on the first page and no next step. The book change chg.2026-11-14.email-outlook-picks-documents-only
already put every row in the book; this slice builds them. Each row's target text is kept and the code must follow it.
The frontend change is this slice's PR. The backend half is in it too: `Legal Email | Create` was changed and
deployed on UAT on 2026-11-14 (definition v4, deployment 5, export
`backend/entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json`). It no longer refuses nobody in To or an empty
subject, and its toast and thread line add no " to <names>" when To is empty (o.01).

S2 found book words that still described the old two-step modal. They were brought in line with the decided rows
in this slice, under the book change chg.2026-11-14.email-outlook-picks-documents-only, with no new rule: the
examples legal-email.create.x.a-successful-handoff, legal-email.create.x.a-failed-attachment-upload-cleans-up and
legal-email.x.never-sends-only-drafts, the meanings of legal-email.f.subject, legal-email.f.message and
legal-email.f.external-id, the note on legal-email.history.activity-line, the G2 to G7 note on the create page,
and two journey steps (cases.md legal-email.create.k.book-words-of-the-old-modal).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-email.create.r.the-modal-picks-documents | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.01, t.02, t.04, d.02, d.04; decided: dec.2026-11-14.the-email-modal-picks-documents-only: the documents and their versions only, and a draft with only the attachments |
| legal-email.create.x.the-modal-is-one-page-of-documents | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.11 |
| legal-email.create.x.nothing-ticked-nothing-opens | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.13, t.05 |
| q.legal-email-the-modal-offers-a-summary | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.02 |
| legal-email.create.r.the-modal-picks-documents-and-a-summary | changed | part-4-requests/legal-email/create.md | target text kept; the rule stays at status removed as the record, and the summary panel it named leaves the modal; why: request, t.02; decided: dec.2026-11-14.the-email-modal-picks-documents-only: the documents and their versions only, and a draft with only the attachments |
| legal-email.create.r.the-handoff-opens-a-draft-in-outlook | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it: the frontend sends no To, an empty subject and an empty message in this slice, and Legal Email \| Create v4 dropped the two refusals, in this PR (o.01); why: request, t.07, t.14, t.15, d.07, d.10, d.11; decided: dec.2026-11-14.the-email-modal-picks-documents-only: the documents and their versions only, and a draft with only the attachments |
| legal-email.create.r.what-the-body-carries | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.03, d.03; decided: dec.2026-11-14.the-email-modal-picks-documents-only: the documents and their versions only, and a draft with only the attachments |
| q.legal-email-what-the-handed-off-body-carries | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.03 |
| legal-email.create.k.empty | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.05, t.18; decided: dec.2026-11-14.the-email-modal-picks-documents-only: the documents and their versions only, and a draft with only the attachments |
| legal-email.create.k.bad-input | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it; why: request, t.08, d.08; decided: dec.2026-11-14.the-email-modal-picks-documents-only: the documents and their versions only, and a draft with only the attachments |
| legal-email.f.to | changed | part-4-requests/legal-email/00-about.md | target text kept; the code must follow it; why: request, t.07, t.19, h.01 |
| screen.request-page.email-outlook | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.01, d.01 |
| screen.request-page.email-compose-review | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.05, d.05 |
| screen.request-page.email-review-back | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.06 |
| screen.request-page.email-review-open-in-outlook | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.06, d.06 |
| screen.request-page.email-cancel | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.09, d.09 |
| screen.request-page.email-backdrop | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.10 |
| legal-email.create.r.writes-the-draft-created-line | changed | part-4-requests/legal-email/create.md | target text kept; the code must follow it: with nobody in To the toast and the Draft created line name no recipient; done in Legal Email \| Create v4, in this PR (o.01); why: t.20, d.12 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.email-outlook-picks-documents-only-build
why: build the book change chg.2026-11-14.email-outlook-picks-documents-only; Harshal Kotti asked on 2026-11-14 for Email with Outlook to keep only the attachments, on one page
decisions: [dec.2026-11-14.the-email-modal-picks-documents-only]
added: []
changed: [legal-email.create.r.the-modal-picks-documents, legal-email.create.x.the-modal-is-one-page-of-documents, legal-email.create.x.nothing-ticked-nothing-opens, q.legal-email-the-modal-offers-a-summary, legal-email.create.r.the-modal-picks-documents-and-a-summary, legal-email.create.r.the-handoff-opens-a-draft-in-outlook, legal-email.create.r.what-the-body-carries, q.legal-email-what-the-handed-off-body-carries, legal-email.create.k.empty, legal-email.create.k.bad-input, legal-email.f.to, screen.request-page.email-outlook, screen.request-page.email-compose-review, screen.request-page.email-review-back, screen.request-page.email-review-open-in-outlook, screen.request-page.email-cancel, screen.request-page.email-backdrop, legal-email.create.r.writes-the-draft-created-line]
removed: []
```

### part-4-requests/legal-email/create.md, 2. Rules

#### legal-email.create.r.the-modal-picks-documents-and-a-summary · The modal picks documents and an AI summary, and asks for nothing else
**While** the Email with Outlook modal is open, **the system shall** offer the request's documents with their versions (legal-email.create.r.any-version-may-be-attached) and let the person choose an AI summary to carry in the body as text, and **shall not** ask for a recipient, a sender, a subject or a typed message: all of those are the person's to add in Outlook.

#### legal-email.create.r.the-modal-picks-documents · The modal picks documents and their versions, and asks for nothing else
**While** the Email with Outlook modal is open, **the system shall** show, on one page, the request's documents with a tick and a version for each (legal-email.create.r.any-version-may-be-attached), a Cancel button and an Open in Outlook button, **shall** let Open in Outlook run once at least one document is ticked, and **shall not** offer an AI summary, a recipient, a sender, a subject, a message or a second step.

```example
id: legal-email.create.x.the-modal-is-one-page-of-documents
rules: [legal-email.create.r.the-modal-picks-documents]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1050 has the Mutual NDA (v1 to v3) and Schedule 1 (v1); Roger is its assignee
when: Roger opens the Mutual NDA at v3 and presses Email with Outlook
then:
  - the modal shows Attach with both documents, the Mutual NDA ticked at v3, and Cancel and Open in Outlook at the bottom
  - there is no summary, no subject, no message, no To or From, and no Review button
  - Roger ticks Schedule 1 and presses Open in Outlook; the draft opens with both files attached
  - read back: RQ-1050's Activity tab shows one "Draft created" line naming Mutual NDA v3 and Schedule 1 v1
proof: none
```

```example
id: legal-email.create.x.nothing-ticked-nothing-opens
rules: [legal-email.create.r.the-modal-picks-documents]
case: empty
states: []
given:
  - Roger has the Email with Outlook modal open on RQ-1050 with the Mutual NDA ticked
when: Roger unticks the Mutual NDA
then:
  - Attach reads 0 of 2 and Open in Outlook is off
  - Cancel still closes the modal, and nothing is written
proof: none
```

#### legal-email.create.r.the-handoff-opens-a-draft-in-outlook · The handoff opens an Outlook draft the person addresses, formats and sends
**When** a person hands the picked documents off, **the system shall** open a draft in Outlook with those documents attached and nothing else: no recipient, an empty subject and an empty body, **and shall** leave the rest to the person there: they add To and the subject, write and format the body, and send it from Outlook. `Legal Email | Create` takes such a draft and refuses it for no missing To, subject or body. Clavia writes its draft-created line as before (legal-email.create.r.writes-the-draft-created-line) and never sees what was finally sent.

#### legal-email.create.r.what-the-body-carries · What else the handed-off body carries
**When** a draft opens in Outlook, **the system shall** leave its body empty: no AI summary and no wording drafted by the app.

```question
id: q.legal-email-the-modal-offers-a-summary
blocks: [legal-email.create.r.the-modal-picks-documents]
ask: The modal lets the person choose an AI summary to carry in the body as text. Does it keep that choice, or does it offer only the documents and their versions, with Cancel and Open in Outlook on the one page?
options: [the documents and their versions only | the documents and an AI summary to carry in the body as the book had it until now]
recommended: the documents and an AI summary to carry in the body as the book had it until now
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the documents only — pm:answers.md "the documents and their versions only, with Cancel and Open in Outlook on the one page and no next step". Harshal Kotti, in chat, 2026-11-14. Carried by legal-email.create.r.the-modal-picks-documents; legal-email.create.r.the-modal-picks-documents-and-a-summary is kept at status: removed as the record
```

```question
id: q.legal-email-what-the-handed-off-body-carries
blocks: [legal-email.create.r.what-the-body-carries]
ask: The body carries the AI summary the person chose. Does it also open with the wording the app used to draft — "Hi," and the please-find-attached line with the documents in bullets — or is the body the summary alone?
options: [the summary alone, in the body as text; the old drafted wording above the summary, as the app composed it until now; the old wording above the summary, but only when no summary is chosen]
recommended: the summary alone, in the body as text
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: neither — the body is empty, pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject; the person writes the subject and the body in Outlook". Harshal Kotti, in chat, 2026-11-14, with the summary taken out of the modal (q.legal-email-the-modal-offers-a-summary). Carried by legal-email.create.r.what-the-body-carries
```

#### legal-email.create.r.writes-the-draft-created-line · A successful handoff writes one row and one activity line, never a sent line
**When** the handoff to Outlook succeeds, **the system shall** write one `legal-email` row with status `draft`, **shall** toast that it opened as a draft (naming the first recipient when there is one), and **shall** write one `legal_activity` line reading "Draft created", naming every attached document and version, before anything has been sent.

### part-4-requests/legal-email/create.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-email.create.k.empty | empty | legal-email.create.r.the-modal-picks-documents |
| legal-email.create.k.bad-input | bad-input | n/a: the modal takes no typed input since 2026-11-14; it offers only ticks and version picks from the request's own documents |

### part-4-requests/legal-email/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-email.f.to | recipients | `to` | json | no | yes | n/a: keys are name, email, none an id | who the draft is addressed to, each as a name and an email address copied at the moment the draft was made, not a live reference. Since 2026-11-14 it is empty: the modal asks for no recipient and the person addresses the draft in Outlook (legal-email.create.r.the-handoff-opens-a-draft-in-outlook). From 2026-11-02 to 2026-11-14 it held the addresses typed in To on the Review step, each with the address as its name. Before that, the picker that fills this list draws on legal-request.f.deal-team and legal-request.f.contact, narrower than the spec's own dropdown, which also offered the submitter and the assignee — settled by pm:answers.md:156. Personal, because it carries full names and email addresses in clear. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "contact_omar" |

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.email-outlook | Email with Outlook (aria-label) | the toolbar of the document pane, drawn only for the request's assignee or a legal admin (the Admin app role) | no action: opens the Email with Outlook modal, one page of the request's documents with a tick and a version each (legal-email.create.r.the-modal-picks-documents). **Built** 2026-11-01, one page since 2026-11-14; its Open in Outlook, Cancel and backdrop controls are rows below, and the Review and Back rows are kept as the record of the step that went | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "canEmail(signedIn, r.assignee_user_id)" · fe:clavia/intake/RequestPage.tsx "Email with Outlook" |
| screen.request-page.email-compose-review | Review | **gone since 2026-11-14**: the modal has one page and no Review step, so this control is not drawn (legal-email.create.r.the-modal-picks-documents) | no action: not drawn | actor.lawyer, actor.legal-admin | pm:request-2026-11-14-email-outlook-attachments-only.md "There should not be any next step for this modal." |
| screen.request-page.email-review-back | Back | **gone since 2026-11-14**: with no Review step there is nothing to go back from | no action: not drawn | actor.lawyer, actor.legal-admin | pm:request-2026-11-14-email-outlook-attachments-only.md "There should not be any next step for this modal." |
| screen.request-page.email-review-open-in-outlook | Open in Outlook, with the Outlook mark | the footer of the modal's one page, beside Cancel; off while no document is ticked and while the draft is being made (Opening…). The id keeps "review" from the old second step | legal-email.create | actor.lawyer, actor.legal-admin | pm:request-2026-11-14-email-outlook-attachments-only.md "First page itself should have a open in Outlook button with cancel button." · fe:clavia/intake/EmailWithOutlook.tsx "onClick={() => void openInOutlook()}" |
| screen.request-page.email-cancel | Cancel, or × / Esc | the modal's own footer and chrome | no action: closes the modal at once; nothing is typed in it, so there is nothing to discard and no "Discard this email?" | actor.lawyer, actor.legal-admin | pm:request-2026-11-14-email-outlook-attachments-only.md "First page itself should have a open in Outlook button with cancel button." · fe:clavia/intake/EmailWithOutlook.tsx "onClick={close}" |
| screen.request-page.email-backdrop | the dimmed page behind the modal | outside the modal's own chrome | no action: does nothing (G3's fix); only Cancel, × or Esc can close the modal | actor.lawyer, actor.legal-admin | pm:request-2026-11-01-email-with-outlook.md "Gaps and bugs in the prototype" · fe:clavia/intake/EmailWithOutlook.tsx "backdrop={false}" |

---
id: book.answer-legal-email-create
kind: generated
title: What happens when someone does this: Draft and hand a document email to Outlook
status: generated
---

# What happens when: Draft and hand a document email to Outlook

Action `legal-email.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-email/create.md](../part-4-requests/legal-email/create.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Email with Outlook (aria-label)" on A request's document beside a chat (the panel's header, drawn only for the request's assignee or a legal admin (the Legal access and Admin level roles, legal-email.create.r.who-may; today the code reads an Admin app role, a gap); on and looking normal while the signed-in person has no active Outlook connection of their own, where a click opens no modal and shows a snackbar at the bottom right, Outlook isn't connected., whose Connect opens Settings › Connectors on the Outlook row; greyed with a tooltip while the connection is read or when it could not be read (legal-email.create.r.off-without-an-own-outlook-connection)); "Open in Outlook, with the Outlook mark" on Request page (the footer of the modal's one page, beside Cancel; off while no document is ticked and while the draft is being made (Opening…). The id keeps "review" from the old second step).
- **Where the code starts it:** `screen.request-page.email-review-open-in-outlook`.
- **Its own rules:** 15 (10 decided, 5 removed).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-email.l.attachment-document → keep; legal-email.l.created-by → keep; legal-email.l.document → keep; legal-email.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Built 2026-11-01: the dialog is the app's
(fe:clavia/intake/EmailWithOutlook.tsx), and Open in Outlook calls `Legal Email | Create`
(be:6ae729e16db84f2d754854ee). Since 2026-11-16 the draft is made through the signed-in person's
own Outlook connection, in their own mailbox, and the button is off until they have one
(dec.2026-11-16.connector-levels); until then every draft went to one test mailbox named in
`legal_intake_settings.outlook`. The request's assignee or a legal admin opens the Email with Outlook modal
from a document's viewer toolbar, ticks which documents to attach and the version of each, and
presses Open in Outlook on that one page. This writes one `legal-email` row, creates a draft in the
mailbox over Microsoft Graph with only those files attached, opens it in a new tab, and logs a
"Draft created" line on the request's thread. The person adds To, the subject and the body in
Outlook and sends it from there (legal-email.create.r.the-modal-picks-documents). It never sends
anything itself — see legal-email.r.never-sends-only-drafts on [00-about.md](../part-4-requests/legal-email/00-about.md).

(from [part-4-requests/legal-email/create.md](../part-4-requests/legal-email/create.md))

## 2. Rules it follows

#### legal-email.create.r.who-may · Only the request's own assignee or a legal admin may draft a document email
**The system shall** show the Outlook icon and let the Open in Outlook handoff run only for the person the request is assigned to, or a legal admin (as legal-request.r.a-person-is-one-team-and-one-role reads one; the earlier reading by either of two Admin app roles let a Non-Legal Admin through), narrower than the two kinds of person every other document control on this page is gated to (dec.2026-11-01.email-with-outlook-is-the-spec).
- Status: decided.
- Example legal-email.create.x.a-stakeholder-does-not-see-the-control: Given Priya Shah is on RQ-1050's deal team as the submitter, not a lawyer or a legal admin. When Priya opens the Mutual NDA in the document viewer. Then the Outlook icon is not shown to her; a hand-sent call to create a draft on her behalf is refused, once the automation itself tests who is calling.
- Example legal-email.create.x.a-lawyer-not-assigned-does-not-see-the-control: Given RQ-1050 is assigned to Roger Bennett. When Priya Shah, a lawyer not assigned to RQ-1050, opens the Mutual NDA in the document viewer. Then the Outlook icon is not shown to her; a hand-sent call to create a draft on her behalf is refused, once the automation itself tests who is calling.

#### legal-email.create.r.to-is-typed-on-review · From and To are not on compose; To is typed on Review
**The system shall** show neither From nor To on the compose step, **shall** let the person move to Review with nobody addressed, **shall** show From and a typed To field, empty at first, on the Review step, and **shall** let Open in Outlook run only once To holds at least one address and nothing in it that is not an address.
- Status: removed.
- Example legal-email.create.x.to-is-typed-on-review: Given Roger opens Email with Outlook on the Mutual NDA for RQ-1050. When Roger ticks Mutual NDA v3, presses Review, types omar@acme.com in To, then presses Open in Outlook. Then the compose step shows Subject, Attach, What changed and Message, and no From or To; Review is enabled with nobody addressed; the Review step shows From as the connected mailbox and an empty To; Open in Outlook is off until an address is typed; the draft opens in Outlook to omar@acme.com with v3 attached; the toast reads "Opened in Outlook as a draft to omar@acme.com"; read back: RQ-1050's Activity tab shows "Draft created: Mutual NDA v3".
- Example legal-email.create.x.a-typed-to-that-is-not-an-address: Given Roger is on the Review step for RQ-1050. When Roger types "omar@acme.com, Layla" in To. Then an inline error reads "Layla is not an email address."; Open in Outlook stays off until it is fixed.

#### legal-email.create.r.any-version-may-be-attached · Any document and any of its versions may be attached
**The system shall** accept the tick of any document row in the attach list, **shall** offer every version of the document on its version pill, and **shall** attach the version picked, whether or not any version carries an approval.
- Status: decided.
- Example legal-email.create.x.an-unapproved-comparison-is-attached: Given the comparison between the Mutual NDA's v2 and v3 has no approval of its own. When Roger ticks the comparison row in the attach list. Then the row ticks, with a version shown on its pill; no toast appears and nothing about approval is said; read back: reopening the attach list shows the comparison row still ticked at that version.

#### legal-email.create.r.only-an-approved-version-may-be-attached · A document with no approved version cannot be ticked
**When** a person ticks a document row in the attach list, **the system shall** accept the tick only if that document has an approved version to attach, and **shall** refuse the tick with a toast naming the document otherwise. (This was the 1 Nov spec's eligibility line; the PM removed it on 2026-11-04 — legal-email.create.r.any-version-may-be-attached is what holds now.)
- Status: removed.
- Example legal-email.create.x.an-ineligible-document-is-refused: Given the comparison between the Mutual NDA's v2 and v3 has no approval of its own. When Roger ticks the comparison row in the attach list. Then the row stays unticked; a toast reads "the v2 vs v3 comparison has no approved version yet"; read back: reopening the attach list still shows the comparison row unticked.

#### legal-email.create.r.a-stale-edited-message-blocks-review · Review is blocked while the edited message names a document or version that is not attached
**When** a person has typed in the message and then changes which documents or versions are ticked, **the system shall** stop re-drafting the message, **shall** show a banner offering to redraft it or keep it as typed, and **shall** refuse to move to Review while the message's own words name a document or a version that the current tick list does not attach.
- Status: removed.
- Example legal-email.create.x.redraft-banner-blocks-a-stale-review: Given Roger has rewritten the message by hand, naming "the Mutual NDA v2"; Roger then unticks Schedule 1 and the attach list now reads v3 of the Mutual NDA only. When Roger presses Review. Then a banner reads "Attachments changed — Redraft / Keep mine"; Review is refused while the typed message still names v2 and Schedule 1; pressing Redraft rewrites the message from the current attachments and clears the block.

#### legal-email.create.r.the-modal-picks-documents-and-a-summary · The modal picks documents and an AI summary, and asks for nothing else
**While** the Email with Outlook modal is open, **the system shall** offer the request's documents with their versions (legal-email.create.r.any-version-may-be-attached) and let the person choose an AI summary to carry in the body as text, and **shall not** ask for a recipient, a sender, a subject or a typed message: all of those are the person's to add in Outlook.
- Status: removed.
- Example legal-email.create.x.the-modal-asks-for-no-address: Given RQ-1056 has two documents and an AI summary on the request. When Roger opens Email with Outlook. Then he ticks the documents and the version of each, and chooses the summary to carry in the body; the modal asks him for no To, no From, no subject and no message; today the modal composes a subject and a message and takes a typed To on a Review step, which is the gap and not the rule.

#### legal-email.create.r.the-modal-picks-documents · The modal picks documents and their versions, and asks for nothing else
**While** the Email with Outlook modal is open, **the system shall** show, on one page, the request's documents with a tick and a version for each (legal-email.create.r.any-version-may-be-attached), a Cancel button and an Open in Outlook button, **shall** let Open in Outlook run once at least one document is ticked, and **shall not** offer an AI summary, a recipient, a sender, a subject, a message or a second step.
- Status: decided; answered: q.legal-email-the-modal-offers-a-summary.
- Example legal-email.create.x.the-modal-is-one-page-of-documents: Given RQ-1050 has the Mutual NDA (v1 to v3) and Schedule 1 (v1); Roger is its assignee. When Roger opens the Mutual NDA at v3 and presses Email with Outlook. Then the modal shows Attach with both documents, the Mutual NDA ticked at v3, and Cancel and Open in Outlook at the bottom; there is no summary, no subject, no message, no To or From, and no Review button; Roger ticks Schedule 1 and presses Open in Outlook; the draft opens with both files attached; read back: RQ-1050's Activity tab shows one "Draft created" line naming Mutual NDA v3 and Schedule 1 v1.
- Example legal-email.create.x.nothing-ticked-nothing-opens: Given Roger has the Email with Outlook modal open on RQ-1050 with the Mutual NDA ticked. When Roger unticks the Mutual NDA. Then Attach reads 0 of 2 and Open in Outlook is off; Cancel still closes the modal, and nothing is written.

#### legal-email.create.r.the-handoff-opens-a-draft-in-outlook · The handoff opens an Outlook draft the person addresses, formats and sends
**When** a person hands the picked documents off, **the system shall** open a draft in Outlook with those documents attached and nothing else: no recipient, an empty subject and an empty body, **and shall** leave the rest to the person there: they add To and the subject, write and format the body, and send it from Outlook. `Legal Email | Create` takes such a draft and refuses it for no missing To, subject or body. Clavia writes its draft-created line as before (legal-email.create.r.writes-the-draft-created-line) and never sees what was finally sent.
- Status: decided; answered: q.legal-email-outlook-prepares-and-sends.
- Example legal-email.create.x.the-draft-opens-in-outlook: Given Roger ticked the MSA at v4 in the modal. When Roger presses Open in Outlook. Then a draft opens in Outlook with the MSA v4 attached, no recipient, an empty subject and an empty body; Roger types the address, the sender and the subject there, formats the mail and sends it himself; the request's thread gets its draft-created line, as it did before, and nothing records what Roger finally sent; read back: reopening the request shows that one line on the thread, and the documents unchanged.

#### legal-email.create.r.what-the-body-carries · What else the handed-off body carries
**When** a draft opens in Outlook, **the system shall** leave its body empty: no AI summary and no wording drafted by the app.
- Status: decided; answered: q.legal-email-what-the-handed-off-body-carries.
- Example legal-email.create.x.the-body-above-the-summary: Given Roger ticked the Mutual NDA at v3 in the modal. When the draft opens in Outlook. Then the body is empty: no summary, no "Hi," and no please-find-attached line; read back: the legal_email row's message is empty, and the app shows none of the body again.

#### legal-email.create.r.the-draft-wording · The subject and message Clavia drafts
**While** the person has not typed in the subject or the message, **the system shall** draft the subject as "<counterparty>: <Doc> v<n>, … for review [RQ-n]", with the counterparty's full name and with the name left out when the request has none, **and shall** draft the message as "Hi,", then "Please find attached v<n> of the <Doc> (our ref RQ-n)." (or "our latest versions" when several documents go), then one "What changed since v<k>:" block of bullets for each document that has bullets, named by document when several go and left out when it has none, then "Happy to discuss any of this on a call.", then "Best," and the sender's first name.
- Status: removed; answered: q.legal-email-the-draft-wording.
- Example legal-email.create.x.the-draft-for-one-document: Given RQ-1050's counterparty is The Gulf Company, and Roger Smith opens Email with Outlook on v3 of the Mutual NDA; What changed for v3 says, since v2, "we accept your change to the confidentiality period" and "we have kept our wording on governing law". When Roger reads the draft before typing anything. Then the subject reads "The Gulf Company: Mutual NDA v3 for review [RQ-1050]"; the message reads "Hi," / "Please find attached v3 of the Mutual NDA (our ref RQ-1050)." / "What changed since v2:" / "- we accept your change to the confidentiality period" / "- we have kept our wording on governing law" / "Happy to discuss any of this on a call." / "Best," / "Roger"; nothing in the message asks for a reply by a date.
- Example legal-email.create.x.the-draft-with-no-counterparty-and-no-bullets: Given RQ-1050 has no counterparty, and What changed for v3 of the Mutual NDA has no bullets. When Roger reads the draft before typing anything. Then the subject reads "Mutual NDA v3 for review [RQ-1050]", with no name and no "Them"; the message has no "What changed" block: "Hi," / "Please find attached v3 of the Mutual NDA (our ref RQ-1050)." / "Happy to discuss any of this on a call." / "Best," / "Roger".
- Example legal-email.create.x.the-draft-for-several-documents: Given Roger ticks v3 of the Mutual NDA, whose What changed since v2 says "kept our cap", and v1 of Schedule 1, which has no bullets. When Roger reads the draft before typing anything. Then the subject reads "The Gulf Company: Mutual NDA v3, Schedule 1 v1 for review [RQ-1050]"; the message reads "Please find attached our latest versions (our ref RQ-1050)." and then one block, "What changed in Mutual NDA v3 since v2:" with "- kept our cap"; Schedule 1 has no block of its own.

#### legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft · A failure after the draft is created deletes it rather than leaving it half-built
**If** any step after the draft message is created fails — an attachment upload, the final read of its `webLink` — **the system shall** delete that draft from the mailbox, **shall** keep the modal open with an inline error, and **shall** write no `legal-email` row for the attempt.
- Status: decided.
- Example legal-email.create.x.a-failed-attachment-upload-cleans-up: Given the draft message has been created in Roger's mailbox. When the Schedule 1 attachment's upload session fails twice. Then the draft message is deleted from Roger's mailbox; the modal stays open on its one page, with an inline error naming Schedule 1, and Open in Outlook is on again; no legal-email row is written for this attempt; read back: Roger's Drafts folder in Outlook shows nothing from this attempt.

#### legal-email.create.r.writes-the-draft-created-line · A successful handoff writes one row and one activity line, never a sent line
**When** the handoff to Outlook succeeds, **the system shall** write one `legal-email` row with status `draft`, **shall** toast that it opened as a draft (naming the first recipient when there is one), and **shall** write one `legal_activity` line reading "Draft created", naming every attached document and version, before anything has been sent.
- Status: decided.
- Example legal-email.create.x.a-successful-handoff: Given Roger has ticked Mutual NDA v3 in the Email with Outlook modal; the modal asks for no recipient. When Roger presses Open in Outlook and the handoff succeeds. Then a legal-email row is written with status draft, to [] (empty), an empty subject and message, attachments [Mutual NDA v3]; a toast reads "Opened in Outlook as a draft", with no " to " and no name after it; an activity line reads "Draft created: Mutual NDA v3" on RQ-1050's thread, with no " to " after it; no activity line yet says anything was emailed; read back: reopening RQ-1050's Activity tab shows the "Draft created" line; reopening the Documents tab shows the Mutual NDA unchanged.

#### legal-email.create.r.a-second-handoff-at-once-is-refused · A second Open in Outlook for the same request and document, pressed while the first is still in flight, is refused
**If** a handoff for this request and document is already in flight when a second Open in Outlook is pressed, **the system shall** refuse the second call and **shall not** create a second draft or a second `legal-email` row until the first handoff has finished.
- Status: decided.
- Example legal-email.create.x.a-second-handoff-at-once-is-refused: Given Roger presses Open in Outlook on the Mutual NDA for RQ-1050, and the handoff is still running. When Roger (or anyone else with access) presses Open in Outlook again for the same request and document before the first finishes. Then the second call is refused; no second draft is created and no second legal-email row is written; read back: RQ-1050's Documents and Activity tabs show only the one handoff's result once it finishes.

#### legal-email.create.r.off-without-an-own-outlook-connection · Without an Outlook connection of the person's own, Email with Outlook offers Connect instead of its modal
**While** the signed-in person has no active Outlook connection of their own, **the system shall** show the Email with Outlook button on and looking like every other toolbar button, and **when** they click it, **the system shall** open no modal and show a snackbar at the bottom right reading Outlook isn't connected. with a Connect button, whose press opens Settings on the Connectors tab with the Outlook row pointed at; **while** that connection is being read, or could not be read, it **shall** keep the button off with a tooltip saying so, and **shall** open the Email with Outlook modal on a click once the person's own active connection is found.
- Status: decided; answered: q.legal-email-no-own-outlook-connection, q.legal-email-not-connected-offers-connect.
- Example legal-email.create.x.no-outlook-connection-offers-connect: Given Roger is RQ-1050's assignee and has never connected Outlook. When Roger opens the Mutual NDA on RQ-1050 and clicks Email with Outlook. Then the button is on and looks like the toolbar's other buttons; no modal opens; a snackbar at the bottom right reads Outlook isn't connected. with a Connect button, and nothing is written; Connect opens Settings on the Connectors tab with the Outlook row pointed at; Roger presses Connect on Outlook and connects his mailbox, closes Settings, and clicks Email with Outlook again; its modal opens; read back: RQ-1050's Activity tab has no new line until he presses Open in Outlook.

#### legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox · The draft is made through the person's own Outlook connection
**When** a person presses Open in Outlook, **the system shall** make, read and attach the draft through that person's own active Outlook connection, in their own mailbox, and never through the organization's or anyone else's; **if** the person has no such connection at that moment, **then the system shall** refuse with Connect Outlook in Settings first. Nothing was sent. and write nothing.
- Status: decided; answered: q.legal-email-whose-mailbox.
- Example legal-email.create.x.the-connection-went-away: Given Roger has Email with Outlook open on RQ-1050 with the Mutual NDA ticked; meanwhile his Outlook connection is removed on the platform. When Roger presses Open in Outlook. Then the modal says Connect Outlook in Settings first. Nothing was sent.; no draft is made in any mailbox; read back: RQ-1050's Activity tab has no Draft created line.

## 3. What happens to linked things

### Links this action changes

- **legal-email.l.attachment-document** (legal-email → legal-document): **keep**. Each attached document's row and chosen version are read, never written, by this action.
  - Rule [legal-email.create.r.any-version-may-be-attached](../part-4-requests/legal-email/create.md) · Any document and any of its versions may be attached (its words are above).
- **legal-email.l.created-by** (legal-email → n/a: the platform's own `USER` table, which is not an object of this app and has no page in this book): **keep**. The platform user record is read for the mailbox address only, never written.
  - Rule [legal-email.create.r.writes-the-draft-created-line](../part-4-requests/legal-email/create.md) · A successful handoff writes one row and one activity line, never a sent line (its words are above).
- **legal-email.l.document** (legal-email → legal-document): **keep**. The document row is neither read for anything but its versions nor written.
  - Rule [legal-email.create.r.any-version-may-be-attached](../part-4-requests/legal-email/create.md) · Any document and any of its versions may be attached (its words are above).
- **legal-email.l.request** (legal-email → legal-request): **keep**. The request's own row is never written by this action; only its thread gains an activity line.
  - Rule [legal-email.create.r.writes-the-draft-created-line](../part-4-requests/legal-email/create.md) · A successful handoff writes one row and one activity line, never a sent line (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Email (kind.legal-activity-ev.email). Triggers that listen: none.

## 6. History rows it writes

- [legal-email.history.activity-line](../part-4-requests/legal-email/00-about.md): one `legal_activity` line each, reusing the existing `email` event value `kind.legal-activity-ev.email` already writes for signing and approval mail — see legal-email.conflict.reuses-the-email-ev-value. Copies: legal-email.f.to, legal-email.f.attachments. Name readable after the target is deleted: yes, for ever: the line keeps the recipient names and the document names and versions it copied (since 2026-11-14 the Draft created line names no recipient, since To is empty; the emailed lines still name Outlook's own recipients once sent), under dec.2026-10-29.nothing-is-masked-access-is-the-protection, the same ground legal-document's own version lines stand on, carried into this new thing by dec.2026-11-01.email-with-outlook-is-the-spec. Kept for: for ever, until the request is deleted, which takes the thread with it under dec.2026-10-28.delete-is-a-hard-delete.
- A person's history row of type Email (kind.legal-activity-ev.email); see [kind.legal-activity-ev.email](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **bad-input**: n/a, the modal takes no typed input since 2026-11-14; it offers only ticks and version picks from the request's own documents.
- **call-fails**: [legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft](../part-4-requests/legal-email/create.md) · A failure after the draft is created deletes it rather than leaving it half-built (decided).
- **changed-while-open**: [legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox](../part-4-requests/legal-email/create.md) · The draft is made through the person's own Outlook connection (decided; answered: q.legal-email-whose-mailbox).
- **copy**: n/a, an email is never copied; a second handoff from the same request and documents is a second, separate row.
- **empty**: [legal-email.create.r.the-modal-picks-documents](../part-4-requests/legal-email/create.md) · The modal picks documents and their versions, and asks for nothing else (decided; answered: q.legal-email-the-modal-offers-a-summary).
- **input-while-busy**: n/a, Open in Outlook turns off once pressed, the same as every other document control's single-flight guard.
- **not-found**: [legal-email.create.r.off-without-an-own-outlook-connection](../part-4-requests/legal-email/create.md) · Without an Outlook connection of the person's own, Email with Outlook offers Connect instead of its modal (decided; answered: q.legal-email-no-own-outlook-connection, q.legal-email-not-connected-offers-connect).
- **outside**: [legal-email.create.r.writes-the-draft-created-line](../part-4-requests/legal-email/create.md) · A successful handoff writes one row and one activity line, never a sent line (decided).
- **part-done**: [legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft](../part-4-requests/legal-email/create.md) · A failure after the draft is created deletes it rather than leaving it half-built (decided).
- **same-time**: [legal-email.create.r.a-second-handoff-at-once-is-refused](../part-4-requests/legal-email/create.md) · A second Open in Outlook for the same request and document, pressed while the first is still in flight, is refused (decided).
- **time**: n/a, the draft is created at once; nothing about this action waits on a clock.
- **who-may**: [legal-email.create.r.who-may](../part-4-requests/legal-email/create.md) · Only the request's own assignee or a legal admin may draft a document email (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.app-role-ids-are-the-apps-own](../part-4-requests/legal-email/create.md) (one-way door, answered): The screens and the server told a legal admin by two tenant-wide UAT "Admin" roles (66f6619ee1b7374cd11869e1, 69d62dc61f85b1915f7de6fd), taken from what the UAT test user held. They are not roles of the app, so they do not move by changeset and nobody on QA holds them. Should every role and team id a who-may check reads be the app's own? If no answer: wait.
- [q.legal-email-old-drafts-watch-through-the-org-connection](../part-4-requests/legal-email/create.md) (one-way door, open): Emails drafted before 2026-11-16 went to the organization's test mailbox, and their rows are still watched for sends and replies through the organization's Outlook connection for 30 days. Keep watching them that way until the 30 days end, or stop now? If no answer: keep watching them through the organization's connection until their 30 days end.
- [q.legal-email-outlook-prepares-and-sends](../part-4-requests/legal-email/create.md) (one-way door, answered): Does the app still compose and address the mail — a drafted subject and message, and a To typed on a Review step — or does the modal pick documents and an AI summary and hand a draft to Outlook for the person to address and send? If no answer: wait.
- [q.legal-email-the-draft-wording](../part-4-requests/legal-email/create.md) (one-way door, answered): The draft's subject is "<first word of the counterparty>: <Doc> v<n>" and its message "Hi, Please find attached v<n> of <Doc>. In short: <bullets>. Happy to take any of these on a call. <first name>" (LB-519 asks to improve them). Is the proposed wording the one you want: the subject "<full counterparty>: <Doc> v<n> for review [RQ-n]", the message with "(our ref RQ-n)", "What changed since v<k>:" and its bullets, a reply-by line, "Happy to discuss any of this on a call." and "Best,"? And should the reply date be the request's needed-by date? If no answer: keep today's wording.
- [q.legal-email-the-modal-offers-a-summary](../part-4-requests/legal-email/create.md) (one-way door, answered): The modal lets the person choose an AI summary to carry in the body as text. Does it keep that choice, or does it offer only the documents and their versions, with Cancel and Open in Outlook on the one page? If no answer: wait.
- [q.legal-email-what-the-handed-off-body-carries](../part-4-requests/legal-email/create.md) (one-way door, answered): The body carries the AI summary the person chose. Does it also open with the wording the app used to draft — "Hi," and the please-find-attached line with the documents in bullets — or is the body the summary alone? If no answer: wait.
- [q.legal-email-whose-mailbox](../part-4-requests/legal-email/create.md) (one-way door, answered): Whose Outlook does Email with Outlook make, read and attach the draft through: the person's own connection, or one organization connection? If no answer: wait.
- [q.legal-email-wrong-account](../part-4-requests/legal-email/create.md) (one-way door, open): `Legal Email | Create` refuses (outlook-wrong-account) when the Microsoft account of the person's own Outlook connection is not their platform email. Should it refuse, or make the draft in whatever mailbox they connected? If no answer: refuse, and say the connected Outlook is not their work account.
- [q.legal-email-create-two-drafts-at-once](../part-4-requests/legal-email/create.md) (two-way door, answered): Two people with access to the same request could each open Email with Outlook on the same document at the same moment and both press Open in Outlook. Nothing in the spec says whether that is refused, allowed as two separate drafts, or guarded some other way. What should happen? If no answer: allowed: two separate legal-email rows and two separate Outlook drafts, one in each person's own mailbox, since each draft is created in the pressing person's own mailbox and the two can never collide.
- [q.legal-email-no-own-outlook-connection](../part-4-requests/legal-email/create.md) (two-way door, answered): What does Email with Outlook do for a person with no active Outlook connection of their own? If no answer: disable the button, with a tooltip to connect Outlook in Settings first.
- [q.legal-email-not-connected-offers-connect](../part-4-requests/legal-email/create.md) (two-way door, answered): Should Email with Outlook stay greyed for a person with no active Outlook connection of their own (the 2026-11-16 answer), or stay clickable and offer Connect? If no answer: keep it greyed with the tooltip Connect Outlook in Settings first..
- [q.legal-email-who-may](../part-4-requests/legal-email/create.md) (two-way door, answered): Email with Outlook is not named in the spec's own who-may-ask question; it is carried here from the same answer every other document control on this screen reads. Should it be the same two roles, or does sending a document out to a counterparty warrant a narrower one (for example, only the person assigned the request)? If no answer: the same two roles every document control is gated to: a lawyer or a legal admin.

See also: [the legal-email page](../part-4-requests/legal-email/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

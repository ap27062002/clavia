---
id: legal-email
kind: thing
title: Legal email
part: part-4-requests
features: [feat.intake-documents]
stored_as: legal_email
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Legal email

## 1. What it is
Not built yet (`ours: no-code-yet`). One row per document email drafted from a request: who it was
drafted for, what was attached at which version, the subject and message as they stand, and whether
Outlook still holds it as a draft or has sent it. A row is made the moment somebody presses Open in
Outlook, not while they are still composing — the Compose and Review screens hold their own
in-memory state until then, modelled as the one JSON object the PM's spec gives
(`pm:request-2026-11-01-email-with-outlook.md:121` onward), and nothing of that state is a stored
row until the handoff succeeds.

This is the real build the document viewer's Outlook icon owes. Today the icon is only a toast stub
with no store behind it at all (`fe:clavia/intake/RequestPage.tsx "Email with Outlook"`);
[dec.2026-11-01.email-with-outlook-is-the-spec](../../decisions/dec.2026-11-01.email-with-outlook-is-the-spec.md)
names what the stub owes and is what turns it into this thing and its one real action,
[legal-email.create](create.md).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-email.f.request-id | request | `requestId` | id | no | no | legal-email.l.request | the request this email was sent from. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "requestId" |
| legal-email.f.document-id | document | `documentId` | id | no | no | legal-email.l.document | the document the email's attachments were chosen from when the modal was opened — the one open in the viewer. Not the only document the email may carry: see legal-email.f.attachments. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "the current document versions to the counterparty" |
| legal-email.f.to | recipients | `to` | json | no | yes | n/a: keys are name, email, none an id | who the draft is addressed to, each as a name and an email address copied at the moment the draft was made, not a live reference. Since 2026-11-14 it is empty: the modal asks for no recipient and the person addresses the draft in Outlook (legal-email.create.r.the-handoff-opens-a-draft-in-outlook). From 2026-11-02 to 2026-11-14 it held the addresses typed in To on the Review step, each with the address as its name. Before that, the picker that fills this list draws on legal-request.f.deal-team and legal-request.f.contact, narrower than the spec's own dropdown, which also offered the submitter and the assignee — settled by pm:answers.md:156. Personal, because it carries full names and email addresses in clear. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "contact_omar" |
| legal-email.f.subject | subject | `subject` | text | no | no | n/a: not an id | since 2026-11-14 it is set by the run to an empty string: the modal has no subject and the person titles the draft in Outlook (legal-email.create.r.the-handoff-opens-a-draft-in-outlook). Rows made before that keep the subject line as it stood when Open in Outlook was pressed: built by Clavia as "<counterparty>: <Doc> v<n>, … for review [RQ-n]" until the person types in it, after which it stops rebuilding. The counterparty is its full name, left out when the request has none (legal-email.create.r.the-draft-wording, pm:answers.md "It uses the full counterparty name"). Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "subject, summary and message are derived from it until the user takes ownership of a field" |
| legal-email.f.message | message | `message` | text | no | yes | n/a: not an id | since 2026-11-14 it is set by the run to an empty string: the draft opens with an empty body and the person writes it in Outlook (legal-email.create.r.what-the-body-carries). Rows made before that keep the body as it stood when sent, drafted by Clavia until the person types in it: "Hi,", "Please find attached v<n> of the <Doc> (our ref RQ-n).", one "What changed since v<k>:" block of bullets per document that has bullets, "Happy to discuss any of this on a call." and "Best," with the sender's first name (legal-email.create.r.the-draft-wording, pm:answers.md "all these are fine"). Personal: it is addressed to a named person and signed by a named person. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "subject, summary and message are derived from it until the user takes ownership of a field" |
| legal-email.f.attachments | attachments | `attachments` | json | no | no | legal-email.l.attachment-document | which documents were attached and at which version, one entry per ticked row: the document's id and the version number chosen on its pill. Any document may be ticked and any version picked, approved or not, since the PM removed the approved-version gate on 2026-11-04 — see legal-email.create.r.any-version-may-be-attached. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "doc_mnda" |
| legal-email.f.status | status | `status` | choice | no | no | n/a: not an id | where the email stands: `draft` once Outlook has the draft, `sent` once the Sent Items sync has seen it go. The three stored values are the states in section 3. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "Save the email record (status draft) and fire the toast and the" |
| legal-email.f.provider | provider | `provider` | choice | no | no | n/a: not an id | which outside mail service the draft went through. One value today, `microsoft_outlook`: the spec names no second provider. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "microsoft_outlook" |
| legal-email.f.external-id | Clavia email id | `claviaEmailId` | text | no | no | n/a: an outside handle this book's store does not enforce, named `em_4471` in the spec's own example | the id this row stamps on the Outlook message as an extended property when the draft is created, so the sent-detection sync can find this row again from the message Outlook actually sent. It is set by the run, never by a person. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "ClaviaEmailId" |
| legal-email.f.internet-message-id | Outlook message id | `internetMessageId` | text | no | no | n/a: an outside handle, Outlook's own, not a record this app stores | the sent message's own id, read back from Outlook once the Sent Items sync sees it; empty while the row is still a draft. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "mark the record sent, store internetMessageId and conversationId" |
| legal-email.f.conversation-id | Outlook conversation id | `conversationId` | text | no | no | n/a: an outside handle, Outlook's own | the email thread's id, read back the same way, and what a later reply is matched against to log it against this row rather than starting a new one. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "mark the record sent, store internetMessageId and conversationId" · pm:request-2026-11-01-email-with-outlook.md "Inbox: match conversationId to a known email" |
| legal-email.f.sent-at | sent at | `sentAt` | date | no | no | n/a: not an id | when the Sent Items sync saw the message leave; empty while the row is a draft, and never set if the draft is deleted in Outlook instead of sent. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "watches Sent Items and Inbox to log what was actually sent and replied to" |
| legal-email.f.created-by | drafted by | `createdBy` | json | no | yes | legal-email.l.created-by | the signed-in person who pressed Open in Outlook, as a platform user id and name, which is also whose mailbox the draft was created in. Personal: it names a person. Not built yet (`ours: no-code-yet`) | pm:request-2026-11-01-email-with-outlook.md "creates the draft in the user's own mailbox" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-email.s.draft | Draft | Outlook holds the draft; it has not been sent, and may never be | `status = draft` | legal-email.create, when the handoff to Outlook succeeds; not built yet (`ours: no-code-yet`) | legal-email.mark-sent, when the Sent Items sync sees the message go; not built yet (`ours: no-code-yet`) | no | pm:request-2026-11-01-email-with-outlook.md "Save the email record (status draft) and fire the toast and the" |
| legal-email.s.sent | Sent | the message has actually left the sender's mailbox | `status = sent` | legal-email.mark-sent; not built yet (`ours: no-code-yet`) | n/a: once sent an email is not unsent | yes | pm:request-2026-11-01-email-with-outlook.md "Sent: fetch the message, read the ClaviaEmailId extended property, mark the record sent" |

## 4. Part-way states
None: an email holds nobody part way through anything that moves on its own; it waits for Outlook's own sync, which is an outside actor's own timing, not a part-way state of a person.

## 5. Part-way things that reach it
None: no link carries a wait from another thing into an email, and this thing has no action page that could own a part-way row.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-email.l.request | legal-request | `requestId` | one | nothing | id only | keep legal-email.r.an-email-survives-its-request | n/a: a request has no archived state | n/a: requests are never merged | n/a: an email is never copied | pm:request-2026-11-01-email-with-outlook.md "requestId" |
| legal-email.l.document | legal-document | `documentId` | one | nothing | id only | keep legal-email.r.an-email-outlives-its-document | n/a: documents have no archive | n/a: documents are never merged | n/a: an email is never copied | pm:request-2026-11-01-email-with-outlook.md "the current document versions to the counterparty" |
| legal-email.l.attachment-document | legal-document | `attachments[].docId` | many | nothing | id only | keep legal-email.r.an-email-outlives-its-document | n/a: documents have no archive | n/a: documents are never merged | n/a: an email is never copied | pm:request-2026-11-01-email-with-outlook.md "doc_mnda" |
| legal-email.l.created-by | n/a: the platform's own `USER` table, which is not an object of this app and has no page in this book | `createdBy.userId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: an email is never copied | pm:request-2026-11-01-email-with-outlook.md "creates the draft in the user's own mailbox" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Draft and hand a document email to Outlook](../../answers/legal-email-create.md), [Log a counterparty's reply on the request's thread](../../answers/legal-email-log-reply.md), [Mark an email sent once Outlook's own Sent Items shows it went](../../answers/legal-email-mark-sent.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-document.delete (Delete a document) | legal-email.l.attachment-document | keep | Deleting the document an email was sent from does not touch the email | legal-email.r.an-email-outlives-its-document | [open](../../answers/legal-document-delete.md) |
| legal-document.delete (Delete a document) | legal-email.l.document | keep | Deleting the document an email was sent from does not touch the email | legal-email.r.an-email-outlives-its-document | [open](../../answers/legal-document-delete.md) |
| legal-request.delete (Delete a request for good) | legal-email.l.request | keep | Deleting a request keeps its emails as a record, rather than destroying them | legal-email.r.an-email-survives-its-request | [open](../../answers/legal-request-delete.md) |
| legal-document.delete (Delete a document) | legal-email.l.attachment-document | keep | an email's attachment list keeps naming the deleted document and the version it actually sent, for the same reason | legal-email.r.an-email-outlives-its-document | [open](../../answers/legal-document-delete.md) |
| legal-document.delete (Delete a document) | legal-email.l.document | keep | an email already sent or drafted from this document keeps naming it by id; the email is the record of what already left the mailbox, not a live view of the document, so deleting the document does not unsend or change it | legal-email.r.an-email-outlives-its-document | [open](../../answers/legal-document-delete.md) |
| legal-request.delete (Delete a request for good) | legal-email.l.request | keep | the request's emails are left untouched: each is a record of something that may already have reached the counterparty, so it stays readable after the request is gone | legal-email.r.an-email-survives-its-request | [open](../../answers/legal-request-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Outlook connector (outside) (`actor.outlook-connector`) | legal-email.log-reply | [open](../../answers/legal-email-log-reply.md) |
| Outlook connector (outside) (`actor.outlook-connector`) | legal-email.mark-sent | [open](../../answers/legal-email-mark-sent.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no rule on this page shares a named test with another.

## 9. Always-true rules

#### legal-email.r.never-sends-only-drafts · Clavia never sends an email; it only hands Outlook a draft
**The system shall** stop at creating a draft message in the signed-in person's own mailbox and opening it in Outlook, and **shall not** call any send operation itself, so a person always presses Send themselves, inside Outlook, or does not.

```rule
id: legal-email.r.never-sends-only-drafts
ears: ubiquitous
uses: [legal-email.f.status]
cases: [who-may]
states: [legal-email.s.draft]
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.x.never-sends-only-drafts]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "Nothing is sent by Clavia itself unless we later add a Send button"
```

```example
id: legal-email.x.never-sends-only-drafts
rules: [legal-email.r.never-sends-only-drafts]
case: who-may
states: [legal-email.s.draft]
given:
  - Roger has ticked the Mutual NDA at v3 in the Email with Outlook modal for RQ-1050 and pressed Open in Outlook
when: the handoff to Microsoft Graph succeeds
then:
  - a draft message exists in the mailbox, with the Mutual NDA v3 attached and nobody in To
  - nothing has been sent to anyone yet
  - the only way the message reaches anyone is Roger himself addressing it and pressing Send inside Outlook
proof: none
```

#### legal-email.r.an-email-outlives-its-document · Deleting the document an email was sent from does not touch the email

**The system shall** keep an email's row and its activity line unchanged when the document it was sent from, or any document it attached, is later deleted, because the email is the record of what already left the mailbox, not a live view of the document today.

```rule
id: legal-email.r.an-email-outlives-its-document
ears: ubiquitous
uses: [legal-email.f.document-id, legal-email.f.attachments]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.x.an-email-outlives-its-document]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "logs every attachment sent to the request's Activity"
```

```example
id: legal-email.x.an-email-outlives-its-document
rules: [legal-email.r.an-email-outlives-its-document]
case: outside
states: []
given:
  - a legal-email row for RQ-1050 is sent, attaching Mutual NDA v3
when: the Mutual NDA document is later deleted from the request
then:
  - the legal-email row is untouched: status sent, attachments still naming Mutual NDA v3
  - the "You emailed v3 of Mutual NDA to Omar Haddad" activity line still reads the same
  - read back: reopening RQ-1050's Activity tab shows the same emailed line as before the delete
proof: none
```

#### legal-email.r.an-email-survives-its-request · Deleting a request keeps its emails as a record, rather than destroying them

**The system shall** leave an email's row untouched when the request it was sent from is deleted, because the email is evidence of something that may already have reached the counterparty, not a working part of the request that goes with it.

```rule
id: legal-email.r.an-email-survives-its-request
ears: ubiquitous
uses: [legal-email.f.request-id]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-01.an-email-survives-a-request-delete
questions: []
examples: [legal-email.x.an-email-survives-its-request]
proofs: []
sources:
  - pm:answers.md "no — an email is a record of something that may already have reached the counterparty, and stays as evidence after the request is deleted"
```

```example
id: legal-email.x.an-email-survives-its-request
rules: [legal-email.r.an-email-survives-its-request]
case: outside
states: []
given:
  - a legal-email row for RQ-1050 is sent, attaching Mutual NDA v3
when: RQ-1050 is deleted for good
then:
  - the legal-email row is untouched: status sent, attachments still naming Mutual NDA v3
  - requestId still names RQ-1050, which no longer resolves to a readable request
  - read back: the email's own row still exists and reads the same, though no screen in this book reaches it by walking back through the now-deleted request
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-email.create | pm:request-2026-11-01-email-with-outlook.md "ends by handing a ready draft to Outlook" |
| update | n/a: an email's own row is never changed by a person once drafted; the only writes afterwards are legal-email.mark-sent, started by the Outlook connector | pm:request-2026-11-01-email-with-outlook.md "watches Sent Items and Inbox to log what was actually sent and replied to" |
| delete | n/a: nothing in the spec deletes this row; a draft deleted inside Outlook stays a `draft` row here for ever, which is legal-email.mark-sent's own note | pm:request-2026-11-01-email-with-outlook.md "watches Sent Items and Inbox to log what was actually sent and replied to" |
| archive | n/a: an email has no archive; its two states are the whole of its life | n/a: no action to source |
| restore | n/a: nothing archives an email, so nothing restores one | n/a: no action to source |
| move | n/a: an email belongs to the request it was sent from and moves nowhere | pm:request-2026-11-01-email-with-outlook.md "requestId" |
| copy | n/a: an email is never copied; a second send is a second row | n/a: no action to source |
| merge | n/a: emails are never merged | n/a: no action to source |
| mark as sent | legal-email.mark-sent | pm:request-2026-11-01-email-with-outlook.md "Sent: fetch the message, read the ClaviaEmailId extended property, mark the record sent" |
| log a reply | legal-email.log-reply | pm:request-2026-11-01-email-with-outlook.md "Inbox: match conversationId to a known email → log" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-email.history.activity-line | legal-email.create, legal-email.mark-sent, legal-email.log-reply | one `legal_activity` line each, reusing the existing `email` event value `kind.legal-activity-ev.email` already writes for signing and approval mail — see legal-email.conflict.reuses-the-email-ev-value | legal-email.f.to, legal-email.f.attachments | yes, for ever: the line keeps the recipient names and the document names and versions it copied (since 2026-11-14 the Draft created line names no recipient, since To is empty; the emailed lines still name Outlook's own recipients once sent), under dec.2026-10-29.nothing-is-masked-access-is-the-protection, the same ground legal-document's own version lines stand on, carried into this new thing by dec.2026-11-01.email-with-outlook-is-the-spec | for ever, until the request is deleted, which takes the thread with it under dec.2026-10-28.delete-is-a-hard-delete | pm:request-2026-11-01-email-with-outlook.md "logs every attachment sent to the request's Activity" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-email.keep.with-request | An email is kept as long as the request it was sent from, for ever: nothing sweeps a row away on a timer, and no action deletes one. The recipients' names and email addresses, and the sender's own name, stay in clear for as long as the row exists, under dec.2026-10-29.nothing-is-masked-access-is-the-protection, the same ground every other thread record in this part stands on | n/a: no duty on the goals page names an email | pm:request-2026-11-01-email-with-outlook.md "logs every attachment sent to the request's Activity" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-email.conflict.reuses-the-email-ev-value | the spec's own Activity lines are three different sentences — "Draft created", "You emailed v<n> of <Doc> to <recipient>", "<Name> replied" — which reads like three different kinds of line | `legal_activity.ev` is a closed, declared list of eleven values on a live backend object (`be:entities/ENTITY_TYPE/legal_activity_16.json "single-select"`), and adding a twelfth value is a stored-data-shape change, a one-way door, rather than something this page can assume. The list already has one value, `email`, that signing and approval reuse for different-shaped lines today | settled: reuse `email`, with the three sentences carried in the line's own words rather than in three new `ev` values — q.legal-email-own-ev-value, pm:answers.md:157 | be:entities/ENTITY_TYPE/legal_activity_16.json "email" · pm:request-2026-11-01-email-with-outlook.md "on inbound (G10)" |
| legal-email.conflict.recipients-are-wider-than-contact | the picker in the spec offers internal deal people (submitter, assignee, team) and the external contact together in one "+ Add" dropdown | `legal-request` stores exactly one external contact (`legal-request.f.contact`) and a deal team (`legal-request.f.deal-team`), but no field at all for "every deal person, addressable" including the submitter and the assignee | settled: narrow the picker to the deal team and the contact only, both of which resolve against existing fields; the submitter and the assignee are dropped from the picker rather than given a new stored list — q.legal-email-recipient-picker-source, pm:answers.md:156 | pm:answers.md "narrow the picker for now: drop the submitter and the assignee, offering only the deal team and the external contact" |
| legal-email.conflict.to-key-is-shared-with-activity | `legal-activity` already stores a field at `to` (text, the address a reply names, legal-activity.f.to) | `legal-email` stores a different field at `to` (json, the list of recipients copied onto the email, legal-email.f.to), on its own backend object, `legal_email`, never `legal_activity` | settled: the two keys live on two different stored objects and share nothing but the name; no rename is proposed, so this is not a stored-data-shape change for a person to decide, only a record that the name is incidental | be:entities/ENTITY_TYPE/legal_activity_16.json "to" |
| legal-email.conflict.attachments-key-is-shared-with-activity | `legal-activity` already stores a field at `attachments` (json, the files a line carries, legal-activity.f.attachments) | `legal-email` stores a different field at `attachments` (json, the documents and versions ticked for this email, legal-email.f.attachments), on its own backend object, `legal_email`, never `legal_activity` | settled: the two keys live on two different stored objects; see legal-email.conflict.to-key-is-shared-with-activity for the same reasoning | be:entities/ENTITY_TYPE/legal_activity_16.json "attachments" |

## 14. Open questions

```question
id: q.legal-email-connection-object-lives-where
blocks: [legal-email.f.created-by]
ask: The dev guide's own connection object (`connectionId`, `provider`, `userId`, the refresh token, the subscriptions) is a per-user Outlook OAuth record, the same shape of thing the SharePoint/Google editor connection was for documents and templates. That one was kept out of this book and left to Settings' own connector infrastructure. Should the Outlook connection be modelled here as its own thing, or left to Settings the same way?
options: [leave it to Settings' own connector infrastructure, the same way the editor connection was (recommended); give it a page of its own in this part, since Email with Outlook is the first feature to need it; both: a thin reference field here, with the connection itself still owned by Settings]
recommended: leave it to Settings' own connector infrastructure, the same way the editor connection was
default_if_no_answer: leave it to Settings' own connector infrastructure, the same way the editor connection was
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: leave it to Settings' own connector infrastructure, the same way the editor connection was, pm:answers.md "leave it to Settings' own connector infrastructure, the same way the editor connection was". The recommended option. See dec.2026-11-01.outlook-connection-lives-in-settings
```

```question
id: q.legal-email-recipient-picker-source
blocks: [legal-email.conflict.recipients-are-wider-than-contact, legal-email.f.to]
ask: The "+ Add" dropdown offers deal people by name and role — the submitter, the assignee, the deal team, and the one external contact — as one list. `legal-request` stores these as separate fields and does not store a single addressable list of "everyone on the deal". Should the picker be backed by a new, derived list (submitter + assignee + deal team + contact, computed, not stored), or should the request gain a stored field for it?
options: [a computed list at read time, built from the existing fields, with no new stored field (recommended); a new stored field on legal-request that names everyone addressable on the deal, kept in step with the others; narrow the picker to the deal team and the contact only, dropping the submitter and the assignee from the list]
recommended: a computed list at read time, built from the existing fields, with no new stored field
default_if_no_answer: a computed list at read time, built from the existing fields, with no new stored field
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: narrow the picker to the deal team and the contact only, dropping the submitter and the assignee from the list, pm:answers.md "narrow the picker for now: drop the submitter and the assignee, offering only the deal team and the external contact". Not the recommended option. legal-email.f.to's picker now reads only legal-request's deal team and its one external contact, both of which this book's links can already resolve, so legal-email.conflict.recipients-are-wider-than-contact is closed rather than left open
```

```question
id: q.legal-email-own-ev-value
blocks: [legal-email.conflict.reuses-the-email-ev-value]
ask: This page reuses the existing `email` activity-line value for all three Email with Outlook lines (draft created, emailed, replied), rather than asking for new values on a closed, declared list. Once this is actually built, should `legal_activity.ev` gain its own value or values for these lines, separate from the one signing and approval already share?
options: [no: keep reusing `email`, and tell the three apart by the line's own words, as this page does now (recommended); yes: one new value, say `outlook`, for all three; yes: one new value per line (draft, emailed, replied)]
recommended: no: keep reusing `email`, and tell the three apart by the line's own words, as this page does now
default_if_no_answer: no: keep reusing `email`, and tell the three apart by the line's own words, as this page does now
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: no, keep reusing `email`, and tell the three apart by the line's own words, as this page does now, pm:answers.md "no — keep reusing `email`, and tell the three apart by the line's own words". The recommended option
```

```question
id: q.legal-email-cascade-on-request-delete
blocks: [legal-email.l.request]
ask: dec.2026-10-28.delete-is-a-hard-delete, as extended on 2026-10-30, takes a request's thread, its documents and their versions away for good on delete; it does not name emails, because this thing did not exist yet. Should deleting a request also destroy its emails?
options: [yes: a request delete destroys every email sent or drafted from it too, the same cascade as documents and comments (recommended); no: an email is a record of something that may already have reached the counterparty, and stays as evidence after the request is deleted]
recommended: yes: a request delete destroys every email sent or drafted from it too, the same cascade as documents and comments
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: no, an email is a record of something that may already have reached the counterparty, and stays as evidence after the request is deleted, pm:answers.md "no — an email is a record of something that may already have reached the counterparty, and stays as evidence after the request is deleted". Not the recommended option. See dec.2026-11-01.an-email-survives-a-request-delete, carried by legal-email.r.an-email-survives-its-request
```

```question
id: q.legal-email-extra-entry-points
blocks: [legal-email.create]
ask: The spec's own gap list names only the document viewer's toolbar icon as today's entry (G11), and its fix is to add "Email with Outlook" to the Documents row menu and the request's own ⋯ menu as well, so a lawyer can start the same handoff without first opening the document. Should those two extra entry points ship in this slice, alongside legal-email.create's one modelled control, or wait for a later one?
options: [ship all three now: the Documents row menu and the request ⋯ menu both get an "Email with Outlook" item that opens the same modal as the viewer's icon, picking that row's document as the first ticked attachment (recommended); ship the viewer icon only for now, and add the other two entry points in a later slice, since G11 is marked Low severity]
recommended: ship all three now: the Documents row menu and the request ⋯ menu both get an "Email with Outlook" item that opens the same modal as the viewer's icon, picking that row's document as the first ticked attachment
default_if_no_answer: ship the viewer icon only for now, and add the other two entry points in a later slice, since G11 is marked Low severity
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: ship the viewer icon only for now, and add the other two entry points in a later slice, since G11 is marked Low severity, pm:answers.md "ship the viewer icon only for now; the Documents row menu and the request's own ⋯ menu wait for a later slice". Not the recommended option
sources:
  - pm:request-2026-11-01-email-with-outlook.md "Gaps and bugs in the prototype"
```

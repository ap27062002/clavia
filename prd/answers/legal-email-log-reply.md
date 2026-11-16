---
id: book.answer-legal-email-log-reply
kind: generated
title: What happens when someone does this: Log a counterparty's reply on the request's thread
status: generated
---

# What happens when: Log a counterparty's reply on the request's thread

Action `legal-email.log-reply`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-email/log-reply.md](../part-4-requests/legal-email/log-reply.md).

## In short

- **Who may:** Outlook connector (`actor.outlook-connector`).
- **Started from:** Outlook connector (outside).
- **Where the code starts it:** `actor.outlook-connector`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-email.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). A Microsoft Graph webhook on the sender's Inbox tells Clavia a
new message arrived; the run matches its `conversationId` against a known `legal-email` row,
writes one activity line reading "<Name> replied" with an Outlook badge and the reply's own text,
and, when the reply carries a `.docx` attachment, offers "Add as new version" on the request. A
reply whose conversation matches nothing known is not this action's concern: nothing in the spec
asks Clavia to log mail it never sent.

(from [part-4-requests/legal-email/log-reply.md](../part-4-requests/legal-email/log-reply.md))

## 2. Rules it follows

#### legal-email.log-reply.r.matches-by-conversation-id · A reply is logged only when its conversation matches a known email
**When** the Inbox webhook reports a new message, **the system shall** log it against the request only if its `conversationId` matches a `legal-email` row this request already has, **shall** write one activity line naming who replied and showing the reply's own text, and **shall** do nothing for a message whose conversation matches no row.
- Status: decided.
- Example legal-email.log-reply.x.a-reply-is-logged: Given a legal-email row for RQ-1050 is sent, with conversationId conv_919. When Omar Haddad replies on that same thread, with no attachment. Then the inbox webhook fires and matches conv_919 to the known row; an activity line reads "Omar Haddad replied" with an Outlook badge, showing his reply's own words; hovering the line shows the time it arrived; read back: reopening RQ-1052's Activity tab shows the reply line, within the 2-minute window the acceptance criteria name.

#### legal-email.log-reply.r.a-docx-reply-offers-a-new-version · A reply carrying a .docx offers to add it as a new version, asking which document when more than one was attached
**When** a logged reply carries a `.docx` attachment, **the system shall** offer "Add as new version" on the request, naming the document the original email attached when it attached only one, and **shall** ask the person which of the attached documents the reply is a new version of when it attached more than one, rather than guessing.
- Status: decided.
- Example legal-email.log-reply.x.a-docx-reply-offers-a-new-version: Given a legal-email row for RQ-1050 is sent, attaching only Mutual NDA v3. When Omar replies with "GS-Lumen MNDA - GS comments.docx" attached. Then the reply is logged with its Outlook badge; a control reads "Add as new version", naming the Mutual NDA; nothing is added as a new version until a person on the request presses it; read back: reopening RQ-1050's Activity tab shows the reply line with its "Add as new version" control still offered.
- Example legal-email.log-reply.x.a-docx-reply-asks-which-document: Given a legal-email row for RQ-1050 is sent, attaching Mutual NDA v3 and Schedule 1 v2. When Omar replies with one .docx attached. Then the reply is logged with its Outlook badge; a control asks which of Mutual NDA or Schedule 1 the reply's file is a new version of, rather than guessing; nothing is added as a new version until the person answers and presses the control; read back: reopening RQ-1050's Activity tab shows the reply line with the same ask still offered.

#### legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op · A redelivered inbox notification for an already-logged reply writes nothing a second time
**If** the Inbox webhook redelivers a notification for a message whose own id has already been logged as a reply, **the system shall** treat the delivery as a no-op and **shall not** write a second reply line.
- Status: decided.
- Example legal-email.log-reply.x.a-redelivered-webhook-is-a-no-op: Given Omar's reply on RQ-1050's thread is already logged, keyed on its own inbox message id. When Graph redelivers the same inbox notification for that message. Then no second "Omar Haddad replied" line is written; read back: RQ-1050's Activity tab still shows exactly one reply line for that message.

## 3. What happens to linked things

### Links this action changes

- **legal-email.l.request** (legal-email → legal-request): **keep**. The request's own row is never written; only its thread gains the reply line.
  - Rule [legal-email.log-reply.r.matches-by-conversation-id](../part-4-requests/legal-email/log-reply.md) · A reply is logged only when its conversation matches a known email (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Email (kind.legal-activity-ev.email). Triggers that listen: none.

## 6. History rows it writes

- [legal-email.history.activity-line](../part-4-requests/legal-email/00-about.md): one `legal_activity` line each, reusing the existing `email` event value `kind.legal-activity-ev.email` already writes for signing and approval mail — see legal-email.conflict.reuses-the-email-ev-value. Copies: legal-email.f.to, legal-email.f.attachments. Name readable after the target is deleted: yes, for ever: the line keeps the recipient names and the document names and versions it copied (since 2026-11-14 the Draft created line names no recipient, since To is empty; the emailed lines still name Outlook's own recipients once sent), under dec.2026-10-29.nothing-is-masked-access-is-the-protection, the same ground legal-document's own version lines stand on, carried into this new thing by dec.2026-11-01.email-with-outlook-is-the-spec. Kept for: for ever, until the request is deleted, which takes the thread with it under dec.2026-10-28.delete-is-a-hard-delete.
- A person's history row of type Email (kind.legal-activity-ev.email); see [kind.legal-activity-ev.email](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [q.legal-email-subscription-renewal-and-catch-up](../part-4-requests/legal-email/mark-sent.md). Answered question: The dev guide says to renew the Sent Items and Inbox subscriptions well before they expire, and to run a delta query on both folders to catch up on anything a missed or dropped webhook lost. If renewal itself fails (the token has gone to needs_reauth, say), what should happen to emails sent in that gap?
- **copy**: n/a, nothing here is copied.
- **outside**: [legal-email.log-reply.r.matches-by-conversation-id](../part-4-requests/legal-email/log-reply.md) · A reply is logged only when its conversation matches a known email (decided).
- **part-done**: [q.legal-email-subscription-renewal-and-catch-up](../part-4-requests/legal-email/mark-sent.md). Answered question: The dev guide says to renew the Sent Items and Inbox subscriptions well before they expire, and to run a delta query on both folders to catch up on anything a missed or dropped webhook lost. If renewal itself fails (the token has gone to needs_reauth, say), what should happen to emails sent in that gap?
- **same-time**: [legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op](../part-4-requests/legal-email/log-reply.md) · A redelivered inbox notification for an already-logged reply writes nothing a second time (decided).
- **time**: [q.legal-email-sent-detection-latency](../part-4-requests/legal-email/mark-sent.md). Answered question: The acceptance criteria say sending logs the "Emailed" line within 2 minutes. Microsoft Graph's own webhook delivery is not instant, and delivery can be delayed or dropped under load. Is 2 minutes a hard target the connector must meet, or a usual case with the delta-query catch-up (5.4) as the fallback for the rest?
- **who-may**: n/a, this run is started by the Outlook connector, never by a person, and carries no caller to test.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-email-reply-read-through-the-senders-connection](../part-4-requests/legal-email/log-reply.md) (one-way door, open): Since 2026-11-16 a draft is made in the sender's own mailbox (dec.2026-11-16.connector-levels). Adding a counterparty's reply as a new version (`Legal Email | Reply To Version`) then reads that reply through the sender's own Outlook connection, for any Legal user who presses it, not only the sender. Is that allowed, or may only the sender add their own reply? If no answer: wait.
- [q.legal-email-subscription-renewal-and-catch-up](../part-4-requests/legal-email/mark-sent.md) (one-way door, answered): The dev guide says to renew the Sent Items and Inbox subscriptions well before they expire, and to run a delta query on both folders to catch up on anything a missed or dropped webhook lost. If renewal itself fails (the token has gone to needs_reauth, say), what should happen to emails sent in that gap? If no answer: wait.
- [q.legal-email-reply-dedupe](../part-4-requests/legal-email/log-reply.md) (two-way door, answered): A Graph webhook can redeliver the same notification more than once. Should logging a reply check that the same inbox message id has not already been logged, so a redelivered webhook never writes the same reply line twice? If no answer: yes: keep the inbox message's own id on the activity line, and refuse to log it a second time.
- [q.legal-email-reply-docx-which-document-if-several-were-sent](../part-4-requests/legal-email/log-reply.md) (two-way door, answered): When the original email attached more than one document and the reply carries one .docx, which document does "Add as new version" offer it against? If no answer: ask the person which of the attached documents the reply's file is a new version of, rather than guessing.
- [q.legal-email-sent-detection-latency](../part-4-requests/legal-email/mark-sent.md) (two-way door, answered): The acceptance criteria say sending logs the "Emailed" line within 2 minutes. Microsoft Graph's own webhook delivery is not instant, and delivery can be delayed or dropped under load. Is 2 minutes a hard target the connector must meet, or a usual case with the delta-query catch-up (5.4) as the fallback for the rest? If no answer: a usual-case target: most deliveries arrive well inside 2 minutes over the webhook, and the delta-query catch-up is what guarantees every one eventually lands.

See also: [the legal-email page](../part-4-requests/legal-email/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

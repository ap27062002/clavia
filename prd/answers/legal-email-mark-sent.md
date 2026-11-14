---
id: book.answer-legal-email-mark-sent
kind: generated
title: What happens when someone does this: Mark an email sent once Outlook's own Sent Items shows it went
status: generated
---

# What happens when: Mark an email sent once Outlook's own Sent Items shows it went

Action `legal-email.mark-sent`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-email/mark-sent.md](../part-4-requests/legal-email/mark-sent.md).

## In short

- **Who may:** Outlook connector (`actor.outlook-connector`).
- **Started from:** Outlook connector (outside).
- **Where the code starts it:** `actor.outlook-connector`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-email.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). A Microsoft Graph webhook on the sender's Sent Items folder
tells Clavia a message was created there; the run reads the message's `ClaviaEmailId` extended
property, finds the matching `legal-email` row, moves it to `sent`, stores Outlook's own
`internetMessageId` and `conversationId`, and writes one activity line per attachment reading "You
emailed v<n> of <Doc> to <recipient>". This is the only place the word "Emailed" is ever written:
drafting (legal-email.create) never does, by legal-email.r.never-sends-only-drafts.

(from [part-4-requests/legal-email/mark-sent.md](../part-4-requests/legal-email/mark-sent.md))

## 2. Rules it follows

#### legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed · Nothing but Outlook's own Sent Items notification may write "Emailed"
**When** the sentitems webhook reports a new message whose `ClaviaEmailId` extended property matches a known `legal-email` row, **the system shall** move that row to `sent`, **shall** write one activity line per attachment naming the document, its version and the recipient, and **shall never** write such a line from the draft-creation step itself.
- Status: decided.
- Example legal-email.mark-sent.x.sending-from-outlook-writes-the-line: Given a legal-email row for RQ-1050 is draft, tagged ClaviaEmailId em_4471, attaching Mutual NDA v3. When Roger presses Send on that draft inside Outlook. Then the sentitems webhook fires, Clavia reads em_4471 off the sent message; the row moves to sent, with internetMessageId and conversationId stored; one activity line reads "You emailed v3 of Mutual NDA to Omar Haddad", tagged "on v3"; read back: reopening RQ-1050's Activity tab shows the "Emailed" line, within the 2-minute window the acceptance criteria name.

#### legal-email.mark-sent.r.a-deleted-draft-writes-nothing · Deleting the draft in Outlook instead of sending it writes no line at all
**While** a `legal-email` row stays `draft` and the sentitems webhook never reports a matching message, **the system shall** leave the row as `draft` for ever and **shall** write no "Emailed" line.
- Status: decided.
- Example legal-email.mark-sent.x.a-deleted-draft-writes-nothing: Given a legal-email row for RQ-1050 is draft, tagged ClaviaEmailId em_4471. When Roger deletes the draft in Outlook instead of sending it. Then the sentitems webhook never fires for em_4471; the row stays draft for ever; no "Emailed" line is ever written for it; read back: reopening RQ-1050's Activity tab still shows only the "Draft created" line, never an "Emailed" one.

#### legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op · A redelivered sentitems notification for an already-sent email writes nothing a second time
**If** the sentitems webhook redelivers a notification for a `ClaviaEmailId` whose `legal-email` row is already `sent`, **the system shall** treat the delivery as a no-op and **shall not** write a second "Emailed" activity line.
- Status: decided.
- Example legal-email.mark-sent.x.a-redelivered-webhook-is-a-no-op: Given a legal-email row for RQ-1050 is already sent, tagged ClaviaEmailId em_4471. When Graph redelivers the same sentitems notification for em_4471. Then the row stays sent, unchanged; no second "Emailed" activity line is written; read back: RQ-1050's Activity tab still shows exactly one "Emailed" line for em_4471.

## 3. What happens to linked things

### Links this action changes

- **legal-email.l.request** (legal-email → legal-request): **keep**. The request's own row is never written; only its thread gains the "Emailed" line.
  - Rule [legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed](../part-4-requests/legal-email/mark-sent.md) · Nothing but Outlook's own Sent Items notification may write "Emailed" (its words are above).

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
- **outside**: [legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed](../part-4-requests/legal-email/mark-sent.md) · Nothing but Outlook's own Sent Items notification may write "Emailed" (decided).
- **part-done**: [q.legal-email-subscription-renewal-and-catch-up](../part-4-requests/legal-email/mark-sent.md). Answered question: The dev guide says to renew the Sent Items and Inbox subscriptions well before they expire, and to run a delta query on both folders to catch up on anything a missed or dropped webhook lost. If renewal itself fails (the token has gone to needs_reauth, say), what should happen to emails sent in that gap?
- **same-time**: [legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op](../part-4-requests/legal-email/mark-sent.md) · A redelivered sentitems notification for an already-sent email writes nothing a second time (decided).
- **time**: [q.legal-email-sent-detection-latency](../part-4-requests/legal-email/mark-sent.md). Answered question: The acceptance criteria say sending logs the "Emailed" line within 2 minutes. Microsoft Graph's own webhook delivery is not instant, and delivery can be delayed or dropped under load. Is 2 minutes a hard target the connector must meet, or a usual case with the delta-query catch-up (5.4) as the fallback for the rest?
- **who-may**: n/a, this run is started by the Outlook connector, never by a person, and carries no caller to test.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-email-subscription-renewal-and-catch-up](../part-4-requests/legal-email/mark-sent.md) (one-way door, answered): The dev guide says to renew the Sent Items and Inbox subscriptions well before they expire, and to run a delta query on both folders to catch up on anything a missed or dropped webhook lost. If renewal itself fails (the token has gone to needs_reauth, say), what should happen to emails sent in that gap? If no answer: wait.
- [q.legal-email-sent-dedupe](../part-4-requests/legal-email/mark-sent.md) (two-way door, answered): A Graph webhook can redeliver the same sentitems notification more than once. Should marking an email sent check that its ClaviaEmailId has not already been marked sent, so a redelivered webhook never writes the "Emailed" activity line twice for the same message? If no answer: yes: once a legal-email row is sent, a second delivery for the same ClaviaEmailId is a no-op.
- [q.legal-email-sent-detection-latency](../part-4-requests/legal-email/mark-sent.md) (two-way door, answered): The acceptance criteria say sending logs the "Emailed" line within 2 minutes. Microsoft Graph's own webhook delivery is not instant, and delivery can be delayed or dropped under load. Is 2 minutes a hard target the connector must meet, or a usual case with the delta-query catch-up (5.4) as the fallback for the rest? If no answer: a usual-case target: most deliveries arrive well inside 2 minutes over the webhook, and the delta-query catch-up is what guarantees every one eventually lands.

See also: [the legal-email page](../part-4-requests/legal-email/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

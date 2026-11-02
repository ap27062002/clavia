---
id: legal-email.mark-sent
kind: action
thing: legal-email
verb: domain
title: Mark an email sent once Outlook's own Sent Items shows it went
feature: feat.intake-documents.scope.send-by-outlook
who_may: [actor.outlook-connector]
started_from: [actor.outlook-connector]
started_by: []
touches: [legal-email.l.request]
writes_fields: [legal-email.f.status, legal-email.f.internet-message-id, legal-email.f.conversation-id, legal-email.f.sent-at, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.email]
edits_kinds: []
reads: [legal-request]
status: draft
old_ids: []
---

# Mark an email sent once Outlook's own Sent Items shows it went

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-email-mark-sent.md](../../answers/legal-email-mark-sent.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A Microsoft Graph webhook on the sender's Sent Items folder
tells Clavia a message was created there; the run reads the message's `ClaviaEmailId` extended
property, finds the matching `legal-email` row, moves it to `sent`, stores Outlook's own
`internetMessageId` and `conversationId`, and writes one activity line per attachment reading "You
emailed v<n> of <Doc> to <recipient>". This is the only place the word "Emailed" is ever written:
drafting (legal-email.create) never does, by legal-email.r.never-sends-only-drafts.

## 2. Rules

#### legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed · Nothing but Outlook's own Sent Items notification may write "Emailed"
**When** the sentitems webhook reports a new message whose `ClaviaEmailId` extended property matches a known `legal-email` row, **the system shall** move that row to `sent`, **shall** write one activity line per attachment naming the document, its version and the recipient, and **shall never** write such a line from the draft-creation step itself.

```rule
id: legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed
ears: event
uses: [legal-email.f.status, legal-email.f.external-id]
cases: [outside]
states: [legal-email.s.sent]
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.mark-sent.x.sending-from-outlook-writes-the-line]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "Sent: fetch the message, read the ClaviaEmailId extended property, mark the record sent"
```

```example
id: legal-email.mark-sent.x.sending-from-outlook-writes-the-line
rules: [legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed]
case: outside
states: [legal-email.s.sent]
given:
  - a legal-email row for RQ-1050 is draft, tagged ClaviaEmailId em_4471, attaching Mutual NDA v3
when: Roger presses Send on that draft inside Outlook
then:
  - the sentitems webhook fires, Clavia reads em_4471 off the sent message
  - the row moves to sent, with internetMessageId and conversationId stored
  - one activity line reads "You emailed v3 of Mutual NDA to Omar Haddad", tagged "on v3"
  - read back: reopening RQ-1050's Activity tab shows the "Emailed" line, within the 2-minute window the acceptance criteria name
proof: none
```

#### legal-email.mark-sent.r.a-deleted-draft-writes-nothing · Deleting the draft in Outlook instead of sending it writes no line at all
**While** a `legal-email` row stays `draft` and the sentitems webhook never reports a matching message, **the system shall** leave the row as `draft` for ever and **shall** write no "Emailed" line.

```rule
id: legal-email.mark-sent.r.a-deleted-draft-writes-nothing
ears: state
uses: [legal-email.f.status]
cases: [outside]
states: [legal-email.s.draft]
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.mark-sent.x.a-deleted-draft-writes-nothing]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "watches Sent Items and Inbox to log what was actually sent and replied to"
```

```example
id: legal-email.mark-sent.x.a-deleted-draft-writes-nothing
rules: [legal-email.mark-sent.r.a-deleted-draft-writes-nothing]
case: outside
states: [legal-email.s.draft]
given:
  - a legal-email row for RQ-1050 is draft, tagged ClaviaEmailId em_4471
when: Roger deletes the draft in Outlook instead of sending it
then:
  - the sentitems webhook never fires for em_4471
  - the row stays draft for ever
  - no "Emailed" line is ever written for it
  - read back: reopening RQ-1050's Activity tab still shows only the "Draft created" line, never an "Emailed" one
proof: none
```

#### legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op · A redelivered sentitems notification for an already-sent email writes nothing a second time

**If** the sentitems webhook redelivers a notification for a `ClaviaEmailId` whose `legal-email` row is already `sent`, **the system shall** treat the delivery as a no-op and **shall not** write a second "Emailed" activity line.

```rule
id: legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op
ears: unwanted
uses: [legal-email.f.status, legal-email.f.external-id]
cases: [same-time]
states: [legal-email.s.sent]
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.mark-sent.x.a-redelivered-webhook-is-a-no-op]
proofs: []
sources:
  - pm:answers.md "yes — once a legal-email row is sent, a second delivery for the same ClaviaEmailId is a no-op"
```

```example
id: legal-email.mark-sent.x.a-redelivered-webhook-is-a-no-op
rules: [legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op]
case: same-time
states: [legal-email.s.sent]
given:
  - a legal-email row for RQ-1050 is already sent, tagged ClaviaEmailId em_4471
when: Graph redelivers the same sentitems notification for em_4471
then:
  - the row stays sent, unchanged
  - no second "Emailed" activity line is written
  - read back: RQ-1050's Activity tab still shows exactly one "Emailed" line for em_4471
proof: none
```

## 3. Examples
<!-- examples are declared inline with each rule above -->

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-email.mark-sent~legal-email.l.request | legal-email.l.request | keep | the request's own row is never written; only its thread gains the "Emailed" line | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | decided | see legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed |

## 5. People part way through
None: this action reaches no part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-email.mark-sent.k.same-time | same-time | legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op |
| legal-email.mark-sent.k.copy | copy | n/a: nothing here is copied |
| legal-email.mark-sent.k.outside | outside | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed |
| legal-email.mark-sent.k.who-may | who-may | n/a: this run is started by the Outlook connector, never by a person, and carries no caller to test |
| legal-email.mark-sent.k.time | time | q.legal-email-sent-detection-latency |
| legal-email.mark-sent.k.part-done | part-done | q.legal-email-subscription-renewal-and-catch-up |
| legal-email.mark-sent.k.call-fails | call-fails | q.legal-email-subscription-renewal-and-catch-up |

## 7. Screen text that must match
None: this action is started by an outside connector and reaches no screen control of its own; what it writes is read by the request's Activity tab, whose own controls belong to legal-activity.

## 8. Open questions

```question
id: q.legal-email-sent-detection-latency
blocks: [legal-email.mark-sent.k.time]
ask: The acceptance criteria say sending logs the "Emailed" line within 2 minutes. Microsoft Graph's own webhook delivery is not instant, and delivery can be delayed or dropped under load. Is 2 minutes a hard target the connector must meet, or a usual case with the delta-query catch-up (5.4) as the fallback for the rest?
options: [a usual-case target: most deliveries arrive well inside 2 minutes over the webhook, and the delta-query catch-up is what guarantees every one eventually lands (recommended); a hard target: alert if any "Emailed" line takes longer than 2 minutes to appear]
recommended: a usual-case target: most deliveries arrive well inside 2 minutes over the webhook, and the delta-query catch-up is what guarantees every one eventually lands
default_if_no_answer: a usual-case target: most deliveries arrive well inside 2 minutes over the webhook, and the delta-query catch-up is what guarantees every one eventually lands
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: a usual-case target: most deliveries arrive well inside 2 minutes over the webhook, and the delta-query catch-up guarantees the rest eventually land, pm:answers.md "a usual-case target: most deliveries arrive well inside 2 minutes over the webhook, and the delta-query catch-up guarantees the rest eventually land". The recommended option
```

```question
id: q.legal-email-sent-dedupe
blocks: [legal-email.mark-sent.k.same-time]
ask: A Graph webhook can redeliver the same sentitems notification more than once. Should marking an email sent check that its ClaviaEmailId has not already been marked sent, so a redelivered webhook never writes the "Emailed" activity line twice for the same message?
options: [yes: once a legal-email row is sent, a second delivery for the same ClaviaEmailId is a no-op (recommended); no: accept the small risk of a duplicate "Emailed" line, since Graph redeliveries are rare]
recommended: yes: once a legal-email row is sent, a second delivery for the same ClaviaEmailId is a no-op
default_if_no_answer: yes: once a legal-email row is sent, a second delivery for the same ClaviaEmailId is a no-op
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, once a legal-email row is sent, a second delivery for the same ClaviaEmailId is a no-op, pm:answers.md "yes — once a legal-email row is sent, a second delivery for the same ClaviaEmailId is a no-op". The recommended option. Carried by legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op
```

```question
id: q.legal-email-subscription-renewal-and-catch-up
blocks: [legal-email.mark-sent.k.part-done, legal-email.mark-sent.k.call-fails]
ask: The dev guide says to renew the Sent Items and Inbox subscriptions well before they expire, and to run a delta query on both folders to catch up on anything a missed or dropped webhook lost. If renewal itself fails (the token has gone to needs_reauth, say), what should happen to emails sent in that gap?
options: [queue the gap: once the connection is reconnected, run a delta query covering the whole gap before resuming live webhooks, so every "Emailed" and reply line eventually lands, just late (recommended); accept the gap: anything sent while the subscription was down is never logged, and reconnecting only resumes live events from that point on]
recommended: queue the gap: once the connection is reconnected, run a delta query covering the whole gap before resuming live webhooks, so every "Emailed" and reply line eventually lands, just late
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call, pm:answers.md "leave it for devs". Not the recommended option. See dec.2026-11-01.subscription-renewal-gap-is-the-developers-call: whoever writes the renewal job and the delta-query catch-up records what it actually does, once there is code to read
```

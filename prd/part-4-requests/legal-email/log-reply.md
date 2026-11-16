---
id: legal-email.log-reply
kind: action
thing: legal-email
verb: domain
title: Log a counterparty's reply on the request's thread
feature: feat.intake-documents.scope.send-by-outlook
who_may: [actor.outlook-connector]
started_from: [actor.outlook-connector]
started_by: []
touches: [legal-email.l.request]
writes_fields: [legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.email]
edits_kinds: []
reads: [legal-email]
status: draft
old_ids: []
---

# Log a counterparty's reply on the request's thread

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-email-log-reply.md](../../answers/legal-email-log-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A Microsoft Graph webhook on the sender's Inbox tells Clavia a
new message arrived; the run matches its `conversationId` against a known `legal-email` row,
writes one activity line reading "<Name> replied" with an Outlook badge and the reply's own text,
and, when the reply carries a `.docx` attachment, offers "Add as new version" on the request. A
reply whose conversation matches nothing known is not this action's concern: nothing in the spec
asks Clavia to log mail it never sent.

## 2. Rules

#### legal-email.log-reply.r.matches-by-conversation-id · A reply is logged only when its conversation matches a known email
**When** the Inbox webhook reports a new message, **the system shall** log it against the request only if its `conversationId` matches a `legal-email` row this request already has, **shall** write one activity line naming who replied and showing the reply's own text, and **shall** do nothing for a message whose conversation matches no row.

```rule
id: legal-email.log-reply.r.matches-by-conversation-id
ears: event
uses: [legal-email.f.conversation-id]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.log-reply.x.a-reply-is-logged]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "Inbox: match conversationId to a known email → log"
```

```example
id: legal-email.log-reply.x.a-reply-is-logged
rules: [legal-email.log-reply.r.matches-by-conversation-id]
case: outside
states: []
given:
  - a legal-email row for RQ-1050 is sent, with conversationId conv_919
when: Omar Haddad replies on that same thread, with no attachment
then:
  - the inbox webhook fires and matches conv_919 to the known row
  - an activity line reads "Omar Haddad replied" with an Outlook badge, showing his reply's own words
  - hovering the line shows the time it arrived
  - read back: reopening RQ-1052's Activity tab shows the reply line, within the 2-minute window the acceptance criteria name
proof: none
```

#### legal-email.log-reply.r.a-docx-reply-offers-a-new-version · A reply carrying a .docx offers to add it as a new version, asking which document when more than one was attached
**When** a logged reply carries a `.docx` attachment, **the system shall** offer "Add as new version" on the request, naming the document the original email attached when it attached only one, and **shall** ask the person which of the attached documents the reply is a new version of when it attached more than one, rather than guessing.

```rule
id: legal-email.log-reply.r.a-docx-reply-offers-a-new-version
ears: event
uses: [legal-email.f.attachments]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.log-reply.x.a-docx-reply-offers-a-new-version, legal-email.log-reply.x.a-docx-reply-asks-which-document]
proofs: []
sources:
  - pm:request-2026-11-01-email-with-outlook.md "If the reply carries a .docx, offer"
  - pm:answers.md "ask the person which of the attached documents the reply's file is a new version of, rather than guessing"
```

```example
id: legal-email.log-reply.x.a-docx-reply-offers-a-new-version
rules: [legal-email.log-reply.r.a-docx-reply-offers-a-new-version]
case: outside
states: []
given:
  - a legal-email row for RQ-1050 is sent, attaching only Mutual NDA v3
when: Omar replies with "GS-Lumen MNDA - GS comments.docx" attached
then:
  - the reply is logged with its Outlook badge
  - a control reads "Add as new version", naming the Mutual NDA
  - nothing is added as a new version until a person on the request presses it
  - read back: reopening RQ-1050's Activity tab shows the reply line with its "Add as new version" control still offered
proof: none
```

```example
id: legal-email.log-reply.x.a-docx-reply-asks-which-document
rules: [legal-email.log-reply.r.a-docx-reply-offers-a-new-version]
case: outside
states: []
given:
  - a legal-email row for RQ-1050 is sent, attaching Mutual NDA v3 and Schedule 1 v2
when: Omar replies with one .docx attached
then:
  - the reply is logged with its Outlook badge
  - a control asks which of Mutual NDA or Schedule 1 the reply's file is a new version of, rather than guessing
  - nothing is added as a new version until the person answers and presses the control
  - read back: reopening RQ-1050's Activity tab shows the reply line with the same ask still offered
proof: none
```

#### legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op · A redelivered inbox notification for an already-logged reply writes nothing a second time

**If** the Inbox webhook redelivers a notification for a message whose own id has already been logged as a reply, **the system shall** treat the delivery as a no-op and **shall not** write a second reply line.

```rule
id: legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op
ears: unwanted
uses: [legal-email.f.conversation-id]
cases: [same-time]
states: []
status: decided
decision: dec.2026-11-01.email-with-outlook-is-the-spec
questions: []
examples: [legal-email.log-reply.x.a-redelivered-webhook-is-a-no-op]
proofs: []
sources:
  - pm:answers.md "yes — keep the inbox message's own id on the activity line, and refuse to log it a second time"
```

```example
id: legal-email.log-reply.x.a-redelivered-webhook-is-a-no-op
rules: [legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op]
case: same-time
states: []
given:
  - Omar's reply on RQ-1050's thread is already logged, keyed on its own inbox message id
when: Graph redelivers the same inbox notification for that message
then:
  - no second "Omar Haddad replied" line is written
  - read back: RQ-1050's Activity tab still shows exactly one reply line for that message
proof: none
```

## 3. Examples
<!-- examples are declared inline with each rule above -->

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-email.log-reply~legal-email.l.request | legal-email.l.request | keep | the request's own row is never written; only its thread gains the reply line | legal-email.log-reply.r.matches-by-conversation-id | decided | see legal-email.log-reply.r.matches-by-conversation-id |

## 5. People part way through
None: this action reaches no part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-email.log-reply.k.same-time | same-time | legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op |
| legal-email.log-reply.k.copy | copy | n/a: nothing here is copied |
| legal-email.log-reply.k.outside | outside | legal-email.log-reply.r.matches-by-conversation-id |
| legal-email.log-reply.k.who-may | who-may | n/a: this run is started by the Outlook connector, never by a person, and carries no caller to test |
| legal-email.log-reply.k.time | time | q.legal-email-sent-detection-latency |
| legal-email.log-reply.k.part-done | part-done | q.legal-email-subscription-renewal-and-catch-up |
| legal-email.log-reply.k.call-fails | call-fails | q.legal-email-subscription-renewal-and-catch-up |

## 7. Screen text that must match
None: this action is started by an outside connector and reaches no screen control of its own; what it writes is read by the request's Activity tab, whose own controls belong to legal-activity.

## 8. Open questions

```question
id: q.legal-email-reply-dedupe
blocks: [legal-email.log-reply.k.same-time]
ask: A Graph webhook can redeliver the same notification more than once. Should logging a reply check that the same inbox message id has not already been logged, so a redelivered webhook never writes the same reply line twice?
options: [yes: keep the inbox message's own id on the activity line, and refuse to log it a second time (recommended); no: accept the small risk of a duplicate line, since Graph redeliveries are rare and a duplicate reply line is only cosmetic]
recommended: yes: keep the inbox message's own id on the activity line, and refuse to log it a second time
default_if_no_answer: yes: keep the inbox message's own id on the activity line, and refuse to log it a second time
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, keep the inbox message's own id on the activity line, and refuse to log it a second time, pm:answers.md "yes — keep the inbox message's own id on the activity line, and refuse to log it a second time". The recommended option. Carried by legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op
```

```question
id: q.legal-email-reply-docx-which-document-if-several-were-sent
blocks: [legal-email.log-reply.r.a-docx-reply-offers-a-new-version]
ask: When the original email attached more than one document and the reply carries one .docx, which document does "Add as new version" offer it against?
options: [ask the person which of the attached documents the reply's file is a new version of, rather than guessing (recommended); match the reply's file name against the attached documents' own names and offer the closest match, asking only when none is close; always offer it against the first attached document]
recommended: ask the person which of the attached documents the reply's file is a new version of, rather than guessing
default_if_no_answer: ask the person which of the attached documents the reply's file is a new version of, rather than guessing
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: ask the person which of the attached documents the reply's file is a new version of, rather than guessing, pm:answers.md "ask the person which of the attached documents the reply's file is a new version of, rather than guessing". The recommended option. Carried by legal-email.log-reply.r.a-docx-reply-offers-a-new-version
```

```question
id: q.legal-email-reply-read-through-the-senders-connection
blocks: [legal-email.log-reply.r.matches-by-conversation-id]
ask: Since 2026-11-16 a draft is made in the sender's own mailbox (dec.2026-11-16.connector-levels). Adding a counterparty's reply as a new version (`Legal Email | Reply To Version`) then reads that reply through the sender's own Outlook connection, for any Legal user who presses it, not only the sender. Is that allowed, or may only the sender add their own reply?
options: [only the person who drafted the email may add its reply as a version; anyone who may act on the request may, through the sender's connection; anyone may, but the reply is read through the organization's connection]
recommended: only the person who drafted the email may add its reply as a version
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: open
```

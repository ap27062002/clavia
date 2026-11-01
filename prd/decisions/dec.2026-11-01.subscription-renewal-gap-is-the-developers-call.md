---
id: dec.2026-11-01.subscription-renewal-gap-is-the-developers-call
kind: decision
title: What happens to emails sent during a failed subscription renewal is the developers' call
status: agreed
---

# What happens to emails sent during a failed subscription renewal is the developers' call

## 1. Question
The dev guide says to renew the Sent Items and Inbox subscriptions well before they expire, and to
run a delta query on both folders to catch up on anything a missed or dropped webhook lost. If
renewal itself fails (the connection goes to `needs_reauth`), what should happen to emails sent or
replied to in that gap, once the connection is reconnected?

## 2. Choice

```decision
id: dec.2026-11-01.subscription-renewal-gap-is-the-developers-call
question: What happens to emails sent or replied to during a failed subscription-renewal gap?
options: [queue the gap: once the connection is reconnected, run a delta query covering the whole gap before resuming live webhooks, so every "Emailed" and reply line eventually lands, just late (recommended); accept the gap: anything sent while the subscription was down is never logged, and reconnecting only resumes live events from that point on; leave it for devs]
chosen: leave it for devs
reason: pm:answers.md:155 "leave it for devs"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-email-subscription-renewal-and-catch-up]
changes: [q.legal-email-subscription-renewal-and-catch-up, legal-email.mark-sent.k.part-done, legal-email.mark-sent.k.call-fails, legal-email.log-reply.k.part-done, legal-email.log-reply.k.call-fails]
may_change_if: a real renewal failure in production shows the gap mattering enough to need a firm answer
```

## 3. Why

**Not the recommended option, and deliberately left open.** The same way
[legal-document.open-in-editor](../part-4-requests/legal-document/open-in-editor.md)'s folder-made-then-file-fails
question was left to whoever writes the real two-step write to record from its own behaviour, this
book asserts neither "queue the gap" nor "accept the gap" as a rule: the developer who builds the
renewal job and the delta-query catch-up records what it actually does once there is code to read.
`legal-email.mark-sent.k.part-done` and `legal-email.mark-sent.k.call-fails` keep naming this
question rather than a rule.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).

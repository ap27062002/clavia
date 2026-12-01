---
id: dec.2026-12-01.email-takes-four-slack-behaviours
kind: decision
title: Email takes four Slack behaviours: anyone on the mail gets the status, a move back to the queue is emailed with its reason, an unclear reply to the confirm is asked again, and a copied person who replies gets a note to them only
status: agreed
---

# Email takes four Slack behaviours: anyone on the mail gets the status, a move back to the queue is emailed with its reason, an unclear reply to the confirm is asked again, and a copied person who replies gets a note to them only

## 1. Question
Which Slack behaviours does email (Outlook and Gmail) take too?

## 2. Choice

```decision
id: dec.2026-12-01.email-takes-four-slack-behaviours
question: Which Slack behaviours does email (Outlook and Gmail) take too?
options: [anyone on the mail who asks gets the status email | a move back to New or Intake is emailed, with a reason given with any move on the same line | a reply to the confirm that is neither yes nor no is taken in when it changes the details and asked again, nothing raised until a yes | a copied person who replies-all gets a short note to them only that it was passed on to legal and the requester is still the main contact]
chosen: anyone on the mail who asks gets the status email; a move back to New or Intake is emailed, with a reason given with any move on the same line; a reply to the confirm that is neither yes nor no is taken in when it changes the details and asked again, nothing raised until a yes; a copied person who replies-all gets a short note to them only that it was passed on to legal and the requester is still the main contact
reason: pm:request-2026-12-01-plain-email-format.md "Anyone gets status, Move-back with reason, Unclear yes asked again"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: []
changes: [legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered, legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason, legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no, legal-activity.take-channel-reply.r.a-copied-person-gets-a-note-to-them-only]
may_change_if: the PM wants email to differ from Slack here
```

## 3. Why
Nishtha Sharma picked three of the four on a card on 2026-12-01 (pm:request-2026-12-01-plain-email-format.md "Anyone gets status, Move-back with reason, Unclear yes asked again"),
leaving out copied people added. Asked again the same day, she took its note part
(pm:request-2026-12-01-plain-email-format.md "Yes, a note to them only"): a copied person who replies-all still lands on Activity under
their own name (legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name),
their file is still asked about first, and now Clavia also sends them a short plain email, to them
only, that their reply went to legal and the requester is still the main contact, the email form of
Slack's private note (legal-activity.take-channel-reply.r.someone-else-is-always-added). They are
still not added to the deal team or to anything else. The emails are plain ones Clavia writes
(dec.2026-12-01.emails-are-plain-and-written-freely).

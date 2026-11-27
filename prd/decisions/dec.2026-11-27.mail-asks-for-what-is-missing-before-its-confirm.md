---
id: dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm
kind: decision
title: A mail ask is asked for what a contract request is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks
status: agreed
---

# A mail ask is asked for what a contract request is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks

## 1. Question
A mail ask for an agreement that leaves out what a contract request needs is raised today on the sender's confirm, and the "request created" email asks for what is missing (Aashima Chopra, 2026-11-24). Does mail now ask before the confirm too?

## 2. Choice

```decision
id: dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm
question: A mail ask for an agreement that leaves out what a contract request needs is raised today on the sender's confirm, and the "request created" email asks for what is missing (Aashima Chopra, 2026-11-24). Does mail now ask before the confirm too?
options: [no: mail keeps its way, raised on the confirm and asked after in the request-created email | yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks]
chosen: yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks
reason: pm:answers.md "yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-27
answers: [q.legal-request-channel-missing-details-in-mail]
changes: [legal-request.ask-for-missing-details.r.mail-asks-too, legal-request.reply-to-mail-ask.r.what-each-reply-says, legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm, legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing, legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing, feat.intake-channels.scope.mail-what-a-request-holds, feat.intake-channels.scope.ask-for-what-is-missing, feat.intake-channels.step.answer-legal-by-mail, feat.intake-channels.step.give-what-is-missing, feat.intake-channels.work.ask-for-what-is-missing]
may_change_if: the PM wants mail to raise first and ask after again
```

## 3. Why
Nishtha Sharma picked the second option, not the recommended one, on a card on 2026-11-27. Mail now gets the same ask before its reading as Slack and Teams (legal-request.ask-for-missing-details.r.mail-asks-too).

It changes what Aashima Chopra's request of 2026-11-24 gave, which the book held as decided rules and not as a decision page: a contract mail with something missing was still raised, the "request created" email asked for what was missing (pm:request-2026-11-24-intake-by-email.md "the request is still raised."), and the requester's reply filled it in. Those two rules are removed (legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing, legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing), and the rule that raised it anyway now asks first (legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm). A mail with no file is still raised, since a file is not on her list; a file sent later in the thread is asked about as dec.2026-11-24.clavia-asks-before-adding-a-mail-file says. A mail that says nothing at all still gets the ask for details (legal-request.ask-for-mail-details), and how long that ask waits is still q.legal-request-mail-how-long-the-ask-for-details-waits. Whether a mail ask on our template gets a first draft is q.legal-request-channel-missing-details-our-template-by-mail.

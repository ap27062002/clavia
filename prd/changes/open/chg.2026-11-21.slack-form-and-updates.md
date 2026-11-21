---
id: chg.2026-11-21.slack-form-and-updates
kind: change
title: On top of the Slack flow - two ways in, a Slack request form, what the confirm shows, the request-created message, updates to the thread, and questions both ways
status: open
---

# On top of the Slack flow - two ways in, a Slack request form, what the confirm shows, the request-created message, updates to the thread, and questions both ways

## 1. Why
Nishtha Sharma, a PM for Intake part 2, asked on 2026-11-21 for seven things on top of the Slack
flow of feat.intake-channels (pm:request-2026-11-21-slack-form-and-updates.md). What her words
plainly say and changes no ruling of Apoorva Ankit's is `decided`. Where her words change one of
Apoorva's rulings, the rule is `unknown` and waits on a one-way question Nishtha answers on a card,
with her words as the recommended option: q.legal-request-channel-the-form-raises-without-a-reading,
q.legal-request-channel-a-form-with-no-due-date, q.legal-activity-channel-every-requester-view-update-goes-out,
q.legal-activity-channel-a-shared-file-posted-into-a-channel, q.legal-activity-channel-a-note-naming-the-asker-goes-out,
q.legal-activity-channel-a-file-becomes-the-next-version and q.legal-intake-settings-the-slack-grant-for-the-form-and-files.
Message [Requester] is not new: it is screen.request-page.more-message, built by LB-177, so no
control is added. The same change fixes four stale places: a tag of legal's group counted as a
doorway on legal-request.notice-channel-ask and legal-intake-settings.connect-slack after the PM
narrowed it to a tag of Clavia on 2026-11-20; legal-request.answer-channel-ask said nothing of an
answer is kept; and the whose-name rule of legal-activity.send-reply-to-channel waited on a question
the PM answered on LB-953.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.offer-two-ways-to-ask | added | part-4-requests/legal-request/offer-two-ways-to-ask.md | two options when an ask to create a request has no subject; not built yet |
| legal-request.open-slack-form | added | part-4-requests/legal-request/open-slack-form.md | the Slack request form, its two kinds and their fields; not built yet |
| legal-request.submit-slack-form | added | part-4-requests/legal-request/submit-slack-form.md | submitting the form raises the request; files, template, due date; not built yet |
| legal-request.post-request-created-message | added | part-4-requests/legal-request/post-request-created-message.md | the one standard request-created message; not built yet |
| legal-activity.post-update-to-channel | added | part-4-requests/legal-activity/post-update-to-channel.md | every requester-view update to the thread, waiting on its one-way questions; not built yet |
| legal-request.answer-update-ask | added | part-4-requests/legal-request/answer-update-ask.md | an ask for an update is answered with who has it and its status, adding nothing; not built yet |
| legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details, legal-request.raise-from-channel.r.a-no-raises-nothing, legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm | added | part-4-requests/legal-request/raise-from-channel.md | what the confirm shows, a decline, and a question Clavia cannot answer |
| legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request, legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version | added | part-4-requests/legal-activity/take-channel-reply.md | the confirm in the thread, a file in a reply, and a file as the next version |
| legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out, legal-activity.send-reply-to-channel.r.legal-may-ask-at-any-stage, legal-activity.send-reply-to-channel.r.its-files-go-with-it | added | part-4-requests/legal-activity/send-reply-to-channel.md | the two ways legal asks, at any stage, with attachments |
| legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm | added | part-4-requests/legal-request/save-channel-thread.md | a form's request is joined to the person's direct message with Clavia |
| legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant | added | part-9-settings/legal-intake-settings/connect-slack.md | the wider Slack grant the form and files need |
| feat.intake-channels.scope.an-ask-with-no-subject-gets-two-ways, feat.intake-channels.scope.the-slack-form, feat.intake-channels.scope.the-confirm-shows-what-will-be-raised, feat.intake-channels.scope.the-request-created-message, feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread, feat.intake-channels.scope.legal-asks-the-requester-in-the-thread, feat.intake-channels.scope.the-requester-answers-in-the-thread, feat.intake-channels.scope.an-ask-for-an-update | added | part-4-requests/feature-intake-channels.md | eight scope rows; the updates row is out until its question is answered |
| feat.intake-channels.step.fill-the-slack-form, feat.intake-channels.step.message-the-requester, feat.intake-channels.step.mention-the-requester-in-a-comment | added | part-4-requests/feature-intake-channels.md | three steps |
| feat.intake-channels.work.two-ways-in, feat.intake-channels.work.open-the-form, feat.intake-channels.work.request-created, feat.intake-channels.work.updates-out, feat.intake-channels.work.answer-an-update-ask | added | part-4-requests/feature-intake-channels.md | five pieces of work |
| journey.priya-asks-for-a-request-and-uses-the-slack-form, journey.priya-and-sam-talk-through-the-dm | added | journeys.md | the form and the confirm; both ways through the direct message |
| legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway, legal-request.notice-channel-ask.r.slack-has-three-doorways, legal-request.notice-channel-ask.r.what-counts-as-naming-legal, legal-request.notice-channel-ask.x.the-word-legal-is-not-a-tag | changed | part-4-requests/legal-request/notice-channel-ask.md | only a tag of Clavia is a doorway, as the PM narrowed it on 2026-11-20 |
| legal-intake-settings.connect-slack.r.what-the-app-may-read | changed | part-9-settings/legal-intake-settings/connect-slack.md | no longer asks for messages that tag legal's group |
| legal-request.answer-channel-ask | changed | part-4-requests/legal-request/answer-channel-ask.md | section 1 says the ask and answer are kept on the backend, as its rule says |
| legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under, q.legal-request-channel-whose-name-a-reply-goes-out-under | changed | part-4-requests/legal-activity/send-reply-to-channel.md | decided from the PM's LB-953 answer: as Clavia, with the sender's name in the text |
| q.legal-request-channel-a-file-in-the-thread, q.legal-request-channel-what-the-raised-request-holds | changed | part-4-requests | each holds a `seen:` line with Nishtha Sharma's words, for her card |
| legal-request.save-channel-thread, legal-intake-settings.let-a-channel-caller-create | changed | part-4-requests, part-9-settings | started_by names legal-request.submit-slack-form |
| feat.intake-channels.step.mention-legal-where-you-already-are | changed | part-4-requests/feature-intake-channels.md | tag the app, not name legal |
| actor.channel | changed | part-0-front/actors.md | names the new channel actions it starts |

## 3. New and changed rows in full

```change
id: chg.2026-11-21.slack-form-and-updates
why: Nishtha Sharma, a PM for Intake part 2, asked for seven things on top of the Slack flow, five of which meet a ruling of Apoorva Ankit's
decisions: []
added: [legal-request.offer-two-ways-to-ask, legal-request.open-slack-form, legal-request.submit-slack-form, legal-request.post-request-created-message, legal-activity.post-update-to-channel, legal-request.answer-update-ask, legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details, legal-request.raise-from-channel.r.a-no-raises-nothing, legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm, legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request, legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version, legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out, legal-activity.send-reply-to-channel.r.legal-may-ask-at-any-stage, legal-activity.send-reply-to-channel.r.its-files-go-with-it, legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm, legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant, feat.intake-channels.scope.an-ask-with-no-subject-gets-two-ways, feat.intake-channels.scope.the-slack-form, feat.intake-channels.scope.the-confirm-shows-what-will-be-raised, feat.intake-channels.scope.the-request-created-message, feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread, feat.intake-channels.scope.legal-asks-the-requester-in-the-thread, feat.intake-channels.scope.the-requester-answers-in-the-thread, feat.intake-channels.scope.an-ask-for-an-update, feat.intake-channels.step.fill-the-slack-form, feat.intake-channels.step.message-the-requester, feat.intake-channels.step.mention-the-requester-in-a-comment, feat.intake-channels.work.two-ways-in, feat.intake-channels.work.open-the-form, feat.intake-channels.work.request-created, feat.intake-channels.work.updates-out, feat.intake-channels.work.answer-an-update-ask]
changed: [legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway, legal-request.notice-channel-ask.r.slack-has-three-doorways, legal-request.notice-channel-ask.r.what-counts-as-naming-legal, legal-intake-settings.connect-slack.r.what-the-app-may-read, legal-request.answer-channel-ask, legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under, q.legal-request-channel-whose-name-a-reply-goes-out-under, q.legal-request-channel-a-file-in-the-thread, q.legal-request-channel-what-the-raised-request-holds, legal-request.save-channel-thread, legal-intake-settings.let-a-channel-caller-create, feat.intake-channels.step.mention-legal-where-you-already-are, actor.channel]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until Nishtha Sharma
answers its one-way questions on cards.

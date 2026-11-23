---
id: chg.2026-11-23.tag-requester-across-sources
kind: change
title: Tagging the requester, and other people, sends one message out through the request's source; and what Clavia shares in Slack
status: open
---

# Tagging the requester, and other people, sends one message out through the request's source; and what Clavia shares in Slack

## 1. Why
Nishtha Sharma, a PM for Intake part 2, asked for two things on 2026-11-23, both on
feat.intake-channels. First: an @Requester tag on every request, which works with no account, and a
tag of the requester that sends one message out through the request's source, with other people
tagged in it (pm:request-2026-11-23-tag-requester-across-sources.md). Second: what Clavia may share
in Slack (pm:request-2026-11-23-what-clavia-shares-in-slack.md), revised by her the same day to
intake requests only; the revised words are the request, and a general question is answered as
before with nothing checked, so Apoorva Ankit's feat.intake-channels.scope.no-check-on-who-hears-an-answer
and feat.intake-channels.scope.what-an-answer-rests-on stand unchanged.

What her words plainly say, and changes no earlier ruling, is `decided`. Where her words change an
earlier ruling, a new `unknown` rule carries her words and waits on a one-way question she answers on
a card; the earlier rule stands until then. The one-way questions that change an earlier ruling are
q.legal-activity-channel-a-deal-team-members-tag-goes-out (only legal sends a line out:
dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread and this send's `who_may`),
q.legal-activity-channel-a-request-with-no-outside-thread (feat.intake-channels.scope.the-other-three),
q.legal-activity-channel-a-shared-file-in-a-direct-message-now (dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message),
q.legal-activity-channel-is-a-tagged-message-held-to-what-clavia-shares (her two requests against each other), and
q.legal-activity-channel-a-comment-carries-no-document (her own 2026-11-21 legal-activity.send-reply-to-channel.r.its-files-go-with-it,
taken back the same day: a comment carries no document).
The room shown before a reply goes (legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room)
is unchanged: her words do not touch it. The prototype has no @Requester; its Activity box's Mention
someone button is the one control the new picker entry sits in.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source, legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message, legal-activity.send-reply-to-channel.r.a-tagged-person-is-matched-by-login-email, legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name | added | part-4-requests/legal-activity/send-reply-to-channel.md | decided: one message through the source, others tagged in it, matched by login email, a plain name when not found |
| legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to, legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel, legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester, legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread, legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept, legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares, legal-activity.send-reply-to-channel.r.a-comment-carries-no-document | added | part-4-requests/legal-activity/send-reply-to-channel.md | unknown, each with its question |
| legal-activity.send-reply-to-channel.k.tagged-not-found, legal-activity.send-reply-to-channel.k.no-outside-thread, legal-activity.send-reply-to-channel.k.not-legal | added | part-4-requests/legal-activity/send-reply-to-channel.md | three case rows |
| legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag, legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored | added | part-4-requests/legal-activity/legal-intake-add-note.md | @Requester in the picker (decided); how it is stored (unknown) |
| screen.request-page.say-tag-requester | added | screens/part-4-requests.md | the @Requester entry of the Activity box's tag list; not built |
| legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request, legal-request.answer-update-ask.r.a-confidential-ask-is-pointed-to-clavia | added | part-4-requests/legal-request/answer-update-ask.md | decided: about a request, only the requester view; more gets a message to view it in Clavia |
| legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says, legal-request.answer-update-ask.r.a-request-ask-is-told-from-a-general-one, legal-request.answer-update-ask.r.the-same-in-teams-and-mail | added | part-4-requests/legal-request/answer-update-ask.md | unknown: the words and link, a request ask against a general one, Teams and mail |
| legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either | added | part-4-requests/legal-activity/post-update-to-channel.md | unknown: a file in a direct message |
| legal-request.post-request-created-message.r.holds-only-what-everyone-may-see | added | part-4-requests/legal-request/post-request-created-message.md | unknown: whether its title and type fit the sharing rule |
| feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source, feat.intake-channels.scope.others-tagged-go-in-the-one-message, feat.intake-channels.scope.what-clavia-shares-in-slack | added | part-4-requests/feature-intake-channels.md | three scope rows |
| feat.intake-channels.step.tag-the-requester | added | part-4-requests/feature-intake-channels.md | one step |
| legal-activity.send-reply-to-channel.r.a-note-never-goes-out | changed | part-4-requests/legal-activity/send-reply-to-channel.md | also quotes the 2026-11-23 words; a note that tags only others stays in |
| legal-activity.legal-intake-add-note | changed | part-4-requests/legal-activity/legal-intake-add-note.md | started_from names screen.request-page.say-tag-requester |
| legal-request.answer-channel-ask.r.no-check-on-who-hears | changed | part-4-requests/legal-request/answer-channel-ask.md | also quotes her revised words that a general question is answered with nothing checked |
| legal-request.reply-to-mail-ask, legal-request.read-channel-ask | changed | part-4-requests/legal-request | a paragraph naming the new rules and questions; no rule changed |
| journeys.md | changed | journeys.md | new journey journey.sam-tags-omar-and-lee-across-sources: the tag through Teams, a comment that stays in, and legal's notes kept in the app |

## 3. New and changed rows in full

```change
id: chg.2026-11-23.tag-requester-across-sources
why: Nishtha Sharma, a PM for Intake part 2, asked that a tag of the requester go out through the request's source with others tagged in it, and set what Clavia may share in Slack
decisions: [dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment, dec.2026-11-23.a-shared-document-posts-no-update, dec.2026-11-23.legals-tagged-message-goes-as-written, dec.2026-11-23.a-tagged-mail-reply-goes-to-everyone-on-the-mail, dec.2026-11-23.a-tagged-person-outside-the-channel-is-tagged-anyway, dec.2026-11-23.the-view-in-clavia-message-links-every-asker, dec.2026-11-23.internal-notes-and-documents-never-reach-the-asker, dec.2026-11-23.the-sharing-rule-covers-every-channel-and-mailbox, dec.2026-11-23.the-request-created-message-fits-the-sharing-rule, dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out, dec.2026-11-23.a-tag-on-an-app-request-shows-on-the-request, dec.2026-11-23.a-comment-carries-no-document]
added: [legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source, legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message, legal-activity.send-reply-to-channel.r.a-tagged-person-is-matched-by-login-email, legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name, legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to, legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel, legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester, legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread, legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept, legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares, legal-activity.send-reply-to-channel.r.a-comment-carries-no-document, legal-activity.send-reply-to-channel.k.tagged-not-found, legal-activity.send-reply-to-channel.k.no-outside-thread, legal-activity.send-reply-to-channel.k.not-legal, legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag, legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored, screen.request-page.say-tag-requester, legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request, legal-request.answer-update-ask.r.a-confidential-ask-is-pointed-to-clavia, legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says, legal-request.answer-update-ask.r.a-request-ask-is-told-from-a-general-one, legal-request.answer-update-ask.r.the-same-in-teams-and-mail, legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either, legal-request.post-request-created-message.r.holds-only-what-everyone-may-see, feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source, feat.intake-channels.scope.others-tagged-go-in-the-one-message, feat.intake-channels.scope.what-clavia-shares-in-slack, feat.intake-channels.step.tag-the-requester, legal-activity.send-reply-to-channel.r.where-a-deal-team-member-tags-the-requester]
changed: [legal-activity.send-reply-to-channel.r.a-note-never-goes-out, legal-activity.legal-intake-add-note, legal-request.answer-channel-ask.r.no-check-on-who-hears, legal-request.reply-to-mail-ask, legal-request.read-channel-ask, legal-activity.send-reply-to-channel, legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out, legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room, legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted, feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread, feat.intake-requester-view.scope.shared-documents, screen.request-page.say-box, screen.request-page.more-message, legal-activity.send-reply-to-channel.r.its-files-go-with-it, legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file]
removed: []
```

The rows are written in the book as section 2 gives them. Nishtha Sharma answered the twelve
questions on cards on 2026-11-23; the eleven one-way answers are the decisions above, and
dec.2026-11-23.a-shared-document-posts-no-update replaces dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message.
Her answers set legal-activity.send-reply-to-channel.r.its-files-go-with-it and
legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file to `status: removed`, and widened who may send
a tag of the requester out to the deal team (who_may on legal-activity.send-reply-to-channel and
legal-activity.legal-intake-add-note). One question was new: where a deal-team member who is not legal
writes that tag, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester. Her answer the
same day took the widening back: such a member cannot write a comment in the app, so who_may on both
pages is legal again and only legal's tag of the requester goes out (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment,
which replaces dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out).

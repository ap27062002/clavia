---
id: chg.2026-11-28.slack-message-formats
kind: change
title: Clavia's Slack messages take the box-or-plain format, her list of changes, and four card answers
status: open
---

# Clavia's Slack messages take the box-or-plain format, her list of changes, and four card answers

## 1. Why
On 2026-11-28 Nishtha Sharma, a PM for Intake part 2, named a Slack doc, "Clavia in Slack: which
replies go in a box" (rev 21), copied as prototype/slack-v3/message-formats.md
(pm:request-2026-11-28-slack-message-formats.md "we are following the attached protoype"). The same
day she said the doc is for format only, not for each message's words
(pm:request-2026-11-28-slack-message-formats.md "dont take each emssage word for word"), and gave her
own list of changes, whose wording replaces the book's (pm:request-2026-11-28-slack-message-formats.md "13. Four cases:").

- **Format** (doc and list items 11 to 13): legal-request.read-channel-ask.r.which-replies-go-in-a-box.
  A box only for buttons, details, a table, a header or an input; a short title of 2 to 4 words;
  no greeting; details one per line; status changes one plain line with no bold; four forms for
  where a request stands, as format only. Each boxed message's page says it is boxed.
- **Her list:** Raise request turns the card into the raised line at once (item 1); the form's
  loading step (item 2); the requester shown by name (item 3); no foot line on the request-created
  card (item 5); single plain status lines, and a move back to New or Intake posted with any reason
  (item 6, dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason); the line for a
  non-Word file (item 7); new confirmation words (item 8); a Slack reply labelled with the writer's
  name (item 9); nothing Clavia answers by itself goes on Activity (item 10,
  dec.2026-11-28.nothing-clavia-answers-goes-on-activity).
- **Card answers that change earlier rulings:** legal's file goes with its message again, on every
  source (dec.2026-11-28.legals-message-carries-its-file, replacing dec.2026-11-23.a-comment-carries-no-document;
  dec.2026-11-28.legals-file-goes-on-every-source, replacing dec.2026-11-24.a-comment-carries-no-document-in-mail-too);
  somebody other than the requester who writes in the thread is always added, with a note only they
  see (dec.2026-11-28.someone-else-in-the-thread-is-always-added, replacing the three 2026-11-21
  deal-team pop-up decisions), and Teams does the same (dec.2026-11-28.teams-adds-someone-else-as-slack-does).
- **Kept on her cards:** an edit changes nothing; a file in a reply is asked about first; the digest
  comes at each person's own time; approvals and obligation reminders stay later.
- **Not taken:** every message's wording from the doc, and the behaviours that came only from its
  messages (a pinned Need legal? post, a not-listening note, hello and welcome replies, an answer
  marked closed on thanks, a list of a person's requests outside a thread).

Two questions this change opened were answered by her on cards the same day: legal's file stays
on its Activity line, shown on the requester view and not a document
(dec.2026-11-28.legals-file-stays-on-its-activity-line), and anybody who asks in the thread gets the
status line (dec.2026-11-28.anybody-in-the-thread-gets-the-status-line). Still open:
q.legal-activity-teams-where-someone-elses-note-goes (two-way, engineering). Nothing here is built.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-channels.scope.slack-message-formats | added | part-4-requests/feature-intake-channels.md | the format, in |
| feat.intake-channels.scope.slack-approvals-and-obligation-reminders | added | part-4-requests/feature-intake-channels.md | approvals and obligation reminders, out |
| legal-request.read-channel-ask.r.which-replies-go-in-a-box | added | part-4-requests/legal-request/read-channel-ask.md | the box-or-plain format |
| legal-request.raise-from-channel.r.the-card-shows-what-was-done | added | part-4-requests/legal-request/raise-from-channel.md | item 1 |
| legal-request.open-slack-form.r.a-loading-step-first | added | part-4-requests/legal-request/open-slack-form.md | item 2 |
| legal-request.match-channel-sender.r.the-requester-is-shown-by-name | added | part-4-requests/legal-request/match-channel-sender.md | item 3 |
| legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason | added | part-4-requests/legal-activity/post-update-to-channel.md | item 6, new |
| legal-activity.take-channel-reply.r.the-line-is-labelled-with-their-name | added | part-4-requests/legal-activity/take-channel-reply.md | item 9 |
| legal-activity.take-channel-reply.r.someone-else-is-always-added | added | part-4-requests/legal-activity/take-channel-reply.md | card answer |
| legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too | added | part-4-requests/legal-activity/take-channel-reply.md | card answer |
| legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes | added | part-4-requests/legal-activity/take-channel-reply.md | open, two-way |
| legal-activity.send-reply-to-channel.r.what-happens-to-legals-file | added | part-4-requests/legal-activity/send-reply-to-channel.md | decided 2026-11-28 |
| legal-activity.send-reply-to-channel.r.its-files-go-with-it | changed | part-4-requests/legal-activity/send-reply-to-channel.md | live again, Slack and Teams |
| legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it | changed | part-4-requests/legal-activity/send-reply-to-channel.md | live again, mail |
| legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under | changed | part-4-requests/legal-activity/send-reply-to-channel.md | Slack heading Message from <name> |
| legal-activity.post-update-to-channel.r.one-line-and-one-sentence | changed | part-4-requests/legal-activity/post-update-to-channel.md | item 6 words |
| legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on | changed | part-4-requests/legal-activity/take-channel-reply.md | item 8 words |
| legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request | changed | part-4-requests/legal-activity/take-channel-reply.md | item 8 words |
| legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line | changed | part-4-requests/legal-activity/take-channel-reply.md | item 7 words |
| legal-request.answer-update-ask.r.adds-nothing | changed | part-4-requests/legal-request/answer-update-ask.md | item 10, widened |
| legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered | changed | part-4-requests/legal-request/answer-update-ask.md | decided 2026-11-28: anybody in the thread gets the line |
| legal-request.post-request-created-message.r.number-key-details-and-a-link | changed | part-4-requests/legal-request/post-request-created-message.md | item 5, no foot line; boxed |
| screen.request-page.say-box, screen.request-page.more-message | changed | screens/part-4-requests.md | Attach comes back |
| legal-activity.send-reply-to-channel.r.a-comment-carries-no-document | changed | part-4-requests/legal-activity/send-reply-to-channel.md | status removed: replaced |
| legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it, legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up, legal-activity.take-channel-reply.r.where-the-pop-up-shows, legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added | changed | part-4-requests/legal-activity/take-channel-reply.md | status removed: no pop-up |

Other pages say which of their Slack messages are boxed (offer-two-ways-to-ask, ask-for-missing-details,
answer-channel-ask, tell-the-assignee, send-daily-digest), and answer-an-edited-post says the doc's
edit line is not taken.

## 3. New and changed rows in full

```change
id: chg.2026-11-28.slack-message-formats
why: Nishtha Sharma named a Slack doc for format only, gave her own list of Slack changes in her words, and answered four cards that change earlier rulings
decisions: [dec.2026-11-28.legals-message-carries-its-file, dec.2026-11-28.legals-file-goes-on-every-source, dec.2026-11-28.someone-else-in-the-thread-is-always-added, dec.2026-11-28.teams-adds-someone-else-as-slack-does, dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason, dec.2026-11-28.nothing-clavia-answers-goes-on-activity, dec.2026-11-28.legals-file-stays-on-its-activity-line, dec.2026-11-28.anybody-in-the-thread-gets-the-status-line]
added: [feat.intake-channels.scope.slack-message-formats, feat.intake-channels.scope.slack-approvals-and-obligation-reminders, legal-request.read-channel-ask.r.which-replies-go-in-a-box, legal-request.raise-from-channel.r.the-card-shows-what-was-done, legal-request.open-slack-form.r.a-loading-step-first, legal-request.match-channel-sender.r.the-requester-is-shown-by-name, legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason, legal-activity.take-channel-reply.r.the-line-is-labelled-with-their-name, legal-activity.take-channel-reply.r.someone-else-is-always-added, legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too, legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes, legal-activity.send-reply-to-channel.r.what-happens-to-legals-file]
changed: [legal-activity.send-reply-to-channel.r.its-files-go-with-it, legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it, legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under, legal-activity.post-update-to-channel.r.one-line-and-one-sentence, legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request, legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line, legal-request.answer-update-ask.r.adds-nothing, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered, legal-request.post-request-created-message.r.number-key-details-and-a-link, screen.request-page.say-box, screen.request-page.more-message, legal-activity.send-reply-to-channel.r.a-comment-carries-no-document, legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it, legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up, legal-activity.take-channel-reply.r.where-the-pop-up-shows, legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until its last
question is answered.

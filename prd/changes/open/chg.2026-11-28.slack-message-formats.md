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
- **Her list:** no foot line on the request-created card (item 5); single plain status lines, and
  a move back to New or Intake posted with any reason (item 6,
  dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason); the line for a non-Word file
  (item 7); new confirmation words (item 8). Items 1, 2, 3, 9 and 10 (Raise request replacing the
  card at once, the form's loading step, the requester by name, the replied from Slack label, and
  nothing Clavia answers going on Activity) she took out again the same day
  (pm:request-2026-11-28-slack-message-formats.md "remove this from prd"); the book is as it was for them.
- **Card answers that change earlier rulings:** legal's file goes with its message again, on every
  source (dec.2026-11-28.legals-message-carries-its-file, replacing dec.2026-11-23.a-comment-carries-no-document;
  dec.2026-11-28.legals-file-goes-on-every-source, replacing dec.2026-11-24.a-comment-carries-no-document-in-mail-too);
  somebody other than the requester who writes in the thread is always added, with a note only they
  see (dec.2026-11-28.someone-else-in-the-thread-is-always-added, replacing the three 2026-11-21
  deal-team pop-up decisions), and Teams does the same (dec.2026-11-28.teams-adds-someone-else-as-slack-does).
- **Kept on her cards:** an edit changes nothing; a file in a reply is asked about first; the digest
  comes at each person's own time; approvals and obligation reminders stay later.
- **Four messages unboxed, and the confirm typed:** the ask for missing details, its follow-up, the
  confirm (for a request and for a question) and the two ways to ask are plain, with the form as a
  link in the sentence; the confirm is a typed yes or no
  (dec.2026-11-28.four-slack-messages-are-plain, dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no).
  A pinned Need legal? message in legal's own channel is added the same way
  (dec.2026-11-28.a-pinned-need-legal-message-in-legals-own-channel). Teams follows Slack for the
  ask for missing details only, as one rule holds both; the Teams two ways and confirm card keep
  their buttons. Mail is unchanged.
- **Human tone, Clavia's own words, examples only:** every plain chat message in Slack and Teams
  reads like a person, with no request number inside the request's own thread; each rule says what
  the message must get across, and every wording is an example
  (dec.2026-11-28.plain-chat-messages-read-like-a-person). Proofs and read-backs check meaning,
  facts, links and format, never exact words. Email keeps its templates; boxed cards keep their
  structure.
- **Not taken:** the behaviours that came only from the doc's messages (a not-listening note, hello
  and welcome replies, an answer marked closed on thanks, a list of a person's requests outside a
  thread).

Two questions this change opened were answered by her on cards the same day: legal's file stays
on its Activity line, shown on the requester view and not a document
(dec.2026-11-28.legals-file-stays-on-its-activity-line), and anybody who asks in the thread gets the
status line (dec.2026-11-28.anybody-in-the-thread-gets-the-status-line). Still open:
q.legal-activity-teams-where-someone-elses-note-goes (two-way, engineering) and
q.legal-request-slack-how-a-form-link-opens-the-form (two-way, engineering). Four more she answered
on cards the same day: a reply that is neither yes nor no is taken in if it changes the details and
asked again (dec.2026-11-28.a-reply-that-is-neither-yes-nor-no-is-asked-again); Clavia pins Need
legal? once when added to legal's own Slack channel, with the pin permission
(dec.2026-11-28.clavia-pins-need-legal-when-it-joins-legals-channel); Teams gets no pinned message
(dec.2026-11-28.teams-keeps-no-pinned-need-legal); and an unpin leads to nothing. Nothing here is
built.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-channels.scope.slack-message-formats | added | part-4-requests/feature-intake-channels.md | the format, in |
| feat.intake-channels.scope.slack-approvals-and-obligation-reminders | added | part-4-requests/feature-intake-channels.md | approvals and obligation reminders, out |
| legal-request.read-channel-ask.r.which-replies-go-in-a-box | added | part-4-requests/legal-request/read-channel-ask.md | the box-or-plain format |
| legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason | added | part-4-requests/legal-activity/post-update-to-channel.md | item 6, new |
| legal-activity.take-channel-reply.r.someone-else-is-always-added | added | part-4-requests/legal-activity/take-channel-reply.md | card answer |
| legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too | added | part-4-requests/legal-activity/take-channel-reply.md | card answer |
| legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes | added | part-4-requests/legal-activity/take-channel-reply.md | open, two-way |
| legal-activity.send-reply-to-channel.r.what-happens-to-legals-file | added | part-4-requests/legal-activity/send-reply-to-channel.md | decided 2026-11-28 |
| legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no | added | part-4-requests/legal-request/raise-from-channel.md | typed yes or no |
| legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no | added | part-4-requests/legal-request/raise-from-channel.md | decided 2026-11-28 |
| legal-request.open-slack-form.r.how-a-form-link-opens-the-form | added | part-4-requests/legal-request/open-slack-form.md | open, two-way |
| legal-request.read-channel-ask.r.legals-own-channel-has-a-pinned-need-legal | added | part-4-requests/legal-request/read-channel-ask.md | pinned Need legal? |
| legal-request.read-channel-ask.r.who-pins-need-legal-and-when, legal-request.read-channel-ask.r.need-legal-in-teams, legal-request.read-channel-ask.r.need-legal-unpinned | added | part-4-requests/legal-request/read-channel-ask.md | decided 2026-11-28: Clavia pins once, not in Teams, no re-pin |
| legal-request.read-channel-ask.r.plain-messages-read-like-a-person | added | part-4-requests/legal-request/read-channel-ask.md | human tone, examples only |
| legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details, legal-request.raise-from-channel.r.a-no-raises-nothing, legal-request.ask-for-missing-details.r.the-form-instead, legal-request.ask-for-missing-details.r.asks-for-what-is-missing, legal-request.ask-for-missing-details.r.asked-in-one-message, legal-request.offer-two-ways-to-ask.r.offers-two-ways, legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form, legal-request.open-slack-form.r.opens-from-the-shortcut-or-the-option | changed | legal-request pages | plain, form as a link, typed yes or no |
| legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status, legal-request.answer-update-ask.r.who-has-it-when-nobody-does, legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says, legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too, legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal | changed | several pages | human tone, examples only |
| legal-activity.send-reply-to-channel.r.its-files-go-with-it | changed | part-4-requests/legal-activity/send-reply-to-channel.md | live again, Slack and Teams |
| legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it | changed | part-4-requests/legal-activity/send-reply-to-channel.md | live again, mail |
| legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under | changed | part-4-requests/legal-activity/send-reply-to-channel.md | Slack heading Message from <name> |
| legal-activity.post-update-to-channel.r.one-line-and-one-sentence | changed | part-4-requests/legal-activity/post-update-to-channel.md | item 6 words |
| legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on | changed | part-4-requests/legal-activity/take-channel-reply.md | item 8 words |
| legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request | changed | part-4-requests/legal-activity/take-channel-reply.md | item 8 words |
| legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line | changed | part-4-requests/legal-activity/take-channel-reply.md | item 7 words |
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
decisions: [dec.2026-11-28.legals-message-carries-its-file, dec.2026-11-28.legals-file-goes-on-every-source, dec.2026-11-28.someone-else-in-the-thread-is-always-added, dec.2026-11-28.teams-adds-someone-else-as-slack-does, dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason, dec.2026-11-28.legals-file-stays-on-its-activity-line, dec.2026-11-28.anybody-in-the-thread-gets-the-status-line, dec.2026-11-28.four-slack-messages-are-plain, dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no, dec.2026-11-28.a-pinned-need-legal-message-in-legals-own-channel, dec.2026-11-28.plain-chat-messages-read-like-a-person, dec.2026-11-28.a-reply-that-is-neither-yes-nor-no-is-asked-again, dec.2026-11-28.clavia-pins-need-legal-when-it-joins-legals-channel, dec.2026-11-28.teams-keeps-no-pinned-need-legal]
added: [feat.intake-channels.scope.slack-message-formats, feat.intake-channels.scope.slack-approvals-and-obligation-reminders, legal-request.read-channel-ask.r.which-replies-go-in-a-box, legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason, legal-activity.take-channel-reply.r.someone-else-is-always-added, legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too, legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes, legal-activity.send-reply-to-channel.r.what-happens-to-legals-file, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no, legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no, legal-request.open-slack-form.r.how-a-form-link-opens-the-form, legal-request.read-channel-ask.r.legals-own-channel-has-a-pinned-need-legal, legal-request.read-channel-ask.r.who-pins-need-legal-and-when, legal-request.read-channel-ask.r.need-legal-in-teams, legal-request.read-channel-ask.r.need-legal-unpinned, legal-request.read-channel-ask.r.plain-messages-read-like-a-person]
changed: [legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details, legal-request.raise-from-channel.r.a-no-raises-nothing, legal-request.ask-for-missing-details.r.the-form-instead, legal-request.offer-two-ways-to-ask.r.offers-two-ways, legal-request.answer-update-ask.r.who-has-it-when-nobody-does, legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says, legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal, legal-activity.send-reply-to-channel.r.its-files-go-with-it, legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it, legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under, legal-activity.post-update-to-channel.r.one-line-and-one-sentence, legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request, legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered, legal-request.post-request-created-message.r.number-key-details-and-a-link, screen.request-page.say-box, screen.request-page.more-message, legal-activity.send-reply-to-channel.r.a-comment-carries-no-document, legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it, legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up, legal-activity.take-channel-reply.r.where-the-pop-up-shows, legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until its open
questions are answered.

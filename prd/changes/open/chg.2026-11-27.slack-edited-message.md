---
id: chg.2026-11-27.slack-edited-message
kind: change
title: In Slack, editing the message that raised a request changes nothing, as in Teams
status: open
---

# In Slack, editing the message that raised a request changes nothing, as in Teams

## 1. Why
Nishtha Sharma, a PM for Intake part 2, was asked on a card on 2026-11-27 what happens when somebody
edits, in Slack, the message that raised a request. She chose the same as Teams
(pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)"): the request does not
change, and Clavia sends the person a private note in her words.

So legal-request.answer-an-edited-post now covers Slack too. Its rules that her words settle are
widened with her quote and stay `decided` under dec.2026-10-27.pm-is-the-reference: the edit changes
nothing, the private note and its words, a second edit gets the note again, an edit before the
confirm is pressed leaves the confirm as read, and a gone request gets nothing. Slack's listener
hands the edit on. The Slack prototype is quoted for the note's look only (Only visible to you); its
words say reply in this thread, and hers, reply here, win.

Three Slack-only points her words do not settle are open, all two-way:
- q.legal-request-slack-where-the-edit-note-goes (PM): where the note goes for a message in a
  channel or a thread; recommended in the thread, as a message only they see.
- q.legal-request-slack-what-counts-as-an-edit (engineering): Slack also sends a change for a link
  preview or a reply count; recommended only a change of the words by the author counts.
- q.legal-intake-settings-slack-edits-on-the-granted-events (engineering): whether the edit comes on
  the message events already asked for; recommended yes, with nothing more asked.

Mail is not covered: a sent mail cannot be edited, and a corrected mail in the thread is a reply.
Nothing here is built: every page touched is `ours: no-code-yet`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-channels.scope.slack-no-editing-after-submission | added | part-4-requests/feature-intake-channels.md | a scope row, in |
| legal-request.answer-an-edited-post.r.where-the-slack-note-goes | added | part-4-requests/legal-request/answer-an-edited-post.md | where the note goes in Slack; open |
| legal-request.answer-an-edited-post.x.dev-edits-his-slack-message | added | part-4-requests/legal-request/answer-an-edited-post.md | an example in Slack |
| legal-request.listen-to-slack.r.hands-on-an-edit | added | part-4-requests/legal-request/listen-to-slack.md | an edit of a message that raised a request goes to the edit note |
| legal-request.listen-to-slack.r.what-counts-as-an-edit | added | part-4-requests/legal-request/listen-to-slack.md | which changes count as an edit; open |
| legal-request.listen-to-slack.x.an-edit-is-heard, legal-request.listen-to-slack.x.a-link-preview-is-no-edit | added | part-4-requests/legal-request/listen-to-slack.md | two examples |
| legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted | added | part-9-settings/legal-intake-settings/connect-slack.md | hearing an edit asks for nothing more; open |
| legal-intake-settings.connect-slack.x.an-edit-needs-no-more | added | part-9-settings/legal-intake-settings/connect-slack.md | an example |
| legal-request.answer-an-edited-post | changed | part-4-requests/legal-request/answer-an-edited-post.md | title and started_by name Slack; her quote added to the five rules her words settle; the Teams-only where rule is titled so |
| feat.intake-channels | changed | part-4-requests/feature-intake-channels.md | section 2 tells what this request added; the edit-note work row names Slack |
| journey.priya-asks-for-a-request-and-uses-the-slack-form | changed | journeys.md | two steps: Omar edits his Slack message, and only he gets the note |

## 3. New and changed rows in full

```change
id: chg.2026-11-27.slack-edited-message
why: Nishtha Sharma chose that editing, in Slack, the message that raised a request changes nothing and gets a private note, the same as Teams; three Slack-only points are open, all two-way
decisions: []
added: [feat.intake-channels.scope.slack-no-editing-after-submission, legal-request.answer-an-edited-post.r.where-the-slack-note-goes, legal-request.answer-an-edited-post.x.dev-edits-his-slack-message, legal-request.listen-to-slack.r.hands-on-an-edit, legal-request.listen-to-slack.r.what-counts-as-an-edit, legal-request.listen-to-slack.x.an-edit-is-heard, legal-request.listen-to-slack.x.a-link-preview-is-no-edit, legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted, legal-intake-settings.connect-slack.x.an-edit-needs-no-more]
changed: [legal-request.answer-an-edited-post, feat.intake-channels]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until its three
questions are answered.

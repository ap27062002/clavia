---
id: chg.2026-12-01.digest-and-assignment-by-email
kind: change
title: The daily digest and the assignment message also go by email, and the Teams card shows the due date
status: open
---

# The daily digest and the assignment message also go by email, and the Teams card shows the due date

## 1. Why
On 2026-12-01 Nishtha Sharma, a PM for Intake part 2, asked for the digest and the assignment
message in Outlook and Gmail as well (pm:request-2026-12-01-digest-and-assignment-by-email.md "I also want digest and assignee messages on gmail and outlook"),
and answered seven cards.

- Each person has, for each of the two messages, a switch for Slack and Teams and a switch for email.
  Email starts on only for people Clavia cannot find in a connected Slack or Teams, worked out each
  time a message goes (dec.2026-12-01.digest-and-assignment-by-email-person-picks). Four new fields
  on ai-agent-user-setting hold them, kept wherever the digest time is
  (q.ai-agent-user-setting-where-the-digest-time-is-kept, still open for engineering).
- The emails come from legal's connected Outlook or Gmail mailbox, to the person's login email,
  signed with the team name; with no mailbox, no email
  (dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox).
- The assignment email is a plain email: who assigned it, the request as a bold heading, the key
  details as Label: value bullets and View Request ↗ in place of the View button.
- The email digest opens with a count, lists every request in three groups Clavia judges (Needs you
  today, Waiting on someone else, No change since yesterday, an empty one left out), gives the first two
  groups Requester, Status or Waiting on, Needed by and a Since yesterday: line, the last one a line each,
  ends with View All Requests ↗ and then the review-table section
  (dec.2026-12-01.the-email-digest-is-grouped-with-what-changed). The Slack and Teams digests stay as
  they are. Since the last digest means since the last digest email to that person, or the last working
  day when none has gone.
- The Teams request-created card shows Due date when the request has one
  (dec.2026-12-01.the-teams-card-shows-the-due-date).

New questions, all two-way and for engineering, each with a recommended option:
q.legal-activity-assignment-and-digest-email-which-mailbox, q.legal-activity-assignment-and-digest-email-subjects,
q.legal-activity-assignment-and-digest-email-replies, q.legal-request-digest-email-time-zone and
q.legal-request-digest-email-which-activity-lines-count. Fourteen agreed proof rows whose rules changed
are back to draft, three of them rewritten; three new draft rows prove the new rules. One journey gains
three steps for a person who gets both by email. Nothing is built.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| ai-agent-user-setting.f.digest-in-slack-and-teams, ai-agent-user-setting.f.digest-by-email, ai-agent-user-setting.f.assignment-in-slack-and-teams, ai-agent-user-setting.f.assignment-by-email | added | part-9-settings/ai-agent-user-setting/00-about.md | a switch per channel and message |
| ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message | added | part-9-settings/ai-agent-user-setting/set-digest-time.md | the switches and their defaults |
| legal-request.send-daily-digest.r.by-email-from-legals-mailbox, legal-request.send-daily-digest.r.the-digest-email-in-three-groups, legal-request.send-daily-digest.r.what-each-request-shows-in-the-email, legal-request.send-daily-digest.r.since-yesterday-line, legal-request.send-daily-digest.r.which-activity-lines-count, legal-request.send-daily-digest.r.the-subject-of-the-digest-email, legal-request.send-daily-digest.r.the-time-zone-of-a-person-found-only-by-email | added | part-4-requests/legal-request/send-daily-digest.md | the digest email |
| legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox, legal-activity.tell-the-assignee.r.what-the-email-shows, legal-activity.tell-the-assignee.r.which-mailbox-sends, legal-activity.tell-the-assignee.r.the-subject-of-the-assignment-email, legal-activity.tell-the-assignee.r.a-reply-to-the-email | added | part-4-requests/legal-activity/tell-the-assignee.md | the assignment email |
| ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets | changed | part-9-settings/ai-agent-user-setting/set-digest-time.md | the old switches are the Slack and Teams ones |
| legal-request.send-daily-digest.r.who-gets-a-digest, legal-request.send-daily-digest.r.when-both-are-connected, legal-request.send-daily-digest.r.no-slack-or-teams-match, legal-request.send-daily-digest.r.one-a-day, legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried | changed | part-4-requests/legal-request/send-daily-digest.md | email as one more channel |
| legal-activity.tell-the-assignee.r.only-while-the-message-is-on, legal-activity.tell-the-assignee.r.slack-and-teams-alike, legal-activity.tell-the-assignee.r.when-both-are-connected, legal-activity.tell-the-assignee.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go | changed | part-4-requests/legal-activity/tell-the-assignee.md | email as one more channel |
| legal-request.post-request-created-message.r.the-teams-card | changed | part-4-requests/legal-request/post-request-created-message.md | Due date on the card |
| feat.intake-channels.scope.assignment-message, feat.intake-channels.scope.daily-digest, feat.intake-channels.scope.digest-time, feat.intake-channels.scope.teams-request-created-card | changed | part-4-requests/feature-intake-channels.md | by email; Due date |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.digest-and-assignment-by-email
why: Nishtha Sharma's request of 2026-12-01 sends the daily digest and the assignment message by email too, each person picking per channel, and gives the Teams card a due date
decisions: [dec.2026-12-01.digest-and-assignment-by-email-person-picks, dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox, dec.2026-12-01.the-email-digest-is-grouped-with-what-changed, dec.2026-12-01.the-teams-card-shows-the-due-date]
added: [ai-agent-user-setting.f.digest-in-slack-and-teams, ai-agent-user-setting.f.digest-by-email, ai-agent-user-setting.f.assignment-in-slack-and-teams, ai-agent-user-setting.f.assignment-by-email, ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message, legal-request.send-daily-digest.r.by-email-from-legals-mailbox, legal-request.send-daily-digest.r.the-digest-email-in-three-groups, legal-request.send-daily-digest.r.what-each-request-shows-in-the-email, legal-request.send-daily-digest.r.since-yesterday-line, legal-request.send-daily-digest.r.which-activity-lines-count, legal-request.send-daily-digest.r.the-subject-of-the-digest-email, legal-request.send-daily-digest.r.the-time-zone-of-a-person-found-only-by-email, legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox, legal-activity.tell-the-assignee.r.what-the-email-shows, legal-activity.tell-the-assignee.r.which-mailbox-sends, legal-activity.tell-the-assignee.r.the-subject-of-the-assignment-email, legal-activity.tell-the-assignee.r.a-reply-to-the-email]
changed: [ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, legal-request.send-daily-digest.r.who-gets-a-digest, legal-request.send-daily-digest.r.when-both-are-connected, legal-request.send-daily-digest.r.no-slack-or-teams-match, legal-request.send-daily-digest.r.one-a-day, legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried, legal-activity.tell-the-assignee.r.only-while-the-message-is-on, legal-activity.tell-the-assignee.r.slack-and-teams-alike, legal-activity.tell-the-assignee.r.when-both-are-connected, legal-activity.tell-the-assignee.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go, legal-request.post-request-created-message.r.the-teams-card, feat.intake-channels.scope.assignment-message, feat.intake-channels.scope.daily-digest, feat.intake-channels.scope.digest-time, feat.intake-channels.scope.teams-request-created-card]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until its open questions
are answered.

---
id: chg.2026-11-27.assignment-and-daily-digest
kind: change
title: The assignee is told in Slack and Teams, and each person gets a daily digest of their work at a time they pick
status: open
---

# The assignee is told in Slack and Teams, and each person gets a daily digest of their work at a time they pick

## 1. Why
Nishtha Sharma, a PM for Intake part 2, took two more flows from the Slack prototype on 2026-11-27
(pm:request-2026-11-27-assignment-and-daily-digest.md): the person a request is assigned to gets a
direct message from Clavia, and each person gets a daily digest of the work assigned to them. On
cards the same day she chose Slack and Teams for both, a digest of requests and obligations, and a
time each person picks between 8:00 and 10:00.

What her words plainly say is `decided` under dec.2026-10-27.pm-is-the-reference: the message to
the new assignee, what it shows, the digest of the requests assigned to the person every working
morning at their time in their own time zone, its look, and that each person picks their time.
The prototypes (prototype/slack-v2, prototype/teams-v1) are quoted for how the messages look, under
her words. Their notification-settings screen, approvals, obligation reminders and the actions on
them are not taken.

Two places where her words meet the book stay open as one-way questions, and what the book held
before stands until she answers:
- **Obligations.** The book has no obligation record: no page, no owner, nothing that says when one
  is coming up (a request's `obligations` column is undeclared, and the Repository's reminders wait
  for a future Obligation feature). The digest's obligations wait on
  q.legal-request-digest-obligations-coming-up, recommended: the digest ships with requests only,
  and obligations join it once the book defines them.
- **A per-person setting in Teams.** Her Teams request of 2026-11-25 put "Per-person notification
  settings in Teams" out (feat.intake-channels.scope.teams-not-in-this-version). Picking the digest
  time in Teams, as the prototypes do, meets that row: q.ai-agent-user-setting-where-the-digest-time-is-picked.

**Her answers, 2026-11-27.** Nishtha Sharma answered the eighteen questions put to her on cards the
same day, and they are carried in. Three one-way doors have decision pages decided by her:
dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings (people choose
in their notification settings which notifications they want, and a person with nothing assigned is
told so), dec.2026-11-27.the-daily-digest-ships-with-requests-only, and
dec.2026-11-27.the-digest-time-is-set-on-clavias-settings (on Clavia's Settings, one place for
Slack and Teams, so feat.intake-channels.scope.teams-not-in-this-version stands whole). The rest are
two-way. Two of her answers change what her request said: a person picks **any time of the day**,
not only 8:00 to 10:00, so the digest comes every working day at their time rather than every
working morning; and **every assignment** sends the message, a self-assignment too. The digest
lists every row, however many. Her own words name the empty digest's words, Nothing is assigned to
you today., over the prototype's Nothing needs you today.

Three questions are new: q.ai-agent-user-setting-who-has-notification-settings (one-way, PM),
q.ai-agent-user-setting-which-notifications-a-person-sets (one-way, PM), and
q.legal-request-digest-how-long-a-refused-one-is-tried (two-way, PM), since "tried until 11:00"
no longer fits a digest that may come later in the day. One screen control is added on Settings,
screen.settings.notifications-digest.

Nothing here is built: every new action is `ours: no-code-yet`. Slack and Teams draw the messages; the picker is on Clavia's Settings.

Open questions, one-way first:
- q.legal-request-digest-who-gets-it (one-way, PM): who gets a digest; recommended each person on the Legal side found in a connected Slack or Teams
- q.legal-request-digest-obligations-coming-up (one-way, PM): the digest's obligations, with no obligation record in the book
- q.ai-agent-user-setting-where-the-digest-time-is-picked (one-way, PM): Slack's Home tab and Teams, as the prototypes show, against her Teams scope row
- q.ai-agent-user-setting-where-the-digest-time-is-kept (one-way, engineering): where the time and the day of the last digest are stored
- q.legal-activity-assignee-message-slack-and-teams-both-connected (two-way, PM)
- q.legal-activity-assignee-message-which-key-details (two-way, PM)
- q.legal-activity-assignee-message-assigned-by-a-routing-rule (two-way, PM)
- q.legal-activity-assignee-message-assigning-yourself (two-way, PM)
- q.legal-activity-assignee-message-the-person-who-had-it (two-way, PM)
- q.legal-activity-assignee-message-no-slack-or-teams-match (two-way, PM)
- q.legal-activity-assignee-message-sent-once-and-when-it-cannot-go (two-way, PM)
- q.legal-activity-assignee-message-a-line-on-the-request (two-way, PM)
- q.legal-request-digest-what-a-working-morning-is (two-way, PM)
- q.legal-request-digest-which-requests-and-in-what-order (two-way, PM)
- q.legal-request-digest-more-than-twelve (two-way, PM)
- q.legal-request-digest-nothing-to-list (two-way, PM)
- q.legal-request-digest-one-a-day (two-way, PM)
- q.ai-agent-user-setting-which-digest-times-are-offered (two-way, PM)
- q.ai-agent-user-setting-the-default-digest-time (two-way, PM)
- q.legal-request-digest-whose-time-zone (two-way, engineering)

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.tell-the-assignee | added | part-4-requests/legal-activity/tell-the-assignee.md | the direct message in Slack and Teams that tells a person a request is assigned to them; not built yet |
| legal-request.send-daily-digest | added | part-4-requests/legal-request/send-daily-digest.md | the daily digest of the requests assigned to a person, every working morning at their time; not built yet |
| ai-agent-user-setting.set-digest-time | added | part-9-settings/ai-agent-user-setting/set-digest-time.md | a person picks their digest time between 8:00 and 10:00; not built yet |
| ai-agent-user-setting.f.digest-time | added | part-9-settings/ai-agent-user-setting/00-about.md | the person's digest time, where the book recommends keeping it |
| ai-agent-user-setting.history.digest-time | added | part-9-settings/ai-agent-user-setting/00-about.md | picking a time writes no history row |
| actor.daily-digest-timer | added | part-0-front/actors.md | the timer that starts each person's digest |
| feat.intake-channels.scope.assignment-message, feat.intake-channels.scope.daily-digest, feat.intake-channels.scope.digest-time | added | part-4-requests/feature-intake-channels.md | three scope rows, in |
| feat.intake-channels.step.pick-the-digest-time | added | part-4-requests/feature-intake-channels.md | a step |
| feat.intake-channels.work.assignment-message, feat.intake-channels.work.daily-digest | added | part-4-requests/feature-intake-channels.md | two pieces of work |
| journey.grace-and-matt-are-told-of-their-work | added | journeys.md | an assignment in Slack, a pick of the digest time, a reassignment told in Teams, and the digests that follow |
| feat.intake-channels.scope.teams-not-in-this-version | changed | part-4-requests/feature-intake-channels.md | its reason no longer lists the daily digest and assignment cards as not taken, and names the one-way question its per-person settings meet; the row stays out |
| feat.intake-channels | changed | part-4-requests/feature-intake-channels.md | section 2 tells what this request added and what waits; the step and work counts |
| legal-activity.notify-teams-activity-feed | changed | part-4-requests/legal-activity/notify-teams-activity-feed.md | started_by names the two new sends, which show in the Teams Activity feed |
| legal-activity, legal-request, ai-agent-user-setting | changed | part-4-requests/legal-activity/00-about.md, part-4-requests/legal-request/00-about.md, part-9-settings/ai-agent-user-setting/00-about.md | the new actions in the action lists; the profile row's page names the digest time and feat.intake-channels |
| actor.channel | changed | part-0-front/actors.md | names the two new actions it starts |
| screen.settings.notifications-digest | added | screens/part-9-settings.md | the daily digest's switch and time on Clavia's Settings; not built yet |
| legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried | added | part-4-requests/legal-request/send-daily-digest.md | how long a refused digest is tried; open |
| ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, ai-agent-user-setting.set-digest-time.r.who-has-notification-settings | added | part-9-settings/ai-agent-user-setting/set-digest-time.md | the notification settings her answer names; open |
| legal-request.send-daily-digest, legal-activity.tell-the-assignee, ai-agent-user-setting.set-digest-time | changed | the three action pages | her eighteen answers carried in; the digest every working day at any time of the day; the time set on Clavia's Settings |

## 3. New and changed rows in full

```change
id: chg.2026-11-27.assignment-and-daily-digest
why: Nishtha Sharma, a PM for Intake part 2, asked that the assignee be told in Slack and Teams and that each person get a daily digest of their work at a time they pick; what her words plainly say is decided, and twenty questions are opened, four of them one-way
decisions: [dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings, dec.2026-11-27.the-daily-digest-ships-with-requests-only, dec.2026-11-27.the-digest-time-is-set-on-clavias-settings]
added: [legal-activity.tell-the-assignee, legal-request.send-daily-digest, ai-agent-user-setting.set-digest-time, ai-agent-user-setting.f.digest-time, ai-agent-user-setting.history.digest-time, actor.daily-digest-timer, feat.intake-channels.scope.assignment-message, feat.intake-channels.scope.daily-digest, feat.intake-channels.scope.digest-time, feat.intake-channels.step.pick-the-digest-time, feat.intake-channels.work.assignment-message, feat.intake-channels.work.daily-digest, screen.settings.notifications-digest, legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried, ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, ai-agent-user-setting.set-digest-time.r.who-has-notification-settings]
changed: [feat.intake-channels.scope.teams-not-in-this-version, feat.intake-channels, legal-activity.notify-teams-activity-feed, legal-activity, legal-request, ai-agent-user-setting, actor.channel]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until Nishtha Sharma
answers its three new questions on cards.

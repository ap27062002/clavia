---
id: book.answer-ai-agent-user-setting-set-digest-time
kind: generated
title: What happens when someone does this: Set my daily digest on Clavia's Settings, whether it comes and the time of day it arrives
status: generated
---

# What happens when: Set my daily digest on Clavia's Settings, whether it comes and the time of day it arrives

Action `ai-agent-user-setting.set-digest-time`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/ai-agent-user-setting/set-digest-time.md](../part-9-settings/ai-agent-user-setting/set-digest-time.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "two switches, each on until the person turns it off: Daily digest, with the time it arrives, a time of day the person picks to the minute, 9:00 until they pick one; and the assignment message" on Settings (ours: not built yet. On Settings (screen.settings), in the person's notification settings, one place for Slack and Teams, shown to anyone signed in, a Non-Legal person too (dec.2026-11-27.anyone-signed-in-has-notification-settings, dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off)); Channel (outside).
- **Where the code starts it:** `screen.settings.notifications-digest`.
- **Its own rules:** 8 (7 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person sets their daily digest
(legal-request.send-daily-digest) in their notification settings on Clavia's Settings
(screen.settings.notifications-digest): whether they get it, and the time it arrives, any time of
the day, read in their own time zone. Until they pick a time, 9:00 holds. It is one place for Slack
and Teams, so nothing per-person is set in Slack or in Teams.

The person picks the time, as Nishtha Sharma chose on a card on 2026-11-27. She answered the
rest the same day: the time is picked on Clavia's Settings
(dec.2026-11-27.the-digest-time-is-set-on-clavias-settings), any time of the day, not only 8:00 to
10:00 as her request said (pm:answers.md "Not only 8:00 - 10 :00 am"), and people choose which
notifications they want in their settings
(dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings), so the
digest goes only to those who have it on. The prototypes' pickers in Slack's Home tab and in Teams are not taken. Who has the
settings, and which switches they hold, she also chose; the rules below say it.

**By email too, 2026-12-01.** Nishtha Sharma asked for the digest and the assignment message on
Gmail and Outlook too (pm:request-2026-12-01-digest-and-assignment-by-email.md "I also want digest and assignee messages on gmail and outlook"),
and picked on a card that each person chooses per channel: each of the two messages has a switch for
Slack and Teams and a switch for email, and email starts on only for people Clavia cannot find in
Slack or Teams (dec.2026-12-01.digest-and-assignment-by-email-person-picks). One time serves both
channels.

(from [part-9-settings/ai-agent-user-setting/set-digest-time.md](../part-9-settings/ai-agent-user-setting/set-digest-time.md))

## 2. Rules it follows

#### ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time · Each person picks their own digest time, any time of the day
**When** a person picks a time for their daily digest, **the system shall** keep it as that person's digest time, read in their own time zone, and accept any time of the day, from 0:00 to 23:59, and nothing that is not a time of day.
- Status: decided; answered: q.ai-agent-user-setting-which-digest-times-are-offered.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-30: Given Grace, a lawyer, is in Slack with her login email, and has never set her daily digest. When Grace opens Settings in Clavia and, in her notification settings, sets the daily digest's time to 8:30. Then Settings shows the daily digest on at 8:30, and the assignment message on, and Grace's digest time is 8:30; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and it shows 8:30; her next digest comes at 8:30 her time, in Slack.
- Example ai-agent-user-setting.set-digest-time.x.a-time-off-the-list: Given Grace's digest time is 8:30. When a call that skips the picker asks to set Grace's time to 25:00, then another asks for 7:05, then another for 23:59. Then 25:00, not a time of day, is refused and Grace's time stays 8:30; 7:05 is kept, then 23:59, the last minute of the day, is kept; read back: Grace's next digest comes at 23:59 her time.

#### ai-agent-user-setting.set-digest-time.r.the-times-offered · Which times are offered
**When** the picker is shown, **the system shall** let the person pick any time of the day, to the minute, not only 8:00 to 10:00.
- Status: decided; answered: q.ai-agent-user-setting-which-digest-times-are-offered.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-30: Given Grace, a lawyer, is in Slack with her login email, and has never set her daily digest. When Grace opens Settings in Clavia and, in her notification settings, sets the daily digest's time to 8:30. Then Settings shows the daily digest on at 8:30, and the assignment message on, and Grace's digest time is 8:30; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and it shows 8:30; her next digest comes at 8:30 her time, in Slack.
- Example ai-agent-user-setting.set-digest-time.x.a-time-off-the-list: Given Grace's digest time is 8:30. When a call that skips the picker asks to set Grace's time to 25:00, then another asks for 7:05, then another for 23:59. Then 25:00, not a time of day, is refused and Grace's time stays 8:30; 7:05 is kept, then 23:59, the last minute of the day, is kept; read back: Grace's next digest comes at 23:59 her time.

#### ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick · The digest time of a person who never picked one
**While** a person has never picked a digest time, **the system shall** send their digest at 9:00 in their own time zone.
- Status: decided; answered: q.ai-agent-user-setting-the-default-digest-time.
- Example ai-agent-user-setting.set-digest-time.x.matt-never-picked: Given Matt, a lawyer, has never set his daily digest; his Teams profile is in Asia/Kolkata. When a working day comes. Then Matt's digest comes at 9:00 Kolkata time, the digest being on until he turns it off; read back: Matt's notification settings on Clavia's Settings show the daily digest on at 9:00.

#### ai-agent-user-setting.set-digest-time.r.where-it-is-picked · A person sets their digest on Clavia's Settings, one place for Slack and Teams
**When** a person wants to set their daily digest, **the system shall** offer it in the Clavia app, on Settings, one place for Slack and Teams, and nowhere in Slack or Teams.
- Status: decided; answered: q.ai-agent-user-setting-where-the-digest-time-is-picked.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-30: Given Grace, a lawyer, is in Slack with her login email, and has never set her daily digest. When Grace opens Settings in Clavia and, in her notification settings, sets the daily digest's time to 8:30. Then Settings shows the daily digest on at 8:30, and the assignment message on, and Grace's digest time is 8:30; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and it shows 8:30; her next digest comes at 8:30 her time, in Slack.

#### ai-agent-user-setting.set-digest-time.r.where-it-is-kept · Where the digest time is stored
**When** a person picks a time, **the system shall** store it on their own profile row, as the digest time, beside the day their last digest went. Not settled: q.ai-agent-user-setting-where-the-digest-time-is-kept.
- Status: unknown; open: q.ai-agent-user-setting-where-the-digest-time-is-kept.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-30: Given Grace, a lawyer, is in Slack with her login email, and has never set her daily digest. When Grace opens Settings in Clavia and, in her notification settings, sets the daily digest's time to 8:30. Then Settings shows the daily digest on at 8:30, and the assignment message on, and Grace's digest time is 8:30; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and it shows 8:30; her next digest comes at 8:30 her time, in Slack.

#### ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets · Which notifications a person turns on or off, and how they start
**When** a person opens their notification settings on Clavia's Settings, **the system shall** show the daily digest, with its time, and the assignment message (legal-activity.tell-the-assignee), each switchable and each on in Slack and Teams until the person turns it off; the email switch beside each is ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message.
- Status: decided; answered: q.ai-agent-user-setting-which-notifications-a-person-sets.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-30: Given Grace, a lawyer, is in Slack with her login email, and has never set her daily digest. When Grace opens Settings in Clavia and, in her notification settings, sets the daily digest's time to 8:30. Then Settings shows the daily digest on at 8:30, and the assignment message on, and Grace's digest time is 8:30; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and it shows 8:30; her next digest comes at 8:30 her time, in Slack.
- Example ai-agent-user-setting.set-digest-time.x.matt-never-picked: Given Matt, a lawyer, has never set his daily digest; his Teams profile is in Asia/Kolkata. When a working day comes. Then Matt's digest comes at 9:00 Kolkata time, the digest being on until he turns it off; read back: Matt's notification settings on Clavia's Settings show the daily digest on at 9:00.
- Example ai-agent-user-setting.set-digest-time.x.sam-turns-the-message-off: Given Sam, a lawyer in Slack, has never set his notifications. When Sam opens Settings in Clavia and turns the assignment message off, leaving the daily digest as it is. Then Settings shows the daily digest on and the assignment message off; read back: Sam closes Settings and opens it again and it shows the same; a request then assigned to him sends him no assignment message, and his next digest lists it.

#### ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message · Each message has a switch for Slack and Teams and a switch for email
**When** a person opens their notification settings, **the system shall** give the daily digest and the assignment message each a switch for Slack and Teams and a switch for email, keep each switch as the person last set it, and, until they set it, hold the Slack and Teams switch on and the email switch on only while Clavia cannot find them by their login email in a connected Slack or Teams, worked out each time the message goes.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.lena-has-email-on-and-grace-off: Given Slack and legal's Outlook mailbox are connected; Grace, a lawyer, is in Slack with her login email; Lena, a legal admin, has no Slack account with hers; neither has ever set their notifications. When each opens their notification settings on Clavia's Settings. Then Grace sees the daily digest and the assignment message each on for Slack and Teams and off for email; Lena sees each on for Slack and Teams and on for email; Grace turns the digest's email switch on; read back: Grace's next digest comes in Slack and by email; Lena's comes by email only, as she is in no Slack.

#### ai-agent-user-setting.set-digest-time.r.who-has-notification-settings · Who has notification settings
**When** a person opens Clavia's Settings, **the system shall** show the notification settings to anyone signed in, a person on the Non-Legal side too.
- Status: decided; answered: q.ai-agent-user-setting-who-has-notification-settings.
- Example ai-agent-user-setting.set-digest-time.x.priya-has-the-settings: Given Priya is on the Non-Legal side, in Slack with her login email, asked for three open requests, has nothing assigned to her, and has never set her notifications. When Priya opens Settings in Clavia, and later turns the daily digest off there. Then she sees her notification settings, the daily digest on at 9:00 and the assignment message on; before she turns it off, her digest on a working day says Nothing is assigned to you today.; read back: after she turns it off, Priya's direct message with Clavia holds no digest on the next working day, and Settings shows the daily digest off.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [ai-agent-user-setting.history.digest-time](../part-9-settings/ai-agent-user-setting/00-about.md): none: picking a digest time writes no activity, audit or log row. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **changed-while-open**: n/a, the digest time is one value a person sets for themselves only; a pick from a second open Settings is saved like any other, and the later pick stands, as for the profile boxes (ai-agent-user-setting.save-profile-field.x.two-tabs).
- **copy**: n/a, a person's settings are never copied.
- **deleted-link**: n/a, it links to nothing; a person Clavia cannot match to an app user by email is legal-activity.tell-the-assignee.r.no-slack-or-teams-match.
- **empty-input**: [ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · The digest time of a person who never picked one (decided; answered: q.ai-agent-user-setting-the-default-digest-time).
- **input-while-busy**: n/a, one control sets one value; a second pick while the first is saving is saved after it, and the later pick stands.
- **numeric-range**: [ai-agent-user-setting.set-digest-time.x.a-time-off-the-list](../part-9-settings/ai-agent-user-setting/set-digest-time.md). Given Grace's digest time is 8:30. When a call that skips the picker asks to set Grace's time to 25:00, then another asks for 7:05, then another for 23:59. Then 25:00, not a time of day, is refused and Grace's time stays 8:30; 7:05 is kept, then 23:59, the last minute of the day, is kept; read back: Grace's next digest comes at 23:59 her time.
- **outside**: [ai-agent-user-setting.set-digest-time.r.where-it-is-picked](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · A person sets their digest on Clavia's Settings, one place for Slack and Teams (decided; answered: q.ai-agent-user-setting-where-the-digest-time-is-picked).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [ai-agent-user-setting.set-digest-time.r.the-times-offered](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Which times are offered (decided; answered: q.ai-agent-user-setting-which-digest-times-are-offered).
- **same-time**: [legal-request.send-daily-digest.r.one-a-day](../part-4-requests/legal-request/send-daily-digest.md) · One digest a person a working day (decided; answered: q.legal-request-digest-one-a-day).
- **server-check**: [ai-agent-user-setting.set-digest-time.x.a-time-off-the-list](../part-9-settings/ai-agent-user-setting/set-digest-time.md). Given Grace's digest time is 8:30. When a call that skips the picker asks to set Grace's time to 25:00, then another asks for 7:05, then another for 23:59. Then 25:00, not a time of day, is refused and Grace's time stays 8:30; 7:05 is kept, then 23:59, the last minute of the day, is kept; read back: Grace's next digest comes at 23:59 her time.
- **time**: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Each person picks their own digest time, any time of the day (decided; answered: q.ai-agent-user-setting-which-digest-times-are-offered).
- **who-may**: [ai-agent-user-setting.set-digest-time.r.who-has-notification-settings](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Who has notification settings (decided; answered: q.ai-agent-user-setting-who-has-notification-settings).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-activity.tell-the-assignee.r.no-slack-or-teams-match](../part-4-requests/legal-activity/tell-the-assignee.md) · A person Clavia cannot find in Slack or Teams gets the email, or nothing (decided; answered: q.legal-activity-assignee-message-no-slack-or-teams-match).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.send-daily-digest.r.one-a-day](../part-4-requests/legal-request/send-daily-digest.md) · One digest a person a working day (decided; answered: q.legal-request-digest-one-a-day).

## 10. Open questions on the way

- [q.ai-agent-user-setting-where-the-digest-time-is-kept](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (one-way door, open): A person's digest time, and the day their last digest went, have to be stored. Where? If no answer: wait.
- [q.ai-agent-user-setting-where-the-digest-time-is-picked](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (one-way door, answered): Where does a person pick their digest time? Your Teams request of 2026-11-25 put "Per-person notification settings in Teams" out of this version, and the prototypes put a digest-time picker in Teams as well as in Slack. If no answer: wait.
- [q.ai-agent-user-setting-which-notifications-a-person-sets](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (one-way door, answered): In a person's notification settings on Clavia's Settings, which notifications can they turn on or off, and is each on or off before they touch it? Today the book sends the assignment message for every assignment, and the digest to whoever has it on. If no answer: wait.
- [q.ai-agent-user-setting-who-has-notification-settings](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (one-way door, answered): You said people set up in their settings which notifications they want, the daily digest among them. Who has those notification settings on Clavia's Settings? Only people on the Legal side are ever assigned a request, and a Non-Legal person's digest would always say nothing is assigned to them today. If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.ai-agent-user-setting-the-default-digest-time](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (two-way door, answered): What time does a person's digest come before they pick one? If no answer: 9:00, as the prototype shows.
- [q.ai-agent-user-setting-which-digest-times-are-offered](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (two-way door, answered): Between 8:00 and 10:00, which times can a person pick? If no answer: every half hour, 8:00, 8:30, 9:00, 9:30 and 10:00, as the prototype shows.
- [q.legal-activity-assignee-message-no-slack-or-teams-match](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): The person assigned, or due a digest, cannot be found in the connected Slack or Teams by their login email, or the request holds only a name with no user. What happens? If no answer: nothing is sent there, and the assignment stands.
- [q.legal-request-digest-one-a-day](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): The timer may run twice, a person may change their time after today's digest went, and Slack or Teams may refuse a digest. What happens? If no answer: at most one digest a person a working day, a refused one tried until 11:00 their time and then skipped, and a changed time starting the next working morning once today's has gone.

See also: [the ai-agent-user-setting page](../part-9-settings/ai-agent-user-setting/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

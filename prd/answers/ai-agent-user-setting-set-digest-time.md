---
id: book.answer-ai-agent-user-setting-set-digest-time
kind: generated
title: What happens when someone does this: Set my notifications on Settings › Notifications, where each message comes and when the digest arrives
status: generated
---

# What happens when: Set my notifications on Settings › Notifications, where each message comes and when the digest arrives

Action `ai-agent-user-setting.set-digest-time`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/ai-agent-user-setting/set-digest-time.md](../part-9-settings/ai-agent-user-setting/set-digest-time.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "a clock, Send at, and the time, 9:00 AM at first; its list of the 24 hours, 7 at a time, the picked one ticked; greyed while no live kind has the digest on" on Settings (ours: not built yet. The first row under Daily digest on screen.settings.notifications); "a switch on each of the rows Slack, Microsoft Teams, Gmail and Outlook, each with its logo and name, under each of the two notifications; a row with no live plugin greyed, with Disconnected by your admin and its switch off and disabled" on Settings (ours: not built yet. On screen.settings.notifications); Channel (outside).
- **Where the code starts it:** `screen.settings.notifications-switch`, `screen.settings.notifications-send-at`.
- **Its own rules:** 12 (10 decided, 1 removed, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). On Settings › Notifications each signed-in person chooses, for
each plugin kind, Slack, Microsoft Teams, Gmail and Outlook, whether they get two notifications:
Requests assigned to me (legal-activity.tell-the-assignee) and Daily digest
(legal-request.send-daily-digest), and when the digest arrives, Send at, one of the 24 whole hours,
in their own time zone. Everything saves as soon as it changes. Word is never on this page.

This is the Notifications page of her Settings PRD, dated 2 December
(pm:request-2026-12-02-settings-plugins.md "Each user chooses, per plugin, whether they get two notifications, and when the daily digest arrives."),
with her card answers of that day. It replaces her 2026-12-01 switches, one for Slack and Teams and
one for email, which began on for anyone not matched in chat
(dec.2026-12-02.one-notification-switch-per-plugin-kind), with one switch per plugin kind, email
off for everyone at the start (dec.2026-12-02.one-notification-switch-per-plugin-kind); and her
2026-11-27 any minute of the day with the whole hours (dec.2026-12-02.digest-times-are-hourly). Anyone
not matched in a chat workspace is sent nothing until they choose an email row.

Earlier, still standing: the digest is set in the Clavia app, one place for every plugin
(dec.2026-11-27.the-digest-time-is-set-on-clavias-settings); everyone signed in has these settings
(dec.2026-11-27.anyone-signed-in-has-notification-settings); and 9:00 holds until a person picks.

(from [part-9-settings/ai-agent-user-setting/set-digest-time.md](../part-9-settings/ai-agent-user-setting/set-digest-time.md))

## 2. Rules it follows

#### ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time · Each person picks their own digest hour
**When** a person picks a time for their daily digest, **the system shall** keep it as that person's digest time, read in their own time zone, and accept one of the 24 whole hours of the day, 12:00 AM to 11:00 PM, and nothing else.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-00: Given Grace, a lawyer, is in Slack with her login email; Slack is Live; she has never set her notifications. When Grace opens Settings › Notifications, opens Send at, and picks 8:00 AM. Then the list opens scrolled to 9:00 AM with its tick, shows 7 hours at a time, and closes on her pick; there is no Save button; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and Send at shows 8:00 AM; her next digest comes at 8:00 her time, in Slack.
- Example ai-agent-user-setting.set-digest-time.x.a-time-off-the-list: Given Grace's digest time is 8:00 AM. When a call that skips the list asks to set Grace's time to 25:00, then another asks for 7:05, then another for 11:00 PM. Then 25:00 and 7:05, not whole hours of the day, are refused and Grace's time stays 8:00 AM; 11:00 PM, the last hour, is kept; read back: Grace's next digest comes at 11:00 PM her time.

#### ai-agent-user-setting.set-digest-time.r.the-times-offered · Send at is a list of the 24 hours, opening at the picked one
**When** a person opens Send at, **the system shall** show the 24 hours as a list as wide as the field, 7 at a time and scrolling for the rest, scrolled to the picked time with a tick on it, close the list and save on a pick, and close it unchanged on a click outside.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-00: Given Grace, a lawyer, is in Slack with her login email; Slack is Live; she has never set her notifications. When Grace opens Settings › Notifications, opens Send at, and picks 8:00 AM. Then the list opens scrolled to 9:00 AM with its tick, shows 7 hours at a time, and closes on her pick; there is no Save button; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and Send at shows 8:00 AM; her next digest comes at 8:00 her time, in Slack.

#### ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick · The digest time of a person who never picked one
**While** a person has never picked a digest time, **the system shall** send their digest at 9:00 AM in their own time zone.
- Status: decided; answered: q.ai-agent-user-setting-the-default-digest-time.
- Example ai-agent-user-setting.set-digest-time.x.matt-never-picked: Given Matt, a lawyer, has never set his daily digest; his Teams profile is in Asia/Kolkata. When a working day comes. Then Matt's digest comes at 9:00 AM Kolkata time, in Teams, its switch being on until he turns it off; read back: Matt's Settings › Notifications shows Send at 9:00 AM.

#### ai-agent-user-setting.set-digest-time.r.where-it-is-picked · A person sets their digest on Clavia's Settings, one place for Slack and Teams
**When** a person wants to set their notifications, **the system shall** offer them in the Clavia app, on Settings › Notifications, one place for every plugin, and nowhere in Slack or Teams.
- Status: decided; answered: q.ai-agent-user-setting-where-the-digest-time-is-picked.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-00: Given Grace, a lawyer, is in Slack with her login email; Slack is Live; she has never set her notifications. When Grace opens Settings › Notifications, opens Send at, and picks 8:00 AM. Then the list opens scrolled to 9:00 AM with its tick, shows 7 hours at a time, and closes on her pick; there is no Save button; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and Send at shows 8:00 AM; her next digest comes at 8:00 her time, in Slack.

#### ai-agent-user-setting.set-digest-time.r.where-it-is-kept · Where the digest time is stored
**When** a person picks a time, **the system shall** store it on their own profile row, as the digest time, beside the day their last digest went. Not settled: q.ai-agent-user-setting-where-the-digest-time-is-kept.
- Status: unknown; open: q.ai-agent-user-setting-where-the-digest-time-is-kept.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-00: Given Grace, a lawyer, is in Slack with her login email; Slack is Live; she has never set her notifications. When Grace opens Settings › Notifications, opens Send at, and picks 8:00 AM. Then the list opens scrolled to 9:00 AM with its tick, shows 7 hours at a time, and closes on her pick; there is no Save button; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and Send at shows 8:00 AM; her next digest comes at 8:00 her time, in Slack.

#### ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets · Two notifications, each with a row per plugin kind
**When** a person opens Settings › Notifications, **the system shall** show Requests assigned to me, A message when a request is given to you, with four rows, Slack, Microsoft Teams, Gmail and Outlook, each with its logo, name and switch; and Daily digest, One message with where your requests stand, with a first row, a clock, Send at and the time list, then the same four rows; and no row for Word.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-00: Given Grace, a lawyer, is in Slack with her login email; Slack is Live; she has never set her notifications. When Grace opens Settings › Notifications, opens Send at, and picks 8:00 AM. Then the list opens scrolled to 9:00 AM with its tick, shows 7 hours at a time, and closes on her pick; there is no Save button; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and Send at shows 8:00 AM; her next digest comes at 8:00 her time, in Slack.
- Example ai-agent-user-setting.set-digest-time.x.sam-turns-the-message-off: Given Sam, a lawyer in Slack, has never set his notifications; Slack is Live. When Sam opens Settings › Notifications and turns Slack off under Requests assigned to me, leaving Daily digest as it is. Then Notifications shows Slack off under Requests assigned to me and on under Daily digest; read back: Sam closes Settings and opens it again and it shows the same; a request then assigned to him sends him no assignment message, and his next digest lists it.
- Example ai-agent-user-setting.set-digest-time.x.matt-never-picked: Given Matt, a lawyer, has never set his daily digest; his Teams profile is in Asia/Kolkata. When a working day comes. Then Matt's digest comes at 9:00 AM Kolkata time, in Teams, its switch being on until he turns it off; read back: Matt's Settings › Notifications shows Send at 9:00 AM.

#### ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message · Removed: each message had a switch for Slack and Teams and a switch for email
**When** a person opens their notification settings, **the system shall** give the daily digest and the assignment message each a switch for Slack and Teams and a switch for email.
- Status: removed.

#### ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind · Each message goes to each plugin kind whose switch is on, Slack and Teams on and email off at the start
**When** a message is due to a person, **the system shall** send it in Slack, in Teams, by Gmail and by Outlook for each kind whose switch the person has on and that has a Live plugin, one each, an email going from the oldest live mailbox of that kind; and **while** a person has never set a switch, **the system shall** hold Slack and Microsoft Teams on and Gmail and Outlook off.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.lena-turns-gmail-on: Given Slack and Gmail 2 are Live; Gmail, the older Gmail plugin, is Live too; no Teams or Outlook plugin is Live; Lena, a legal admin, has no Slack account and has never set her notifications. When Lena opens Settings › Notifications and turns Gmail on for Daily digest. Then the rows start with Slack and Microsoft Teams on and Gmail and Outlook off; Microsoft Teams and Outlook are greyed with Disconnected by your admin, off and disabled; Send at is greyed until she turns Gmail on; her next digest is one email from Gmail's mailbox, the oldest live one, and nothing in Slack, where she is not found; read back: once an Outlook plugin goes Live, the Outlook row is no longer greyed and shows off, as she left it.

#### ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin · A kind with no live plugin is greyed, says Disconnected by your admin, and keeps the person's choice
**While** no plugin of a kind is Live, **the system shall** grey that kind's row, show Disconnected by your admin under its name, show its switch off and disabled, and keep the person's choice to bring back once a plugin of that kind is Live again; a kind is Live while any plugin of it is.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.lena-turns-gmail-on: Given Slack and Gmail 2 are Live; Gmail, the older Gmail plugin, is Live too; no Teams or Outlook plugin is Live; Lena, a legal admin, has no Slack account and has never set her notifications. When Lena opens Settings › Notifications and turns Gmail on for Daily digest. Then the rows start with Slack and Microsoft Teams on and Gmail and Outlook off; Microsoft Teams and Outlook are greyed with Disconnected by your admin, off and disabled; Send at is greyed until she turns Gmail on; her next digest is one email from Gmail's mailbox, the oldest live one, and nothing in Slack, where she is not found; read back: once an Outlook plugin goes Live, the Outlook row is no longer greyed and shows off, as she left it.

#### ai-agent-user-setting.set-digest-time.r.saves-on-change · Every change saves at once, with no Save button
**When** a person changes a switch or picks a time, **the system shall** save it at once, with no Save button.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.grace-picks-8-00: Given Grace, a lawyer, is in Slack with her login email; Slack is Live; she has never set her notifications. When Grace opens Settings › Notifications, opens Send at, and picks 8:00 AM. Then the list opens scrolled to 9:00 AM with its tick, shows 7 hours at a time, and closes on her pick; there is no Save button; Matt's time is unchanged, and nothing in Slack's Home tab offers a time; read back: Grace closes Settings and opens it again and Send at shows 8:00 AM; her next digest comes at 8:00 her time, in Slack.

#### ai-agent-user-setting.set-digest-time.r.send-at-greyed · Send at is greyed while no live kind has the digest on
**While** no kind whose switch the person has on for the daily digest has a Live plugin, **the system shall** grey Send at.
- Status: decided.
- Example ai-agent-user-setting.set-digest-time.x.lena-turns-gmail-on: Given Slack and Gmail 2 are Live; Gmail, the older Gmail plugin, is Live too; no Teams or Outlook plugin is Live; Lena, a legal admin, has no Slack account and has never set her notifications. When Lena opens Settings › Notifications and turns Gmail on for Daily digest. Then the rows start with Slack and Microsoft Teams on and Gmail and Outlook off; Microsoft Teams and Outlook are greyed with Disconnected by your admin, off and disabled; Send at is greyed until she turns Gmail on; her next digest is one email from Gmail's mailbox, the oldest live one, and nothing in Slack, where she is not found; read back: once an Outlook plugin goes Live, the Outlook row is no longer greyed and shows off, as she left it.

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

- **changed-while-open**: [ai-agent-user-setting.set-digest-time.r.saves-on-change](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Every change saves at once, with no Save button (decided).
- **copy**: n/a, a person's settings are never copied.
- **deleted-link**: [ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · A kind with no live plugin is greyed, says Disconnected by your admin, and keeps the person's choice (decided).
- **empty-input**: [ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · The digest time of a person who never picked one (decided; answered: q.ai-agent-user-setting-the-default-digest-time).
- **input-while-busy**: n/a, one control sets one value; a second pick while the first is saving is saved after it, and the later pick stands.
- **numeric-range**: [ai-agent-user-setting.set-digest-time.x.a-time-off-the-list](../part-9-settings/ai-agent-user-setting/set-digest-time.md). Given Grace's digest time is 8:00 AM. When a call that skips the list asks to set Grace's time to 25:00, then another asks for 7:05, then another for 11:00 PM. Then 25:00 and 7:05, not whole hours of the day, are refused and Grace's time stays 8:00 AM; 11:00 PM, the last hour, is kept; read back: Grace's next digest comes at 11:00 PM her time.
- **outside**: [ai-agent-user-setting.set-digest-time.r.where-it-is-picked](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · A person sets their digest on Clavia's Settings, one place for Slack and Teams (decided; answered: q.ai-agent-user-setting-where-the-digest-time-is-picked).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [ai-agent-user-setting.set-digest-time.r.the-times-offered](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Send at is a list of the 24 hours, opening at the picked one (decided).
- **same-time**: [legal-request.send-daily-digest.r.one-a-day](../part-4-requests/legal-request/send-daily-digest.md) · One digest a person a working day (decided; answered: q.legal-request-digest-one-a-day).
- **scope**: [ai-agent-user-setting.set-digest-time.r.send-at-greyed](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Send at is greyed while no live kind has the digest on (decided).
- **server-check**: [ai-agent-user-setting.set-digest-time.x.a-time-off-the-list](../part-9-settings/ai-agent-user-setting/set-digest-time.md). Given Grace's digest time is 8:00 AM. When a call that skips the list asks to set Grace's time to 25:00, then another asks for 7:05, then another for 11:00 PM. Then 25:00 and 7:05, not whole hours of the day, are refused and Grace's time stays 8:00 AM; 11:00 PM, the last hour, is kept; read back: Grace's next digest comes at 11:00 PM her time.
- **time**: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Each person picks their own digest hour (decided).
- **who-may**: [ai-agent-user-setting.set-digest-time.r.who-has-notification-settings](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Who has notification settings (decided; answered: q.ai-agent-user-setting-who-has-notification-settings).
- **who-receives**: [ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind](../part-9-settings/ai-agent-user-setting/set-digest-time.md) · Each message goes to each plugin kind whose switch is on, Slack and Teams on and email off at the start (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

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
- [q.legal-request-digest-one-a-day](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): The timer may run twice, a person may change their time after today's digest went, and Slack or Teams may refuse a digest. What happens? If no answer: at most one digest a person a working day, a refused one tried until 11:00 their time and then skipped, and a changed time starting the next working morning once today's has gone.

See also: [the ai-agent-user-setting page](../part-9-settings/ai-agent-user-setting/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

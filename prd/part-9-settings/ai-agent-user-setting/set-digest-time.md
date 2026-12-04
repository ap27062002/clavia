---
id: ai-agent-user-setting.set-digest-time
kind: action
thing: ai-agent-user-setting
verb: update
title: Set my notifications on Settings › Notifications, where each message comes and when the digest arrives
feature: feat.intake-channels.scope.digest-time
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.notifications-switch, screen.settings.notifications-send-at]
started_by: []
touches: []
writes_fields: [ai-agent-user-setting.f.digest-time, ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Set my notifications on Settings › Notifications, where each message comes and when the digest arrives

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/ai-agent-user-setting-set-digest-time.md](../../answers/ai-agent-user-setting-set-digest-time.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time · Each person picks their own digest hour
**When** a person picks a time for their daily digest, **the system shall** keep it as that person's digest time, read in their own time zone, and accept one of the 24 whole hours of the day, 12:00 AM to 11:00 PM, and nothing else.

```rule
id: ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time
ears: event
uses: [ai-agent-user-setting.f.digest-time, ai-agent-user-setting.f.id, ai-agent-user-setting.f.user-id]
cases: [numeric-range, server-check]
states: []
level: main
status: decided
decision: dec.2026-12-02.digest-times-are-hourly
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-00, ai-agent-user-setting.set-digest-time.x.a-time-off-the-list]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Options: every hour of the day, 12:00 AM to 11:00 PM (24 options). Default 9:00 AM."
  - pm:request-2026-12-02-settings-plugins.md "Yes, hourly (Recommended)"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time"
```

Her answer of 2026-11-27 allowed any minute of the day (pm:answers.md "lets keep it any time they can
pick throughout the day"); on 2026-12-02 she took the whole hours instead.

#### ai-agent-user-setting.set-digest-time.r.the-times-offered · Send at is a list of the 24 hours, opening at the picked one
**When** a person opens Send at, **the system shall** show the 24 hours as a list as wide as the field, 7 at a time and scrolling for the rest, scrolled to the picked time with a tick on it, close the list and save on a pick, and close it unchanged on a click outside.

```rule
id: ai-agent-user-setting.set-digest-time.r.the-times-offered
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [outside-value]
states: []
level: edge
status: decided
decision: dec.2026-12-02.digest-times-are-hourly
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-00]
sources:
  - pm:request-2026-12-02-settings-plugins.md "The list matches the field's width, shows 7 options at a time and scrolls for the rest."
  - pm:request-2026-12-02-settings-plugins.md "On open it scrolls to the selected time, which carries a tick."
  - pm:request-2026-12-02-settings-plugins.md "Picking a time closes the list and saves. Clicking outside closes it without change."
```

#### ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick · The digest time of a person who never picked one
**While** a person has never picked a digest time, **the system shall** send their digest at 9:00 AM in their own time zone.

```rule
id: ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick
ears: state
uses: [ai-agent-user-setting.f.digest-time]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.ai-agent-user-setting-the-default-digest-time]
examples: [ai-agent-user-setting.set-digest-time.x.matt-never-picked]
sources:
  - pm:answers.md "9:00, as the prototype shows"
  - proto:slack-v2/slack.html "p.digestAt || '9:00'"
```

#### ai-agent-user-setting.set-digest-time.r.where-it-is-picked · A person sets their digest on Clavia's Settings, one place for Slack and Teams
**When** a person wants to set their notifications, **the system shall** offer them in the Clavia app, on Settings › Notifications, one place for every plugin, and nowhere in Slack or Teams.

```rule
id: ai-agent-user-setting.set-digest-time.r.where-it-is-picked
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [outside]
states: []
level: main
status: decided
decision: dec.2026-11-27.the-digest-time-is-set-on-clavias-settings
questions: [q.ai-agent-user-setting-where-the-digest-time-is-picked]
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-00]
sources:
  - pm:answers.md "in the Clavia app, on Settings, one place for Slack and Teams, so nothing per-person is set in Teams"
```

So feat.intake-channels.scope.teams-not-in-this-version stands as it was: no per-person setting is
made in Teams. The prototypes' pickers, Daily digest time on Clavia's Home tab in Slack
(proto:slack-v2/slack.html "Daily digest time") and Digest time in Clavia's settings in Teams
(proto:teams-v1/teams.html "label: pt('Digest time')"), are not taken.

#### ai-agent-user-setting.set-digest-time.r.where-it-is-kept · Where the digest time is stored
**When** a person picks a time, **the system shall** store it on their own profile row, as the digest time, beside the day their last digest went. Not settled: q.ai-agent-user-setting-where-the-digest-time-is-kept.

```rule
id: ai-agent-user-setting.set-digest-time.r.where-it-is-kept
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [part-done]
states: []
level: main
status: unknown
decision: none
questions: [q.ai-agent-user-setting-where-the-digest-time-is-kept]
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-00]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time"
```

#### ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets · Two notifications, each with a row per plugin kind
**When** a person opens Settings › Notifications, **the system shall** show Requests assigned to me, A message when a request is given to you, with four rows, Slack, Microsoft Teams, Gmail and Outlook, each with its logo, name and switch; and Daily digest, One message with where your requests stand, with a first row, a clock, Send at and the time list, then the same four rows; and no row for Word.

```rule
id: ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets
ears: event
uses: [ai-agent-user-setting.f.digest-time, ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
cases: [empty-input, outside]
states: []
level: main
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-00, ai-agent-user-setting.set-digest-time.x.sam-turns-the-message-off, ai-agent-user-setting.set-digest-time.x.matt-never-picked]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Requests assigned to me"
  - pm:request-2026-12-02-settings-plugins.md "A message when a request is given to you"
  - pm:request-2026-12-02-settings-plugins.md "One message with where your requests stand"
  - pm:request-2026-12-02-settings-plugins.md "One row per notification plugin: Slack, Microsoft Teams, Gmail, Outlook (Word is not a notification channel)."
  - pm:request-2026-12-02-settings-plugins.md "First row: clock icon, Send at, and a time dropdown."
  - pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)"
```

Before 2026-12-02 each message was one switch for Slack and Teams
(dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off), with a switch
for email beside it from 2026-12-01.

#### ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message · Removed: each message had a switch for Slack and Teams and a switch for email
**When** a person opens their notification settings, **the system shall** give the daily digest and the assignment message each a switch for Slack and Teams and a switch for email.

```rule
id: ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [empty-input]
states: []
level: main
status: removed
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: []
examples: []
sources:
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "Person picks per channel (Recommended)"
```

Removed on 2026-12-02: one switch per plugin kind replaces it, email off for everyone at the start
(ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind).

#### ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind · Each message goes to each plugin kind whose switch is on, Slack and Teams on and email off at the start
**When** a message is due to a person, **the system shall** send it in Slack, in Teams, by Gmail and by Outlook for each kind whose switch the person has on and that has a Live plugin, one each, an email going from the oldest live mailbox of that kind; and **while** a person has never set a switch, **the system shall** hold Slack and Microsoft Teams on and Gmail and Outlook off.

```rule
id: ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind
ears: event
uses: [ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
cases: [empty-input, who-receives]
states: []
level: main
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.lena-turns-gmail-on]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Requests assigned to me and Daily digest: on for messaging apps (Slack, Microsoft Teams), off for email (Gmail, Outlook)."
  - pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "One row per kind (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "emails go from the oldest live mailbox of that kind; Gmail and Outlook both on means one email from each"
```

#### ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin · A kind with no live plugin is greyed, says Disconnected by your admin, and keeps the person's choice
**While** no plugin of a kind is Live, **the system shall** grey that kind's row, show Disconnected by your admin under its name, show its switch off and disabled, and keep the person's choice to bring back once a plugin of that kind is Live again; a kind is Live while any plugin of it is.

```rule
id: ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin
ears: state
uses: [ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.lena-turns-gmail-on]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Its row is greyed out"
  - pm:request-2026-12-02-settings-plugins.md "Disconnected by your admin"
  - pm:request-2026-12-02-settings-plugins.md "The user's previous choice is kept and comes back when the legal admin reconnects the plugin."
  - pm:request-2026-12-02-settings-plugins.md "a kind is on while any instance of it is live"
  - pm:request-2026-12-02-settings-plugins.md "A non-admin's notification for a plugin can be switched on only while a legal admin keeps that plugin connected."
```

#### ai-agent-user-setting.set-digest-time.r.saves-on-change · Every change saves at once, with no Save button
**When** a person changes a switch or picks a time, **the system shall** save it at once, with no Save button.

```rule
id: ai-agent-user-setting.set-digest-time.r.saves-on-change
ears: event
uses: [ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook, ai-agent-user-setting.f.digest-time]
cases: [changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-00]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Settings save as soon as they change; there is no Save button."
```

#### ai-agent-user-setting.set-digest-time.r.send-at-greyed · Send at is greyed while no live kind has the digest on
**While** no kind whose switch the person has on for the daily digest has a Live plugin, **the system shall** grey Send at.

```rule
id: ai-agent-user-setting.set-digest-time.r.send-at-greyed
ears: state
uses: [ai-agent-user-setting.f.digest-time, ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
cases: [scope]
states: []
level: edge
status: decided
decision: dec.2026-12-02.digest-times-are-hourly
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.lena-turns-gmail-on]
sources:
  - pm:request-2026-12-02-settings-plugins.md "The Send at row is greyed out when no plugin has the digest switched on and is live."
```

#### ai-agent-user-setting.set-digest-time.r.who-has-notification-settings · Who has notification settings
**When** a person opens Clavia's Settings, **the system shall** show the notification settings to anyone signed in, a person on the Non-Legal side too.

```rule
id: ai-agent-user-setting.set-digest-time.r.who-has-notification-settings
ears: event
uses: [ai-agent-user-setting.f.user-id]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-11-27.anyone-signed-in-has-notification-settings
questions: [q.ai-agent-user-setting-who-has-notification-settings]
examples: [ai-agent-user-setting.set-digest-time.x.priya-has-the-settings]
sources:
  - pm:answers.md "anyone signed in, a Non-Legal person too"
```

A person on the Non-Legal side is normally assigned nothing, so, with the digest on until they turn
it off, their digest says nothing is assigned to them today, every working day, unless they turn it
off (legal-request.send-daily-digest.r.nothing-needs-you). The Slack prototype showed these settings
to people in legal only (proto:slack-v2/slack.html "LEGAL_IDS.includes(W.me) ? ['assigned', 'reply', 'approval', 'reminders', 'digest']");
that is not taken.

## 3. Examples

```example
id: ai-agent-user-setting.set-digest-time.x.lena-turns-gmail-on
rules: [ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind, ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin, ai-agent-user-setting.set-digest-time.r.send-at-greyed]
case: empty-input
states: []
given:
  - Slack and Gmail 2 are Live; Gmail, the older Gmail plugin, is Live too; no Teams or Outlook plugin is Live
  - Lena, a legal admin, has no Slack account and has never set her notifications
when: Lena opens Settings › Notifications and turns Gmail on for Daily digest
then:
  - the rows start with Slack and Microsoft Teams on and Gmail and Outlook off; Microsoft Teams and Outlook are greyed with Disconnected by your admin, off and disabled
  - Send at is greyed until she turns Gmail on
  - her next digest is one email from Gmail's mailbox, the oldest live one, and nothing in Slack, where she is not found
  - read back: once an Outlook plugin goes Live, the Outlook row is no longer greyed and shows off, as she left it
proof: none
```


```example
id: ai-agent-user-setting.set-digest-time.x.grace-picks-8-00
rules: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time, ai-agent-user-setting.set-digest-time.r.the-times-offered, ai-agent-user-setting.set-digest-time.r.where-it-is-picked, ai-agent-user-setting.set-digest-time.r.where-it-is-kept, ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, ai-agent-user-setting.set-digest-time.r.saves-on-change]
case: who-may
states: []
given:
  - Grace, a lawyer, is in Slack with her login email; Slack is Live; she has never set her notifications
when: Grace opens Settings › Notifications, opens Send at, and picks 8:00 AM
then:
  - the list opens scrolled to 9:00 AM with its tick, shows 7 hours at a time, and closes on her pick; there is no Save button
  - Matt's time is unchanged, and nothing in Slack's Home tab offers a time
  - read back: Grace closes Settings and opens it again and Send at shows 8:00 AM; her next digest comes at 8:00 her time, in Slack
proof: none
```

```example
id: ai-agent-user-setting.set-digest-time.x.a-time-off-the-list
rules: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time]
case: numeric-range
states: []
given:
  - Grace's digest time is 8:00 AM
when: a call that skips the list asks to set Grace's time to 25:00, then another asks for 7:05, then another for 11:00 PM
then:
  - 25:00 and 7:05, not whole hours of the day, are refused and Grace's time stays 8:00 AM
  - 11:00 PM, the last hour, is kept
  - read back: Grace's next digest comes at 11:00 PM her time
proof: none
```

```example
id: ai-agent-user-setting.set-digest-time.x.matt-never-picked
rules: [ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick, ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets]
case: empty-input
states: []
given:
  - Matt, a lawyer, has never set his daily digest; his Teams profile is in Asia/Kolkata
when: a working day comes
then:
  - Matt's digest comes at 9:00 AM Kolkata time, in Teams, its switch being on until he turns it off
  - read back: Matt's Settings › Notifications shows Send at 9:00 AM
proof: none
```

```example
id: ai-agent-user-setting.set-digest-time.x.priya-has-the-settings
rules: [ai-agent-user-setting.set-digest-time.r.who-has-notification-settings]
case: who-may
states: []
given:
  - Priya is on the Non-Legal side, in Slack with her login email, asked for three open requests, has nothing assigned to her, and has never set her notifications
when: Priya opens Settings in Clavia, and later turns the daily digest off there
then:
  - she sees her notification settings, the daily digest on at 9:00 and the assignment message on
  - before she turns it off, her digest on a working day says Nothing is assigned to you today.
  - read back: after she turns it off, Priya's direct message with Clavia holds no digest on the next working day, and Settings shows the daily digest off
proof: none
```

```example
id: ai-agent-user-setting.set-digest-time.x.sam-turns-the-message-off
rules: [ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets]
case: empty-input
states: []
given:
  - Sam, a lawyer in Slack, has never set his notifications; Slack is Live
when: Sam opens Settings › Notifications and turns Slack off under Requests assigned to me, leaving Daily digest as it is
then:
  - Notifications shows Slack off under Requests assigned to me and on under Daily digest
  - read back: Sam closes Settings and opens it again and it shows the same; a request then assigned to him sends him no assignment message, and his next digest lists it
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a person who changes their time after today's digest went gets the new time from the next
working day, which is legal-request.send-daily-digest.r.one-a-day. The switches are not built, so
nobody holds a stored value yet; when they are, every person starts with Slack and Microsoft Teams on
and Gmail and Outlook off, and 9:00 AM (ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| ai-agent-user-setting.set-digest-time.k.same-time | same-time | legal-request.send-daily-digest.r.one-a-day |
| ai-agent-user-setting.set-digest-time.k.copy | copy | n/a: a person's settings are never copied |
| ai-agent-user-setting.set-digest-time.k.outside | outside | ai-agent-user-setting.set-digest-time.r.where-it-is-picked |
| ai-agent-user-setting.set-digest-time.k.who-may | who-may | ai-agent-user-setting.set-digest-time.r.who-has-notification-settings |
| ai-agent-user-setting.set-digest-time.k.time | time | ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time |
| ai-agent-user-setting.set-digest-time.k.empty-input | empty-input | ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick |
| ai-agent-user-setting.set-digest-time.k.deleted-link | deleted-link | ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin |
| ai-agent-user-setting.set-digest-time.k.who-receives | who-receives | ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind |
| ai-agent-user-setting.set-digest-time.k.scope | scope | ai-agent-user-setting.set-digest-time.r.send-at-greyed |
| ai-agent-user-setting.set-digest-time.k.server-check | server-check | ai-agent-user-setting.set-digest-time.x.a-time-off-the-list |
| ai-agent-user-setting.set-digest-time.k.outside-value | outside-value | ai-agent-user-setting.set-digest-time.r.the-times-offered |
| ai-agent-user-setting.set-digest-time.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| ai-agent-user-setting.set-digest-time.k.changed-while-open | changed-while-open | ai-agent-user-setting.set-digest-time.r.saves-on-change |
| ai-agent-user-setting.set-digest-time.k.input-while-busy | input-while-busy | n/a: one control sets one value; a second pick while the first is saving is saved after it, and the later pick stands |
| ai-agent-user-setting.set-digest-time.k.numeric-range | numeric-range | ai-agent-user-setting.set-digest-time.x.a-time-off-the-list |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.notifications: Notifications; Requests assigned to me; A message when a request is given to you; Daily digest; One message with where your requests stand; Send at; Slack; Microsoft Teams; Gmail; Outlook; Disconnected by your admin; 9:00 AM.

## 8. Open questions

```question
id: q.ai-agent-user-setting-where-the-digest-time-is-picked
blocks: [ai-agent-user-setting.set-digest-time.r.where-it-is-picked]
ask: Where does a person pick their digest time? Your Teams request of 2026-11-25 put "Per-person notification settings in Teams" out of this version, and the prototypes put a digest-time picker in Teams as well as in Slack.
options: [in Slack on Clavia's Home tab and in Teams in Clavia's own settings, as the prototypes show, with one time for both; this lets one per-person setting into Teams and the rest of the notification settings stay out | in the Clavia app, on Settings, one place for Slack and Teams, so nothing per-person is set in Teams | in Slack only, and a Teams user keeps the default time]
recommended: in Slack on Clavia's Home tab and in Teams in Clavia's own settings, as the prototypes show, with one time for both; this lets one per-person setting into Teams and the rest of the notification settings stay out
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "in the Clavia app, on Settings, one place for Slack and Teams, so nothing per-person is set in Teams"
```

```question
id: q.ai-agent-user-setting-where-the-digest-time-is-kept
blocks: [ai-agent-user-setting.set-digest-time.r.where-it-is-kept]
ask: A person's digest time, and the day their last digest went, have to be stored. Where?
options: [two new fields on the person's profile row, the enterprise chat app's record Settings › General already saves; a new per-person record of Legal Brain's own for notification settings; Slack's and Teams' own stores for the app, one copy in each]
recommended: two new fields on the person's profile row, the enterprise chat app's record Settings › General already saves
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
answer: none
```

```question
id: q.ai-agent-user-setting-which-digest-times-are-offered
blocks: [ai-agent-user-setting.set-digest-time.r.the-times-offered]
ask: Between 8:00 and 10:00, which times can a person pick?
options: [every half hour, 8:00, 8:30, 9:00, 9:30 and 10:00, as the prototype shows; every hour, 8:00, 9:00 and 10:00; any minute]
recommended: every half hour, 8:00, 8:30, 9:00, 9:30 and 10:00, as the prototype shows
default_if_no_answer: every half hour, 8:00, 8:30, 9:00, 9:30 and 10:00, as the prototype shows
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "lets keep it any time they can pick throughout the day. Not only 8:00 - 10 :00 am"
```

```question
id: q.ai-agent-user-setting-the-default-digest-time
blocks: [ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick]
ask: What time does a person's digest come before they pick one?
options: [9:00, as the prototype shows; 8:00; no digest until they pick a time]
recommended: 9:00, as the prototype shows
default_if_no_answer: 9:00, as the prototype shows
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "9:00, as the prototype shows"
```

```question
id: q.ai-agent-user-setting-who-has-notification-settings
blocks: [ai-agent-user-setting.set-digest-time.r.who-has-notification-settings]
ask: You said people set up in their settings which notifications they want, the daily digest among them. Who has those notification settings on Clavia's Settings? Only people on the Legal side are ever assigned a request, and a Non-Legal person's digest would always say nothing is assigned to them today.
options: [anyone on the Legal side (lawyers and legal admins); anyone signed in, a Non-Legal person too; legal admins only]
recommended: anyone on the Legal side (lawyers and legal admins)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "anyone signed in, a Non-Legal person too"
```

```question
id: q.ai-agent-user-setting-which-notifications-a-person-sets
blocks: [ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets]
ask: In a person's notification settings on Clavia's Settings, which notifications can they turn on or off, and is each on or off before they touch it? Today the book sends the assignment message for every assignment, and the digest to whoever has it on.
options: [the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off | the daily digest only, on until turned off; the assignment message always goes | the daily digest and the assignment message, both switchable, both off until the person turns one on]
recommended: the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off"
```

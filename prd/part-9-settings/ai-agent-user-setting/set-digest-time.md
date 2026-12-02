---
id: ai-agent-user-setting.set-digest-time
kind: action
thing: ai-agent-user-setting
verb: update
title: Set my daily digest on Clavia's Settings, whether it comes and the time of day it arrives
feature: feat.intake-channels.scope.digest-time
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.notifications-digest]
started_by: []
touches: []
writes_fields: [ai-agent-user-setting.f.digest-time, ai-agent-user-setting.f.digest-in-slack-and-teams, ai-agent-user-setting.f.digest-by-email, ai-agent-user-setting.f.assignment-in-slack-and-teams, ai-agent-user-setting.f.assignment-by-email]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Set my daily digest on Clavia's Settings, whether it comes and the time of day it arrives

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/ai-agent-user-setting-set-digest-time.md](../../answers/ai-agent-user-setting-set-digest-time.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time · Each person picks their own digest time, any time of the day
**When** a person picks a time for their daily digest, **the system shall** keep it as that person's digest time, read in their own time zone, and accept any time of the day, from 0:00 to 23:59, and nothing that is not a time of day.

```rule
id: ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time
ears: event
uses: [ai-agent-user-setting.f.digest-time, ai-agent-user-setting.f.id, ai-agent-user-setting.f.user-id]
cases: [numeric-range, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.ai-agent-user-setting-which-digest-times-are-offered]
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-30, ai-agent-user-setting.set-digest-time.x.a-time-off-the-list]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time"
  - pm:answers.md "lets keep it any time they can pick throughout the day"
```

A person sets only their own time, and nobody picks for somebody else. Her request said 8:00 to
10:00; her answer of 2026-11-27 widens it to the whole day. How the person in Slack or Teams is
known as an app user is the same as for the messages, by login email
(legal-activity.tell-the-assignee.r.no-slack-or-teams-match).

#### ai-agent-user-setting.set-digest-time.r.the-times-offered · Which times are offered
**When** the picker is shown, **the system shall** let the person pick any time of the day, to the minute, not only 8:00 to 10:00.

```rule
id: ai-agent-user-setting.set-digest-time.r.the-times-offered
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.ai-agent-user-setting-which-digest-times-are-offered]
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-30, ai-agent-user-setting.set-digest-time.x.a-time-off-the-list]
sources:
  - pm:answers.md "lets keep it any time they can pick throughout the day. Not only 8:00 - 10 :00 am"
```

Her answer was none of the offered options, which all stayed between 8:00 and 10:00: it widens the
range to the whole day. "Any time they can pick" is read as the option
any minute, over the whole day.

#### ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick · The digest time of a person who never picked one
**While** a person has never picked a digest time, **the system shall** send their digest at 9:00 in their own time zone.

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
**When** a person wants to set their daily digest, **the system shall** offer it in the Clavia app, on Settings, one place for Slack and Teams, and nowhere in Slack or Teams.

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
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-30]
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
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-30]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time"
```

#### ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets · Which notifications a person turns on or off, and how they start
**When** a person opens their notification settings on Clavia's Settings, **the system shall** show the daily digest, with its time, and the assignment message (legal-activity.tell-the-assignee), each switchable and each on in Slack and Teams until the person turns it off; the email switch beside each is ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message.

```rule
id: ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets
ears: event
uses: [ai-agent-user-setting.f.digest-time, ai-agent-user-setting.f.digest-in-slack-and-teams, ai-agent-user-setting.f.assignment-in-slack-and-teams]
cases: [empty-input, outside]
states: []
level: main
status: decided
decision: dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off
questions: [q.ai-agent-user-setting-which-notifications-a-person-sets]
examples: [ai-agent-user-setting.set-digest-time.x.grace-picks-8-30, ai-agent-user-setting.set-digest-time.x.matt-never-picked, ai-agent-user-setting.set-digest-time.x.sam-turns-the-message-off]
sources:
  - pm:answers.md "the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off"
```

The digest's switch is read by legal-request.send-daily-digest.r.who-gets-a-digest, the assignment
message's by legal-activity.tell-the-assignee.r.only-while-the-message-is-on. Where the two on or
off values are stored goes with q.ai-agent-user-setting-where-the-digest-time-is-kept.

**Review tables add two notices to these switches, and whether the switches reach them is open.** Their
rows join each digest (legal-request.send-daily-digest.r.a-section-for-review-table-rows), and a person given rows is told in
the app and by email (legal-review-row.tell-the-assignee). Whether the digest switch covers that
section and the assignment switch the review-table assignment, or those notices are always sent, or a
switch of their own is added, is legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off,
waiting on q.legal-review-notices-and-the-switches, which the PM team has left for a later round. Until it is answered this page offers the same two
switches, and no switch of its own for review tables.

#### ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message · Each message has a switch for Slack and Teams and a switch for email
**When** a person opens their notification settings, **the system shall** give the daily digest and the assignment message each a switch for Slack and Teams and a switch for email, keep each switch as the person last set it, and, until they set it, hold the Slack and Teams switch on and the email switch on only while Clavia cannot find them by their login email in a connected Slack or Teams, worked out each time the message goes.

```rule
id: ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message
ears: event
uses: [ai-agent-user-setting.f.digest-in-slack-and-teams, ai-agent-user-setting.f.digest-by-email, ai-agent-user-setting.f.assignment-in-slack-and-teams, ai-agent-user-setting.f.assignment-by-email]
cases: [empty-input, who-receives]
states: []
level: main
status: decided
decision: dec.2026-12-01.digest-and-assignment-by-email-person-picks
questions: []
examples: [ai-agent-user-setting.set-digest-time.x.lena-has-email-on-and-grace-off]
sources:
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "Person picks per channel (Recommended)"
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "each person turns Slack/Teams and email on or off for each message"
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "email is on by default only for people Clavia can't find in Slack or Teams"
```

The email goes from legal's connected Outlook or Gmail mailbox, so with no mailbox connected an email
switch that is on sends nothing (legal-request.send-daily-digest.r.by-email-from-legals-mailbox,
legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox). A person found in Slack or Teams
later, with the email switch never touched, gets no more emails from that point; a switch the person
did touch stays as they left it. The digest time serves both switches.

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
id: ai-agent-user-setting.set-digest-time.x.lena-has-email-on-and-grace-off
rules: [ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message]
case: empty-input
states: []
given:
  - Slack and legal's Outlook mailbox are connected; Grace, a lawyer, is in Slack with her login email; Lena, a legal admin, has no Slack account with hers
  - neither has ever set their notifications
when: each opens their notification settings on Clavia's Settings
then:
  - Grace sees the daily digest and the assignment message each on for Slack and Teams and off for email
  - Lena sees each on for Slack and Teams and on for email
  - Grace turns the digest's email switch on
  - read back: Grace's next digest comes in Slack and by email; Lena's comes by email only, as she is in no Slack
proof: none
```


```example
id: ai-agent-user-setting.set-digest-time.x.grace-picks-8-30
rules: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time, ai-agent-user-setting.set-digest-time.r.the-times-offered, ai-agent-user-setting.set-digest-time.r.where-it-is-picked, ai-agent-user-setting.set-digest-time.r.where-it-is-kept, ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets]
case: who-may
states: []
given:
  - Grace, a lawyer, is in Slack with her login email, and has never set her daily digest
when: Grace opens Settings in Clavia and, in her notification settings, sets the daily digest's time to 8:30
then:
  - Settings shows the daily digest on at 8:30, and the assignment message on, and Grace's digest time is 8:30
  - Matt's time is unchanged, and nothing in Slack's Home tab offers a time
  - read back: Grace closes Settings and opens it again and it shows 8:30; her next digest comes at 8:30 her time, in Slack
proof: none
```

```example
id: ai-agent-user-setting.set-digest-time.x.a-time-off-the-list
rules: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time, ai-agent-user-setting.set-digest-time.r.the-times-offered]
case: numeric-range
states: []
given:
  - Grace's digest time is 8:30
when: a call that skips the picker asks to set Grace's time to 25:00, then another asks for 7:05, then another for 23:59
then:
  - 25:00, not a time of day, is refused and Grace's time stays 8:30
  - 7:05 is kept, then 23:59, the last minute of the day, is kept
  - read back: Grace's next digest comes at 23:59 her time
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
  - Matt's digest comes at 9:00 Kolkata time, the digest being on until he turns it off
  - read back: Matt's notification settings on Clavia's Settings show the daily digest on at 9:00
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
  - Sam, a lawyer in Slack, has never set his notifications
when: Sam opens Settings in Clavia and turns the assignment message off, leaving the daily digest as it is
then:
  - Settings shows the daily digest on and the assignment message off
  - read back: Sam closes Settings and opens it again and it shows the same; a request then assigned to him sends him no assignment message, and his next digest lists it
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a person who changes their time after today's digest went gets the new time from the next
working day, which is legal-request.send-daily-digest.r.one-a-day. The switches for Slack and Teams
and for email (2026-12-01) are not built, so nobody holds a stored value yet; when they are, every
person starts with the defaults: Slack and Teams on for both messages, and email on only for people
Clavia cannot find in a connected Slack or Teams
(ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| ai-agent-user-setting.set-digest-time.k.same-time | same-time | legal-request.send-daily-digest.r.one-a-day |
| ai-agent-user-setting.set-digest-time.k.copy | copy | n/a: a person's settings are never copied |
| ai-agent-user-setting.set-digest-time.k.outside | outside | ai-agent-user-setting.set-digest-time.r.where-it-is-picked |
| ai-agent-user-setting.set-digest-time.k.who-may | who-may | ai-agent-user-setting.set-digest-time.r.who-has-notification-settings |
| ai-agent-user-setting.set-digest-time.k.time | time | ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time |
| ai-agent-user-setting.set-digest-time.k.empty-input | empty-input | ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick |
| ai-agent-user-setting.set-digest-time.k.deleted-link | deleted-link | n/a: it links to nothing; a person Clavia cannot match to an app user by email is legal-activity.tell-the-assignee.r.no-slack-or-teams-match |
| ai-agent-user-setting.set-digest-time.k.server-check | server-check | ai-agent-user-setting.set-digest-time.x.a-time-off-the-list |
| ai-agent-user-setting.set-digest-time.k.outside-value | outside-value | ai-agent-user-setting.set-digest-time.r.the-times-offered |
| ai-agent-user-setting.set-digest-time.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| ai-agent-user-setting.set-digest-time.k.changed-while-open | changed-while-open | n/a: the digest time is one value a person sets for themselves only; a pick from a second open Settings is saved like any other, and the later pick stands, as for the profile boxes (ai-agent-user-setting.save-profile-field.x.two-tabs) |
| ai-agent-user-setting.set-digest-time.k.input-while-busy | input-while-busy | n/a: one control sets one value; a second pick while the first is saving is saved after it, and the later pick stands |
| ai-agent-user-setting.set-digest-time.k.numeric-range | numeric-range | ai-agent-user-setting.set-digest-time.x.a-time-off-the-list |

## 7. Screen text that must match
None: the control, screen.settings.notifications-digest, is not built. It holds the daily digest with its
time and the assignment message, each with a switch for Slack and Teams and one for email; their
exact words are set when it is built.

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

---
id: legal-request.send-daily-digest
kind: action
thing: legal-request
verb: domain
title: Send each person a daily digest of the work assigned to them, every working day at their time, in Slack and Teams
feature: feat.intake-channels.scope.daily-digest
who_may: [actor.daily-digest-timer]
started_from: [actor.daily-digest-timer]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-intake-settings, ai-agent-user-setting, legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Send each person a daily digest of the work assigned to them, every working day at their time, in Slack and Teams

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-send-daily-digest.md](../../answers/legal-request-send-daily-digest.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Every working day, at the time each person picked, Clavia
sends them one direct message in Slack and in Teams: a digest of the work assigned to them. It
greets them by first name, says it is their daily digest for the day, and lists their requests in a
table, each with its number, what it is, its status, when it is due, and who it came from or who it
waits on, with a way to open each in Clavia. After the requests comes a section for the review-table
rows assigned to them (legal-request.send-daily-digest.r.a-section-for-review-table-rows). The time is the person's own
(ai-agent-user-setting.set-digest-time), any time of the day, in their own time zone.

The digest is Nishtha Sharma's ask of 2026-11-27, from the Slack prototype. On cards she chose
that Slack and Teams both get it, that it holds requests and obligations, and that each person picks
the time. On cards the same day she answered how it works:

- **Who gets it.** A person gets it only while it is on in their notification settings, which they
  set themselves on Clavia's Settings; a person with nothing assigned still gets one,
  saying so (dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings).
  Everyone has the switch, and it starts on
  (dec.2026-11-27.anyone-signed-in-has-notification-settings,
  dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off).
- **Requests, then review-table rows; obligations later.** The book has no obligation record, so
  obligations join the digest once the book defines them. Since the Review tables request of
  2026-11-30 the digest also has a section for the review-table rows assigned to the person, after
  their requests (dec.2026-11-30.the-daily-digest-has-a-review-table-section, which replaces the
  27 November decision and carries its obligations line over).
- **Any time of the day.** Her request said 8:00 to 10:00; her answer widens it to any time of the
  day (pm:answers.md "lets keep it any time they can pick throughout the day"). So the digest is no
  longer a morning message: it comes **every working day at the person's time**, which the book said
  before as "every working morning".

A timer starts it (actor.daily-digest-timer). In Teams the message also shows in the person's
Activity feed (legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed).

## 2. Rules

#### legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them · A digest lists that person's own requests first, then their review-table section, and nothing of anyone else's
**When** a person's digest is sent, **the system shall** list first the requests assigned to that person, and only those, and then the section for the review-table rows assigned to them (legal-request.send-daily-digest.r.a-section-for-review-table-rows).

```rule
id: legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them
ears: event
uses: [legal-request.f.assignee, legal-request.f.removed, legal-review-row.f.assignee]
cases: [outside, scope, who-may]
states: []
status: decided
decision: dec.2026-11-30.the-daily-digest-has-a-review-table-section
questions: []
examples: [legal-request.send-daily-digest.x.grace-gets-her-digest, legal-request.send-daily-digest.x.grace-has-review-table-rows]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "tasks assigned to that person is comes as daily digest"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "the tasks assigned to them: their requests (what is due, what is new, what is waiting) and their"
  - pm:request-2026-11-30-review-tables.md "the digest gains a section for the review-table rows assigned to the person, after their requests"
```

Every request it lists is one the person may already read, because it is assigned to them
(legal-request.r.who-may-read-a-request). A deleted request is not listed.

#### legal-request.send-daily-digest.r.a-section-for-review-table-rows · After the requests, a section for the review-table rows assigned to the person
**When** a person's digest is sent and review-table rows are assigned to them, **the system shall** add, after their requests, a section for those rows, with a way to open each table at the person's own rows (legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows), and nothing of a row assigned to anyone else.

```rule
id: legal-request.send-daily-digest.r.a-section-for-review-table-rows
ears: event
uses: [legal-review-row.f.assignee, legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows]
cases: [outside, scope, who-may]
states: [legal-review-row.s.assigned]
level: main
status: decided
decision: dec.2026-11-30.the-daily-digest-has-a-review-table-section
questions: []
examples: [legal-request.send-daily-digest.x.grace-has-review-table-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "the digest gains a section for the review-table rows assigned to the person, after their requests"
  - pm:request-2026-11-30-review-tables.md "The person is told **in the app at once, in their daily digest, and by email straight away**:"
```

The digest's switch covers this section as it covers the requests
(legal-request.send-daily-digest.r.who-gets-a-digest); whether it also answers to a review-table switch
is q.legal-review-notices-and-the-switches. What each line of the section shows, and which rows it
lists, is legal-request.send-daily-digest.r.what-the-review-table-section-shows.

#### legal-request.send-daily-digest.r.what-the-review-table-section-shows · One line a table, with how many of the person's rows wait for review
**When** the review-table section is built, **the system shall** show one line for each active table the person may open where rows are assigned to them, with the table's name, how many of those rows still have an answer that needs review, and the link to their rows, leaving out a table that is Archived, deleted or no longer shared with them; a person with rows and no requests gets the section with no request table.

```rule
id: legal-request.send-daily-digest.r.what-the-review-table-section-shows
ears: event
uses: [legal-review-row.f.assignee, legal-review-table.f.name, legal-review-table.c.may-see]
cases: [scope, figures, empty-input]
states: [legal-review-table.s.active]
level: edge
status: unknown
decision: none
questions: [q.legal-request-digest-what-the-review-table-section-shows]
examples: [legal-request.send-daily-digest.x.grace-has-review-table-rows, legal-request.send-daily-digest.x.only-review-table-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "the digest gains a section for the review-table rows assigned to the person, after their requests"
```

The request names the section and its place, not its lines. The PM team has not yet settled how the digest works
and kept the section's lines for later, so the question stays open and nothing here is decided. The table's name and the link follow the
assignment notice (legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table),
which never carries a document's words or an answer.

#### legal-request.send-daily-digest.r.every-working-morning-at-their-time · The digest goes every working day, at the time the person picked, in their own time zone
**When** it is a working day and the person's picked time comes in their own time zone, **the system shall** send them their digest as a direct message from Clavia: in Slack in their direct message with Clavia, and in Teams in their 1:1 chat with Clavia.

```rule
id: legal-request.send-daily-digest.r.every-working-morning-at-their-time
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [time, outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.send-daily-digest.x.grace-gets-her-digest, legal-request.send-daily-digest.x.an-evening-digest]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Every working morning, each person gets a direct message from Clavia listing"
  - pm:answers.md "lets keep it any time they can pick throughout the day"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Slack and Teams (Recommended)"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "from Clavia (Slack DM; Teams 1:1 chat with Clavia) saying it has been assigned to them, with the"
```

Her request said every working morning, between 8:00 and 10:00. Her answer of 2026-11-27 lets a
person pick any time of the day, so the digest goes every working day at that time, morning or not.
The Slack doc she named on 2026-11-28 says every working morning; on a card that day she kept the
person's own time (pm:request-2026-11-28-slack-message-formats.md "Person picks time (keep mine)").
The id keeps its old words.

#### legal-request.send-daily-digest.r.who-gets-a-digest · Who gets a daily digest: each person who has it on in their notification settings
**When** the digest runs, **the system shall** send one to each person, Legal or Non-Legal, whose digest switch is on, as it is until they turn it off, and who is found in a connected Slack or Teams, whether or not anything is assigned to them; nobody with it off gets one.

```rule
id: legal-request.send-daily-digest.r.who-gets-a-digest
ears: event
uses: [legal-request.f.assignee]
cases: [who-may, outside]
states: []
level: main
status: decided
decision: dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings
questions: [q.legal-request-digest-who-gets-it, q.ai-agent-user-setting-who-has-notification-settings, q.ai-agent-user-setting-which-notifications-a-person-sets]
examples: [legal-request.send-daily-digest.x.sam-turned-it-off, legal-request.send-daily-digest.x.matt-has-nothing]
sources:
  - pm:answers.md "People can set this up in the settings of what notifications they want"
  - pm:answers.md "anyone signed in, a Non-Legal person too"
  - pm:answers.md "both on until the person turns one off"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Every working morning, each person gets a direct message from Clavia listing"
```

Who has the switch, and how it starts, are ai-agent-user-setting.set-digest-time.r.who-has-notification-settings
and ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets.

#### legal-request.send-daily-digest.r.what-a-working-morning-is · What counts as a working day
**When** the digest runs, **the system shall** count a day as working when the workspace's working days and holiday list, set for Intake, say that date is a working day, the date being the person's own date in their time zone.

```rule
id: legal-request.send-daily-digest.r.what-a-working-morning-is
ears: event
uses: [legal-intake-settings.f.working-days, legal-intake-settings.f.holidays]
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-digest-what-a-working-morning-is]
examples: [legal-request.send-daily-digest.x.no-digest-on-a-holiday]
sources:
  - pm:answers.md "Intake's own working days and holiday list (the ones due dates are counted with), on the person's own date in their time zone"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Every working morning, each person gets a direct message from Clavia listing"
```

#### legal-request.send-daily-digest.r.whose-time-zone · Where the person's time zone is read from
**When** a person's digest time is worked out, **the system shall** read their time zone from their Slack or Teams profile when the digest runs, and keep no copy of it. Not settled: q.legal-request-digest-whose-time-zone.

```rule
id: legal-request.send-daily-digest.r.whose-time-zone
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [time, outside-value]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-request-digest-whose-time-zone]
examples: [legal-request.send-daily-digest.x.grace-gets-her-digest]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "time zone."
  - proto:slack-v2/slack.html "When your morning summary arrives, in your time zone."
```

#### legal-request.send-daily-digest.r.how-it-looks · The greeting, the day and the table
**When** a digest is sent, **the system shall** greet the person with Good morning and their first name, say Below is your daily digest of tasks for that day, and list the rows in a table with the columns Ref no, What, Status, Due and From / waiting on, each row with a way to open it in Clavia.

```rule
id: legal-request.send-daily-digest.r.how-it-looks
ears: event
uses: [legal-request.f.number, legal-request.f.title, legal-request.f.status, legal-request.f.due, legal-request.f.waiting-on, legal-request.f.submitter]
cases: [outside, outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.send-daily-digest.x.grace-gets-her-digest]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "are the reference for how the messages look"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "the tasks assigned to them: their requests (what is due, what is new, what is waiting) and their"
  - proto:slack-v2/slack.html "Good morning,"
  - proto:slack-v2/slack.html "Below is your daily digest of tasks for"
  - proto:slack-v2/slack.html "'Ref no', 'What', 'Status', 'Due', 'From / waiting on'"
```

Each row's What is the request's title. Status is the word legal's Intake list shows for it. From /
waiting on names the person who asked, or, while the request is Waiting, the side or person it
waits on. The open link takes the person to the request page in Clavia
(proto:teams-v1/teams.html "Below is your daily digest of tasks for"). The greeting is the
prototype's Good morning; a person who picks a later time still gets those words, as nothing in
her answers changes them. In Slack the digest is a box, as it has a header and a table
(legal-request.read-channel-ask.r.which-replies-go-in-a-box).

#### legal-request.send-daily-digest.r.which-requests-and-in-what-order · Which of their requests are listed, and in what order
**When** a digest is built, **the system shall** list every open request assigned to the person, new, in progress or waiting, and leave out the ones Done, Signed or Cancelled, soonest due first, with those that have no due date last.

```rule
id: legal-request.send-daily-digest.r.which-requests-and-in-what-order
ears: event
uses: [legal-request.f.status, legal-request.f.due, legal-request.f.assignee]
cases: [scope, figures]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-digest-which-requests-and-in-what-order]
examples: [legal-request.send-daily-digest.x.grace-gets-her-digest]
sources:
  - pm:answers.md "every open request assigned to them (New, In progress, Waiting), soonest due first and those with no due date last"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "the tasks assigned to them: their requests (what is due, what is new, what is waiting) and their"
```

#### legal-request.send-daily-digest.r.at-most-twelve-rows · Every row, however many
**When** a digest has many rows, **the system shall** list every one of them, however many, with no cut and no "more in Clavia" line.

```rule
id: legal-request.send-daily-digest.r.at-most-twelve-rows
ears: event
uses: [legal-request.f.assignee]
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-digest-more-than-twelve]
examples: [legal-request.send-daily-digest.x.fifteen-rows, legal-request.send-daily-digest.x.grace-gets-her-digest]
sources:
  - pm:answers.md "every row, however many"
```

The prototype shows the first twelve and then a line saying how many more there are
(proto:slack-v2/slack.html "rows.slice(0, 12)"); Nishtha Sharma did not take that cut. The id keeps
its old words.

#### legal-request.send-daily-digest.r.nothing-needs-you · A day with nothing assigned
**When** a person due a digest has nothing to list, **the system shall** still send it, saying Nothing is assigned to you today., with no table.

```rule
id: legal-request.send-daily-digest.r.nothing-needs-you
ears: event
uses: [legal-request.f.assignee]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-digest-nothing-to-list, q.legal-request-digest-who-gets-it]
examples: [legal-request.send-daily-digest.x.matt-has-nothing]
sources:
  - pm:answers.md "yes, saying"
  - pm:answers.md "If they dont have anything assigned they will just receive something along the lines of nothing is aissged to that person today"
```

Two of her answers name the words. Her pick on q.legal-request-digest-nothing-to-list was the
prototype's Nothing needs you today. (proto:slack-v2/slack.html "Nothing needs you today."); her own
words on q.legal-request-digest-who-gets-it say nothing is assigned to that person today. Her own
words win, said to the person: Nothing is assigned to you today.

#### legal-request.send-daily-digest.r.obligations-coming-up · No obligations, until the book defines them
**When** a digest is sent, **the system shall** list no obligations, only the person's requests and their review-table section, until the book defines obligations as a feature of their own.

```rule
id: legal-request.send-daily-digest.r.obligations-coming-up
ears: event
uses: [legal-request.f.assignee]
cases: [scope]
states: []
level: main
status: decided
decision: dec.2026-11-30.the-daily-digest-has-a-review-table-section
questions: [q.legal-request-digest-obligations-coming-up]
examples: [legal-request.send-daily-digest.x.no-obligation-rows-yet]
sources:
  - pm:answers.md "obligations join it once the book defines them"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Requests + obligations"
  - pm:request-2026-11-30-review-tables.md "a new decision replaces the 27 Nov one for this."
  - pm:request-2026-11-30-review-tables.md "the digest gains a section for the review-table rows assigned to the person, after their requests"
```

What the book holds today: a request carries an `obligations` column whose shape is not declared and
that no screen shows (legal-request.f.obligations, q.legal-request-undeclared-json-shapes), and the
Repository keeps reminders before an End date or a renewal out until a future feature called
Obligation (feat.repository-details.scope.reminders). Neither says who owns an obligation or when it
is coming up. When the book defines them, this rule changes. The id keeps its old words; the 27
November decision it named is replaced by dec.2026-11-30.the-daily-digest-has-a-review-table-section,
which keeps its obligations line. History: the 27 November answer read "the digest ships with requests only";
the plan check of 30 November ended the "requests only" part by adding the review-table section, and kept the
rest of that answer, that obligations join once the book defines them.

#### legal-request.send-daily-digest.r.when-both-are-connected · A person found in both Slack and Teams gets their digest in each
**When** a person due a digest is found in Slack and in Teams, both connected, **the system shall** send the digest in each.

```rule
id: legal-request.send-daily-digest.r.when-both-are-connected
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-slack-and-teams-both-connected]
examples: [legal-request.send-daily-digest.x.grace-gets-her-digest]
sources:
  - pm:answers.md "to both, so each app shows the same thing"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "both get the assignment message and the digest, so the two stay alike"
```

#### legal-request.send-daily-digest.r.no-slack-or-teams-match · No digest for a person Clavia cannot find
**If** a person due a digest cannot be found in a connected Slack or Teams by their login email, **then the system shall** send them no digest there.

```rule
id: legal-request.send-daily-digest.r.no-slack-or-teams-match
ears: unwanted
uses: [legal-request.f.assignee]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-no-slack-or-teams-match]
examples: [legal-request.send-daily-digest.x.lena-gets-none, legal-request.send-daily-digest.x.grace-gets-her-digest]
sources:
  - pm:answers.md "nothing is sent there, and the assignment stands"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Every working morning, each person gets a direct message from Clavia listing"
```

#### legal-request.send-daily-digest.r.one-a-day · One digest a person a working day
**When** the timer runs more than once, or the person changes their time after today's digest went, or Slack or Teams refuses the digest, **the system shall** send each person at most one digest a working day, try a refused digest again and skip that day once the time for trying is over, and start a changed time from the next working day when today's digest has already gone.

```rule
id: legal-request.send-daily-digest.r.one-a-day
ears: event
uses: [ai-agent-user-setting.f.digest-time]
cases: [same-time, call-fails, time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-digest-one-a-day]
remembers: the date of the person's last digest, until their next working day
examples: [legal-request.send-daily-digest.x.the-timer-runs-twice]
sources:
  - pm:answers.md "at most one digest a person a working day"
  - pm:answers.md "a changed time starting the next working morning once today's has gone"
```

Her pick also said a refused digest is tried "until 11:00 their time". That fitted a time between
8:00 and 10:00; with any time of the day it no longer does (a 14:00 digest would never be tried
again). How long a refused digest is tried is legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried.
Where the date of the last digest is kept is q.ai-agent-user-setting-where-the-digest-time-is-kept.

#### legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried · How long a refused digest is tried again
**If** Slack or Teams refuses a person's digest, **then the system shall** try it again for up to one hour after the person's time, and skip that day's digest if it still has not gone.

```rule
id: legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried
ears: unwanted
uses: [ai-agent-user-setting.f.digest-time]
cases: [call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-digest-how-long-a-refused-one-is-tried]
examples: [legal-request.send-daily-digest.x.slack-refuses-the-digest]
sources:
  - pm:answers.md "for up to one hour after the person's time, then skipped that day"
```

Her words were her own, not an option on the card: one hour, where the card offered two. So a
digest due at 14:00 is tried until 15:00.

#### legal-request.send-daily-digest.r.writes-nothing · Sending a digest writes nothing on a request
**When** a digest goes out, **the system shall** add no Activity line to the requests it lists.

```rule
id: legal-request.send-daily-digest.r.writes-nothing
ears: event
uses: [legal-request.f.last-activity-at]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-a-line-on-the-request]
examples: [legal-request.send-daily-digest.x.grace-gets-her-digest]
sources:
  - pm:answers.md "no, the assignment already wrote its own line"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Every working morning, each person gets a direct message from Clavia listing"
```

## 3. Examples

```example
id: legal-request.send-daily-digest.x.grace-gets-her-digest
rules: [legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them, legal-request.send-daily-digest.r.every-working-morning-at-their-time, legal-request.send-daily-digest.r.whose-time-zone, legal-request.send-daily-digest.r.how-it-looks, legal-request.send-daily-digest.r.which-requests-and-in-what-order, legal-request.send-daily-digest.r.at-most-twelve-rows, legal-request.send-daily-digest.r.when-both-are-connected, legal-request.send-daily-digest.r.no-slack-or-teams-match, legal-request.send-daily-digest.r.writes-nothing]
case: outside
states: []
given:
  - Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London
  - Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done
  - Matt has RQ-1052 assigned to him
when: it is 8:30 in London on Tuesday 24 November
then:
  - Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November
  - the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it
  - each row opens its request in Clavia, and none of the three requests gets a new Activity line
  - read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand
proof: none
```

```example
id: legal-request.send-daily-digest.x.grace-has-review-table-rows
rules: [legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them, legal-request.send-daily-digest.r.a-section-for-review-table-rows, legal-request.send-daily-digest.r.what-the-review-table-section-shows]
case: scope
states: [legal-review-row.s.assigned]
given:
  - Grace has the daily digest on at 8:30 and RQ-1047 In progress assigned to her
  - Matt assigned her 4 rows of the review table Supplier renewals, 3 of them with an answer that needs review, and 2 rows of NDA review, which is Archived
  - Nina has 5 other rows of Supplier renewals
when: Grace's digest is sent at 8:30 on a working day
then:
  - the request table lists RQ-1047 first
  - after it, the review-table section has one line, Supplier renewals, with 3 rows to review and a link that opens the table at her 4 rows
  - nothing in it names NDA review or Nina's rows
  - read back: the next working day's digest shows the section again, from the rows then assigned to her
proof: none
```

```example
id: legal-request.send-daily-digest.x.only-review-table-rows
rules: [legal-request.send-daily-digest.r.what-the-review-table-section-shows]
case: empty-input
states: [legal-review-row.s.assigned]
given:
  - Nina has the daily digest on, no open request assigned to her, and 5 rows of Supplier renewals
when: Nina's digest is sent on a working day
then:
  - she gets the review-table section with Supplier renewals and her 5 rows, and no request table
  - she does not get Nothing is assigned to you today.
  - read back: once her 5 rows are all verified, the next digest still lists the table with 0 rows to review
proof: none
```

```example
id: legal-request.send-daily-digest.x.an-evening-digest
rules: [legal-request.send-daily-digest.r.every-working-morning-at-their-time]
case: time
states: []
given:
  - Ana, a lawyer in Teams with the daily digest on, picked 17:45 on Clavia's Settings; her Teams profile is in Asia/Kolkata
  - Wednesday 25 November is a working day, and Ana has RQ-1055 In progress
when: it is 17:45 in Kolkata on Wednesday 25 November
then:
  - Ana's 1:1 chat with Clavia in Teams gets her digest, listing RQ-1055, and none came earlier that day
  - read back: her next digest comes at 17:45 Kolkata time on the next working day
proof: none
```

```example
id: legal-request.send-daily-digest.x.sam-turned-it-off
rules: [legal-request.send-daily-digest.r.who-gets-a-digest]
case: who-may
states: []
given:
  - Sam, a lawyer in Slack, has four open requests assigned to him, and has turned the daily digest off in his notification settings on Clavia's Settings
  - Grace, a lawyer in Slack, has the daily digest on
when: the digest runs on a working day, at each one's time
then:
  - Grace gets her digest, and Sam gets none
  - read back: Sam's direct message with Clavia holds no message headed Good morning that day, and his four requests still show on the Intake list as his
proof: none
```

```example
id: legal-request.send-daily-digest.x.no-digest-on-a-holiday
rules: [legal-request.send-daily-digest.r.what-a-working-morning-is]
case: time
states: []
given:
  - Intake's working days are Monday to Friday, and 25 December is on its holiday list
when: it is Grace's 8:30 on Friday 25 December, and then on Saturday 26 December
then:
  - Grace gets no digest on either day
  - read back: her next digest comes at 8:30 on Monday 28 December
proof: none
```

```example
id: legal-request.send-daily-digest.x.fifteen-rows
rules: [legal-request.send-daily-digest.r.at-most-twelve-rows]
case: read-cap
states: []
given:
  - Sam has the daily digest on and fifteen open requests assigned to him
when: his digest is sent
then:
  - the table shows all fifteen, in order, and no line saying more are in Clavia
  - read back: the Intake list filtered to Sam in Clavia shows the same fifteen
proof: none
```

```example
id: legal-request.send-daily-digest.x.matt-has-nothing
rules: [legal-request.send-daily-digest.r.nothing-needs-you, legal-request.send-daily-digest.r.who-gets-a-digest]
case: empty-input
states: []
given:
  - Matt, a lawyer in Slack with the daily digest on, has no open request assigned to him
when: his digest time comes on a working day
then:
  - he gets Good morning, Matt, then Nothing is assigned to you today., and no table
  - read back: the Intake list in Clavia shows nothing assigned to Matt
proof: none
```

```example
id: legal-request.send-daily-digest.x.no-obligation-rows-yet
rules: [legal-request.send-daily-digest.r.obligations-coming-up]
case: scope
states: []
given:
  - Riya's signed MSA with Brightline says notice of non-renewal is due by 15 December
when: Riya's digest is sent on 1 December
then:
  - the digest lists her requests, then her review-table section, and shows no row for the Brightline notice
  - read back: the digest on the next working day still shows no obligation row
proof: none
```

```example
id: legal-request.send-daily-digest.x.lena-gets-none
rules: [legal-request.send-daily-digest.r.no-slack-or-teams-match]
case: deleted-link
states: []
given:
  - Slack is connected; Lena, a legal admin with requests assigned and the daily digest on, has no Slack account with her login email
when: the digest runs on a working day
then:
  - Lena gets no digest
  - read back: Lena's requests still show on the Intake list as hers
proof: none
```

```example
id: legal-request.send-daily-digest.x.the-timer-runs-twice
rules: [legal-request.send-daily-digest.r.one-a-day]
case: same-time
states: []
given:
  - Grace's digest went at 8:30 today
when: the timer runs again at 8:31, and at 9:00 Grace moves her time to 10:00
then:
  - Grace gets no second digest today, and none at 10:00 today
  - read back: her next digest comes at 10:00 on the next working day
proof: none
```

```example
id: legal-request.send-daily-digest.x.slack-refuses-the-digest
rules: [legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried]
case: call-fails
states: []
given:
  - Ana picked 14:00, and Slack refuses every message from Clavia from 14:00 to 17:00 on a working day
when: Ana's digest is due at 14:00
then:
  - it is tried again until 15:00 her time, and then that day's digest is skipped
  - read back: Ana's direct message with Clavia holds no digest that day, and her next one comes at 14:00 on the next working day
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a digest is sent and holds no state a person is inside. A person who changes their time after
today's digest went is legal-request.send-daily-digest.r.one-a-day.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.send-daily-digest.k.same-time | same-time | legal-request.send-daily-digest.r.one-a-day |
| legal-request.send-daily-digest.k.copy | copy | n/a: a digest stores nothing and a request is never copied |
| legal-request.send-daily-digest.k.outside | outside | legal-request.send-daily-digest.x.grace-gets-her-digest |
| legal-request.send-daily-digest.k.who-may | who-may | legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them |
| legal-request.send-daily-digest.k.who-receives | who-receives | legal-request.send-daily-digest.r.who-gets-a-digest |
| legal-request.send-daily-digest.k.time | time | legal-request.send-daily-digest.r.what-a-working-morning-is |
| legal-request.send-daily-digest.k.scope | scope | legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them |
| legal-request.send-daily-digest.k.empty-input | empty-input | legal-request.send-daily-digest.r.nothing-needs-you |
| legal-request.send-daily-digest.k.deleted-link | deleted-link | legal-request.send-daily-digest.r.no-slack-or-teams-match |
| legal-request.send-daily-digest.k.read-cap | read-cap | legal-request.send-daily-digest.r.at-most-twelve-rows |
| legal-request.send-daily-digest.k.server-check | server-check | n/a: no person calls it; the timer starts it, and it reads only the requests assigned to the person it sends to |
| legal-request.send-daily-digest.k.outside-value | outside-value | legal-request.send-daily-digest.r.whose-time-zone |
| legal-request.send-daily-digest.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.send-daily-digest.k.call-fails | call-fails | legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried |

## 7. Screen text that must match
None: Slack and Teams draw the digest, not the app; its words are in the rules.

## 8. Open questions

```question
id: q.legal-request-digest-what-the-review-table-section-shows
blocks: [legal-request.send-daily-digest.r.what-the-review-table-section-shows]
ask: The daily digest gains a section for the review-table rows assigned to the person, after their requests. The request names the section, not its lines. What does it show, and which rows does it list?
options: [one line a table the person may still open, Archived and deleted tables left out, with the table's name, how many of their rows still need review, and a link to their rows; a person with rows and no requests gets the section with no request table | one line a row, with the document's name, the table and the answers that need review | only the rows assigned since the last digest, as a list of the assignment notices]
recommended: one line a table the person may still open, Archived and deleted tables left out, with the table's name, how many of their rows still need review, and a link to their rows; a person with rows and no requests gets the section with no request table
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: open
seen: pm:request-2026-11-30-review-tables.md "Keep parked" (Hitansh Chandra, 2026-11-30, shown the recommendation again in the last answers in chat, kept it parked again); earlier: pm:request-2026-11-30-review-tables.md "Its yet to be decided how would the daily digest feature work, so we can skip that and keep it for later"
answer: none
```

```question
id: q.legal-request-digest-who-gets-it
blocks: [legal-request.send-daily-digest.r.who-gets-a-digest]
ask: Who gets a daily digest? It goes to people's own Slack or Teams, which is a message to real people, and the prototypes send it to people in legal only.
options: [each person on the Legal side found in a connected Slack or Teams, also when nothing is assigned to them; only Legal-side people who have at least one open request assigned that morning; everyone with a request assigned, a Non-Legal assignee too]
recommended: each person on the Legal side found in a connected Slack or Teams, also when nothing is assigned to them
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "People can set this up in the settings of what notifications they want. If they dont have anything assigned they will just receive something along the lines of nothing is aissged to that person today"
```

```question
id: q.legal-request-digest-obligations-coming-up
blocks: [legal-request.send-daily-digest.r.obligations-coming-up]
ask: You chose a digest of requests and obligations. The book has no obligation record yet - nothing says what an obligation is, who owns it or when it is coming up, and the Repository's reminders wait for a future Obligation feature. What does the digest do until then?
options: [the digest ships with requests only, and obligations join it once the book defines them (a feature of its own); obligations are defined now, as part of this feature, before the digest is built; the digest waits until obligations exist]
recommended: the digest ships with requests only, and obligations join it once the book defines them (a feature of its own)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "the digest ships with requests only, and obligations join it once the book defines them"
```

```question
id: q.legal-request-digest-what-a-working-morning-is
blocks: [legal-request.send-daily-digest.r.what-a-working-morning-is]
ask: The digest goes "every working morning". Whose calendar says which days are working days?
options: [Intake's own working days and holiday list (the ones due dates are counted with), on the person's own date in their time zone; Monday to Friday everywhere, no holidays; every day, weekends too]
recommended: Intake's own working days and holiday list (the ones due dates are counted with), on the person's own date in their time zone
default_if_no_answer: Intake's own working days and holiday list (the ones due dates are counted with), on the person's own date in their time zone
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "Intake's own working days and holiday list (the ones due dates are counted with), on the person's own date in their time zone"
```

```question
id: q.legal-request-digest-whose-time-zone
blocks: [legal-request.send-daily-digest.r.whose-time-zone]
ask: The digest goes at the person's time "in their own time zone". Where is the time zone read from?
options: [from their Slack or Teams profile when the digest runs, with no copy kept; from Intake's workspace time zone for everyone; a time zone the person picks beside the time]
recommended: from their Slack or Teams profile when the digest runs, with no copy kept
default_if_no_answer: from their Slack or Teams profile when the digest runs, with no copy kept
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-digest-which-requests-and-in-what-order
blocks: [legal-request.send-daily-digest.r.which-requests-and-in-what-order]
ask: The digest lists "what is due, what is new, what is waiting". Which of the person's requests are rows, and in what order?
options: [every open request assigned to them (New, In progress, Waiting), soonest due first and those with no due date last; only requests due today or overdue, new since yesterday, or waiting; every request assigned to them, closed ones too]
recommended: every open request assigned to them (New, In progress, Waiting), soonest due first and those with no due date last
default_if_no_answer: every open request assigned to them (New, In progress, Waiting), soonest due first and those with no due date last
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "every open request assigned to them (New, In progress, Waiting), soonest due first and those with no due date last"
```

```question
id: q.legal-request-digest-more-than-twelve
blocks: [legal-request.send-daily-digest.r.at-most-twelve-rows]
ask: A person has more rows than fit one message. What does the digest show?
options: [the first twelve, then "and N more in Clavia", as the prototype shows; every row, however many; the first twenty-five, then the same line]
recommended: the first twelve, then "and N more in Clavia", as the prototype shows
default_if_no_answer: the first twelve, then "and N more in Clavia", as the prototype shows
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "every row, however many"
```

```question
id: q.legal-request-digest-nothing-to-list
blocks: [legal-request.send-daily-digest.r.nothing-needs-you]
ask: A person due a digest has nothing to list that morning. Is a digest sent?
options: [yes, saying "Nothing needs you today.", as the prototype shows; no, nothing is sent that day]
recommended: yes, saying "Nothing needs you today.", as the prototype shows
default_if_no_answer: yes, saying "Nothing needs you today.", as the prototype shows
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "yes, saying"
```

```question
id: q.legal-request-digest-one-a-day
blocks: [legal-request.send-daily-digest.r.one-a-day]
ask: The timer may run twice, a person may change their time after today's digest went, and Slack or Teams may refuse a digest. What happens?
options: [at most one digest a person a working day, a refused one tried until 11:00 their time and then skipped, and a changed time starting the next working morning once today's has gone | at most one a day, never tried again | a changed time sends a second digest that day]
recommended: at most one digest a person a working day, a refused one tried until 11:00 their time and then skipped, and a changed time starting the next working morning once today's has gone
default_if_no_answer: at most one digest a person a working day, a refused one tried until 11:00 their time and then skipped, and a changed time starting the next working morning once today's has gone
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "at most one digest a person a working day, a refused one tried until 11:00 their time and then skipped, and a changed time starting the next working morning once today's has gone"
```

```question
id: q.legal-request-digest-how-long-a-refused-one-is-tried
blocks: [legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried]
ask: You chose that a refused digest is tried "until 11:00 their time and then skipped". That fitted a digest between 8:00 and 10:00, but a person may now pick any time of the day, so a digest at 14:00 would never be tried again. How long is a refused digest tried?
options: [for up to two hours after the person's time, then skipped that day | until the end of the person's day, then skipped | not tried again: skipped that day at once]
recommended: for up to two hours after the person's time, then skipped that day
default_if_no_answer: for up to two hours after the person's time, then skipped that day
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "for up to one hour after the person's time, then skipped that day"
```

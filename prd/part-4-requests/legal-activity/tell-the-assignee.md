---
id: legal-activity.tell-the-assignee
kind: action
thing: legal-activity
verb: domain
title: Tell a person in Slack, Teams and by email that a request has been assigned to them
feature: feat.intake-channels.scope.assignment-message
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-activity.legal-intake-update-field, legal-intake-settings.legal-intake-create-request]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request, legal-intake-settings, ai-agent-user-setting]
ours: no-code-yet
status: draft
old_ids: []
---

# Tell a person in Slack, Teams and by email that a request has been assigned to them

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-tell-the-assignee.md](../../answers/legal-activity-tell-the-assignee.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). When a request is assigned to a person, Clavia sends that
person a direct message: in Slack, in their direct message with Clavia; in Teams, in their 1:1 chat
with Clavia. It says the request is a new assignment for them, with the request's number and
title, who assigned it, its key details, and a way to open it in Clavia. A request is assigned when
a legal admin picks a person on the assignee menu
(legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name), when a routing rule picks
one as the request is made
(legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits), and when
somebody on the legal team raises a request and holds it at once
(legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once).

It is a different message from the line the requester gets when legal picks a request up
(legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted): that one goes to
the person who asked, in their thread; this one goes to the person who now has the work. In Teams
the message also shows in the person's Activity feed
(legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed).

Nishtha Sharma asked for it on 2026-11-27, taking the flow from the Slack prototype, and chose on a
card that Slack and Teams both get it. She answered its cases on cards the same day: every
assignment sends one, taking a request yourself too
(pm:answers.md "yes, every assignment sends one"). She also said people choose in their
notification settings, on Clavia's Settings, which notifications they want
(dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings). The
assignment message is one of those switches
(dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off).

**By email too, 2026-12-01.** On that day the PM added Outlook and Gmail as a third way to tell the
assignee. Since 2026-12-02 each person turns it on or off for each plugin kind, Slack, Microsoft Teams, Gmail
and Outlook, email off at the start (dec.2026-12-02.one-notification-switch-per-plugin-kind); the
chat switch and email switch of 1 December no longer exist.
The email comes from legal's connected Outlook or Gmail mailbox, to the person's login email, signed
with the legal team's name (dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox), in
Clavia's plain email format.

## 2. Rules

#### legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message · The person a request is assigned to gets a direct message from Clavia
**When** a request is assigned to a person whose assignment message is on in their notification settings, **the system shall** send that person a direct message from Clavia saying the request has been assigned to them: in Slack in their direct message with Clavia, and in Teams in their 1:1 chat with Clavia.

```rule
id: legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message
ears: event
uses: [legal-request.f.assignee]
cases: [outside, who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.tell-the-assignee.x.grace-is-told-in-slack, legal-activity.tell-the-assignee.x.matt-is-told-in-teams]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "the assignee gets the message that you have been aissgned"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "from Clavia (Slack DM; Teams 1:1 chat with Clavia) saying it has been assigned to them, with the"
```

Only the person the request is assigned to gets it, in their own direct message or 1:1 chat with
Clavia, never in a channel. Who may be given a request at all is settled elsewhere: a person on the
Legal side, picked by a legal admin
(legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins).

#### legal-activity.tell-the-assignee.r.only-while-the-message-is-on · No assignment message for a person who turned it off
**While** a person has turned Requests assigned to me off for a plugin kind, Slack, Microsoft Teams, Gmail or Outlook, **the system shall** send them no assignment message there when a request is assigned to them, and keep the assignment as made.

```rule
id: legal-activity.tell-the-assignee.r.only-while-the-message-is-on
ears: state
uses: [legal-request.f.assignee, ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
cases: [who-receives, empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: [q.ai-agent-user-setting-which-notifications-a-person-sets]
examples: [legal-activity.tell-the-assignee.x.sam-turned-the-message-off]
sources:
  - pm:answers.md "the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off"
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "each person turns Slack/Teams and email on or off for each message"
  - pm:request-2026-12-02-settings-plugins.md "Requests assigned to me"
```

The switches are set on ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message
since 2026-12-01; before, one switch was set on ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets.
Where it is stored goes with q.ai-agent-user-setting-where-the-digest-time-is-kept. The request
still shows in the person's next digest, if their digest is on.

#### legal-activity.tell-the-assignee.r.slack-and-teams-alike · The message goes to each kind switched on that has a live plugin, with the same details
**Where** a plugin of a kind is Live and the person's Requests assigned to me switch for that kind is on, **the system shall** send the assignment message there, with the same words and the same parts in Slack and Teams, and the same details in each email, in the plain email format.

```rule
id: legal-activity.tell-the-assignee.r.slack-and-teams-alike
ears: optional
uses: [legal-request.f.assignee]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: []
examples: [legal-activity.tell-the-assignee.x.matt-is-told-in-teams, legal-activity.tell-the-assignee.x.lena-is-told-by-email]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "Slack and Teams (Recommended)"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "both get the assignment message and the digest, so the two stay alike"
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "I also want digest and assignee messages on gmail and outlook"
  - pm:request-2026-12-02-settings-plugins.md "One row per notification plugin: Slack, Microsoft Teams, Gmail, Outlook (Word is not a notification channel)."
```

#### legal-activity.tell-the-assignee.r.when-both-are-connected · A person with more than one kind on
**When** the person assigned has Requests assigned to me on for more than one kind with a Live plugin, **the system shall** send the assignment message in each, an email by Gmail and an email by Outlook counting as one each.

```rule
id: legal-activity.tell-the-assignee.r.when-both-are-connected
ears: event
uses: [legal-request.f.assignee]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: [q.legal-activity-assignee-message-slack-and-teams-both-connected]
examples: [legal-activity.tell-the-assignee.x.ana-is-in-both]
sources:
  - pm:answers.md "to both, so each app shows the same thing"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "both get the assignment message and the digest, so the two stay alike"
  - pm:request-2026-12-02-settings-plugins.md "Gmail and Outlook both on means one email from each"
```

#### legal-activity.tell-the-assignee.r.what-the-message-shows · The message's header, number, title, who assigned it, key details and a View button
**When** the assignment message is sent, in Slack or Teams, **the system shall** head it New assignment, give the request's number and title, say who assigned it, show its key details, and end with a button labelled View that opens the request in Clavia.

```rule
id: legal-activity.tell-the-assignee.r.what-the-message-shows
ears: event
uses: [legal-request.f.number, legal-request.f.title, legal-request.f.assignee]
cases: [outside, outside-value]
states: []
status: decided
decision: dec.2026-12-01.the-assignment-button-is-view
questions: []
examples: [legal-activity.tell-the-assignee.x.grace-is-told-in-slack]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "request's number, title, who assigned it and its key details, and a way to open it in Clavia."
  - pm:request-2026-11-27-assignment-and-daily-digest.md "are the reference for how the messages look"
  - proto:slack-v2/slack.html "New assignment"
  - proto:slack-v2/slack.html "Assigned by"
  - proto:slack-v2/slack.html "Open in Clavia"
  - pm:request-2026-12-01-plain-email-format.md "Rename to View (Recommended)"
```

How it looks in the prototypes: the header New assignment, then the request's number and title in
bold, then Assigned by and the person's name, then the key details as labelled fields, then the
button, labelled Open in Clavia in the prototypes and View since 2026-12-01, as every other Clavia
button that opens a request is (dec.2026-12-01.the-assignment-button-is-view; proto:slack-v2/slack.html "New assignment", proto:teams-v1/teams.html "New assignment").
The button opens the request page in Clavia, where the assignee reads it because it is assigned to
them (legal-request.r.who-may-read-a-request). The Slack message is boxed: it has a header, fields
and a button, and its fields go one per line (legal-request.read-channel-ask.r.which-replies-go-in-a-box).

#### legal-activity.tell-the-assignee.r.which-key-details · Which key details the message shows
**When** the assignment message is sent, **the system shall** show as its key details the request's type, who asked (From), the counterparty and the due date, leaving out a detail the request does not have.

```rule
id: legal-activity.tell-the-assignee.r.which-key-details
ears: event
uses: [legal-request.f.type, legal-request.f.submitter, legal-request.f.counterparty-name, legal-request.f.due]
cases: [outside-value, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-which-key-details]
examples: [legal-activity.tell-the-assignee.x.grace-is-told-in-slack, legal-activity.tell-the-assignee.x.no-counterparty-yet]
sources:
  - pm:answers.md "type, who asked (From), counterparty and due date, as the prototype shows, leaving out any the request lacks"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "request's number, title, who assigned it and its key details, and a way to open it in Clavia."
  - proto:slack-v2/slack.html "['From', 'Priya Shah'], ['Counterparty', 'Northwind'], ['Due', 'Friday']"
```

#### legal-activity.tell-the-assignee.r.assigned-by-a-routing-rule · Who "assigned it" when a routing rule picked the person
**When** a routing rule picks the person as the request is made, **the system shall** say it was assigned by Clavia, under the routing rule's name.

```rule
id: legal-activity.tell-the-assignee.r.assigned-by-a-routing-rule
ears: event
uses: [legal-request.f.rule-name, legal-request.f.assignee]
cases: [outside-value]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-assigned-by-a-routing-rule]
examples: [legal-activity.tell-the-assignee.x.routed-to-sam]
sources:
  - pm:answers.md "Clavia, with the routing rule's name"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "request's number, title, who assigned it and its key details, and a way to open it in Clavia."
```

#### legal-activity.tell-the-assignee.r.assigning-yourself · Taking a request yourself sends the message too
**When** the person assigned is the same person who made the assignment, or a person on the legal team raises a request and holds it at once, **the system shall** send them the assignment message as for any other assignment, with their own name after Assigned by.

```rule
id: legal-activity.tell-the-assignee.r.assigning-yourself
ears: event
uses: [legal-request.f.assignee, legal-activity.f.who]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-assigning-yourself]
examples: [legal-activity.tell-the-assignee.x.roger-takes-it-himself]
sources:
  - pm:answers.md "yes, every assignment sends one"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message"
```

#### legal-activity.tell-the-assignee.r.a-reassignment · A request moved from one person to another
**When** a request assigned to one person is assigned to another, **the system shall** send the new assignee the assignment message, as for any assignment, and send the person who had it nothing.

```rule
id: legal-activity.tell-the-assignee.r.a-reassignment
ears: event
uses: [legal-request.f.assignee]
cases: [who-may, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-the-person-who-had-it]
examples: [legal-activity.tell-the-assignee.x.matt-is-told-in-teams]
sources:
  - pm:answers.md "no, the request leaves her next digest"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message"
```

#### legal-activity.tell-the-assignee.r.nobody-or-clavia-is-told-nothing · Taking a request off a person, or giving it to Clavia, sends no assignment message
**When** a request is unassigned, or left with nobody and handed to Clavia to work, **the system shall** send no assignment message, since no person has been given it.

```rule
id: legal-activity.tell-the-assignee.r.nobody-or-clavia-is-told-nothing
ears: event
uses: [legal-request.f.assignee, legal-request.f.delegated-to]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.tell-the-assignee.x.unassigned]
sources:
  - pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message"
```

#### legal-activity.tell-the-assignee.r.no-slack-or-teams-match · A person Clavia cannot find in Slack or Teams gets nothing there
**If** the person assigned cannot be found in a live Slack or Teams plugin's workspace by their login email, or the request holds only an assignee name and no user, **then the system shall** send no assignment message there, send it by email only where a user turned Gmail or Outlook on, and leave the assignment standing.

```rule
id: legal-activity.tell-the-assignee.r.no-slack-or-teams-match
ears: unwanted
uses: [legal-request.f.assignee, legal-request.f.assignee-name, ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
cases: [deleted-link, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: [q.legal-activity-assignee-message-no-slack-or-teams-match]
examples: [legal-activity.tell-the-assignee.x.lena-is-not-in-slack, legal-activity.tell-the-assignee.x.lena-is-told-by-email, legal-activity.tell-the-assignee.x.grace-is-told-in-slack]
sources:
  - pm:answers.md "nothing is sent there, and the assignment stands"
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "email is on by default only for people Clavia can't find in Slack or Teams"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message"
  - pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)"
```

The person is looked for the same way a channel sender is matched, by the login email address
(legal-request.match-channel-sender.r.the-asker-is-matched-by-address), read the other way round.

#### legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go · One message per assignment, and what happens when it cannot go
**When** an assignment's message is sent again by a retry, or the request is deleted or no longer assigned to that person by the time the message goes, or Slack, Teams or legal's mailbox refuses it, **the system shall** send at most one message per assignment on each channel, send nothing for a request no longer theirs, and try a refused message again three times over the next hour before dropping it, with the assignment left as it is.

```rule
id: legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go
ears: event
uses: [legal-request.f.assignee]
cases: [same-time, deleted-link, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-sent-once-and-when-it-cannot-go]
remembers: the id of the activity line that recorded the assignment, until the request is deleted
examples: [legal-activity.tell-the-assignee.x.two-picks-in-a-row]
sources:
  - pm:answers.md "at most one message per assignment, nothing for a request no longer theirs, and a refused message tried again three times over an hour, then dropped"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message"
```

#### legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox · By email from the oldest live mailbox of each kind switched on, to the person's login email
**Where** the person assigned has Requests assigned to me on for Gmail or Outlook and a plugin of that kind is Live, **the system shall** send the assignment message as an email from the oldest live mailbox of that kind to their login email, signed with the legal team's name.

```rule
id: legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox
ears: optional
uses: [ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook, legal-plugin.f.mailbox, legal-plugin.f.set-up-at, legal-intake-settings.f.email-team-name, legal-request.f.assignee]
cases: [outside, empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox
questions: []
examples: [legal-activity.tell-the-assignee.x.lena-is-told-by-email, legal-activity.tell-the-assignee.x.lena-is-not-in-slack]
sources:
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "Legal's connected mailbox (Recommended)"
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "the same Outlook or Gmail mailbox Clavia already sends from, with the team name the legal admin set; with no mailbox connected, no emails are sent"
  - pm:request-2026-12-02-settings-plugins.md "emails go from the oldest live mailbox of that kind"
```

#### legal-activity.tell-the-assignee.r.what-the-email-shows · The assignment email: the request as a bold heading, who assigned it, its key details and View Request ↗
**When** the assignment message goes by email, **the system shall** write it in Clavia's plain email format: Hi and the first name, one sentence saying who assigned the request to them, the request's number and title as a bold heading, the key details of legal-activity.tell-the-assignee.r.which-key-details as Label: value bullets, View Request ↗ in place of the View button, and the sign-off.

```rule
id: legal-activity.tell-the-assignee.r.what-the-email-shows
ears: event
uses: [legal-request.f.number, legal-request.f.title, legal-request.f.assignee, legal-request.f.type, legal-request.f.submitter, legal-request.f.counterparty-name, legal-request.f.due]
cases: [outside-value, empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
examples: [legal-activity.tell-the-assignee.x.lena-is-told-by-email]
sources:
  - pm:request-2026-12-01-plain-email-format.md "**Request link:** the text is exactly **View Request ↗**, with the arrow, and nothing added."
  - pm:request-2026-11-27-assignment-and-daily-digest.md "request's number, title, who assigned it and its key details, and a way to open it in Clavia."
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "I also want digest and assignee messages on gmail and outlook"
```

The shape and format are legal-request.post-request-created-message.r.the-shape-of-an-email and
legal-request.post-request-created-message.r.how-an-email-is-formatted; a routing rule's assignment
says Clavia assigned it under the rule's name, as in Slack
(legal-activity.tell-the-assignee.r.assigned-by-a-routing-rule). A detail the request lacks is left
out, as in Slack and Teams.

#### legal-activity.tell-the-assignee.r.which-mailbox-sends · Each email goes from the oldest live mailbox of its kind
**When** an assignment email or a digest email is due by Gmail or by Outlook, **the system shall** send it from the live mailbox of that kind whose setup finished first, and send one by each kind the person has on.

```rule
id: legal-activity.tell-the-assignee.r.which-mailbox-sends
ears: event
uses: [legal-plugin.f.mailbox, legal-plugin.f.set-up-at, legal-plugin.f.status]
cases: [outside-value]
states: []
level: edge
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: [q.legal-activity-assignment-and-digest-email-which-mailbox]
examples: [legal-activity.tell-the-assignee.x.lena-is-told-by-email]
sources:
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "the same Outlook or Gmail mailbox Clavia already sends from"
  - pm:request-2026-12-02-settings-plugins.md "One row per kind (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "emails go from the oldest live mailbox of that kind; Gmail and Outlook both on means one email from each"
```

#### legal-activity.tell-the-assignee.r.the-subject-of-the-assignment-email · The assignment email's subject
**When** the assignment message goes by email, **the system shall** give it a short subject naming the request, as RQ-2301 assigned to you: and its title. Not settled: q.legal-activity-assignment-and-digest-email-subjects.

```rule
id: legal-activity.tell-the-assignee.r.the-subject-of-the-assignment-email
ears: event
uses: [legal-request.f.number, legal-request.f.title]
cases: [outside-value]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-activity-assignment-and-digest-email-subjects]
examples: [legal-activity.tell-the-assignee.x.lena-is-told-by-email]
sources:
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "I also want digest and assignee messages on gmail and outlook"
```

These emails start no thread, so the rule that keeps a requester's subject as sent
(legal-request.post-request-created-message.r.the-subject-holds-the-number) does not reach them.

#### legal-activity.tell-the-assignee.r.a-reply-to-the-email · A reply to an assignment email or a digest email
**If** a person replies to an assignment email or a digest email, **then the system shall** take nothing from the reply: no request, no Activity line and no answer. Not settled: q.legal-activity-assignment-and-digest-email-replies.

```rule
id: legal-activity.tell-the-assignee.r.a-reply-to-the-email
ears: unwanted
uses: [legal-request.f.thread]
cases: [outside-must-not-hold]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-activity-assignment-and-digest-email-replies]
examples: [legal-activity.tell-the-assignee.x.lena-is-told-by-email]
sources:
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "I also want digest and assignee messages on gmail and outlook"
```

#### legal-activity.tell-the-assignee.r.a-line-on-the-request · Whether the message or the digest writes a line on the request
**When** the assignment message or a daily digest is sent, **the system shall** write no line on any request's Activity, since the assignment already wrote its own line saying who assigned it to whom.

```rule
id: legal-activity.tell-the-assignee.r.a-line-on-the-request
ears: event
uses: [legal-activity.f.ev]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-assignee-message-a-line-on-the-request]
examples: [legal-activity.tell-the-assignee.x.grace-is-told-in-slack]
sources:
  - pm:answers.md "no, the assignment already wrote its own line"
  - pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message"
```

## 3. Examples

```example
id: legal-activity.tell-the-assignee.x.lena-is-told-by-email
rules: [legal-activity.tell-the-assignee.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.slack-and-teams-alike, legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox, legal-activity.tell-the-assignee.r.what-the-email-shows, legal-activity.tell-the-assignee.r.which-mailbox-sends, legal-activity.tell-the-assignee.r.the-subject-of-the-assignment-email, legal-activity.tell-the-assignee.r.a-reply-to-the-email]
case: deleted-link
states: []
given:
  - Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me
  - RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned
when: Roger assigns RQ-1064 to Lena
then:
  - Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request
  - it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal
  - nothing goes to Slack, and the assignment stands
  - read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064
proof: none
```


```example
id: legal-activity.tell-the-assignee.x.grace-is-told-in-slack
rules: [legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message, legal-activity.tell-the-assignee.r.what-the-message-shows, legal-activity.tell-the-assignee.r.which-key-details, legal-activity.tell-the-assignee.r.a-line-on-the-request, legal-activity.tell-the-assignee.r.no-slack-or-teams-match]
case: outside
states: []
given:
  - Slack is connected, and Grace, a lawyer, is in it with the same email she signs in to Clavia with
  - RQ-1048, NDA for partnership talks, asked by Priya, with counterparty Northwind and due on Friday, is unassigned
when: Roger, a legal admin, assigns RQ-1048 to Grace from the assignee menu
then:
  - Grace's direct message with Clavia gets one message headed New assignment
  - it shows RQ-1048 · NDA for partnership talks, Assigned by Roger, then Type NDA, From Priya, Counterparty Northwind and Due Friday, and a View button
  - nobody else is sent it, and RQ-1048's Activity holds only the line that Roger assigned it to Grace
  - read back: Grace presses View and RQ-1048's request page opens, showing her as the assignee
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.matt-is-told-in-teams
rules: [legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message, legal-activity.tell-the-assignee.r.slack-and-teams-alike, legal-activity.tell-the-assignee.r.a-reassignment]
case: who-may
states: []
given:
  - Teams is connected and Slack is not; RQ-1050 is assigned to Grace; Matt, a lawyer, is in Teams
when: Roger reassigns RQ-1050 from Grace to Matt
then:
  - Matt's 1:1 chat with Clavia gets the New assignment card for RQ-1050, Assigned by Roger, and it shows in his Activity feed
  - Grace is sent nothing
  - read back: Matt presses the card's View, and RQ-1050's page shows him as the assignee
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.sam-turned-the-message-off
rules: [legal-activity.tell-the-assignee.r.only-while-the-message-is-on]
case: who-receives
states: []
given:
  - Slack is connected; Sam, a lawyer in Slack, has turned the assignment message off on Clavia's Settings and left the daily digest on; Grace never set hers
when: Roger assigns RQ-1052 to Sam, then RQ-1053 to Grace
then:
  - Sam's direct message with Clavia gets no New assignment message, and RQ-1052 is assigned to him all the same
  - Grace's direct message with Clavia gets the New assignment message for RQ-1053
  - read back: RQ-1052's request page shows Sam as the assignee, and Sam's next digest lists RQ-1052
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.ana-is-in-both
rules: [legal-activity.tell-the-assignee.r.when-both-are-connected]
case: outside
states: []
given:
  - Slack and Teams are both connected, and Ana, a lawyer, is found in both by her email
when: Roger assigns RQ-1052 to Ana
then:
  - Ana gets the assignment message in her Slack direct message with Clavia and in her Teams 1:1 chat with Clavia
  - read back: each of the two messages opens RQ-1052 in Clavia
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.no-counterparty-yet
rules: [legal-activity.tell-the-assignee.r.which-key-details]
case: empty-input
states: []
given:
  - RQ-1060, a general question from Omar, has no counterparty and no due date
when: Roger assigns it to Sam
then:
  - Sam's message shows Type and From only, with no empty Counterparty or Due field
  - read back: RQ-1060's request page, opened from the message, shows no counterparty and no due date either
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.routed-to-sam
rules: [legal-activity.tell-the-assignee.r.assigned-by-a-routing-rule]
case: outside-value
states: []
given:
  - the routing rule NDAs to Sam is switched on and fits every NDA
when: Priya submits an NDA request and RQ-1061 is made and routed to Sam
then:
  - Sam's message says Assigned by Clavia, with the rule's name, NDAs to Sam
  - read back: RQ-1061's Activity shows the routing line naming the same rule
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.roger-takes-it-himself
rules: [legal-activity.tell-the-assignee.r.assigning-yourself]
case: who-may
states: []
given:
  - Roger is a legal admin, and RQ-1062 is unassigned
when: Roger assigns RQ-1062 to himself
then:
  - Roger gets one assignment message headed New assignment for RQ-1062, Assigned by Roger, as every assignment sends one
  - read back: the Intake list shows Roger in RQ-1062's Assigned to column, and his direct message with Clavia holds that one New assignment for RQ-1062
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.unassigned
rules: [legal-activity.tell-the-assignee.r.nobody-or-clavia-is-told-nothing]
case: empty-input
states: []
given:
  - RQ-1063 is assigned to Grace
when: Roger takes RQ-1063 off Grace, leaving it with nobody
then:
  - no assignment message is sent to anybody
  - read back: the Intake list shows RQ-1063 as Unassigned
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.lena-is-not-in-slack
rules: [legal-activity.tell-the-assignee.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox]
case: deleted-link
states: []
given:
  - Slack and a Gmail plugin are Live; Lena, a legal admin, has never set her notifications, so Gmail and Outlook are off for her, and has no Slack account with her login email
when: Roger assigns RQ-1064 to Lena
then:
  - no message is sent, in Slack or by email, and the assignment stands
  - read back: the Intake list shows Lena as RQ-1064's assignee
proof: none
```

```example
id: legal-activity.tell-the-assignee.x.two-picks-in-a-row
rules: [legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go]
case: same-time
states: []
given:
  - RQ-1065 is unassigned
when: Roger assigns it to Grace and, a second later, to Matt, before Grace's message has gone
then:
  - Grace is sent nothing, since RQ-1065 is no longer hers when her message would go
  - Matt gets one message; a retry of the same send adds no second one
  - read back: Matt's direct message with Clavia holds one New assignment for RQ-1065
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a message is sent once and holds no state a person is inside.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.tell-the-assignee.k.same-time | same-time | legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go |
| legal-activity.tell-the-assignee.k.copy | copy | n/a: nothing is stored by it, so nothing can be copied; a request is never copied |
| legal-activity.tell-the-assignee.k.outside | outside | legal-activity.tell-the-assignee.x.grace-is-told-in-slack |
| legal-activity.tell-the-assignee.k.who-may | who-may | legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message |
| legal-activity.tell-the-assignee.k.who-receives | who-receives | legal-activity.tell-the-assignee.r.only-while-the-message-is-on |
| legal-activity.tell-the-assignee.k.time | time | n/a: the message goes when the assignment is made, at any hour; her words tie it to the assignment and to no time of day |
| legal-activity.tell-the-assignee.k.empty-input | empty-input | legal-activity.tell-the-assignee.x.no-counterparty-yet |
| legal-activity.tell-the-assignee.k.deleted-link | deleted-link | legal-activity.tell-the-assignee.r.no-slack-or-teams-match |
| legal-activity.tell-the-assignee.k.read-cap | read-cap | n/a: it reads one request and the settings row; no read returns rows |
| legal-activity.tell-the-assignee.k.server-check | server-check | n/a: no person calls it; only an assignment the server has already stored starts it |
| legal-activity.tell-the-assignee.k.outside-value | outside-value | legal-activity.tell-the-assignee.r.which-key-details |
| legal-activity.tell-the-assignee.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-activity.tell-the-assignee.k.call-fails | call-fails | legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go |

## 7. Screen text that must match
None: Slack, Teams and the person's mail app draw the message, not the app; its words are in the rules.

## 8. Open questions

```question
id: q.legal-activity-assignment-and-digest-email-which-mailbox
blocks: [legal-activity.tell-the-assignee.r.which-mailbox-sends]
ask: The assignment email and the digest email come from legal's connected mailbox. When legal has both an Outlook and a Gmail mailbox connected, which one sends them?
options: [the mailbox legal connected first, and the other while that one is disconnected; Outlook always, Gmail only when no Outlook is connected; a mailbox a legal admin picks in Settings]
recommended: the mailbox legal connected first, and the other while that one is disconnected
default_if_no_answer: the mailbox legal connected first, and the other while that one is disconnected
door: two-way
level: edge
who: engineering
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "One row per kind (Recommended)": the oldest live mailbox of that kind; Gmail and Outlook both on means one email from each. Carried by dec.2026-12-02.one-notification-switch-per-plugin-kind
```

```question
id: q.legal-activity-assignment-and-digest-email-subjects
blocks: [legal-activity.tell-the-assignee.r.the-subject-of-the-assignment-email, legal-request.send-daily-digest.r.the-subject-of-the-digest-email]
ask: The assignment email and the digest email start no thread, so they need a subject of their own. What is it?
options: [a short subject naming the request or the day, as RQ-2301 assigned to you: and its title, and Your requests for Tuesday, 1 December; a subject Clavia writes freely each time; a fixed New assignment and Daily digest]
recommended: a short subject naming the request or the day, as RQ-2301 assigned to you: and its title, and Your requests for Tuesday, 1 December
default_if_no_answer: a short subject naming the request or the day, as RQ-2301 assigned to you: and its title, and Your requests for Tuesday, 1 December
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-activity-assignment-and-digest-email-replies
blocks: [legal-activity.tell-the-assignee.r.a-reply-to-the-email]
ask: A person may reply to an assignment email or a digest email, and the reply lands in legal's mailbox, which Clavia reads for new asks. What does Clavia do with it?
options: [nothing is taken from it: no request, no Activity line and no answer; it is read like any new mail to legal's mailbox; it is added to the request's Activity as a note from the assignee]
recommended: nothing is taken from it: no request, no Activity line and no answer
default_if_no_answer: nothing is taken from it: no request, no Activity line and no answer
door: two-way
level: edge
who: engineering
status: open
answer: none
```


```question
id: q.legal-activity-assignee-message-slack-and-teams-both-connected
blocks: [legal-activity.tell-the-assignee.r.when-both-are-connected, legal-request.send-daily-digest.r.when-both-are-connected]
ask: When both Slack and Teams are connected and a person is found in both, where do their assignment messages and their daily digest go?
options: [to both, so each app shows the same thing; to one only, Slack; to one only, the one the person last used with Clavia]
recommended: to both, so each app shows the same thing
default_if_no_answer: to both, so each app shows the same thing
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "to both, so each app shows the same thing"
```

```question
id: q.legal-activity-assignee-message-which-key-details
blocks: [legal-activity.tell-the-assignee.r.which-key-details]
ask: The assignment message shows the request's "key details". Which ones?
options: [type, who asked (From), counterparty and due date, as the prototype shows, leaving out any the request lacks; the same details as the request-created message; type and due date only]
recommended: type, who asked (From), counterparty and due date, as the prototype shows, leaving out any the request lacks
default_if_no_answer: type, who asked (From), counterparty and due date, as the prototype shows, leaving out any the request lacks
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "type, who asked (From), counterparty and due date, as the prototype shows, leaving out any the request lacks"
```

```question
id: q.legal-activity-assignee-message-assigned-by-a-routing-rule
blocks: [legal-activity.tell-the-assignee.r.assigned-by-a-routing-rule]
ask: When a routing rule picks the person as the request is made, nobody assigned it by hand. What does the message say after "Assigned by"?
options: [Clavia, with the routing rule's name; the routing rule's name only; nothing, the line is left out]
recommended: Clavia, with the routing rule's name
default_if_no_answer: Clavia, with the routing rule's name
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "Clavia, with the routing rule's name"
```

```question
id: q.legal-activity-assignee-message-assigning-yourself
blocks: [legal-activity.tell-the-assignee.r.assigning-yourself]
ask: A legal admin assigns a request to themselves, or somebody on the legal team raises a request and holds it at once. Do they get the assignment message?
options: [no, they already know; yes, every assignment sends one]
recommended: no, they already know
default_if_no_answer: no, they already know
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "yes, every assignment sends one"
```

```question
id: q.legal-activity-assignee-message-the-person-who-had-it
blocks: [legal-activity.tell-the-assignee.r.a-reassignment]
ask: A request moves from Grace to Matt. Matt gets the assignment message. Is Grace told anything?
options: [no, the request leaves her next digest; yes, a direct message that it was moved to Matt]
recommended: no, the request leaves her next digest
default_if_no_answer: no, the request leaves her next digest
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "no, the request leaves her next digest"
```

```question
id: q.legal-activity-assignee-message-no-slack-or-teams-match
blocks: [legal-activity.tell-the-assignee.r.no-slack-or-teams-match, legal-request.send-daily-digest.r.no-slack-or-teams-match]
ask: The person assigned, or due a digest, cannot be found in the connected Slack or Teams by their login email, or the request holds only a name with no user. What happens?
options: [nothing is sent there, and the assignment stands; Clavia emails them instead; the legal admin who assigned it is told the message could not go]
recommended: nothing is sent there, and the assignment stands
default_if_no_answer: nothing is sent there, and the assignment stands
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "nothing is sent there, and the assignment stands"
```

```question
id: q.legal-activity-assignee-message-sent-once-and-when-it-cannot-go
blocks: [legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go]
ask: The assignment message may be retried, the request may be reassigned or deleted before it goes, or Slack or Teams may refuse it. What happens?
options: [at most one message per assignment, nothing for a request no longer theirs, and a refused message tried again three times over an hour, then dropped | at most one message per assignment, never tried again | every attempt sends, so a retry may send twice]
recommended: at most one message per assignment, nothing for a request no longer theirs, and a refused message tried again three times over an hour, then dropped
default_if_no_answer: at most one message per assignment, nothing for a request no longer theirs, and a refused message tried again three times over an hour, then dropped
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "at most one message per assignment, nothing for a request no longer theirs, and a refused message tried again three times over an hour, then dropped"
```

```question
id: q.legal-activity-assignee-message-a-line-on-the-request
blocks: [legal-activity.tell-the-assignee.r.a-line-on-the-request, legal-request.send-daily-digest.r.writes-nothing]
ask: Does sending the assignment message, or a daily digest, write a line on the request's Activity?
options: [no, the assignment already wrote its own line; yes, a line that Clavia told the assignee in Slack or Teams]
recommended: no, the assignment already wrote its own line
default_if_no_answer: no, the assignment already wrote its own line
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: pm:answers.md "no, the assignment already wrote its own line"
```

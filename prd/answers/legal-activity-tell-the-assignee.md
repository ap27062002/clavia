---
id: book.answer-legal-activity-tell-the-assignee
kind: generated
title: What happens when someone does this: Tell a person in Slack, Teams and by email that a request has been assigned to them
status: generated
---

# What happens when: Tell a person in Slack, Teams and by email that a request has been assigned to them

Action `legal-activity.tell-the-assignee`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/tell-the-assignee.md](../part-4-requests/legal-activity/tell-the-assignee.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Change one field of a request; the action Submit a request.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 18 (16 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-4-requests/legal-activity/tell-the-assignee.md](../part-4-requests/legal-activity/tell-the-assignee.md))

## 2. Rules it follows

#### legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message · The person a request is assigned to gets a direct message from Clavia
**When** a request is assigned to a person whose assignment message is on in their notification settings, **the system shall** send that person a direct message from Clavia saying the request has been assigned to them: in Slack in their direct message with Clavia, and in Teams in their 1:1 chat with Clavia.
- Status: decided.
- Example legal-activity.tell-the-assignee.x.grace-is-told-in-slack: Given Slack is connected, and Grace, a lawyer, is in it with the same email she signs in to Clavia with; RQ-1048, NDA for partnership talks, asked by Priya, with counterparty Northwind and due on Friday, is unassigned. When Roger, a legal admin, assigns RQ-1048 to Grace from the assignee menu. Then Grace's direct message with Clavia gets one message headed New assignment; it shows RQ-1048 · NDA for partnership talks, Assigned by Roger, then Type NDA, From Priya, Counterparty Northwind and Due Friday, and a View button; nobody else is sent it, and RQ-1048's Activity holds only the line that Roger assigned it to Grace; read back: Grace presses View and RQ-1048's request page opens, showing her as the assignee.
- Example legal-activity.tell-the-assignee.x.matt-is-told-in-teams: Given Teams is connected and Slack is not; RQ-1050 is assigned to Grace; Matt, a lawyer, is in Teams. When Roger reassigns RQ-1050 from Grace to Matt. Then Matt's 1:1 chat with Clavia gets the New assignment card for RQ-1050, Assigned by Roger, and it shows in his Activity feed; Grace is sent nothing; read back: Matt presses the card's View, and RQ-1050's page shows him as the assignee.

#### legal-activity.tell-the-assignee.r.only-while-the-message-is-on · No assignment message for a person who turned it off
**While** a person has turned Requests assigned to me off for a plugin kind, Slack, Microsoft Teams, Gmail or Outlook, **the system shall** send them no assignment message there when a request is assigned to them, and keep the assignment as made.
- Status: decided; answered: q.ai-agent-user-setting-which-notifications-a-person-sets.
- Example legal-activity.tell-the-assignee.x.sam-turned-the-message-off: Given Slack is connected; Sam, a lawyer in Slack, has turned the assignment message off on Clavia's Settings and left the daily digest on; Grace never set hers. When Roger assigns RQ-1052 to Sam, then RQ-1053 to Grace. Then Sam's direct message with Clavia gets no New assignment message, and RQ-1052 is assigned to him all the same; Grace's direct message with Clavia gets the New assignment message for RQ-1053; read back: RQ-1052's request page shows Sam as the assignee, and Sam's next digest lists RQ-1052.

#### legal-activity.tell-the-assignee.r.slack-and-teams-alike · The message goes to each kind switched on that has a live plugin, with the same details
**Where** a plugin of a kind is Live and the person's Requests assigned to me switch for that kind is on, **the system shall** send the assignment message there, with the same words and the same parts in Slack and Teams, and the same details in each email, in the plain email format.
- Status: decided.
- Example legal-activity.tell-the-assignee.x.matt-is-told-in-teams: Given Teams is connected and Slack is not; RQ-1050 is assigned to Grace; Matt, a lawyer, is in Teams. When Roger reassigns RQ-1050 from Grace to Matt. Then Matt's 1:1 chat with Clavia gets the New assignment card for RQ-1050, Assigned by Roger, and it shows in his Activity feed; Grace is sent nothing; read back: Matt presses the card's View, and RQ-1050's page shows him as the assignee.
- Example legal-activity.tell-the-assignee.x.lena-is-told-by-email: Given Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me; RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned. When Roger assigns RQ-1064 to Lena. Then Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request; it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal; nothing goes to Slack, and the assignment stands; read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064.

#### legal-activity.tell-the-assignee.r.when-both-are-connected · A person with more than one kind on
**When** the person assigned has Requests assigned to me on for more than one kind with a Live plugin, **the system shall** send the assignment message in each, an email by Gmail and an email by Outlook counting as one each.
- Status: decided; answered: q.legal-activity-assignee-message-slack-and-teams-both-connected.
- Example legal-activity.tell-the-assignee.x.ana-is-in-both: Given Slack and Teams are both connected, and Ana, a lawyer, is found in both by her email. When Roger assigns RQ-1052 to Ana. Then Ana gets the assignment message in her Slack direct message with Clavia and in her Teams 1:1 chat with Clavia; read back: each of the two messages opens RQ-1052 in Clavia.

#### legal-activity.tell-the-assignee.r.what-the-message-shows · The message's header, number, title, who assigned it, key details and a View button
**When** the assignment message is sent, in Slack or Teams, **the system shall** head it New assignment, give the request's number and title, say who assigned it, show its key details, and end with a button labelled View that opens the request in Clavia.
- Status: decided.
- Example legal-activity.tell-the-assignee.x.grace-is-told-in-slack: Given Slack is connected, and Grace, a lawyer, is in it with the same email she signs in to Clavia with; RQ-1048, NDA for partnership talks, asked by Priya, with counterparty Northwind and due on Friday, is unassigned. When Roger, a legal admin, assigns RQ-1048 to Grace from the assignee menu. Then Grace's direct message with Clavia gets one message headed New assignment; it shows RQ-1048 · NDA for partnership talks, Assigned by Roger, then Type NDA, From Priya, Counterparty Northwind and Due Friday, and a View button; nobody else is sent it, and RQ-1048's Activity holds only the line that Roger assigned it to Grace; read back: Grace presses View and RQ-1048's request page opens, showing her as the assignee.

#### legal-activity.tell-the-assignee.r.which-key-details · Which key details the message shows
**When** the assignment message is sent, **the system shall** show as its key details the request's type, who asked (From), the counterparty and the due date, leaving out a detail the request does not have.
- Status: decided; answered: q.legal-activity-assignee-message-which-key-details.
- Example legal-activity.tell-the-assignee.x.grace-is-told-in-slack: Given Slack is connected, and Grace, a lawyer, is in it with the same email she signs in to Clavia with; RQ-1048, NDA for partnership talks, asked by Priya, with counterparty Northwind and due on Friday, is unassigned. When Roger, a legal admin, assigns RQ-1048 to Grace from the assignee menu. Then Grace's direct message with Clavia gets one message headed New assignment; it shows RQ-1048 · NDA for partnership talks, Assigned by Roger, then Type NDA, From Priya, Counterparty Northwind and Due Friday, and a View button; nobody else is sent it, and RQ-1048's Activity holds only the line that Roger assigned it to Grace; read back: Grace presses View and RQ-1048's request page opens, showing her as the assignee.
- Example legal-activity.tell-the-assignee.x.no-counterparty-yet: Given RQ-1060, a general question from Omar, has no counterparty and no due date. When Roger assigns it to Sam. Then Sam's message shows Type and From only, with no empty Counterparty or Due field; read back: RQ-1060's request page, opened from the message, shows no counterparty and no due date either.

#### legal-activity.tell-the-assignee.r.assigned-by-a-routing-rule · Who "assigned it" when a routing rule picked the person
**When** a routing rule picks the person as the request is made, **the system shall** say it was assigned by Clavia, under the routing rule's name.
- Status: decided; answered: q.legal-activity-assignee-message-assigned-by-a-routing-rule.
- Example legal-activity.tell-the-assignee.x.routed-to-sam: Given the routing rule NDAs to Sam is switched on and fits every NDA. When Priya submits an NDA request and RQ-1061 is made and routed to Sam. Then Sam's message says Assigned by Clavia, with the rule's name, NDAs to Sam; read back: RQ-1061's Activity shows the routing line naming the same rule.

#### legal-activity.tell-the-assignee.r.assigning-yourself · Taking a request yourself sends the message too
**When** the person assigned is the same person who made the assignment, or a person on the legal team raises a request and holds it at once, **the system shall** send them the assignment message as for any other assignment, with their own name after Assigned by.
- Status: decided; answered: q.legal-activity-assignee-message-assigning-yourself.
- Example legal-activity.tell-the-assignee.x.roger-takes-it-himself: Given Roger is a legal admin, and RQ-1062 is unassigned. When Roger assigns RQ-1062 to himself. Then Roger gets one assignment message headed New assignment for RQ-1062, Assigned by Roger, as every assignment sends one; read back: the Intake list shows Roger in RQ-1062's Assigned to column, and his direct message with Clavia holds that one New assignment for RQ-1062.

#### legal-activity.tell-the-assignee.r.a-reassignment · A request moved from one person to another
**When** a request assigned to one person is assigned to another, **the system shall** send the new assignee the assignment message, as for any assignment, and send the person who had it nothing.
- Status: decided; answered: q.legal-activity-assignee-message-the-person-who-had-it.
- Example legal-activity.tell-the-assignee.x.matt-is-told-in-teams: Given Teams is connected and Slack is not; RQ-1050 is assigned to Grace; Matt, a lawyer, is in Teams. When Roger reassigns RQ-1050 from Grace to Matt. Then Matt's 1:1 chat with Clavia gets the New assignment card for RQ-1050, Assigned by Roger, and it shows in his Activity feed; Grace is sent nothing; read back: Matt presses the card's View, and RQ-1050's page shows him as the assignee.

#### legal-activity.tell-the-assignee.r.nobody-or-clavia-is-told-nothing · Taking a request off a person, or giving it to Clavia, sends no assignment message
**When** a request is unassigned, or left with nobody and handed to Clavia to work, **the system shall** send no assignment message, since no person has been given it.
- Status: decided.
- Example legal-activity.tell-the-assignee.x.unassigned: Given RQ-1063 is assigned to Grace. When Roger takes RQ-1063 off Grace, leaving it with nobody. Then no assignment message is sent to anybody; read back: the Intake list shows RQ-1063 as Unassigned.

#### legal-activity.tell-the-assignee.r.no-slack-or-teams-match · A person Clavia cannot find in Slack or Teams gets nothing there
**If** the person assigned cannot be found in a live Slack or Teams plugin's workspace by their login email, or the request holds only an assignee name and no user, **then the system shall** send no assignment message there, send it by email only where a user turned Gmail or Outlook on, and leave the assignment standing.
- Status: decided; answered: q.legal-activity-assignee-message-no-slack-or-teams-match.
- Example legal-activity.tell-the-assignee.x.lena-is-not-in-slack: Given Slack and a Gmail plugin are Live; Lena, a legal admin, has never set her notifications, so Gmail and Outlook are off for her, and has no Slack account with her login email. When Roger assigns RQ-1064 to Lena. Then no message is sent, in Slack or by email, and the assignment stands; read back: the Intake list shows Lena as RQ-1064's assignee.
- Example legal-activity.tell-the-assignee.x.lena-is-told-by-email: Given Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me; RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned. When Roger assigns RQ-1064 to Lena. Then Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request; it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal; nothing goes to Slack, and the assignment stands; read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064.
- Example legal-activity.tell-the-assignee.x.grace-is-told-in-slack: Given Slack is connected, and Grace, a lawyer, is in it with the same email she signs in to Clavia with; RQ-1048, NDA for partnership talks, asked by Priya, with counterparty Northwind and due on Friday, is unassigned. When Roger, a legal admin, assigns RQ-1048 to Grace from the assignee menu. Then Grace's direct message with Clavia gets one message headed New assignment; it shows RQ-1048 · NDA for partnership talks, Assigned by Roger, then Type NDA, From Priya, Counterparty Northwind and Due Friday, and a View button; nobody else is sent it, and RQ-1048's Activity holds only the line that Roger assigned it to Grace; read back: Grace presses View and RQ-1048's request page opens, showing her as the assignee.

#### legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go · One message per assignment, and what happens when it cannot go
**When** an assignment's message is sent again by a retry, or the request is deleted or no longer assigned to that person by the time the message goes, or Slack, Teams or legal's mailbox refuses it, **the system shall** send at most one message per assignment on each channel, send nothing for a request no longer theirs, and try a refused message again three times over the next hour before dropping it, with the assignment left as it is.
- Status: decided; answered: q.legal-activity-assignee-message-sent-once-and-when-it-cannot-go.
- Example legal-activity.tell-the-assignee.x.two-picks-in-a-row: Given RQ-1065 is unassigned. When Roger assigns it to Grace and, a second later, to Matt, before Grace's message has gone. Then Grace is sent nothing, since RQ-1065 is no longer hers when her message would go; Matt gets one message; a retry of the same send adds no second one; read back: Matt's direct message with Clavia holds one New assignment for RQ-1065.

#### legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox · By email from the oldest live mailbox of each kind switched on, to the person's login email
**Where** the person assigned has Requests assigned to me on for Gmail or Outlook and a plugin of that kind is Live, **the system shall** send the assignment message as an email from the oldest live mailbox of that kind to their login email, signed with the legal team's name.
- Status: decided.
- Example legal-activity.tell-the-assignee.x.lena-is-told-by-email: Given Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me; RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned. When Roger assigns RQ-1064 to Lena. Then Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request; it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal; nothing goes to Slack, and the assignment stands; read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064.
- Example legal-activity.tell-the-assignee.x.lena-is-not-in-slack: Given Slack and a Gmail plugin are Live; Lena, a legal admin, has never set her notifications, so Gmail and Outlook are off for her, and has no Slack account with her login email. When Roger assigns RQ-1064 to Lena. Then no message is sent, in Slack or by email, and the assignment stands; read back: the Intake list shows Lena as RQ-1064's assignee.

#### legal-activity.tell-the-assignee.r.what-the-email-shows · The assignment email: the request as a bold heading, who assigned it, its key details and View Request ↗
**When** the assignment message goes by email, **the system shall** write it in Clavia's plain email format: Hi and the first name, one sentence saying who assigned the request to them, the request's number and title as a bold heading, the key details of legal-activity.tell-the-assignee.r.which-key-details as Label: value bullets, View Request ↗ in place of the View button, and the sign-off.
- Status: decided.
- Example legal-activity.tell-the-assignee.x.lena-is-told-by-email: Given Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me; RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned. When Roger assigns RQ-1064 to Lena. Then Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request; it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal; nothing goes to Slack, and the assignment stands; read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064.

#### legal-activity.tell-the-assignee.r.which-mailbox-sends · Each email goes from the oldest live mailbox of its kind
**When** an assignment email or a digest email is due by Gmail or by Outlook, **the system shall** send it from the live mailbox of that kind whose setup finished first, and send one by each kind the person has on.
- Status: decided; answered: q.legal-activity-assignment-and-digest-email-which-mailbox.
- Example legal-activity.tell-the-assignee.x.lena-is-told-by-email: Given Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me; RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned. When Roger assigns RQ-1064 to Lena. Then Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request; it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal; nothing goes to Slack, and the assignment stands; read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064.

#### legal-activity.tell-the-assignee.r.the-subject-of-the-assignment-email · The assignment email's subject
**When** the assignment message goes by email, **the system shall** give it a short subject naming the request, as RQ-2301 assigned to you: and its title. Not settled: q.legal-activity-assignment-and-digest-email-subjects.
- Status: unknown; open: q.legal-activity-assignment-and-digest-email-subjects.
- Example legal-activity.tell-the-assignee.x.lena-is-told-by-email: Given Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me; RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned. When Roger assigns RQ-1064 to Lena. Then Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request; it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal; nothing goes to Slack, and the assignment stands; read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064.

#### legal-activity.tell-the-assignee.r.a-reply-to-the-email · A reply to an assignment email or a digest email
**If** a person replies to an assignment email or a digest email, **then the system shall** take nothing from the reply: no request, no Activity line and no answer. Not settled: q.legal-activity-assignment-and-digest-email-replies.
- Status: unknown; open: q.legal-activity-assignment-and-digest-email-replies.
- Example legal-activity.tell-the-assignee.x.lena-is-told-by-email: Given Slack and an Outlook plugin are Live; the team name for emails is Acme Legal; Lena, a legal admin, has no Slack account with her login email and turned Outlook on for Requests assigned to me; RQ-1064, Supplier MSA review, asked by Priya, counterparty Northwind, due Friday, 18 December, is unassigned. When Roger assigns RQ-1064 to Lena. Then Lena gets one email from legal's Outlook mailbox to her login email, opening Hi Lena and saying Roger has assigned her a request; it has RQ-1064 · Supplier MSA review in bold, then Type, From: Priya, Counterparty: Northwind and Due date: Friday, 18 December as bullets, then View Request ↗, then Kind regards and Acme Legal; nothing goes to Slack, and the assignment stands; read back: View Request ↗ opens RQ-1064's request page showing Lena as the assignee; a reply Lena sends to the email adds nothing to RQ-1064.

#### legal-activity.tell-the-assignee.r.a-line-on-the-request · Whether the message or the digest writes a line on the request
**When** the assignment message or a daily digest is sent, **the system shall** write no line on any request's Activity, since the assignment already wrote its own line saying who assigned it to whom.
- Status: decided; answered: q.legal-activity-assignee-message-a-line-on-the-request.
- Example legal-activity.tell-the-assignee.x.grace-is-told-in-slack: Given Slack is connected, and Grace, a lawyer, is in it with the same email she signs in to Clavia with; RQ-1048, NDA for partnership talks, asked by Priya, with counterparty Northwind and due on Friday, is unassigned. When Roger, a legal admin, assigns RQ-1048 to Grace from the assignee menu. Then Grace's direct message with Clavia gets one message headed New assignment; it shows RQ-1048 · NDA for partnership talks, Assigned by Roger, then Type NDA, From Priya, Counterparty Northwind and Due Friday, and a View button; nobody else is sent it, and RQ-1048's Activity holds only the line that Roger assigned it to Grace; read back: Grace presses View and RQ-1048's request page opens, showing her as the assignee.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go](../part-4-requests/legal-activity/tell-the-assignee.md) · One message per assignment, and what happens when it cannot go (decided; answered: q.legal-activity-assignee-message-sent-once-and-when-it-cannot-go).
- **copy**: n/a, nothing is stored by it, so nothing can be copied; a request is never copied.
- **deleted-link**: [legal-activity.tell-the-assignee.r.no-slack-or-teams-match](../part-4-requests/legal-activity/tell-the-assignee.md) · A person Clavia cannot find in Slack or Teams gets nothing there (decided; answered: q.legal-activity-assignee-message-no-slack-or-teams-match).
- **empty-input**: [legal-activity.tell-the-assignee.x.no-counterparty-yet](../part-4-requests/legal-activity/tell-the-assignee.md). Given RQ-1060, a general question from Omar, has no counterparty and no due date. When Roger assigns it to Sam. Then Sam's message shows Type and From only, with no empty Counterparty or Due field; read back: RQ-1060's request page, opened from the message, shows no counterparty and no due date either.
- **outside**: [legal-activity.tell-the-assignee.x.grace-is-told-in-slack](../part-4-requests/legal-activity/tell-the-assignee.md). Given Slack is connected, and Grace, a lawyer, is in it with the same email she signs in to Clavia with; RQ-1048, NDA for partnership talks, asked by Priya, with counterparty Northwind and due on Friday, is unassigned. When Roger, a legal admin, assigns RQ-1048 to Grace from the assignee menu. Then Grace's direct message with Clavia gets one message headed New assignment; it shows RQ-1048 · NDA for partnership talks, Assigned by Roger, then Type NDA, From Priya, Counterparty Northwind and Due Friday, and a View button; nobody else is sent it, and RQ-1048's Activity holds only the line that Roger assigned it to Grace; read back: Grace presses View and RQ-1048's request page opens, showing her as the assignee.
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-activity.tell-the-assignee.r.which-key-details](../part-4-requests/legal-activity/tell-the-assignee.md) · Which key details the message shows (decided; answered: q.legal-activity-assignee-message-which-key-details).
- **read-cap**: n/a, it reads one request and the settings row; no read returns rows.
- **same-time**: [legal-activity.tell-the-assignee.r.sent-once-and-when-it-cannot-go](../part-4-requests/legal-activity/tell-the-assignee.md) · One message per assignment, and what happens when it cannot go (decided; answered: q.legal-activity-assignee-message-sent-once-and-when-it-cannot-go).
- **server-check**: n/a, no person calls it; only an assignment the server has already stored starts it.
- **time**: n/a, the message goes when the assignment is made, at any hour; her words tie it to the assignment and to no time of day.
- **who-may**: [legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message](../part-4-requests/legal-activity/tell-the-assignee.md) · The person a request is assigned to gets a direct message from Clavia (decided).
- **who-receives**: [legal-activity.tell-the-assignee.r.only-while-the-message-is-on](../part-4-requests/legal-activity/tell-the-assignee.md) · No assignment message for a person who turned it off (decided; answered: q.ai-agent-user-setting-which-notifications-a-person-sets).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.ai-agent-user-setting-which-notifications-a-person-sets](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (one-way door, answered): In a person's notification settings on Clavia's Settings, which notifications can they turn on or off, and is each on or off before they touch it? Today the book sends the assignment message for every assignment, and the digest to whoever has it on. If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-activity-assignee-message-a-line-on-the-request](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): Does sending the assignment message, or a daily digest, write a line on the request's Activity? If no answer: no, the assignment already wrote its own line.
- [q.legal-activity-assignee-message-assigned-by-a-routing-rule](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): When a routing rule picks the person as the request is made, nobody assigned it by hand. What does the message say after "Assigned by"? If no answer: Clavia, with the routing rule's name.
- [q.legal-activity-assignee-message-assigning-yourself](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): A legal admin assigns a request to themselves, or somebody on the legal team raises a request and holds it at once. Do they get the assignment message? If no answer: no, they already know.
- [q.legal-activity-assignee-message-no-slack-or-teams-match](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): The person assigned, or due a digest, cannot be found in the connected Slack or Teams by their login email, or the request holds only a name with no user. What happens? If no answer: nothing is sent there, and the assignment stands.
- [q.legal-activity-assignee-message-sent-once-and-when-it-cannot-go](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): The assignment message may be retried, the request may be reassigned or deleted before it goes, or Slack or Teams may refuse it. What happens? If no answer: at most one message per assignment, nothing for a request no longer theirs, and a refused message tried again three times over an hour, then dropped.
- [q.legal-activity-assignee-message-slack-and-teams-both-connected](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): When both Slack and Teams are connected and a person is found in both, where do their assignment messages and their daily digest go? If no answer: to both, so each app shows the same thing.
- [q.legal-activity-assignee-message-the-person-who-had-it](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): A request moves from Grace to Matt. Matt gets the assignment message. Is Grace told anything? If no answer: no, the request leaves her next digest.
- [q.legal-activity-assignee-message-which-key-details](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): The assignment message shows the request's "key details". Which ones? If no answer: type, who asked (From), counterparty and due date, as the prototype shows, leaving out any the request lacks.
- [q.legal-activity-assignment-and-digest-email-replies](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, open): A person may reply to an assignment email or a digest email, and the reply lands in legal's mailbox, which Clavia reads for new asks. What does Clavia do with it? If no answer: nothing is taken from it: no request, no Activity line and no answer.
- [q.legal-activity-assignment-and-digest-email-subjects](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, open): The assignment email and the digest email start no thread, so they need a subject of their own. What is it? If no answer: a short subject naming the request or the day, as RQ-2301 assigned to you: and its title, and Your requests for Tuesday, 1 December.
- [q.legal-activity-assignment-and-digest-email-which-mailbox](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): The assignment email and the digest email come from legal's connected mailbox. When legal has both an Outlook and a Gmail mailbox connected, which one sends them? If no answer: the mailbox legal connected first, and the other while that one is disconnected.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

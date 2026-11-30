---
id: book.answer-legal-request-send-daily-digest
kind: generated
title: What happens when someone does this: Send each person a daily digest of the work assigned to them, every working day at their time, in Slack and Teams
status: generated
---

# What happens when: Send each person a daily digest of the work assigned to them, every working day at their time, in Slack and Teams

Action `legal-request.send-daily-digest`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/send-daily-digest.md](../part-4-requests/legal-request/send-daily-digest.md).

## In short

- **Who may:** Daily digest (`actor.daily-digest-timer`).
- **Started from:** Daily digest (timer).
- **Where the code starts it:** `actor.daily-digest-timer`.
- **Its own rules:** 17 (15 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-4-requests/legal-request/send-daily-digest.md](../part-4-requests/legal-request/send-daily-digest.md))

## 2. Rules it follows

#### legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them · A digest lists that person's own requests first, then their review-table section, and nothing of anyone else's
**When** a person's digest is sent, **the system shall** list first the requests assigned to that person, and only those, and then the section for the review-table rows assigned to them (legal-request.send-daily-digest.r.a-section-for-review-table-rows).
- Status: decided.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.
- Example legal-request.send-daily-digest.x.grace-has-review-table-rows: Given Grace has the daily digest on at 8:30 and RQ-1047 In progress assigned to her; Matt assigned her 4 rows of the review table Supplier renewals, 3 of them with an answer that needs review, and 2 rows of NDA review, which is Archived; Nina has 5 other rows of Supplier renewals. When Grace's digest is sent at 8:30 on a working day. Then the request table lists RQ-1047 first; after it, the review-table section has one line, Supplier renewals, with 3 rows to review and a link that opens the table at her 4 rows; nothing in it names NDA review or Nina's rows; read back: the next working day's digest shows the section again, from the rows then assigned to her.

#### legal-request.send-daily-digest.r.a-section-for-review-table-rows · After the requests, a section for the review-table rows assigned to the person
**When** a person's digest is sent and review-table rows are assigned to them, **the system shall** add, after their requests, a section for those rows, with a way to open each table at the person's own rows (legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows), and nothing of a row assigned to anyone else.
- Status: decided.
- Example legal-request.send-daily-digest.x.grace-has-review-table-rows: Given Grace has the daily digest on at 8:30 and RQ-1047 In progress assigned to her; Matt assigned her 4 rows of the review table Supplier renewals, 3 of them with an answer that needs review, and 2 rows of NDA review, which is Archived; Nina has 5 other rows of Supplier renewals. When Grace's digest is sent at 8:30 on a working day. Then the request table lists RQ-1047 first; after it, the review-table section has one line, Supplier renewals, with 3 rows to review and a link that opens the table at her 4 rows; nothing in it names NDA review or Nina's rows; read back: the next working day's digest shows the section again, from the rows then assigned to her.

#### legal-request.send-daily-digest.r.what-the-review-table-section-shows · One line a table, with how many of the person's rows wait for review
**When** the review-table section is built, **the system shall** show one line for each active table the person may open where rows are assigned to them, with the table's name, how many of those rows still have an answer that needs review, and the link to their rows, leaving out a table that is Archived, deleted or no longer shared with them; a person with rows and no requests gets the section with no request table.
- Status: unknown; open: q.legal-request-digest-what-the-review-table-section-shows.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-request.send-daily-digest.x.grace-has-review-table-rows: Given Grace has the daily digest on at 8:30 and RQ-1047 In progress assigned to her; Matt assigned her 4 rows of the review table Supplier renewals, 3 of them with an answer that needs review, and 2 rows of NDA review, which is Archived; Nina has 5 other rows of Supplier renewals. When Grace's digest is sent at 8:30 on a working day. Then the request table lists RQ-1047 first; after it, the review-table section has one line, Supplier renewals, with 3 rows to review and a link that opens the table at her 4 rows; nothing in it names NDA review or Nina's rows; read back: the next working day's digest shows the section again, from the rows then assigned to her.
- Example legal-request.send-daily-digest.x.only-review-table-rows: Given Nina has the daily digest on, no open request assigned to her, and 5 rows of Supplier renewals. When Nina's digest is sent on a working day. Then she gets the review-table section with Supplier renewals and her 5 rows, and no request table; she does not get Nothing is assigned to you today.; read back: once her 5 rows are all verified, the next digest still lists the table with 0 rows to review.

#### legal-request.send-daily-digest.r.every-working-morning-at-their-time · The digest goes every working day, at the time the person picked, in their own time zone
**When** it is a working day and the person's picked time comes in their own time zone, **the system shall** send them their digest as a direct message from Clavia: in Slack in their direct message with Clavia, and in Teams in their 1:1 chat with Clavia.
- Status: decided.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.
- Example legal-request.send-daily-digest.x.an-evening-digest: Given Ana, a lawyer in Teams with the daily digest on, picked 17:45 on Clavia's Settings; her Teams profile is in Asia/Kolkata; Wednesday 25 November is a working day, and Ana has RQ-1055 In progress. When it is 17:45 in Kolkata on Wednesday 25 November. Then Ana's 1:1 chat with Clavia in Teams gets her digest, listing RQ-1055, and none came earlier that day; read back: her next digest comes at 17:45 Kolkata time on the next working day.

#### legal-request.send-daily-digest.r.who-gets-a-digest · Who gets a daily digest: each person who has it on in their notification settings
**When** the digest runs, **the system shall** send one to each person, Legal or Non-Legal, whose digest switch is on, as it is until they turn it off, and who is found in a connected Slack or Teams, whether or not anything is assigned to them; nobody with it off gets one.
- Status: decided; answered: q.legal-request-digest-who-gets-it, q.ai-agent-user-setting-who-has-notification-settings, q.ai-agent-user-setting-which-notifications-a-person-sets.
- Example legal-request.send-daily-digest.x.sam-turned-it-off: Given Sam, a lawyer in Slack, has four open requests assigned to him, and has turned the daily digest off in his notification settings on Clavia's Settings; Grace, a lawyer in Slack, has the daily digest on. When the digest runs on a working day, at each one's time. Then Grace gets her digest, and Sam gets none; read back: Sam's direct message with Clavia holds no message headed Good morning that day, and his four requests still show on the Intake list as his.
- Example legal-request.send-daily-digest.x.matt-has-nothing: Given Matt, a lawyer in Slack with the daily digest on, has no open request assigned to him. When his digest time comes on a working day. Then he gets Good morning, Matt, then Nothing is assigned to you today., and no table; read back: the Intake list in Clavia shows nothing assigned to Matt.

#### legal-request.send-daily-digest.r.what-a-working-morning-is · What counts as a working day
**When** the digest runs, **the system shall** count a day as working when the workspace's working days and holiday list, set for Intake, say that date is a working day, the date being the person's own date in their time zone.
- Status: decided; answered: q.legal-request-digest-what-a-working-morning-is.
- Example legal-request.send-daily-digest.x.no-digest-on-a-holiday: Given Intake's working days are Monday to Friday, and 25 December is on its holiday list. When it is Grace's 8:30 on Friday 25 December, and then on Saturday 26 December. Then Grace gets no digest on either day; read back: her next digest comes at 8:30 on Monday 28 December.

#### legal-request.send-daily-digest.r.whose-time-zone · Where the person's time zone is read from
**When** a person's digest time is worked out, **the system shall** read their time zone from their Slack or Teams profile when the digest runs, and keep no copy of it. Not settled: q.legal-request-digest-whose-time-zone.
- Status: unknown; open: q.legal-request-digest-whose-time-zone.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.

#### legal-request.send-daily-digest.r.how-it-looks · The greeting, the day and the table
**When** a digest is sent, **the system shall** greet the person with Good morning and their first name, say Below is your daily digest of tasks for that day, and list the rows in a table with the columns Ref no, What, Status, Due and From / waiting on, each row with a way to open it in Clavia.
- Status: decided.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.

#### legal-request.send-daily-digest.r.which-requests-and-in-what-order · Which of their requests are listed, and in what order
**When** a digest is built, **the system shall** list every open request assigned to the person, new, in progress or waiting, and leave out the ones Done, Signed or Cancelled, soonest due first, with those that have no due date last.
- Status: decided; answered: q.legal-request-digest-which-requests-and-in-what-order.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.

#### legal-request.send-daily-digest.r.at-most-twelve-rows · Every row, however many
**When** a digest has many rows, **the system shall** list every one of them, however many, with no cut and no "more in Clavia" line.
- Status: decided; answered: q.legal-request-digest-more-than-twelve.
- Example legal-request.send-daily-digest.x.fifteen-rows: Given Sam has the daily digest on and fifteen open requests assigned to him. When his digest is sent. Then the table shows all fifteen, in order, and no line saying more are in Clavia; read back: the Intake list filtered to Sam in Clavia shows the same fifteen.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.

#### legal-request.send-daily-digest.r.nothing-needs-you · A day with nothing assigned
**When** a person due a digest has nothing to list, **the system shall** still send it, saying Nothing is assigned to you today., with no table.
- Status: decided; answered: q.legal-request-digest-nothing-to-list, q.legal-request-digest-who-gets-it.
- Example legal-request.send-daily-digest.x.matt-has-nothing: Given Matt, a lawyer in Slack with the daily digest on, has no open request assigned to him. When his digest time comes on a working day. Then he gets Good morning, Matt, then Nothing is assigned to you today., and no table; read back: the Intake list in Clavia shows nothing assigned to Matt.

#### legal-request.send-daily-digest.r.obligations-coming-up · No obligations, until the book defines them
**When** a digest is sent, **the system shall** list no obligations, only the person's requests and their review-table section, until the book defines obligations as a feature of their own.
- Status: decided; answered: q.legal-request-digest-obligations-coming-up.
- Example legal-request.send-daily-digest.x.no-obligation-rows-yet: Given Riya's signed MSA with Brightline says notice of non-renewal is due by 15 December. When Riya's digest is sent on 1 December. Then the digest lists her requests, then her review-table section, and shows no row for the Brightline notice; read back: the digest on the next working day still shows no obligation row.

#### legal-request.send-daily-digest.r.when-both-are-connected · A person found in both Slack and Teams gets their digest in each
**When** a person due a digest is found in Slack and in Teams, both connected, **the system shall** send the digest in each.
- Status: decided; answered: q.legal-activity-assignee-message-slack-and-teams-both-connected.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.

#### legal-request.send-daily-digest.r.no-slack-or-teams-match · No digest for a person Clavia cannot find
**If** a person due a digest cannot be found in a connected Slack or Teams by their login email, **then the system shall** send them no digest there.
- Status: decided; answered: q.legal-activity-assignee-message-no-slack-or-teams-match.
- Example legal-request.send-daily-digest.x.lena-gets-none: Given Slack is connected; Lena, a legal admin with requests assigned and the daily digest on, has no Slack account with her login email. When the digest runs on a working day. Then Lena gets no digest; read back: Lena's requests still show on the Intake list as hers.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.

#### legal-request.send-daily-digest.r.one-a-day · One digest a person a working day
**When** the timer runs more than once, or the person changes their time after today's digest went, or Slack or Teams refuses the digest, **the system shall** send each person at most one digest a working day, try a refused digest again and skip that day once the time for trying is over, and start a changed time from the next working day when today's digest has already gone.
- Status: decided; answered: q.legal-request-digest-one-a-day.
- Example legal-request.send-daily-digest.x.the-timer-runs-twice: Given Grace's digest went at 8:30 today. When the timer runs again at 8:31, and at 9:00 Grace moves her time to 10:00. Then Grace gets no second digest today, and none at 10:00 today; read back: her next digest comes at 10:00 on the next working day.

#### legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried · How long a refused digest is tried again
**If** Slack or Teams refuses a person's digest, **then the system shall** try it again for up to one hour after the person's time, and skip that day's digest if it still has not gone.
- Status: decided; answered: q.legal-request-digest-how-long-a-refused-one-is-tried.
- Example legal-request.send-daily-digest.x.slack-refuses-the-digest: Given Ana picked 14:00, and Slack refuses every message from Clavia from 14:00 to 17:00 on a working day. When Ana's digest is due at 14:00. Then it is tried again until 15:00 her time, and then that day's digest is skipped; read back: Ana's direct message with Clavia holds no digest that day, and her next one comes at 14:00 on the next working day.

#### legal-request.send-daily-digest.r.writes-nothing · Sending a digest writes nothing on a request
**When** a digest goes out, **the system shall** add no Activity line to the requests it lists.
- Status: decided; answered: q.legal-activity-assignee-message-a-line-on-the-request.
- Example legal-request.send-daily-digest.x.grace-gets-her-digest: Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-request.send-daily-digest.r.how-long-a-refused-digest-is-tried](../part-4-requests/legal-request/send-daily-digest.md) · How long a refused digest is tried again (decided; answered: q.legal-request-digest-how-long-a-refused-one-is-tried).
- **copy**: n/a, a digest stores nothing and a request is never copied.
- **deleted-link**: [legal-request.send-daily-digest.r.no-slack-or-teams-match](../part-4-requests/legal-request/send-daily-digest.md) · No digest for a person Clavia cannot find (decided; answered: q.legal-activity-assignee-message-no-slack-or-teams-match).
- **empty-input**: [legal-request.send-daily-digest.r.nothing-needs-you](../part-4-requests/legal-request/send-daily-digest.md) · A day with nothing assigned (decided; answered: q.legal-request-digest-nothing-to-list, q.legal-request-digest-who-gets-it).
- **outside**: [legal-request.send-daily-digest.x.grace-gets-her-digest](../part-4-requests/legal-request/send-daily-digest.md). Given Slack is connected; Grace, a lawyer in Slack with her login email, has the daily digest on and picked 8:30, and her Slack profile is in Europe/London; Tuesday 24 November is a working day; Grace has RQ-1047 In progress due that day, RQ-1043 Waiting on the counterparty due 26 November, RQ-1050 New with no due date, and RQ-1031 Done; Matt has RQ-1052 assigned to him. When it is 8:30 in London on Tuesday 24 November. Then Grace's direct message with Clavia gets one message, Good morning, Grace, then Below is your daily digest of tasks for 24 November; the table lists RQ-1047, then RQ-1043 with Waiting on the counterparty, then RQ-1050 with no due date; RQ-1031 and Matt's RQ-1052 are not in it; each row opens its request in Clavia, and none of the three requests gets a new Activity line; read back: the next working day's digest, at 8:30 London time, lists the same open requests again as they then stand.
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.send-daily-digest.r.whose-time-zone](../part-4-requests/legal-request/send-daily-digest.md) · Where the person's time zone is read from (unknown; open: q.legal-request-digest-whose-time-zone).
- **read-cap**: [legal-request.send-daily-digest.r.at-most-twelve-rows](../part-4-requests/legal-request/send-daily-digest.md) · Every row, however many (decided; answered: q.legal-request-digest-more-than-twelve).
- **same-time**: [legal-request.send-daily-digest.r.one-a-day](../part-4-requests/legal-request/send-daily-digest.md) · One digest a person a working day (decided; answered: q.legal-request-digest-one-a-day).
- **scope**: [legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them](../part-4-requests/legal-request/send-daily-digest.md) · A digest lists that person's own requests first, then their review-table section, and nothing of anyone else's (decided).
- **server-check**: n/a, no person calls it; the timer starts it, and it reads only the requests assigned to the person it sends to.
- **time**: [legal-request.send-daily-digest.r.what-a-working-morning-is](../part-4-requests/legal-request/send-daily-digest.md) · What counts as a working day (decided; answered: q.legal-request-digest-what-a-working-morning-is).
- **who-may**: [legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them](../part-4-requests/legal-request/send-daily-digest.md) · A digest lists that person's own requests first, then their review-table section, and nothing of anyone else's (decided).
- **who-receives**: [legal-request.send-daily-digest.r.who-gets-a-digest](../part-4-requests/legal-request/send-daily-digest.md) · Who gets a daily digest: each person who has it on in their notification settings (decided; answered: q.legal-request-digest-who-gets-it, q.ai-agent-user-setting-who-has-notification-settings, q.ai-agent-user-setting-which-notifications-a-person-sets).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.ai-agent-user-setting-which-notifications-a-person-sets](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (one-way door, answered): In a person's notification settings on Clavia's Settings, which notifications can they turn on or off, and is each on or off before they touch it? Today the book sends the assignment message for every assignment, and the digest to whoever has it on. If no answer: wait.
- [q.ai-agent-user-setting-who-has-notification-settings](../part-9-settings/ai-agent-user-setting/set-digest-time.md) (one-way door, answered): You said people set up in their settings which notifications they want, the daily digest among them. Who has those notification settings on Clavia's Settings? Only people on the Legal side are ever assigned a request, and a Non-Legal person's digest would always say nothing is assigned to them today. If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-digest-obligations-coming-up](../part-4-requests/legal-request/send-daily-digest.md) (one-way door, answered): You chose a digest of requests and obligations. The book has no obligation record yet - nothing says what an obligation is, who owns it or when it is coming up, and the Repository's reminders wait for a future Obligation feature. What does the digest do until then? If no answer: wait.
- [q.legal-request-digest-what-the-review-table-section-shows](../part-4-requests/legal-request/send-daily-digest.md) (one-way door, open): The daily digest gains a section for the review-table rows assigned to the person, after their requests. The request names the section, not its lines. What does it show, and which rows does it list? If no answer: wait.
- [q.legal-request-digest-who-gets-it](../part-4-requests/legal-request/send-daily-digest.md) (one-way door, answered): Who gets a daily digest? It goes to people's own Slack or Teams, which is a message to real people, and the prototypes send it to people in legal only. If no answer: wait.
- [q.legal-activity-assignee-message-a-line-on-the-request](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): Does sending the assignment message, or a daily digest, write a line on the request's Activity? If no answer: no, the assignment already wrote its own line.
- [q.legal-activity-assignee-message-no-slack-or-teams-match](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): The person assigned, or due a digest, cannot be found in the connected Slack or Teams by their login email, or the request holds only a name with no user. What happens? If no answer: nothing is sent there, and the assignment stands.
- [q.legal-activity-assignee-message-slack-and-teams-both-connected](../part-4-requests/legal-activity/tell-the-assignee.md) (two-way door, answered): When both Slack and Teams are connected and a person is found in both, where do their assignment messages and their daily digest go? If no answer: to both, so each app shows the same thing.
- [q.legal-request-digest-how-long-a-refused-one-is-tried](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): You chose that a refused digest is tried "until 11:00 their time and then skipped". That fitted a digest between 8:00 and 10:00, but a person may now pick any time of the day, so a digest at 14:00 would never be tried again. How long is a refused digest tried? If no answer: for up to two hours after the person's time, then skipped that day.
- [q.legal-request-digest-more-than-twelve](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): A person has more rows than fit one message. What does the digest show? If no answer: the first twelve, then "and N more in Clavia", as the prototype shows.
- [q.legal-request-digest-nothing-to-list](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): A person due a digest has nothing to list that morning. Is a digest sent? If no answer: yes, saying "Nothing needs you today.", as the prototype shows.
- [q.legal-request-digest-one-a-day](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): The timer may run twice, a person may change their time after today's digest went, and Slack or Teams may refuse a digest. What happens? If no answer: at most one digest a person a working day, a refused one tried until 11:00 their time and then skipped, and a changed time starting the next working morning once today's has gone.
- [q.legal-request-digest-what-a-working-morning-is](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): The digest goes "every working morning". Whose calendar says which days are working days? If no answer: Intake's own working days and holiday list (the ones due dates are counted with), on the person's own date in their time zone.
- [q.legal-request-digest-which-requests-and-in-what-order](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, answered): The digest lists "what is due, what is new, what is waiting". Which of the person's requests are rows, and in what order? If no answer: every open request assigned to them (New, In progress, Waiting), soonest due first and those with no due date last.
- [q.legal-request-digest-whose-time-zone](../part-4-requests/legal-request/send-daily-digest.md) (two-way door, open): The digest goes at the person's time "in their own time zone". Where is the time zone read from? If no answer: from their Slack or Teams profile when the digest runs, with no copy kept.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

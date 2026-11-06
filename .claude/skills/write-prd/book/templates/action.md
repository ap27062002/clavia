---
id: <thing>.<action>
kind: action
thing: <thing>
verb: domain
title: <What a reader would search for, in plain words>
feature: feat.<page>.scope.<row>
who_may: [actor.<who>]
started_from: [<screen control id or automation id from inventory.json>]
started_by: []
touches: [<link ids this action changes>]
writes_fields: [<field ids it writes>]
writes_history: [<kind ids of the history rows it writes>]
edits_kinds: [<kind list ids people walk through that it edits>]
reads: [<thing ids it reads besides its own>]
status: draft
old_ids: []
---
<!-- TEMPLATE for part-<n>-<menu area>/<thing>/<action>.md. The file name is the action; the id is <thing>.<action>.
     verb: create, update, delete, archive, restore, move, copy, merge, read, or domain.
     feature: the one row of a feature page's "2. In and out" table that this action belongs to, marked in.
     One value, never a list. A step on another feature page may still call this action. An action with no
     user step (a timer, a background job) still names one: the feature whose work it does (check K78).
     started_from: where the code starts this action, as a screen control id or an automation id
     that the inventory lists. An action nobody starts must not be written (check INV1).
     started_by: action ids of other actions that start this one (an automation that calls another
     automation), e.g. [task.complete]. Leave it [] when a screen control, a kind or an actor starts it.
     With --inventory, a started_from automation that is another action's automation counts too (check K13).
     A started_from that looks like a book id (screen.<..>, timer.<..>, <thing>.<action>) must be defined
     in the book or given by the inventory (check K44).
     reads: the things this action reads to decide what to do, besides its own thing. Write [] when it reads
     none. Example: task.remind reads [project], because it sends only while the task's project is active.
     Every entry must be a thing the book defines (J6). journeys.py uses it to find the readers journeys must test.
     undoes (optional): the action this one takes back, e.g. label.restore has "undoes: label.delete".
     Leave the key out when it undoes nothing. It must name an action page (J5).
     status: draft, agreed, or removed. A removed page needs no start (K13 and INV1 skip it). Give its rules
     status: removed, or move them to the page that holds them now.
     old_ids: ids this page or its rows had before a rename. Never an id that is still defined (check K45).
     Write the id that replaced it after an arrow: [<old id> -> <live id>]. The live id must be defined,
     and no gap row in the work folder may still cite the old id (check K74).
     Rows elsewhere that still name an old id pass; report R15 lists them for renaming.
     not_started_from (optional): an inventory start the code does not really make, one indented line each:
       not_started_from:
         - <ref>: <why, with a code quote>
     INV1 then ignores that ref.
     Ripple and part-way answers come from one list: block, cascade, clear, keep, copy, old-for-started, new-for-all, unknown.
     Each row names the rule (or question) that says it. status: today, decided, unknown, conflict
     (a rule block may also be removed; no live row may name a removed rule, check K08).
     A ripple row that writes an audit, history, log or activity row may not name a personal field id (check F2).
     A "today" row needs a source, or "see <rule id>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <Title>

## 1. What it does
<One to three plain sentences: who does it, from where, and what changes.>

## 2. Rules
<!-- EXAMPLE rule below. See the thing template for the rule block keys. -->

#### project.archive.r.stop-reminders · Archiving cancels waiting reminders
**When** a project is archived, **the system shall** cancel the reminder of every task in it that still waits for one, so no reminder email goes out.

```rule
id: project.archive.r.stop-reminders
ears: event
uses: [task.f.reminder-state]
cases: [in-progress, outside]
states: [task.s.reminder-due]
status: today
decision: none
questions: []
examples: [project.archive.x.reminder-cancelled]
proofs: []
sources:
  - app:server/projects.py "cancelled"
```

## 3. Examples
<!-- EXAMPLE below. A rule used by a part-way row needs an example whose states name that state (check K20).
     A rule of a write (not a refusal) ends one example on a then line "read back: <the next place that shows
     the result>": the list after the person leaves the page, the reopened record, the next run (check K76).
     An ordering rule's example has one row from every source the screen draws at that level.
     A rule that acts only on a change or only once has 'remembers: <what holds the earlier value>, until <when>'
     in its rule block (check K80), and an example that reloads or reopens. -->

```example
id: project.archive.x.reminder-cancelled
rules: [project.archive.r.stop-reminders]
case: in-progress
states: [task.s.reminder-due]
given:
  - task T1 in project P1 is due tomorrow and waits for its reminder
when: a member archives P1 today
then:
  - the reminder of T1 is cancelled
  - Ana, who owns T1, gets no email tomorrow
  - read back: the reminder job's run tomorrow finds no reminder due for T1
proof: none
```

## 4. Ripple
<!-- One row per link in "touches", and no other rows. EXAMPLE ROW below. -->
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| project.archive~task.l.project | task.l.project | keep | each task keeps its project; the board shows the project as archived | project.archive.r.tasks-stay | today | see project.archive.r.tasks-stay |

## 5. People part way through
<!-- One row per part-way state named in a reach row of this thing, and per step kind with an outside
     effect when this action edits a kind list. EXAMPLE ROW below. -->
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| project.archive~task.s.reminder-due | task.s.reminder-due | clear | the reminder is cancelled; no email goes | project.archive.r.stop-reminders | today | see project.archive.r.stop-reminders |

## 6. Other cases
<!-- Seven cases, always: same-time, copy, outside, who-may, time, empty-input, deleted-link.
     empty-input: what happens when an input is empty, blank or missing (check K77).
     deleted-link: what happens when an item this action links to or reads is gone by the time it runs
     (check K77). same-time may not be n/a when
     outside is answered: a second call at once can send twice. Two more, part-done (a later step
     is refused) and call-fails (a later step throws or never answers), are required when
     writes_fields names fields on more than one thing (this one, plus at least one other): what
     state a half-finished run leaves, and what version the record it already wrote now stands at.
     A read (verb: read) also answers scope: which caller scope it reads in, and which value when
     the scope field holds many (check K26). When the read starts from a control on a list that
     loads in pieces or has a filter, the scope rule also says which search, filters and sort it
     follows, and how much it reads: the page in hand, or the whole result up to N rows. When started_from names a screen control, also: changed-while-open
     if another action writes fields of this thing (what the open screen shows after that write,
     with and without unsaved edits), and input-while-busy if the outside case is not n/a (what
     the screen does with new input while the call still runs).
     read-cap, when the verb is read or `reads` names a thing (check K82): the read behind this list or
     picker stops at N rows; what the person sees past N ("load more", "500+", a search that reaches the rest),
     or n/a with why it never reaches N.
     server-check, when who-may is answered (check K82): who-may is checked on the server for every call, not
     only by hiding a control in the browser. outside-value, when outside is answered (check K91): where each
     value sent out comes from: read from that system, a setting, or fixed on every install.
     Each names a rule, an example, a question, or "n/a: <reason>". Add
     "<action>.k.fires-again" when a trigger listens to a history row this action writes (check
     F1). EXAMPLE ROWS below. -->
| id | case | rule, example or reason |
|---|---|---|
| project.archive.k.same-time | same-time | q.archive-while-sending |
| project.archive.k.copy | copy | n/a: projects cannot be copied |
| project.archive.k.outside | outside | project.archive.x.reminder-cancelled |
| project.archive.k.who-may | who-may | project.r.who-may |
| project.archive.k.time | time | n/a: the archive takes effect at once |
| project.archive.k.changed-while-open | changed-while-open | n/a: the project list reloads the row after any write, and the row has no edits to lose |
| project.archive.k.input-while-busy | input-while-busy | n/a: Archive turns off until the call ends |
| project.archive.k.empty-input | empty-input | n/a: Archive takes no input; it acts on the open project |
| project.archive.k.deleted-link | deleted-link | n/a: a task deleted before the archive has no reminder left to cancel |
| project.archive.k.read-cap | read-cap | n/a: the archive cancels reminders with one update over the project's tasks; no read returns rows |
| project.archive.k.server-check | server-check | project.r.who-may |
| project.archive.k.outside-value | outside-value | n/a: the archive cancels reminders and sends no value out |

## 7. Screen text that must match
<!-- Every place the screen says something about this action. match: yes or no. EXAMPLE ROW below. -->
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| project.archive.t.confirm | screen.project-list.archive | Archive this project? | waiting reminders are cancelled too, and the dialog does not say so | project.archive.r.stop-reminders | no |

## 8. Open questions

<!-- EXAMPLE question below. Mark your best guess as recommended (a one-way door must: check K49).
     Default: the guess for a two-way door; "wait" for a one-way door.
     Level: main for the happy path, what the person sees first, law or privacy; edge for the rest (CONTRACT.md K79).
     When the PM answers: status answered, and answer quotes the row, like
     answer: yes, one email may still go (pm:answers.md "yes, one email may still go") -->
```question
id: q.archive-while-sending
blocks: [project.archive.r.stop-reminders]
ask: If the reminder job is sending for a task at the moment its project is archived, may that one email still go?
options: [yes, one email may still go (recommended); no, the job checks the project again just before it sends]
default_if_no_answer: yes, one email may still go
door: two-way
level: edge
who: product owner
status: open
answer: none
```

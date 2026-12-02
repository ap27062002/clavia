---
id: chat-thread.update-a-request-from-chat
kind: action
thing: chat-thread
verb: domain
title: Change a request from the chat, shown before it is written
feature: feat.chat-from-a-request.scope.update
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request]
ours: no-code-yet
status: draft
old_ids: []
---

# Change a request from the chat, shown before it is written

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-update-a-request-from-chat.md](../../answers/chat-thread-update-a-request-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person tells the chat to change a request — give it to somebody, move its due date, mark it urgent.
Clavia reads the request, shows every change it would make as one card, and writes nothing until the
person presses. On Yes the changes are written and said on the request's activity thread; on Leave it
nothing at all is written.

**This is the one place in the whole of Apoorva Ankit's PRD where a card is shown before a write, and
her own reason is why.** Her section W gives the card its body in her words: `pm:request-2026-12-02-chat-flows.md "It is a shared record, so this is the one thing here that other people will see without being told."`
Everything else in these 59 flows produces an opinion, a draft or a page that only the person in the
conversation sees. This one changes a record other people work from, and they find out by reading it.
Her principle 1 is the rule behind the card: nothing is written, tagged, saved, sent or published
until a person presses something.

**The write itself is part-4-requests; no field of a request is written here.** What a request's
fields are, which of them may be changed, who may change which, what each change says on the
activity thread, and what the server refuses are all on
[legal-activity.legal-intake-update-field](../../part-4-requests/legal-activity/legal-intake-update-field.md)
and [legal-request/00-about.md](../../part-4-requests/legal-request/00-about.md). This page holds
only what the chat does: what it shows before the write, what a press means, and what happens when
the request has moved under the card. `writes_fields` is empty here on purpose: every field written is
written there and listed there, so one fact keeps one home.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`. RQ-1047, Grace Coleman and the due date moving from 01/12/2026 to 06/12/2026 are
sample data and are not rules.

## 2. Rules

#### chat-thread.update-a-request-from-chat.r.the-change-is-shown-before-it-is-written · Every change is shown as a card before anything is written
**When** a person's message asks for a request to be changed, **the system shall** read the request, show the change it would make as one card, and **shall** write nothing — no field, no tag, no activity line — until the person presses an option on that card.

```rule
id: chat-thread.update-a-request-from-chat.r.the-change-is-shown-before-it-is-written
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.update-a-request-from-chat.x.the-card-is-shown-and-nothing-is-written-yet]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Update: shown before it is written, because others see it."
  - pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something."
  - pm:request-2026-12-02-chat-flows.md "This includes saving a redline back to SharePoint or the repository, tagging a request, and updating a record."
```

#### chat-thread.update-a-request-from-chat.r.the-card-says-it-is-a-shared-record · The card says it is a shared record, and that other people will see the change without being told
**When** the card is shown, **the system shall** say in it that the request is a shared record and that this is the one thing in the conversation other people will see without being told, so the person presses knowing who else the press reaches.

```rule
id: chat-thread.update-a-request-from-chat.r.the-card-says-it-is-a-shared-record
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.update-a-request-from-chat.x.the-card-is-shown-and-nothing-is-written-yet]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It is a shared record, so this is the one thing here that other people will see without being told."
```

**Why the sentence is a rule and not a nicety.** The card is the only warning. A person who reads
"Change one field?" and presses, without that sentence, has no way to know from the card that the
press is visible to the requester, the deal team and anybody watching the request. Her principle 1
makes the press necessary; this sentence is what makes the press informed.

#### chat-thread.update-a-request-from-chat.r.one-card-for-the-whole-instruction · One card covers the whole instruction, however many fields it changes
**When** a message asks for more than one change to one request, **the system shall** show one card for the whole instruction and **shall not** show one card per field.

```rule
id: chat-thread.update-a-request-from-chat.r.one-card-for-the-whole-instruction
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.update-a-request-from-chat.x.three-changes-are-one-card]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "1 card, shown before the write because others see it."
```

#### chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make · The card names every change it would make, and counts them
**When** the card is shown, **the system shall** name in its title how many changes it would make and **shall** show every one of them in its body, each as the field, the value now and the value after, so nothing is written that the person was not shown.

```rule
id: chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make
ears: event
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-update-a-request-from-chat-the-card-names-every-change]
examples: [chat-thread.update-a-request-from-chat.x.three-changes-are-one-card]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "for an instruction that changes three, and its body shows only the due date"
```

**This rule is the target the prototype misses, written from the defect she names.** Her section 7
lists under "Prototype defects (do not copy into the product)" that the flow 39 card says it changes
one field `pm:request-2026-12-02-chat-flows.md "for an instruction that changes three, and its body shows only the due date"`.
That is not behaviour the product should have: a card that undercounts and under-shows is a press
made blind, on the one write other people see. It is the most costly defect of the whole PRD for
exactly that reason, and it stays `unknown` only because she states the defect and not the target.
The screen text row below carries the mismatch as a fact.

#### chat-thread.update-a-request-from-chat.r.yes-writes-now-and-is-said-on-the-activity-thread · Yes writes the changes now, and each is said on the request's activity thread
**When** the person presses Yes on the card, **the system shall** make the changes at once and **shall** have each of them said on the request's own activity thread.

```rule
id: chat-thread.update-a-request-from-chat.r.yes-writes-now-and-is-said-on-the-activity-thread
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "written now, and said in the activity of the request"
```

What a line on that thread holds, and that two of the twenty fields write no line at all, is
part-4-requests: see legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line.

#### chat-thread.update-a-request-from-chat.r.leave-it-writes-nothing · Leave it writes nothing at all
**If** the person presses Leave it, **then the system shall** write nothing: no field changed, no activity line, and nothing said anywhere else that the change was considered.

```rule
id: chat-thread.update-a-request-from-chat.r.leave-it-writes-nothing
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.update-a-request-from-chat.x.leave-it-writes-nothing, chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Leave it (nothing is written)"
```

#### chat-thread.update-a-request-from-chat.r.the-write-goes-through-the-requests-own-update · Each field goes through the request's own update, so one check and one activity line serve both surfaces
**When** a press writes, **the system shall** make each change through the request's own update action rather than writing the record from the chat, so the check on who may change that field and the line that says what changed are the same ones the request page uses.

```rule
id: chat-thread.update-a-request-from-chat.r.the-write-goes-through-the-requests-own-update
ears: event
uses: []
cases: [server-check, who-may]
states: []
status: unknown
decision: none
level: edge
questions: [q.chat-thread-update-a-request-from-chat-how-the-write-is-made]
examples: [chat-thread.update-a-request-from-chat.x.a-field-the-person-may-not-change-is-refused]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "written now, and said in the activity of the request"
```

**Who may change which field, and that the server holds the same line, is part-4-requests.** Only
the assignee or a legal admin may move the status, mark it completed or change the due
date, and only a legal admin may assign
(legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins);
every other field is any signed-in user's
(legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change). Both are refused on the
server and not only on the screen, which is what makes this route the one worth taking: a chat
message is a call anybody can make, and a card not shown is not a check.

#### chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused · A change decided against a request that has since moved is refused, and the card is shown again
**If** the request has changed, been finished or been deleted between the card being shown and the person pressing Yes, **then the system shall** write nothing, **shall** say what the request holds now, and **shall** show the card again against the request as it stands.

```rule
id: chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused
ears: unwanted
uses: []
cases: [deleted-link, same-time]
states: []
status: unknown
decision: none
level: edge
questions: [q.chat-thread-update-a-request-from-chat-the-request-moved-under-the-card]
examples: [chat-thread.update-a-request-from-chat.x.the-request-moved-under-the-card, chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Update: shown before it is written, because others see it."
```

**A card is a gap between a reading and a write, and this is the one page that has one.** The card
shows the value as it was read; the person presses minutes later; anybody else may have moved the
request in between, and a request named in a chat can be deleted outright, which is for good
(dec.2026-10-28.delete-is-a-hard-delete). part-4-requests already refuses a status move decided
against a status that has since changed
(legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it), and what a link
to a thing that is gone reads as is conv.deleted-link.r.a-deleted-link-reads-as-deleted. What the
chat does with its own card in that moment is not in her PRD, so it is a question.

#### chat-thread.update-a-request-from-chat.r.open-the-request-is-offered-after-the-write · Open the request is offered after the write, and is pressed
**When** the changes are written, **the system shall** offer Open as a pill the person may press or ignore, and **shall** open nothing on its own.

```rule
id: chat-thread.update-a-request-from-chat.r.open-the-request-is-offered-after-the-write
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "The request updated; pill Open RQ-1047"
  - pm:request-2026-12-02-chat-flows.md "Follow-on actions are suggestions, never something the agent does on its own."
```

## 3. Examples

```example
id: chat-thread.update-a-request-from-chat.x.the-card-is-shown-and-nothing-is-written-yet
rules: [chat-thread.update-a-request-from-chat.r.the-change-is-shown-before-it-is-written, chat-thread.update-a-request-from-chat.r.the-card-says-it-is-a-shared-record]
case: outside
states: []
given:
  - a request R1 is due on the first of the month and is not urgent
  - a lawyer who may change its due date has R1 open in a conversation
when: she writes that R1 is due at the end of the week
then:
  - a card is shown with the change on it, and with the sentence that R1 is a shared record other people will see without being told
  - nothing is written
  - read back: R1, reopened, is still due on the first of the month, and its activity thread has no new line
proof: none
```

```example
id: chat-thread.update-a-request-from-chat.x.three-changes-are-one-card
rules: [chat-thread.update-a-request-from-chat.r.one-card-for-the-whole-instruction, chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make]
case: outside
states: []
given:
  - R1 is assigned to nobody, due on the first of the month, and not urgent
when: a legal admin writes one message asking for R1 to be given to a named lawyer, due at the end of the week, and marked urgent
then:
  - one card is shown, not three
  - its title says it would make three changes
  - its body shows all three, each as the field, the value now and the value after
  - read back: R1, reopened, holds none of the three until the card is answered
proof: none
```

```example
id: chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so
rules: [chat-thread.update-a-request-from-chat.r.yes-writes-now-and-is-said-on-the-activity-thread, chat-thread.update-a-request-from-chat.r.leave-it-writes-nothing, chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused, chat-thread.update-a-request-from-chat.r.open-the-request-is-offered-after-the-write]
case: outside
states: []
given:
  - the card of chat-thread.update-a-request-from-chat.x.three-changes-are-one-card is open, and R1 has not moved since it was read
when: the legal admin presses Yes
then:
  - the three changes are made at once
  - the request's activity thread says each of them, naming her
  - the card becomes a one-line receipt in the conversation
  - the pill Open sits under the answer, and nothing opens until it is pressed
  - read back: R1, reopened, holds the new assignee, the new due date and the urgent mark, and its activity thread shows three new lines
proof: none
```

```example
id: chat-thread.update-a-request-from-chat.x.leave-it-writes-nothing
rules: [chat-thread.update-a-request-from-chat.r.leave-it-writes-nothing]
case: outside
states: []
given:
  - the card of chat-thread.update-a-request-from-chat.x.three-changes-are-one-card is open
when: the legal admin presses Leave it
then:
  - nothing is written
  - the receipt in the conversation says the change was left
  - read back: R1, reopened, is unchanged, and its activity thread has no new line
proof: none
```

```example
id: chat-thread.update-a-request-from-chat.x.a-field-the-person-may-not-change-is-refused
rules: [chat-thread.update-a-request-from-chat.r.the-write-goes-through-the-requests-own-update]
case: who-may
states: []
given:
  - a lawyer who is not a legal admin, and who is not R1's assignee, may read R1
when: she asks for R1 to be given to another lawyer and presses Yes on the card
then:
  - the change is refused where the write is made, not only on the screen, and nothing is written
  - the thread says only a legal admin may assign a request
  - read back: R1, reopened, has the assignee it had, and its activity thread has no new line
proof: none
```

```example
id: chat-thread.update-a-request-from-chat.x.the-request-moved-under-the-card
rules: [chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused]
case: deleted-link
states: []
given:
  - the card of chat-thread.update-a-request-from-chat.x.the-card-is-shown-and-nothing-is-written-yet is open, showing R1 due on the first of the month
  - somebody else moves R1's due date to the tenth while the card is open
when: the lawyer presses Yes
then:
  - nothing is written
  - the thread says R1 is now due on the tenth
  - the card is shown again, against the tenth
  - read back: R1, reopened, is due on the tenth and not on the end of the week
proof: none
```

## 4. Ripple
None: the chat sets no link row of this book. The one link a change of a request can set is its
assignee, legal-request.l.assignee, and it is set by the request's own update action, whose page
holds that ripple row (see legal-activity.legal-intake-update-field). This page's press starts that
action and writes nothing itself
(chat-thread.update-a-request-from-chat.r.the-write-goes-through-the-requests-own-update).

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.update-a-request-from-chat~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.update-a-request-from-chat.k.same-time | same-time | chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused |
| chat-thread.update-a-request-from-chat.k.copy | copy | n/a: a run of the flow is not a record, and a conversation is never copied |
| chat-thread.update-a-request-from-chat.k.outside | outside | chat-thread.update-a-request-from-chat.r.yes-writes-now-and-is-said-on-the-activity-thread |
| chat-thread.update-a-request-from-chat.k.who-may | who-may | legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins |
| chat-thread.update-a-request-from-chat.k.time | time | q.chat-thread-update-a-request-from-chat-a-due-date-said-in-words |
| chat-thread.update-a-request-from-chat.k.empty-input | empty-input | q.chat-thread-update-a-request-from-chat-a-value-it-cannot-read |
| chat-thread.update-a-request-from-chat.k.deleted-link | deleted-link | chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused |
| chat-thread.update-a-request-from-chat.k.read-cap | read-cap | n/a: the flow reads one request, named in the sentence, and writes to that one; no read of this flow returns a list of rows |
| chat-thread.update-a-request-from-chat.k.server-check | server-check | legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins |
| chat-thread.update-a-request-from-chat.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.update-a-request-from-chat.k.changed-while-open | changed-while-open | chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused |
| chat-thread.update-a-request-from-chat.k.outside-value | outside-value | n/a: every value written comes from the person's own message, shown back on the card before the press (chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make); nothing is read from another system and nothing is fixed at install |
| chat-thread.update-a-request-from-chat.k.outside-must-not-hold | outside-must-not-hold | n/a: the flow hands nothing to anybody outside our business; the changes it writes land on a request of this app, and the activity line that says so is part-4-requests |
| chat-thread.update-a-request-from-chat.k.part-done | part-done | q.chat-thread-update-a-request-from-chat-one-press-and-three-writes |
| chat-thread.update-a-request-from-chat.k.call-fails | call-fails | q.chat-thread-update-a-request-from-chat-one-press-and-three-writes |

**Two of these rows are here although no check asks them.** `part-done` and `call-fails` are asked
of an action whose own `writes_fields` reach more than one stored thing, and this page writes none:
the write is part-4's. But one press of this card can mean three writes, and part-4's update changes
one named field per run
(legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other), so a
press that writes the first field and fails on the second leaves the request half changed and the
person told nothing. The question those rows name is the one that settles it.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.update-a-request-from-chat.t.the-card-undercounts | the question card of chat-turn.ask-one-question; its control id is cf-front's to add on screens/part-1-chat.md | Change one field on a request? | the prototype shows this title for an instruction that changes three fields, and its body shows only the due date, so a person presses Yes to two changes they were never shown. Apoorva Ankit names it a prototype defect and not behaviour to copy | chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make | no |
| chat-thread.update-a-request-from-chat.t.the-shared-record-sentence | the question card of chat-turn.ask-one-question; its control id is cf-front's to add on screens/part-1-chat.md | It is a shared record, so this is the one thing here that other people will see without being told. | the press changes a record the requester, the deal team and anybody watching the request can read, and each change is said on its activity thread; this sentence is the only warning the person gets before pressing | chat-thread.update-a-request-from-chat.r.the-card-says-it-is-a-shared-record | yes |

## 8. Open questions

```question
id: q.chat-thread-update-a-request-from-chat-the-card-names-every-change
blocks: [chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make, chat-thread.update-a-request-from-chat.t.the-card-undercounts]
ask: You name it a prototype defect that the flow 39 card says "Change one field" for an instruction that changes three and shows only the due date in its body. The product must do something else, and you did not say what. This is the one card in the PRD shown before a write other people see, so what the card shows is what the person is agreeing to. What must it show?
options: [the title counts the changes it would make, and the body shows every one of them as the field, the value now and the value after (recommended); the title names the request only, and the body shows every change]
recommended: the title counts the changes it would make, and the body shows every one of them as the field, the value now and the value after
default_if_no_answer: the title counts the changes it would make, and the body shows every one of them as the field, the value now and the value after
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-update-a-request-from-chat-how-the-write-is-made
blocks: [chat-thread.update-a-request-from-chat.r.the-write-goes-through-the-requests-own-update]
ask: On Yes the changes are written and said on the request's activity thread. The request already has one way in for a field change, which refuses a caller who may not make it and writes the activity line itself, one named field per run. Does the chat's press go through it, or does the chat write the record?
options: [each change goes through the request's own update, one run per field, so the server's check on who may change that field and the activity line are the same ones the request page uses (recommended); the chat writes the request itself and writes its own activity line, saying the change came from a conversation]
recommended: each change goes through the request's own update, one run per field, so the server's check on who may change that field and the activity line are the same ones the request page uses
default_if_no_answer: each change goes through the request's own update, one run per field, so the server's check on who may change that field and the activity line are the same ones the request page uses
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.chat-thread-update-a-request-from-chat-one-press-and-three-writes
blocks: [chat-thread.update-a-request-from-chat.k.part-done, chat-thread.update-a-request-from-chat.k.call-fails]
ask: One press of the card can mean three changes, and the request's own update changes one named field per run, so three runs. If the second is refused because only a legal admin may assign, or the third never answers, the request is half changed and the card has already gone. What does the person see, and what state is the request left in?
options: [all of them are checked before any is written, and one that may not be made stops the lot, so the request is either wholly changed or not changed at all, and the thread says which change stopped it (recommended); each is written as it goes, and the thread says afterwards which landed and which did not]
recommended: all of them are checked before any is written, and one that may not be made stops the lot, so the request is either wholly changed or not changed at all, and the thread says which change stopped it
default_if_no_answer: all of them are checked before any is written, and one that may not be made stops the lot, so the request is either wholly changed or not changed at all, and the thread says which change stopped it
door: two-way
level: main
who: [engineering, product]
status: open
answer: none
```

```question
id: q.chat-thread-update-a-request-from-chat-the-request-moved-under-the-card
blocks: [chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused, chat-thread.update-a-request-from-chat.k.deleted-link, chat-thread.update-a-request-from-chat.k.same-time, chat-thread.update-a-request-from-chat.k.changed-while-open]
ask: The card shows the value as it was read, and the person presses later. Somebody else can move the request in between, finish it, or delete it, and a delete of a request is for good. The request's own update already refuses a status move decided against a status that has since changed. What does the card do?
options: [the press is refused, nothing is written, the thread says what the request holds now, and the card is shown again against the request as it stands (recommended); the press writes what the person agreed to, over whatever is there now, and the thread says what it replaced]
recommended: the press is refused, nothing is written, the thread says what the request holds now, and the card is shown again against the request as it stands
default_if_no_answer: the press is refused, nothing is written, the thread says what the request holds now, and the card is shown again against the request as it stands
door: two-way
level: edge
who: [product, engineering]
status: open
answer: none
```

```question
id: q.chat-thread-update-a-request-from-chat-a-value-it-cannot-read
blocks: [chat-thread.update-a-request-from-chat.k.empty-input]
ask: The instruction can name a person the app does not hold, a field the request does not have, or a value the field will not take. Your principle 2 says never invent a value, and your never-list says never silently choose. What does the card show for a change it could not read?
options: [that change is left off the card, named in the thread as one it could not read, and the rest are shown as usual, so a press writes only what was shown (recommended); no card is shown at all until every change in the instruction can be read]
recommended: that change is left off the card, named in the thread as one it could not read, and the rest are shown as usual, so a press writes only what was shown
default_if_no_answer: that change is left off the card, named in the thread as one it could not read, and the rest are shown as usual, so a press writes only what was shown
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-update-a-request-from-chat-a-due-date-said-in-words
blocks: [chat-thread.update-a-request-from-chat.k.time]
ask: A due date is given in words — due Friday, due end of month, due in two weeks. Which day that is depends on today and on a time zone, and the card shows a date. Whose clock and whose zone turn the words into the date on the card?
options: [the signed-in person's own zone, and the card shows the date it worked out so a wrong reading is caught before the press (recommended); the workspace's zone, set once in settings]
recommended: the signed-in person's own zone, and the card shows the date it worked out so a wrong reading is caught before the press
default_if_no_answer: the signed-in person's own zone, and the card shows the date it worked out so a wrong reading is caught before the press
door: two-way
level: main
who: [product]
status: open
answer: none
```

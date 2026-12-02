---
id: book.answer-chat-thread-update-a-request-from-chat
kind: generated
title: What happens when someone does this: Change a request from the chat, shown before it is written
status: generated
---

# What happens when: Change a request from the chat, shown before it is written

Action `chat-thread.update-a-request-from-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/update-a-request-from-chat.md](../part-1-chat/chat-thread/update-a-request-from-chat.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the option's label, its number key and one line of what follows from it" on The question card of the chat flows (ours: not built yet. Two to nine rows under the question; the first is Clavia's own guess and says so (chat-turn.ask-one-question.r.the-first-option-is-the-best-guess-and-says-so). Pressing one answers the question the running journey asked, and the card becomes its receipt); the Update a request kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 9 (6 decided, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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
[legal-activity.legal-intake-update-field](../part-4-requests/legal-activity/legal-intake-update-field.md)
and [legal-request/00-about.md](../part-4-requests/legal-request/00-about.md). This page holds
only what the chat does: what it shows before the write, what a press means, and what happens when
the request has moved under the card. `writes_fields` is empty here on purpose: every field written is
written there and listed there, so one fact keeps one home.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`. RQ-1047, Grace Coleman and the due date moving from 01/12/2026 to 06/12/2026 are
sample data and are not rules.

(from [part-1-chat/chat-thread/update-a-request-from-chat.md](../part-1-chat/chat-thread/update-a-request-from-chat.md))

## 2. Rules it follows

#### chat-thread.update-a-request-from-chat.r.the-change-is-shown-before-it-is-written · Every change is shown as a card before anything is written
**When** a person's message asks for a request to be changed, **the system shall** read the request, show the change it would make as one card, and **shall** write nothing — no field, no tag, no activity line — until the person presses an option on that card.
- Status: decided.
- Example chat-thread.update-a-request-from-chat.x.the-card-is-shown-and-nothing-is-written-yet: Given a request R1 is due on the first of the month and is not urgent; a lawyer who may change its due date has R1 open in a conversation. When she writes that R1 is due at the end of the week. Then a card is shown with the change on it, and with the sentence that R1 is a shared record other people will see without being told; nothing is written; read back: R1, reopened, is still due on the first of the month, and its activity thread has no new line.

#### chat-thread.update-a-request-from-chat.r.the-card-says-it-is-a-shared-record · The card says it is a shared record, and that other people will see the change without being told
**When** the card is shown, **the system shall** say in it that the request is a shared record and that this is the one thing in the conversation other people will see without being told, so the person presses knowing who else the press reaches.
- Status: decided.
- Example chat-thread.update-a-request-from-chat.x.the-card-is-shown-and-nothing-is-written-yet: Given a request R1 is due on the first of the month and is not urgent; a lawyer who may change its due date has R1 open in a conversation. When she writes that R1 is due at the end of the week. Then a card is shown with the change on it, and with the sentence that R1 is a shared record other people will see without being told; nothing is written; read back: R1, reopened, is still due on the first of the month, and its activity thread has no new line.

#### chat-thread.update-a-request-from-chat.r.one-card-for-the-whole-instruction · One card covers the whole instruction, however many fields it changes
**When** a message asks for more than one change to one request, **the system shall** show one card for the whole instruction and **shall not** show one card per field.
- Status: decided.
- Example chat-thread.update-a-request-from-chat.x.three-changes-are-one-card: Given R1 is assigned to nobody, due on the first of the month, and not urgent. When a legal admin writes one message asking for R1 to be given to a named lawyer, due at the end of the week, and marked urgent. Then one card is shown, not three; its title says it would make three changes; its body shows all three, each as the field, the value now and the value after; read back: R1, reopened, holds none of the three until the card is answered.

#### chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make · The card names every change it would make, and counts them
**When** the card is shown, **the system shall** name in its title how many changes it would make and **shall** show every one of them in its body, each as the field, the value now and the value after, so nothing is written that the person was not shown.
- Status: unknown; open: q.chat-thread-update-a-request-from-chat-the-card-names-every-change.
- Example chat-thread.update-a-request-from-chat.x.three-changes-are-one-card: Given R1 is assigned to nobody, due on the first of the month, and not urgent. When a legal admin writes one message asking for R1 to be given to a named lawyer, due at the end of the week, and marked urgent. Then one card is shown, not three; its title says it would make three changes; its body shows all three, each as the field, the value now and the value after; read back: R1, reopened, holds none of the three until the card is answered.

#### chat-thread.update-a-request-from-chat.r.yes-writes-now-and-is-said-on-the-activity-thread · Yes writes the changes now, and each is said on the request's activity thread
**When** the person presses Yes on the card, **the system shall** make the changes at once and **shall** have each of them said on the request's own activity thread.
- Status: decided.
- Example chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so: Given the card of chat-thread.update-a-request-from-chat.x.three-changes-are-one-card is open, and R1 has not moved since it was read. When the legal admin presses Yes. Then the three changes are made at once; the request's activity thread says each of them, naming her; the card becomes a one-line receipt in the conversation; the pill Open sits under the answer, and nothing opens until it is pressed; read back: R1, reopened, holds the new assignee, the new due date and the urgent mark, and its activity thread shows three new lines.

#### chat-thread.update-a-request-from-chat.r.leave-it-writes-nothing · Leave it writes nothing at all
**If** the person presses Leave it, **then the system shall** write nothing: no field changed, no activity line, and nothing said anywhere else that the change was considered.
- Status: decided.
- Example chat-thread.update-a-request-from-chat.x.leave-it-writes-nothing: Given the card of chat-thread.update-a-request-from-chat.x.three-changes-are-one-card is open. When the legal admin presses Leave it. Then nothing is written; the receipt in the conversation says the change was left; read back: R1, reopened, is unchanged, and its activity thread has no new line.
- Example chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so: Given the card of chat-thread.update-a-request-from-chat.x.three-changes-are-one-card is open, and R1 has not moved since it was read. When the legal admin presses Yes. Then the three changes are made at once; the request's activity thread says each of them, naming her; the card becomes a one-line receipt in the conversation; the pill Open sits under the answer, and nothing opens until it is pressed; read back: R1, reopened, holds the new assignee, the new due date and the urgent mark, and its activity thread shows three new lines.

#### chat-thread.update-a-request-from-chat.r.the-write-goes-through-the-requests-own-update · Each field goes through the request's own update, so one check and one activity line serve both surfaces
**When** a press writes, **the system shall** make each change through the request's own update action rather than writing the record from the chat, so the check on who may change that field and the line that says what changed are the same ones the request page uses.
- Status: unknown; open: q.chat-thread-update-a-request-from-chat-how-the-write-is-made.
- Example chat-thread.update-a-request-from-chat.x.a-field-the-person-may-not-change-is-refused: Given a lawyer who is not a legal admin, and who is not R1's assignee, may read R1. When she asks for R1 to be given to another lawyer and presses Yes on the card. Then the change is refused where the write is made, not only on the screen, and nothing is written; the thread says only a legal admin may assign a request; read back: R1, reopened, has the assignee it had, and its activity thread has no new line.

#### chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused · A change decided against a request that has since moved is refused, and the card is shown again
**If** the request has changed, been finished or been deleted between the card being shown and the person pressing Yes, **then the system shall** write nothing, **shall** say what the request holds now, and **shall** show the card again against the request as it stands.
- Status: unknown; open: q.chat-thread-update-a-request-from-chat-the-request-moved-under-the-card.
- Example chat-thread.update-a-request-from-chat.x.the-request-moved-under-the-card: Given the card of chat-thread.update-a-request-from-chat.x.the-card-is-shown-and-nothing-is-written-yet is open, showing R1 due on the first of the month; somebody else moves R1's due date to the tenth while the card is open. When the lawyer presses Yes. Then nothing is written; the thread says R1 is now due on the tenth; the card is shown again, against the tenth; read back: R1, reopened, is due on the tenth and not on the end of the week.
- Example chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so: Given the card of chat-thread.update-a-request-from-chat.x.three-changes-are-one-card is open, and R1 has not moved since it was read. When the legal admin presses Yes. Then the three changes are made at once; the request's activity thread says each of them, naming her; the card becomes a one-line receipt in the conversation; the pill Open sits under the answer, and nothing opens until it is pressed; read back: R1, reopened, holds the new assignee, the new due date and the urgent mark, and its activity thread shows three new lines.

#### chat-thread.update-a-request-from-chat.r.open-the-request-is-offered-after-the-write · Open the request is offered after the write, and is pressed
**When** the changes are written, **the system shall** offer Open as a pill the person may press or ignore, and **shall** open nothing on its own.
- Status: decided.
- Example chat-thread.update-a-request-from-chat.x.yes-writes-and-the-thread-says-so: Given the card of chat-thread.update-a-request-from-chat.x.three-changes-are-one-card is open, and R1 has not moved since it was read. When the legal admin presses Yes. Then the three changes are made at once; the request's activity thread says each of them, naming her; the card becomes a one-line receipt in the conversation; the pill Open sits under the answer, and nothing opens until it is pressed; read back: R1, reopened, holds the new assignee, the new due date and the urgent mark, and its activity thread shows three new lines.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Update a request (kind.chat-flow.flow-39-update-a-request): the Update a request kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-39-update-a-request](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.chat-thread-update-a-request-from-chat-one-press-and-three-writes](../part-1-chat/chat-thread/update-a-request-from-chat.md). Open question: One press of the card can mean three changes, and the request's own update changes one named field per run, so three runs. If the second is refused because only a legal admin may assign, or the third never answers, the request is half changed and the card has already gone. What does the person see, and what state is the request left in?
- **changed-while-open**: [chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused](../part-1-chat/chat-thread/update-a-request-from-chat.md) · A change decided against a request that has since moved is refused, and the card is shown again (unknown; open: q.chat-thread-update-a-request-from-chat-the-request-moved-under-the-card).
- **copy**: n/a, a run of the flow is not a record, and a conversation is never copied.
- **deleted-link**: [chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused](../part-1-chat/chat-thread/update-a-request-from-chat.md) · A change decided against a request that has since moved is refused, and the card is shown again (unknown; open: q.chat-thread-update-a-request-from-chat-the-request-moved-under-the-card).
- **empty-input**: [q.chat-thread-update-a-request-from-chat-a-value-it-cannot-read](../part-1-chat/chat-thread/update-a-request-from-chat.md). Open question: The instruction can name a person the app does not hold, a field the request does not have, or a value the field will not take. Your principle 2 says never invent a value, and your never-list says never silently choose. What does the card show for a change it could not read?
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: [chat-thread.update-a-request-from-chat.r.yes-writes-now-and-is-said-on-the-activity-thread](../part-1-chat/chat-thread/update-a-request-from-chat.md) · Yes writes the changes now, and each is said on the request's activity thread (decided).
- **outside-must-not-hold**: n/a, the flow hands nothing to anybody outside our business; the changes it writes land on a request of this app, and the activity line that says so is part-4-requests.
- **outside-value**: n/a, every value written comes from the person's own message, shown back on the card before the press (chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make); nothing is read from another system and nothing is fixed at install.
- **part-done**: [q.chat-thread-update-a-request-from-chat-one-press-and-three-writes](../part-1-chat/chat-thread/update-a-request-from-chat.md). Open question: One press of the card can mean three changes, and the request's own update changes one named field per run, so three runs. If the second is refused because only a legal admin may assign, or the third never answers, the request is half changed and the card has already gone. What does the person see, and what state is the request left in?
- **read-cap**: n/a, the flow reads one request, named in the sentence, and writes to that one; no read of this flow returns a list of rows.
- **same-time**: [chat-thread.update-a-request-from-chat.r.a-request-that-moved-under-the-card-is-refused](../part-1-chat/chat-thread/update-a-request-from-chat.md) · A change decided against a request that has since moved is refused, and the card is shown again (unknown; open: q.chat-thread-update-a-request-from-chat-the-request-moved-under-the-card).
- **server-check**: [legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins](../part-4-requests/legal-activity/legal-intake-update-field.md) · The assignee or a legal admin moves the status, completes it and sets the due date; only a legal admin assigns (decided; answered: q.legal-activity-update-field-who-may-change-status-assignee-done).
- **time**: [q.chat-thread-update-a-request-from-chat-a-due-date-said-in-words](../part-1-chat/chat-thread/update-a-request-from-chat.md). Open question: A due date is given in words — due Friday, due end of month, due in two weeks. Which day that is depends on today and on a time zone, and the card shows a date. Whose clock and whose zone turn the words into the date on the card?
- **who-may**: [legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins](../part-4-requests/legal-activity/legal-intake-update-field.md) · The assignee or a legal admin moves the status, completes it and sets the due date; only a legal admin assigns (decided; answered: q.legal-activity-update-field-who-may-change-status-assignee-done).

## 8. Where the screen says something else

- the question card of chat-turn.ask-one-question; its control id is cf-front's to add on screens/part-1-chat.md shows: Change one field on a request?. What really happens: the prototype shows this title for an instruction that changes three fields, and its body shows only the due date, so a person presses Yes to two changes they were never shown. Apoorva Ankit names it a prototype defect and not behaviour to copy (rule [chat-thread.update-a-request-from-chat.r.the-card-names-every-change-it-would-make](../part-1-chat/chat-thread/update-a-request-from-chat.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins](../part-4-requests/legal-activity/legal-intake-update-field.md) · The assignee or a legal admin moves the status, completes it and sets the due date; only a legal admin assigns (decided; answered: q.legal-activity-update-field-who-may-change-status-assignee-done).

## 10. Open questions on the way

- [q.legal-activity-update-field-who-may-change-status-assignee-done](../part-4-requests/legal-activity/legal-intake-update-field.md) (one-way door, answered): Who may change a request's status, assign it, and mark it completed? The book says three things today. The screen rows for those controls list only lawyers and legal admins, but their only source is the app's code. This action's who_may lists the requester as well. And dec.2026-10-31.intake-people-are-platform-users lets any signed-in user change any field of any request until roles exist, which is what the server and the screens do now: a requester sees the status menu, the assignee picker and Mark as Completed on their own requests, and the server takes the change. No PM answer says who may do these three things. If no answer: any signed-in user, as today, until roles exist.
- [q.chat-thread-update-a-request-from-chat-a-due-date-said-in-words](../part-1-chat/chat-thread/update-a-request-from-chat.md) (two-way door, open): A due date is given in words — due Friday, due end of month, due in two weeks. Which day that is depends on today and on a time zone, and the card shows a date. Whose clock and whose zone turn the words into the date on the card? If no answer: the signed-in person's own zone, and the card shows the date it worked out so a wrong reading is caught before the press.
- [q.chat-thread-update-a-request-from-chat-a-value-it-cannot-read](../part-1-chat/chat-thread/update-a-request-from-chat.md) (two-way door, open): The instruction can name a person the app does not hold, a field the request does not have, or a value the field will not take. Your principle 2 says never invent a value, and your never-list says never silently choose. What does the card show for a change it could not read? If no answer: that change is left off the card, named in the thread as one it could not read, and the rest are shown as usual, so a press writes only what was shown.
- [q.chat-thread-update-a-request-from-chat-how-the-write-is-made](../part-1-chat/chat-thread/update-a-request-from-chat.md) (two-way door, open): On Yes the changes are written and said on the request's activity thread. The request already has one way in for a field change, which refuses a caller who may not make it and writes the activity line itself, one named field per run. Does the chat's press go through it, or does the chat write the record? If no answer: each change goes through the request's own update, one run per field, so the server's check on who may change that field and the activity line are the same ones the request page uses.
- [q.chat-thread-update-a-request-from-chat-one-press-and-three-writes](../part-1-chat/chat-thread/update-a-request-from-chat.md) (two-way door, open): One press of the card can mean three changes, and the request's own update changes one named field per run, so three runs. If the second is refused because only a legal admin may assign, or the third never answers, the request is half changed and the card has already gone. What does the person see, and what state is the request left in? If no answer: all of them are checked before any is written, and one that may not be made stops the lot, so the request is either wholly changed or not changed at all, and the thread says which change stopped it.
- [q.chat-thread-update-a-request-from-chat-the-card-names-every-change](../part-1-chat/chat-thread/update-a-request-from-chat.md) (two-way door, open): You name it a prototype defect that the flow 39 card says "Change one field" for an instruction that changes three and shows only the due date in its body. The product must do something else, and you did not say what. This is the one card in the PRD shown before a write other people see, so what the card shows is what the person is agreeing to. What must it show? If no answer: the title counts the changes it would make, and the body shows every one of them as the field, the value now and the value after.
- [q.chat-thread-update-a-request-from-chat-the-request-moved-under-the-card](../part-1-chat/chat-thread/update-a-request-from-chat.md) (two-way door, open): The card shows the value as it was read, and the person presses later. Somebody else can move the request in between, finish it, or delete it, and a delete of a request is for good. The request's own update already refuses a status move decided against a status that has since changed. What does the card do? If no answer: the press is refused, nothing is written, the thread says what the request holds now, and the card is shown again against the request as it stands.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

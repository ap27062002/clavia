---
id: book.answer-chat-turn-ask-a-list
kind: generated
title: What happens when someone does this: Ask the person a whole list at once, on the mapping card
status: generated
---

# What happens when: Ask the person a whole list at once, on the mapping card

Action `chat-turn.ask-a-list`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/ask-a-list.md](../part-1-chat/chat-turn/ask-a-list.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the all at once, as a list on the mapping card, used where the answer is a set of pairings that only makes sense read as a whole kind on The six modes a chat flow asks in, and the surface each one uses; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia asks a set of pairings as one card, every row visible, when the answer only makes sense read
as a whole. One component serves three jobs: what in a file answers what field, which playbook each
document is read against, and what becomes a field when a template is made. Ticks agree a row, a
quiet picker on the right changes what a row pairs with, and one counting button at the foot
applies them all. Nothing runs until that button is pressed.

This is kind.asking-mode.all-at-once-as-a-list
([kinds-asking-mode.md](../part-1-chat/kinds-asking-mode.md)). Everything else is asked one question at a time
on chat-turn.ask-one-question, and the redline's clause reading is never a list.

**Nothing of this is built**, and the counts, values and company names in her PRD are sample data
(pm:request-2026-12-02-chat-flows.md "Names, counts and clauses are sample data and must not become rules.").
What each of the three jobs decides is on the page of that job: the values pairing on
chat-thread.draft-from-a-file-of-values, the pairing of documents to playbooks on
chat-thread.redline-a-batch, and the passages of a new template on chat-thread.make-a-template.
This page is the card they all ask with.

(from [part-1-chat/chat-turn/ask-a-list.md](../part-1-chat/chat-turn/ask-a-list.md))

## 2. Rules it follows

#### chat-turn.ask-a-list.r.one-card-with-every-row-visible · One card, every row visible, and one button that applies them all
**When** the answer is a set of pairings that only makes sense read as a whole, **the system shall** ask it as one card with every row visible, ticks to agree a row, and one counting button that applies what is ticked.
- Status: decided.
- Example chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template: Given a sheet of values and a template whose fields some of them answer, with two values the template has no field for. When the card opens. Then every row is visible on one card, the two columns named for this job; the body line says how many values pair with a field and how many need a field first; the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why; the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page; nothing is drafted until the button is pressed.

#### chat-turn.ask-a-list.r.the-card-serves-three-jobs · One card serves three jobs, and the column names say which
**The system shall** use this one card for three jobs — what in the file answers what, which playbook for which document, and what becomes a field — and **shall** name its two columns for the job it is doing.
- Status: decided.
- Example chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template: Given a sheet of values and a template whose fields some of them answer, with two values the template has no field for. When the card opens. Then every row is visible on one card, the two columns named for this job; the body line says how many values pair with a field and how many need a field first; the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why; the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page; nothing is drafted until the button is pressed.
- Example chat-turn.ask-a-list.x.the-same-card-pairs-documents-to-playbooks: Given four documents and two playbooks, where three documents pair plainly and one does not. When the card opens. Then the same card is drawn, its columns named for documents and what each is read against; the three plain rows carry their playbook; the fourth is not guessed into a row: a question card asks about that document alone, and the answer fills the row (chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed).

#### chat-turn.ask-a-list.r.the-body-line-carries-the-two-counts · The body line says how many rows pair and how many do not
**When** the card is drawn, **the system shall** put one body line under the title with the two counts: how many rows already pair with something, and how many need something before they can be used.
- Status: decided.
- Example chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template: Given a sheet of values and a template whose fields some of them answer, with two values the template has no field for. When the card opens. Then every row is visible on one card, the two columns named for this job; the body line says how many values pair with a field and how many need a field first; the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why; the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page; nothing is drafted until the button is pressed.

#### chat-turn.ask-a-list.r.rows-that-pair-with-nothing-fall-under-mapping-required · Rows nothing answers fall under their own heading, each saying why
**While** a row pairs with nothing, **the system shall** show it under a Mapping required heading with its own count, with an amber mark after its value whose pointer says why nothing answers it.
- Status: decided.
- Example chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template: Given a sheet of values and a template whose fields some of them answer, with two values the template has no field for. When the card opens. Then every row is visible on one card, the two columns named for this job; the body line says how many values pair with a field and how many need a field first; the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why; the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page; nothing is drafted until the button is pressed.

#### chat-turn.ask-a-list.r.a-row-cannot-be-used-before-it-has-somewhere-to-go · Ticking a row that pairs with nothing opens its picker first
**If** the person ticks a row that pairs with nothing, **then the system shall** open that row's picker first, so a value cannot be used before it has somewhere to go.
- Status: decided.
- Example chat-turn.ask-a-list.x.a-row-with-nothing-to-pair-to-is-ticked: Given a card with one row under Mapping required. When the person ticks that row. Then its picker opens before the tick takes effect; picking something ticks the row and moves it up among the paired rows; picking the none entry unticks it and drops it back under Mapping required.

#### chat-turn.ask-a-list.r.picking-a-pair-ticks-the-row-and-moves-it-up · Picking something ticks the row and moves it up; picking none drops it back
**When** the person picks what a row pairs with, **the system shall** tick that row and move it up among the paired rows, and **when** they pick the none entry, **shall** untick it and drop it back under Mapping required.
- Status: decided.
- Example chat-turn.ask-a-list.x.a-row-with-nothing-to-pair-to-is-ticked: Given a card with one row under Mapping required. When the person ticks that row. Then its picker opens before the tick takes effect; picking something ticks the row and moves it up among the paired rows; picking the none entry unticks it and drops it back under Mapping required.

#### chat-turn.ask-a-list.r.select-all-ticks-only-rows-that-pair · Select-all ticks only the rows that pair with something, and is never half-ticked
**While** the head row's select-all is drawn, **the system shall** tick with it only the rows that pair with something, and **shall** show it ticked only when every such row is ticked, with no half-ticked state.
- Status: decided.
- Example chat-turn.ask-a-list.x.select-all-leaves-the-unpaired-rows: Given a card with five rows that pair and four that do not. When the person presses the select-all tick in the head row. Then the five paired rows are ticked and the four unpaired ones are not; the select-all shows as ticked, because every row that pairs is ticked, and never as half-ticked; unticking one paired row leaves the select-all unticked rather than half-ticked.

#### chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero · The one button counts what is ticked, and is off at zero
**While** nothing is ticked, **the system shall** leave the card's one button off, and **while** rows are ticked, **shall** count them in its own words and run only what is ticked when it is pressed.
- Status: decided.
- Example chat-turn.ask-a-list.x.the-button-is-off-at-zero: Given a card whose every row the person has unticked. When they look at the footer. Then the button is off and nothing can be applied; ticking one row turns it on and its words count that one row.
- Example chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template: Given a sheet of values and a template whose fields some of them answer, with two values the template has no field for. When the card opens. Then every row is visible on one card, the two columns named for this job; the body line says how many values pair with a field and how many need a field first; the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why; the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page; nothing is drafted until the button is pressed.

#### chat-turn.ask-a-list.r.the-card-is-never-used-for-a-clause-reading · The card is never used for a clause reading
**If** what is being settled is which clause answers which position, **then the system shall** ask it one question at a time on chat-turn.ask-one-question and **shall not** use this card.
- Status: decided.
- Example chat-turn.ask-a-list.x.a-clause-reading-is-not-put-on-the-card: Given a redline whose reading leaves three positions in doubt. When the reading is settled with the person. Then no list card is drawn for it; the three doubts are asked one at a time on question cards, in the order the clauses appear in the document.

#### chat-turn.ask-a-list.r.the-rows-measurements-and-the-cards-height · The rows and the card keep the reference design's measurements
**The system shall** draw each row at least 38px high, with a 16px checkbox and the value read as it stands in the file at 13.5px, and **shall** scroll the list inside the card at at most 460px or 52% of the window.
- Status: decided.
- Example chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template: Given a sheet of values and a template whose fields some of them answer, with two values the template has no field for. When the card opens. Then every row is visible on one card, the two columns named for this job; the body line says how many values pair with a field and how many need a field first; the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why; the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page; nothing is drafted until the button is pressed.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- all at once, as a list on the mapping card, used where the answer is a set of pairings that only makes sense read as a whole (kind.asking-mode.all-at-once-as-a-list): the all at once, as a list on the mapping card, used where the answer is a set of pairings that only makes sense read as a whole kind on The six modes a chat flow asks in, and the surface each one uses. Home: [kind.asking-mode.all-at-once-as-a-list](../part-1-chat/kinds-asking-mode.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a list card is never copied; the same component is drawn again for each of its three jobs (chat-turn.ask-a-list.r.the-card-serves-three-jobs).
- **deleted-link**: [q.chat-asks-the-thing-a-question-is-about-is-gone](../part-1-chat/chat-turn/ask-one-question.md). Open question: A card is open about a document, a playbook or a request that is deleted, or that the person may no longer open, before they answer it. What happens to the card?
- **empty-input**: [chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero](../part-1-chat/chat-turn/ask-a-list.md) · The one button counts what is ticked, and is off at zero (decided).
- **keyboard**: [q.chat-asks-a-list-by-keyboard](../part-1-chat/chat-turn/ask-a-list.md). Open question: Her section 9.1 gives the question card's keys (1 to 9, the arrows, the stop, where focus lands). Section 9.2 gives the list card no keys at all. How is a list card used from the keyboard: moving between rows, ticking one, opening a row's picker and picking in it, the select-all, and pressing the one button?
- **outside**: n/a, the card sends nothing and changes nothing outside the app; its one button applies the ticks inside the run.
- **outside-must-not-hold**: n/a, nothing goes out of the app from a list card.
- **outside-value**: n/a, nothing goes out, so no value it sends has a source to name.
- **read-cap**: [q.chat-asks-a-list-how-many-rows](../part-1-chat/chat-turn/ask-a-list.md). Open question: The list scrolls inside the card at at most 460px or 52% of the window, which her PRD and the reference design both give. Neither says how many rows the card may hold. Her sample cards run to 21 passages and 10 documents, and her open decision 5 says a batch past some limit becomes a piece of work with a progress line. Is there a row cap on the card, and what does the person see past it?
- **same-time**: [chat-turn.ask-one-question.r.never-two-cards-open-at-once](../part-1-chat/chat-turn/ask-one-question.md) · Never two questions open at the same time (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template](../part-1-chat/chat-turn/ask-a-list.md). Given a sheet of values and a template whose fields some of them answer, with two values the template has no field for. When the card opens. Then every row is visible on one card, the two columns named for this job; the body line says how many values pair with a field and how many need a field first; the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why; the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page; nothing is drafted until the button is pressed.
- **who-may**: [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md). Open question: Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.ask-one-question.r.never-two-cards-open-at-once](../part-1-chat/chat-turn/ask-one-question.md) · Never two questions open at the same time (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-a-list-by-keyboard](../part-1-chat/chat-turn/ask-a-list.md) (two-way door, open): Her section 9.1 gives the question card's keys (1 to 9, the arrows, the stop, where focus lands). Section 9.2 gives the list card no keys at all. How is a list card used from the keyboard: moving between rows, ticking one, opening a row's picker and picking in it, the select-all, and pressing the one button? If no answer: the rows are a list the arrow keys move through, space ticks, Enter opens the row's picker and the arrows and Enter pick in it, and the button is reached by tab.
- [q.chat-asks-a-list-how-many-rows](../part-1-chat/chat-turn/ask-a-list.md) (two-way door, open): The list scrolls inside the card at at most 460px or 52% of the window, which her PRD and the reference design both give. Neither says how many rows the card may hold. Her sample cards run to 21 passages and 10 documents, and her open decision 5 says a batch past some limit becomes a piece of work with a progress line. Is there a row cap on the card, and what does the person see past it? If no answer: no cap: every row is drawn and the list scrolls, however many there are.
- [q.chat-asks-the-thing-a-question-is-about-is-gone](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): A card is open about a document, a playbook or a request that is deleted, or that the person may no longer open, before they answer it. What happens to the card? If no answer: the card says the thing is gone or no longer theirs to open, its options are off, and the run goes on without that thing as it does for a file it was handed back.
- [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked. If no answer: only the person whose conversation it is: anyone else sees the card and the receipt and cannot answer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

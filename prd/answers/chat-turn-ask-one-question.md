---
id: book.answer-chat-turn-ask-one-question
kind: generated
title: What happens when someone does this: Ask the person one question on a card docked above the composer
status: generated
---

# What happens when: Ask the person one question on a card docked above the composer

Action `chat-turn.ask-one-question`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/ask-one-question.md](../part-1-chat/chat-turn/ask-one-question.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the once for the whole batch, on the question card, used where the question is about the negotiation rather than about one document, and applied to every document in it kind on The six modes a chat flow asks in, and the surface each one uses; the once for each collision or ripple, on the question card, used where two playbooks want the same clause or one change moves another, asked before anything is drafted kind on The six modes a chat flow asks in, and the surface each one uses; the once for each document, on the question card, used where the question is about that document's own reading, and never skipped because it is a batch kind on The six modes a chat flow asks in, and the surface each one uses; the one at a time, on the question card docked above the composer, used wherever the answer changes what happens next — all but ten of her flows kind on The six modes a chat flow asks in, and the surface each one uses; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 13 (10 decided, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia asks the person one decision it cannot take for itself, on a card docked above the composer,
in front of the conversation. One question per card: a title that is the question, an optional
one-sentence body saying why the answer matters, and two to nine option rows, each with one line
saying what that answer costs. Answering collapses the card to a receipt
(chat-turn.leave-a-receipt) and moves to the next question. Every question in every chat flow of
part-1-chat is asked here or on chat-turn.ask-a-list, and nowhere else.

Which of the two it is, is the mode: this action is kind.asking-mode.one-at-a-time and its three
narrower forms, kind.asking-mode.once-for-the-batch, kind.asking-mode.once-per-document and
kind.asking-mode.once-per-collision-or-ripple, which are all one question per card and differ only
in how often the question is asked ([kinds-asking-mode.md](../part-1-chat/kinds-asking-mode.md)).

**Nothing of this is built**, and the titles, option wordings, counts and company names in her PRD
are sample data
(pm:request-2026-12-02-chat-flows.md "Sample people, contracts and numbers are never rules.").

**Today's built card is a different one, and nothing here withdraws it.** What Chat asks with
today is chat-turn.r.question-card-one-question-at-a-time and the rules under it on
[00-about.md](../part-1-chat/chat-turn/00-about.md): at most four questions on one card, keys 1 to 4, a dot per question.
Those hold for the template flows only, which is what the PM team kept the Chat part to on
2026-11-27. Her 2026-12-02 card is the card the 58 chat flows ask with — one question, keys 1 to 9,
a pager instead of dots. Whether the two become one card is
q.chat-asks-one-card-or-two-across-the-template-flows.

(from [part-1-chat/chat-turn/ask-one-question.md](../part-1-chat/chat-turn/ask-one-question.md))

## 2. Rules it follows

#### chat-turn.ask-one-question.r.one-question-per-card · One question to a card, and answering moves to the next
**When** Clavia needs an answer that changes what happens next, **the system shall** put one question on the card, and **shall** move to the next question only once that one is answered.
- Status: decided.
- Example chat-turn.ask-one-question.x.one-question-then-the-next: Given a run with two questions to ask, the first about whose paper a document is and the second about the position to draft to. When the card opens. Then the card carries the first question alone, with its options as rows and one line on each saying what that answer does; the second question is not drawn anywhere while the first is open; answering the first collapses it to a receipt and the second takes its place.

#### chat-turn.ask-one-question.r.the-card-is-docked-above-the-composer · The card is docked above the composer, in front of the conversation
**The system shall** dock the question card above the composer and in front of the conversation, so a question the person has scrolled past is never lost.
- Status: decided.
- Example chat-turn.ask-one-question.x.the-card-stays-in-front-of-the-conversation: Given a question card open, and a long conversation above it. When the person scrolls the conversation up to re-read the work log. Then the card stays docked above the composer, in front of the conversation; the question is still answerable without scrolling back down.

#### chat-turn.ask-one-question.r.option-rows-carry-their-consequence · Each option is a row, and each row says in one line what that answer does
**When** the card is drawn, **the system shall** show two to nine option rows, each with a number key, a label and one line saying what follows from picking it.
- Status: decided.
- Example chat-turn.ask-one-question.x.one-question-then-the-next: Given a run with two questions to ask, the first about whose paper a document is and the second about the position to draft to. When the card opens. Then the card carries the first question alone, with its options as rows and one line on each saying what that answer does; the second question is not drawn anywhere while the first is open; answering the first collapses it to a receipt and the second takes its place.

#### chat-turn.ask-one-question.r.the-first-option-is-the-best-guess-and-says-so · The first row is Clavia's own best guess, and says that it is
**While** Clavia has a best guess, **the system shall** put it first and mark it as the recommended path, and **shall** say in the row that it is the guess.
- Status: decided.
- Example chat-turn.ask-one-question.x.the-guess-goes-first: Given a question asking which playbook a document should be read against, where Clavia has a guess from what the document is. When the card opens. Then the guess is the first row and the row says it is the guess; the other candidates follow, each with its own one line; nothing is read against any playbook until the person picks a row.

#### chat-turn.ask-one-question.r.keys-one-to-nine-answer · The number keys answer, one key per row
**When** a card is open and nobody is typing in the composer, **the system shall** take the keys 1 to 9 as the answer on the row of that number.
- Status: decided.
- Example chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move: Given a setup run of three questions, known before the first is asked, and the person touching nothing but the keyboard. When the first card opens. Then focus is on its first option row and the pager reads the first of three; pressing 2 answers on the second row, and focus goes back to the composer; the right arrow key moves to the next question, and Next is off until that one is answered; the left arrow key goes back to the first, with its answer still on it.

#### chat-turn.ask-one-question.r.never-asked-when-the-answer-can-be-read · Nothing is asked that the record or the sentence already answers
**If** the record, the ticket, the sender or the person's own sentence already answers the question, **then the system shall** state the answer in the thread with where it came from instead of asking, and **shall not** ask it again.
- Status: decided.
- Example chat-turn.ask-one-question.x.a-question-the-record-answers-is-not-asked: Given a request whose record names the counterparty, and a sentence that names the request. When the flow reaches the point where it would ask which counterparty this is. Then no card opens for it; the thread says the counterparty and where it was read from; it is not asked again later in the same run.
- Example chat-turn.ask-one-question.x.one-question-then-the-next: Given a run with two questions to ask, the first about whose paper a document is and the second about the position to draft to. When the card opens. Then the card carries the first question alone, with its options as rows and one line on each saying what that answer does; the second question is not drawn anywhere while the first is open; answering the first collapses it to a receipt and the second takes its place.

#### chat-turn.ask-one-question.r.never-two-cards-open-at-once · Never two questions open at the same time
**While** a question card is open, **the system shall** open no second question card, however many questions the run still has to ask.
- Status: decided.
- Example chat-turn.ask-one-question.x.a-second-question-waits: Given a question card open about the position to draft to. When the reading finishes and raises three clause doubts while that card is still unanswered. Then no second card is drawn; the three doubts are asked one at a time after the open question is answered.
- Example chat-turn.ask-one-question.x.one-question-then-the-next: Given a run with two questions to ask, the first about whose paper a document is and the second about the position to draft to. When the card opens. Then the card carries the first question alone, with its options as rows and one line on each saying what that answer does; the second question is not drawn anywhere while the first is open; answering the first collapses it to a receipt and the second takes its place.

#### chat-turn.ask-one-question.r.the-pager-moves-with-the-arrows-and-the-keys · Where a pager shows, the arrows and the arrow keys move between questions, and Next waits for an answer
**While** a card carries a pager, **the system shall** offer Previous and Next arrow buttons and take the left and right arrow keys to move between that run's questions, with Next off until the question on show is answered.
- Status: decided.
- Example chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move: Given a setup run of three questions, known before the first is asked, and the person touching nothing but the keyboard. When the first card opens. Then focus is on its first option row and the pager reads the first of three; pressing 2 answers on the second row, and focus goes back to the composer; the right arrow key moves to the next question, and Next is off until that one is answered; the left arrow key goes back to the first, with its answer still on it.

#### chat-turn.ask-one-question.r.focus-lands-on-the-first-option-and-goes-back-to-the-composer · Focus lands on the first option and returns to the composer on an answer
**When** a card opens, **the system shall** put focus on its first option row, and **when** the question is answered, **shall** return focus to the composer.
- Status: decided.
- Example chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move: Given a setup run of three questions, known before the first is asked, and the person touching nothing but the keyboard. When the first card opens. Then focus is on its first option row and the pager reads the first of three; pressing 2 answers on the second row, and focus goes back to the composer; the right arrow key moves to the next question, and Next is off until that one is answered; the left arrow key goes back to the first, with its answer still on it.

#### chat-turn.ask-one-question.r.reduced-motion-is-respected · The card respects reduced motion
**While** the person has asked for reduced motion, **the system shall** draw the card and its answer without the motion it would otherwise use.
- Status: decided.
- Example chat-turn.ask-one-question.x.reduced-motion-draws-no-motion: Given a person whose machine asks for reduced motion. When a question card opens and is answered. Then the card appears and collapses to its receipt without the motion it would otherwise use; every word of the card and the receipt is the same as for anyone else.

#### chat-turn.ask-one-question.r.the-pager-shows-only-when-the-run-is-known-in-advance · The pager shows only where the number of questions is known before the asking starts
**While** the whole run of questions is known before the first of them is asked, **the system shall** show the pager, and **shall** leave it off wherever the number of questions depends on the answers.
- Status: unknown; open: q.chat-asks-pager-rule.
- Example chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move: Given a setup run of three questions, known before the first is asked, and the person touching nothing but the keyboard. When the first card opens. Then focus is on its first option row and the pager reads the first of three; pressing 2 answers on the second row, and focus goes back to the composer; the right arrow key moves to the next question, and Next is off until that one is answered; the left arrow key goes back to the first, with its answer still on it.

#### chat-turn.ask-one-question.r.a-question-may-be-walked-away-from · A question offers its stop only where walking away leaves nothing half-done
**While** a question is one that can be walked away from without leaving work half-done, **the system shall** offer its stop, and **shall** say that the flow has halted when it is taken.
- Status: unknown; open: q.chat-asks-where-the-stop-is-offered, q.chat-asks-what-a-stopped-card-says.
- Example chat-turn.ask-one-question.x.the-stop-is-offered-on-a-setup-question: Given a setup question, where nothing has been drafted and walking away leaves nothing half-done. When the person takes the card's stop. Then the card goes; the thread says the flow has halted and that nothing was drafted; nothing is written, saved or sent.

#### chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words · A last row takes the person's own words, where the question is not a fixed choice
**Where** a question is not a fixed choice, **the system shall** offer a last row that takes free text, with Skip until something is typed and Next once it is.
- Status: unknown; open: q.chat-asks-something-else-row.
- Example chat-turn.ask-one-question.x.something-else-takes-the-typed-words: Given a question that is not a fixed choice, with three options and a last row that takes free text. When the person puts the cursor in that row and types nothing, then types a direction of their own. Then while the row is empty the footer offers Skip; once words are in it the footer offers Next, and the words themselves are the answer.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- once for the whole batch, on the question card, used where the question is about the negotiation rather than about one document, and applied to every document in it (kind.asking-mode.once-for-the-batch): the once for the whole batch, on the question card, used where the question is about the negotiation rather than about one document, and applied to every document in it kind on The six modes a chat flow asks in, and the surface each one uses. Home: [kind.asking-mode.once-for-the-batch](../part-1-chat/kinds-asking-mode.md).
- once for each collision or ripple, on the question card, used where two playbooks want the same clause or one change moves another, asked before anything is drafted (kind.asking-mode.once-per-collision-or-ripple): the once for each collision or ripple, on the question card, used where two playbooks want the same clause or one change moves another, asked before anything is drafted kind on The six modes a chat flow asks in, and the surface each one uses. Home: [kind.asking-mode.once-per-collision-or-ripple](../part-1-chat/kinds-asking-mode.md).
- once for each document, on the question card, used where the question is about that document's own reading, and never skipped because it is a batch (kind.asking-mode.once-per-document): the once for each document, on the question card, used where the question is about that document's own reading, and never skipped because it is a batch kind on The six modes a chat flow asks in, and the surface each one uses. Home: [kind.asking-mode.once-per-document](../part-1-chat/kinds-asking-mode.md).
- one at a time, on the question card docked above the composer, used wherever the answer changes what happens next — all but ten of her flows (kind.asking-mode.one-at-a-time): the one at a time, on the question card docked above the composer, used wherever the answer changes what happens next — all but ten of her flows kind on The six modes a chat flow asks in, and the surface each one uses. Home: [kind.asking-mode.one-at-a-time](../part-1-chat/kinds-asking-mode.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a question card is never copied; it is drawn once, answered once and kept as the receipt of chat-turn.leave-a-receipt.
- **deleted-link**: [q.chat-asks-the-thing-a-question-is-about-is-gone](../part-1-chat/chat-turn/ask-one-question.md). Open question: A card is open about a document, a playbook or a request that is deleted, or that the person may no longer open, before they answer it. What happens to the card?
- **empty-input**: [chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words](../part-1-chat/chat-turn/ask-one-question.md) · A last row takes the person's own words, where the question is not a fixed choice (unknown; open: q.chat-asks-something-else-row).
- **keyboard**: [chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move](../part-1-chat/chat-turn/ask-one-question.md). Given a setup run of three questions, known before the first is asked, and the person touching nothing but the keyboard. When the first card opens. Then focus is on its first option row and the pager reads the first of three; pressing 2 answers on the second row, and focus goes back to the composer; the right arrow key moves to the next question, and Next is off until that one is answered; the left arrow key goes back to the first, with its answer still on it.
- **outside**: n/a, asking sends nothing and changes nothing outside the app. Her first principle is that nothing is written, tagged, saved, sent or published until a person presses something, and an unanswered question has pressed nothing (pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something.").
- **outside-must-not-hold**: n/a, nothing goes out of the app from a question card.
- **outside-value**: n/a, nothing goes out, so no value it sends has a source to name.
- **same-time**: [chat-turn.ask-one-question.r.never-two-cards-open-at-once](../part-1-chat/chat-turn/ask-one-question.md) · Never two questions open at the same time (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.ask-one-question.x.the-card-stays-in-front-of-the-conversation](../part-1-chat/chat-turn/ask-one-question.md). Given a question card open, and a long conversation above it. When the person scrolls the conversation up to re-read the work log. Then the card stays docked above the composer, in front of the conversation; the question is still answerable without scrolling back down.
- **who-may**: [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md). Open question: Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked.

## 8. Where the screen says something else

- screen.chat-question-card shows: n of m. What really happens: how many questions this run has and which one is on show, shown only where the whole run was known before the first question; the prototype shows the count with no way back, while the reference design has Previous and Next (rule [chat-turn.ask-one-question.r.the-pager-shows-only-when-the-run-is-known-in-advance](../part-1-chat/chat-turn/ask-one-question.md)).
- screen.chat-question-card shows: the stop in the card header. What really happens: it closes the card and halts the flow, and today no flow offers it, so nothing on any screen a person can reach presses it (rule [chat-turn.ask-one-question.r.a-question-may-be-walked-away-from](../part-1-chat/chat-turn/ask-one-question.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-one-card-or-two-across-the-template-flows](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): The book already has a question card, for the template flows only: at most four questions on one card, keys 1 to 4, a dot per question, answers posted as the person's own message (chat-turn.r.question-card-one-question-at-a-time and the rules under it). Her PRD of 2026-12-02 specifies one question per card, keys 1 to 9 and a pager. Are these one card or two? If no answer: one card, built to the 2026-12-02 rules, and the template flows keep asking up to four questions by asking them one after another on it.
- [q.chat-asks-pager-rule](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): The pager (n of m) shows only where the whole run of questions is known before the first of them is asked: the setup run, the reading cards where a spreadsheet or a document is the playbook, the per-document reading in a batch, and the clause doubts once the reading has finished. It is absent wherever the count depends on the answers: source confirmations, ripples and per-field questions. Her open decision 12 asks for this rule to be confirmed. Is it the rule? If no answer: confirm it: the pager shows only where the run is known in advance.
- [q.chat-asks-something-else-row](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): The reference design adds a last row that takes free text, with Skip becoming Next once something is typed. The prototype has no such row yet. Does the product have it, and on which questions? If no answer: on every question that is not a fixed choice, as the reference design has it.
- [q.chat-asks-the-thing-a-question-is-about-is-gone](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): A card is open about a document, a playbook or a request that is deleted, or that the person may no longer open, before they answer it. What happens to the card? If no answer: the card says the thing is gone or no longer theirs to open, its options are off, and the run goes on without that thing as it does for a file it was handed back.
- [q.chat-asks-what-a-stopped-card-says](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): Her section 9 says the exact wording of the stopped state for a question card is not designed yet. What does the thread say when a person stops a question? If no answer: it says the flow has halted, what was read and that nothing was drafted, as the halt on the wrong end of a playbook does.
- [q.chat-asks-where-the-stop-is-offered](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): The question card has a stop, the reference design shows it on every card, and the prototype builds the button and the key. None of the 58 flows offers it. Her open decision 11 asks where it should be offered. If no answer: wherever walking away leaves nothing half-done, which is the setup run and the gates.
- [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked. If no answer: only the person whose conversation it is: anyone else sees the card and the receipt and cannot answer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

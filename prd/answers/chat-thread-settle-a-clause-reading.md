---
id: book.answer-chat-thread-settle-a-clause-reading
kind: generated
title: What happens when someone does this: Settle which clause answers which playbook position, before anything is drafted
status: generated
---

# What happens when: Settle which clause answers which playbook position, before anything is drafted

Action `chat-thread.settle-a-clause-reading`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/settle-a-clause-reading.md](../part-1-chat/chat-thread/settle-a-clause-reading.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Between reading a contract and drafting a thing on it, Clavia has to say which clause of this
document answers which position of the playbook. That mapping is the one approval everything else
rests on, so it is shown to the lawyer and agreed with her rather than assumed: said in one line
when nothing is in doubt, and asked one position at a time when something is
(`pm:request-2026-12-02-chat-flows.md "A reading is a question."`). It is step 6 of the one redline
journey, and it is split out of chat-thread.redline-against-a-playbook because the reading alone
owes more main rules than one ticket may reach (R39).

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. The sample names, counts and clause numbers in her flow rows are never rules.

What the question card itself is — its title, its option rows and their consequences, the number
keys, the receipt it leaves — is chat-turn.ask-one-question and is not repeated here. This page
says what is asked, in what order, and what the answers mean. The playbook's own positions, rungs
and fallback wording are part-2-playbooks' (obj-lb-playbook): where this page needs them it names
them and stops.

(from [part-1-chat/chat-thread/settle-a-clause-reading.md](../part-1-chat/chat-thread/settle-a-clause-reading.md))

## 2. Rules it follows

#### chat-thread.settle-a-clause-reading.r.the-reading-is-agreed-before-anything-is-drafted · The reading is put to the person as a question and agreed before a word is drafted
**When** Clavia has matched a playbook's positions to a document's clauses, **the system shall** put that reading to the person for confirmation before anything is drafted, so the first thing a lawyer settles is what is being read, not what has already been written.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.the-reading-is-agreed-first: Given a lawyer has sent a master services agreement and named a playbook, and the setup run is answered. When Clavia finishes matching the playbook's positions to the document's clauses. Then the reading is put to her before a word is drafted: said in one line where nothing is in doubt, asked card by card where something is; no tracked change exists yet, and no issues list; read back: the drafting starts only after the last reading answer, and the redline that comes back is built on the pairings she agreed.

#### chat-thread.settle-a-clause-reading.r.a-clause-is-matched-on-what-it-does · A position is matched to the clause that answers it on what the clause does, not on its heading
**When** Clavia reads a document against a playbook, **the system shall** match each position to the clause that answers it by what the clause does rather than by what it is called, and **shall** read the whole document for every position rather than one clause for one position.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.a-heading-does-not-decide-the-match: Given a document whose clause headed Miscellaneous carries the whole of the audit right, and whose clause headed Audit says only that records are kept; a playbook with a position on audits and inspections. When Clavia reads the document against the playbook. Then the audit position is matched to the clause that grants the audit right, whatever it is headed; every clause of the document was read for that position, not only the one whose heading matched; read back: the reading line, or the card for that position, names the clause by what it does, and the drafted change lands in that clause.

#### chat-thread.settle-a-clause-reading.r.nothing-in-doubt-is-one-line-and-no-card · With every position answered by one clause by name, the reading is one line and no card is shown
**While** every position of the playbook is answered by exactly one clause of the document by name, **the system shall** state the reading in one line in the thread and ask nothing, so a card appears only where something has to be decided.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.the-quiet-path: Given a second pass over a document Clavia has already read, where each position of the playbook is answered by one clause by name. When the reading finishes. Then one line in the thread says every position is answered by one clause, and how many there are; no question card is shown at all, and the work goes straight on to the consequences; read back: the receipts in the conversation hold no reading answer for this pass, because nothing was asked.

#### chat-thread.settle-a-clause-reading.r.a-position-in-doubt-is-one-card-and-never-a-list · Each position in doubt is its own question card, however many there are, and the reading is never a list
**If** a position is a guess, or two clauses of the document answer one position, **then the system shall** ask about that position on a question card of its own, one at a time however many doubts there are, and **shall** never put the clause reading on a list card.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards: Given a document in which two clauses both answer the fees position, the earlier of the two at clause 3 and the later at clause 13; a second position, on audits, that Clavia can only guess at, answered by a clause later still. When the reading finishes and the doubts are counted. Then two question cards are asked, one position each, the fees one first because its clauses come first in the document; each card offers Clavia's best guess first, marked recommended with no quote under it, then a different clause, which opens the document's own clause list, and last that nothing here covers it; each card carries the pager, 1 of 2 then 2 of 2, and the person can go back to the first and change her answer; no list card is shown for either of them; read back: the two receipts in the conversation hold the two pairings, and the redline is drafted on those two clauses.
- Example chat-thread.settle-a-clause-reading.x.the-quiet-path: Given a second pass over a document Clavia has already read, where each position of the playbook is answered by one clause by name. When the reading finishes. Then one line in the thread says every position is answered by one clause, and how many there are; no question card is shown at all, and the work goes straight on to the consequences; read back: the receipts in the conversation hold no reading answer for this pass, because nothing was asked.

#### chat-thread.settle-a-clause-reading.r.a-reading-card-has-three-option-shapes · A reading card offers the best guess first, a different clause, and nothing here covers it
**When** Clavia asks which clause answers a position, **the system shall** offer its own best guess first, marked recommended and carrying no quote and no reason under it, then a different clause, which opens the document's own clause list, and last that nothing in the document covers it.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards: Given a document in which two clauses both answer the fees position, the earlier of the two at clause 3 and the later at clause 13; a second position, on audits, that Clavia can only guess at, answered by a clause later still. When the reading finishes and the doubts are counted. Then two question cards are asked, one position each, the fees one first because its clauses come first in the document; each card offers Clavia's best guess first, marked recommended with no quote under it, then a different clause, which opens the document's own clause list, and last that nothing here covers it; each card carries the pager, 1 of 2 then 2 of 2, and the person can go back to the first and change her answer; no list card is shown for either of them; read back: the two receipts in the conversation hold the two pairings, and the redline is drafted on those two clauses.

#### chat-thread.settle-a-clause-reading.r.the-pager-and-the-way-back-once-the-count-is-known · Once the reading is finished the doubts are counted, so each card carries the pager and a way back
**When** the reading is finished and the number of doubts is therefore known, **the system shall** carry the n of m pager on each doubt's card, with a way back to an earlier answer and a way to change it.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards: Given a document in which two clauses both answer the fees position, the earlier of the two at clause 3 and the later at clause 13; a second position, on audits, that Clavia can only guess at, answered by a clause later still. When the reading finishes and the doubts are counted. Then two question cards are asked, one position each, the fees one first because its clauses come first in the document; each card offers Clavia's best guess first, marked recommended with no quote under it, then a different clause, which opens the document's own clause list, and last that nothing here covers it; each card carries the pager, 1 of 2 then 2 of 2, and the person can go back to the first and change her answer; no list card is shown for either of them; read back: the two receipts in the conversation hold the two pairings, and the redline is drafted on those two clauses.

#### chat-thread.settle-a-clause-reading.r.doubts-are-asked-in-document-order · The doubts are asked in the order the clauses appear in the document
**When** two or more positions are in doubt, **the system shall** ask about them in the order their clauses appear in the document, so the person reads the contract forwards rather than jumping about in it.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards: Given a document in which two clauses both answer the fees position, the earlier of the two at clause 3 and the later at clause 13; a second position, on audits, that Clavia can only guess at, answered by a clause later still. When the reading finishes and the doubts are counted. Then two question cards are asked, one position each, the fees one first because its clauses come first in the document; each card offers Clavia's best guess first, marked recommended with no quote under it, then a different clause, which opens the document's own clause list, and last that nothing here covers it; each card carries the pager, 1 of 2 then 2 of 2, and the person can go back to the first and change her answer; no list card is shown for either of them; read back: the two receipts in the conversation hold the two pairings, and the redline is drafted on those two clauses.

#### chat-thread.settle-a-clause-reading.r.an-answered-pairing-is-reused-across-the-batch · A pairing answered in a batch is reused for the same pairing later in it, and adds nothing to the redline
**While** a batch is running, **when** a pairing it has already asked about comes up again, **the system shall** reuse the answer already given for that same pairing rather than ask twice, and **shall** put no extra text about it into the redline itself.
- Status: decided.
- Example chat-thread.settle-a-clause-reading.x.one-answer-serves-the-second-document: Given a batch of two agreements read against one playbook, in which the same pairing of a fees position to a fees and payment clause is in doubt in both. When the person answers that pairing on the first document and the reading of the second reaches it. Then the second document is not asked about that pairing again: the answer already given is used; neither redline carries any extra text about the pairing having been asked; read back: the conversation holds one receipt for that pairing, not two, and both redlines treat that clause as the fees position.

#### chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first · A playbook that arrived as a spreadsheet or a document is read, and its positions agreed, before anything is paired
**When** the playbook is itself a spreadsheet or a document rather than one of our playbooks, **the system shall** read its columns or its prose into positions, name the hedges and the gaps it found, and agree them before it pairs anything to a clause; and **if** both files are the same kind, so which is the playbook cannot be told, **then the system shall** ask that once, before the reading.
- Status: decided; open: q.chat-thread-redline-keep-a-file-as-a-playbook.
- Example chat-thread.settle-a-clause-reading.x.a-spreadsheet-is-the-playbook: Given a lawyer attaches a data processing addendum and a spreadsheet of our positions, and asks for the addendum to be marked up against the positions in the sheet. When Clavia reads the spreadsheet. Then the sheet's columns are read into positions and agreed before any clause is paired to any of them; where the sheet hedges, or holds no position for a thing, that is named rather than filled in; the reading of the document then runs as any other, one card per position in doubt; read back: the positions the redline says it drafted to are the ones agreed from the sheet, and nothing was paired before that.
- Example chat-thread.settle-a-clause-reading.x.two-word-files-and-which-is-the-playbook: Given a lawyer attaches a data processing addendum and a document of negotiation guidelines, both Word files, and asks for the addendum to be marked up against the guidelines in the attached document. When Clavia cannot tell from the kind of file which of the two is the playbook. Then one card asks which of the two is the playbook, before the reading, and it is asked once; the guidelines are then read out of prose into positions, with their hedges and gaps named; read back: the reading cards that follow name the positions read out of the guidelines, and the redline is on the addendum.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a reading is settled inside one run of a job and is not a record, and a conversation is never copied.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [chat-thread.settle-a-clause-reading.r.a-position-in-doubt-is-one-card-and-never-a-list](../part-1-chat/chat-thread/settle-a-clause-reading.md) · Each position in doubt is its own question card, however many there are, and the reading is never a list (decided).
- **outside**: n/a, the reading sends nothing out of the app; it asks and is answered inside the conversation.
- **read-cap**: [q.chat-thread-settle-a-clause-reading-how-many-doubts](../part-1-chat/chat-thread/settle-a-clause-reading.md). Open question: The reading asks one card per position in doubt, one at a time, however many there are. A document read against a long playbook could put twenty or more cards in front of one person. Does the run of doubts stop at some number, and what does the person see past it?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **stop**: [q.chat-thread-redline-which-questions-may-be-walked-away-from](../part-1-chat/chat-thread/settle-a-clause-reading.md). Open question: Her open decision 11: the question card has a stop (the cross and Escape) and none of the 58 flows offers it, so today a person cannot walk away from a reading card. Which questions may be stopped?
- **time**: n/a, nothing in the reading turns on a date or a timer; the document is read as it was sent.
- **who-may**: [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md). Open question: Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, answered): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-redline-keep-a-file-as-a-playbook](../part-1-chat/chat-thread/redline-against-a-signed-agreement.md) (two-way door, open): Her open decision 4: a playbook that arrived as a spreadsheet, a document or a signed agreement was used for this run. Is it kept, and how? If no answer: use it for this run, and offer once afterwards, as a button, to add it to Playbooks, which is her own recommendation and what the prototype does.
- [q.chat-thread-redline-which-questions-may-be-walked-away-from](../part-1-chat/chat-thread/settle-a-clause-reading.md) (two-way door, open): Her open decision 11: the question card has a stop (the cross and Escape) and none of the 58 flows offers it, so today a person cannot walk away from a reading card. Which questions may be stopped? If no answer: stop is offered wherever walking away leaves nothing half-done, which her PRD names as the setup run and the gates, and not on the reading cards, where an unanswered pairing would leave the drafting with nothing to stand on.
- [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open. If no answer: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined.
- [q.chat-thread-settle-a-clause-reading-how-many-doubts](../part-1-chat/chat-thread/settle-a-clause-reading.md) (two-way door, open): The reading asks one card per position in doubt, one at a time, however many there are. A document read against a long playbook could put twenty or more cards in front of one person. Does the run of doubts stop at some number, and what does the person see past it? If no answer: every doubt is asked, one card at a time, with the pager saying how many there are, as her PRD has it.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

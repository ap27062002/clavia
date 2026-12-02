---
id: book.answer-chat-thread-draft-from-a-file-of-values
kind: generated
title: What happens when someone does this: Draft from a file of values, an email attachment or a sentence, with the pairing agreed first
status: generated
---

# What happens when: Draft from a file of values, an email attachment or a sentence, with the pairing agreed first

Action `chat-thread.draft-from-a-file-of-values`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/draft-from-a-file-of-values.md](../part-1-chat/chat-thread/draft-from-a-file-of-values.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** the Draft with the values in a spreadsheet kind on Every chat journey that can happen, one row each; the Draft with values that came by email kind on Every chat journey that can happen, one row each; the Draft from the details a sales person emailed kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person attaches a deal sheet, points at an email with one on it, or points at the sentences a
salesperson wrote, and asks for a document drafted with those values. The values exist; what does
not exist is the certainty that their word for a thing is our word for it
(`pm:request-2026-12-02-chat-flows.md "The values exist; what does not exist is the certainty that their word for a thing is our word for it."`),
so the pairing is shown and agreed before anything is drafted, and only then is the rest asked.

Everything this page does not say again: the field cards, the recommendation order, the hand-over,
the read against our ladder and the line that ends the turn are
chat-thread.draft-from-a-template's; the list card's own shape, its counts, its select-all and its
counting button are chat-turn.ask-a-list's; the gate before a mailbox or a drive it cannot reach is
chat-turn.gate-a-source's; what the draft becomes and where it is kept is
dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation.

(from [part-1-chat/chat-thread/draft-from-a-file-of-values.md](../part-1-chat/chat-thread/draft-from-a-file-of-values.md))

## 2. Rules it follows

#### chat-thread.draft-from-a-file-of-values.r.the-pairing-is-agreed-first · The pairing of the file's values to the template's fields is shown and agreed before anything is drafted, and says three things
**When** a file of values is given with a template, **the system shall** show the pairing and have it agreed before it drafts anything, and **shall** say three things on it: what paired and to which field, marking anything paired on meaning as such; what the file holds that we have no field for; and what the template needs that the file does not answer.
- Status: decided.
- Example chat-thread.draft-from-a-file-of-values.x.nine-values-five-paired: Given Grace attaches a deal sheet holding nine values and asks for a mutual NDA drafted with them; five of the nine answer a field of the template, one of them paired on meaning and not on its name; four of the nine answer no field of ours, one being an opportunity id; one field of the template is answered by nothing in the sheet and nothing in the record. When the turn runs. Then the pairing is shown before anything is drafted, and nothing is drafted until she applies it; the value paired on meaning is marked as read on meaning; the four the template has no field for are listed as needing a field before they can be used; the field nothing answers is named as still needed, and is a marked blank in the draft, with no value guessed into it; read back: reopening the draft shows the five applied values with the sheet as their source, and the blank still marked.

#### chat-thread.draft-from-a-file-of-values.r.the-rest-is-asked-one-field-at-a-time · What the file does not answer is asked one field at a time, as a drafting turn always asks
**When** the pairing has been agreed, **the system shall** ask what the template still needs one field at a time, each on its own card as chat-thread.draft-from-a-template.r.one-card-per-deal-field says, with the recommendation order of chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first, and **shall** ask nothing the file or the record already answers.
- Status: decided.
- Example chat-thread.draft-from-a-file-of-values.x.the-sales-email-is-read: Given Grace points at an email in which a salesperson wrote that the term should be about twenty-four months, and gave a fee plainly in the next sentence. When the values are read out of that message. Then each value is shown with the sentence it was written in; the term is marked a proposal, not a number, because the sentence hedges it; the fee is shown as a value, with its own sentence beside it; what the message does not answer is asked one field at a time afterwards; read back: the draft's term says it came from that sentence and is marked as a proposal, so a reader can see it was never agreed.

#### chat-thread.draft-from-a-file-of-values.r.a-sentence-is-not-a-cell · A value written in an email carries the sentence it came from, and a hedge in that sentence makes it a proposal
**While** values are read out of the body of an email rather than out of a cell, **the system shall** carry each value with the sentence it was written in, shown beside it, and **shall** mark a value whose sentence hedges it as a proposal rather than a number, so the lawyer can decide whether the salesperson meant it.
- Status: decided.
- Example chat-thread.draft-from-a-file-of-values.x.the-sales-email-is-read: Given Grace points at an email in which a salesperson wrote that the term should be about twenty-four months, and gave a fee plainly in the next sentence. When the values are read out of that message. Then each value is shown with the sentence it was written in; the term is marked a proposal, not a number, because the sentence hedges it; the fee is shown as a value, with its own sentence beside it; what the message does not answer is asked one field at a time afterwards; read back: the draft's term says it came from that sentence and is marked as a proposal, so a reader can see it was never agreed.

#### chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank · A field the file does not answer stays a marked blank, and is never filled from a value that looks close
**If** the template needs a field the file does not answer, **then the system shall** leave it as a marked blank unless a person says what goes in it, and **shall** never pair it with a value that merely looks close, round one, infer it from what the field usually says, or carry the last deal's number.
- Status: decided.
- Example chat-thread.draft-from-a-file-of-values.x.nine-values-five-paired: Given Grace attaches a deal sheet holding nine values and asks for a mutual NDA drafted with them; five of the nine answer a field of the template, one of them paired on meaning and not on its name; four of the nine answer no field of ours, one being an opportunity id; one field of the template is answered by nothing in the sheet and nothing in the record. When the turn runs. Then the pairing is shown before anything is drafted, and nothing is drafted until she applies it; the value paired on meaning is marked as read on meaning; the four the template has no field for are listed as needing a field before they can be used; the field nothing answers is named as still needed, and is a marked blank in the draft, with no value guessed into it; read back: reopening the draft shows the five applied values with the sheet as their source, and the blank still marked.

#### chat-thread.draft-from-a-file-of-values.r.no-card-when-nothing-is-in-doubt · With every value confident and none hedged, the pairing is said in one line and no card is shown
**While** every value in the file pairs with one field confidently and none of them is hedged, **the system shall** say the pairing in one line and carry on, and **shall** show no card, so the card is worth reading on the runs where it does appear.
- Status: decided.
- Example chat-thread.draft-from-a-file-of-values.x.a-clean-sheet-is-said-in-one-line: Given Grace attaches a sheet whose every value pairs with one field by name, with nothing hedged and nothing left over. When the turn runs. Then the pairing is said in one line, naming what was used and how many; no card is shown, and no tick is asked for; the draft is made, and the turn ends as a drafting turn ends; read back: reopening the draft shows every value with the sheet as its source, the same values the one line named.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Draft with the values in a spreadsheet (kind.chat-flow.flow-27-draft-with-the-values-in-a-spreadsheet): the Draft with the values in a spreadsheet kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-27-draft-with-the-values-in-a-spreadsheet](../part-1-chat/kinds-chat-flow.md).
- Draft with values that came by email (kind.chat-flow.flow-28-draft-with-values-that-came-by-email): the Draft with values that came by email kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-28-draft-with-values-that-came-by-email](../part-1-chat/kinds-chat-flow.md).
- Draft from the details a sales person emailed (kind.chat-flow.flow-29-draft-from-the-details-a-sales-person-emailed): the Draft from the details a sales person emailed kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-29-draft-from-the-details-a-sales-person-emailed](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [q.chat-thread-draft-from-a-file-of-values-the-file-and-the-record-disagree](../part-1-chat/chat-thread/draft-from-a-file-of-values.md). Open question: Her PRD says where every value came from, and says the record fills what it answers, but it does not say what happens when the file the person gave and the record disagree about one field, or when the record changes while the pairing card is open. A deal sheet gives one registered address and the repository holds another, and both are honest sources. Which value goes in the draft?
- **copy**: n/a, a drafting turn is not a record and a conversation is never copied.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank](../part-1-chat/chat-thread/draft-from-a-file-of-values.md) · A field the file does not answer stays a marked blank, and is never filled from a value that looks close (decided).
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: [chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed](../part-1-chat/chat-thread/draft-from-a-template.md) · Every drafting turn ends by saying that nothing is sent and nothing is signed, and nothing is written until a person presses something (decided).
- **outside-must-not-hold**: n/a, nothing leaves the app in this turn; the covering note is chat-turn.draft-an-email's, and it is drafted, never sent.
- **outside-value**: n/a, it hands no value to another system; every value in the draft is read from the file, the record or the person, and the draft says which, with the sentence where there was one (chat-thread.draft-from-a-file-of-values.r.a-sentence-is-not-a-cell).
- **read-cap**: n/a, it reads the one file the person gave and puts every value in it on one card, which scrolls inside itself (chat-turn.ask-a-list.r.the-rows-measurements-and-the-cards-height); no read of it stops at N rows.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, no clock or deadline changes what it does; a date the file does not hold stays a marked blank (chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed](../part-1-chat/chat-thread/draft-from-a-template.md) · Every drafting turn ends by saying that nothing is sent and nothing is signed, and nothing is written until a person presses something (decided).
- [chat-turn.ask-a-list.r.the-rows-measurements-and-the-cards-height](../part-1-chat/chat-turn/ask-a-list.md) · The rows and the card keep the reference design's measurements (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-thread-draft-from-a-file-of-values-the-file-and-the-record-disagree](../part-1-chat/chat-thread/draft-from-a-file-of-values.md) (two-way door, open): Her PRD says where every value came from, and says the record fills what it answers, but it does not say what happens when the file the person gave and the record disagree about one field, or when the record changes while the pairing card is open. A deal sheet gives one registered address and the repository holds another, and both are honest sources. Which value goes in the draft? If no answer: the file the person gave for this deal wins, and the record's value is named beside it so the difference is visible.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

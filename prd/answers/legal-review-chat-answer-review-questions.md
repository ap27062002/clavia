---
id: book.answer-legal-review-chat-answer-review-questions
kind: generated
title: What happens when someone does this: Answer review questions beside a table (what is verified, flagged, mine, who verified, what changed)
status: generated
---

# What happens when: Answer review questions beside a table (what is verified, flagged, mine, who verified, what changed)

Action `legal-review-chat.answer-review-questions`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/answer-review-questions.md](../part-10-review-tables/legal-review-chat/answer-review-questions.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 8. Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person asks about the review: how many answers are verified, which need review or are flagged,
what is assigned to them, who verified an answer, what changed in it and why, which documents could not be read, or
how many of a kind of document the table holds (row 8 of kind.review-table-message). Clavia answers from the answers'
review states and history and changes nothing. A Review person's answers cover their own rows only. The reply is
part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/answer-review-questions.md](../part-10-review-tables/legal-review-chat/answer-review-questions.md))

## 2. Rules it follows

#### legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover · Review questions are answered for everyone with a chat, and nothing changes
**When** a person with a chat asks a review question, **the system shall** answer it from the answers' review states (legal-review-answer.f.review-state, .f.needs-review) and change nothing; for a Review person the answer covers only the rows assigned to them (conv.review-table-chat.r.a-review-person-cites-only-their-rows).
- Status: decided.
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Uses the test [legal-review-row.c.is-assigned-to-them](../part-10-review-tables/legal-review-row/00-about.md) (is one of the person's own rows): the row's assignee (legal-review-row.f.assignee) is the person. "Own rows" in the role table means these rows (legal-review-table.c.may-review-the-row)
- Example legal-review-chat.answer-review-questions.x.how-many-are-verified: Given Supplier renewals has 413 counted answers: 120 verified, 65 need review, 4 flagged. When Matt Rivera (Edit) asks "how many answers are verified?", then "what's flagged?". Then Clavia replies 120 of 413 answers are verified. 65 need review and 4 are flagged. with Start review; then the 4 flagged answers as chips, for example Kestrel Freight – Supplier Agreement · Notice period · 30 days; no answer's state changes.
- Example legal-review-chat.answer-review-questions.x.lena-whats-left: Given Lena Ortiz has Review on Supplier renewals and 12 rows assigned; 7 answers in them need review. When Lena asks "what's left for me?". Then Clavia replies You have 12 rows; 7 answers in them still need review. with Review your 7; Review your 7 opens review mode on those 7 answers only.

#### legal-review-chat.answer-review-questions.r.many-answers-verified-answers-verified-need · How many are verified: three counts and Start review
**When** a person asks how many answers are verified, **the system shall** reply with legal-review-chat.answer-review-questions.t.n-of-m-verified, its counts the answers counted by the table's progress line (legal-review-answer.c.is-counted), for a Review person over their own rows only, the same rows their progress line counts (legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover), and offer Start review, which opens review mode (screen.review-table.review-mode).
- Status: decided.
- Uses the test [legal-review-answer.c.is-counted](../part-10-review-tables/legal-review-answer/00-about.md) (counted in the progress line): the answer is in a column shown to this person, and its cell is not Unreadable; for the owner, Edit, Legal Admins and View it may be on any row of the table, and for a Review person only on a row assigned to them (legal-review-row.c.is-assigned-to-them); the progress line's V and T count such answers, and so do Clavia's review counts. The answer of 30 Nov narrows §23 for a Review person
- Example legal-review-chat.answer-review-questions.x.how-many-are-verified: Given Supplier renewals has 413 counted answers: 120 verified, 65 need review, 4 flagged. When Matt Rivera (Edit) asks "how many answers are verified?", then "what's flagged?". Then Clavia replies 120 of 413 answers are verified. 65 need review and 4 are flagged. with Start review; then the 4 flagged answers as chips, for example Kestrel Freight – Supplier Agreement · Notice period · 30 days; no answer's state changes.

#### legal-review-chat.answer-review-questions.r.answers-need-review-flagged-list-rule · Which need review or are flagged: the list rule
**When** a person asks which answers need review, or what is flagged, **the system shall** answer by the list rule of legal-review-chat.answer-which-ones: up to 5 listed as chips <document> · <column> · <answer>, and more than 5 asked with the card List them here, or filter the table?
- Status: decided.
- Example legal-review-chat.answer-review-questions.x.how-many-are-verified: Given Supplier renewals has 413 counted answers: 120 verified, 65 need review, 4 flagged. When Matt Rivera (Edit) asks "how many answers are verified?", then "what's flagged?". Then Clavia replies 120 of 413 answers are verified. 65 need review and 4 are flagged. with Start review; then the 4 flagged answers as chips, for example Kestrel Freight – Supplier Agreement · Notice period · 30 days; no answer's state changes.

#### legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers · What is assigned to me: rows, answers left and Review your N
**When** a person with at least one row assigned asks what is assigned to them or what is left for them, **the system shall** reply with legal-review-chat.answer-review-questions.t.you-have-n-rows, counting the rows assigned to them and the answers in those rows that still need review, and offer Review your N, which opens review mode on those answers; what a person with no row assigned is told is q.legal-review-chat-no-rows-assigned-words.
- Status: decided.
- Uses the test [legal-review-row.c.is-assigned-to-them](../part-10-review-tables/legal-review-row/00-about.md) (is one of the person's own rows): the row's assignee (legal-review-row.f.assignee) is the person. "Own rows" in the role table means these rows (legal-review-table.c.may-review-the-row)
- Uses the test [legal-review-answer.c.is-in-the-queue](../part-10-review-tables/legal-review-answer/00-about.md) (in the review queue): the answer is counted (legal-review-answer.c.is-counted), and it is Needs review and not verified, or it is Flagged; for a Review person, it is also on a row assigned to them (legal-review-table.c.may-review-the-row)
- Example legal-review-chat.answer-review-questions.x.lena-whats-left: Given Lena Ortiz has Review on Supplier renewals and 12 rows assigned; 7 answers in them need review. When Lena asks "what's left for me?". Then Clavia replies You have 12 rows; 7 answers in them still need review. with Review your 7; Review your 7 opens review mode on those 7 answers only.

#### legal-review-chat.answer-review-questions.r.verified-pylon-renewal-date-grace-coleman · Who verified an answer: the person, the date and a chip
**When** a person asks who verified an answer, **the system shall** reply with legal-review-chat.answer-review-questions.t.verified-it-on, naming the person and the date from the answer (legal-review-answer.f.verified-by, .f.verified-on), with a chip to the cell.
- Status: decided.
- Example legal-review-chat.answer-review-questions.x.who-verified-pylon: Given Grace Coleman verified Pylon Systems' Renewal date on 26 Oct. When Matt asks "who verified the Pylon renewal date?". Then Clavia replies Grace Coleman verified it on 26 Oct. with a chip to the cell; the date and the reasoning are not repeated.

#### legal-review-chat.answer-review-questions.r.changed-ridge-notice-period-come-why · What changed, where it comes from, why: History or reasoning, in a line or two
**When** a person asks what changed in an answer, **the system shall** give its History (legal-review-answer.history.events) in one or two lines; **when** they ask where it comes from or why it is that value, **the system shall** give its reasoning and citation (legal-review-answer.f.reasoning, .f.citations).
- Status: decided.
- Example legal-review-chat.answer-review-questions.x.why-is-it-16-sept: Given Ridge Utilities' Notice deadline is 16 Sept 2026; Matt edited its Notice period last week. When Grace asks "why is the Ridge deadline 16 Sept?", then "what changed in the Ridge notice period?". Then the first gets the cell's reasoning and its citation (Renewal date minus Notice period, clause 14.2); the second gets its History in a line or two: Edited by Matt Rivera, Clavia read 60 days.

#### legal-review-chat.answer-review-questions.r.intent-words-are-answered-as-asked · Intent words are answered as asked
**If** a question about one answer is asked with an intent word (who verified it, where it comes from, why, what changed), **then the system shall** answer that intent, never the same answer for all of them.
- Status: decided.
- Example legal-review-chat.answer-review-questions.x.why-is-it-16-sept: Given Ridge Utilities' Notice deadline is 16 Sept 2026; Matt edited its Notice period last week. When Grace asks "why is the Ridge deadline 16 Sept?", then "what changed in the Ridge notice period?". Then the first gets the cell's reasoning and its citation (Renewal date minus Notice period, clause 14.2); the second gets its History in a line or two: Edited by Matt Rivera, Clavia read 60 days.
- Example legal-review-chat.answer-review-questions.x.who-verified-pylon: Given Grace Coleman verified Pylon Systems' Renewal date on 26 Oct. When Matt asks "who verified the Pylon renewal date?". Then Clavia replies Grace Coleman verified it on 26 Oct. with a chip to the cell; the date and the reasoning are not repeated.

#### legal-review-chat.answer-review-questions.r.documents-couldnt-read-documents-couldnt-read · Which documents could not be read, and Upload a better copy for those who may
**When** a person asks which documents could not be read, **the system shall** reply with legal-review-chat.answer-review-questions.t.couldnt-be-read and chips to those rows (legal-review-row.f.unreadable), adding Upload a better copy from each row. only for those who may change documents (legal-review-table.c.may-change-documents).
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-chat.answer-review-questions.x.two-scans-unreadable: Given 2 rows of Supplier renewals are scans with no text; Matt has Edit, Lena has Review. When Matt, then Lena, asks "which documents couldn't be read?". Then Matt gets 2 documents couldn’t be read: and 2 chips, then Upload a better copy from each row.; Lena gets the same without the last sentence.

#### legal-review-chat.answer-review-questions.r.many-ndas-table-counted-documents · How many of a kind: counted from the documents
**When** a person asks how many documents of a kind the table holds ("How many NDAs are in this table?"), **the system shall** count them from the documents, never from a column's answers.
- Status: decided.
- Example legal-review-chat.answer-review-questions.x.how-many-ndas: Given Contract review holds 40 rows: 14 NDAs and 26 others from the Repository; it has no type column. When Grace asks "how many NDAs are in this table?". Then Clavia replies with 14, counted from the documents' types, and adds no column.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 8. Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows (kind.review-table-message.review-question): the 8. Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.review-question](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: [legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers](../part-10-review-tables/legal-review-chat/answer-review-questions.md) · What is assigned to me: rows, answers left and Review your N (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it counts every answer of the open table, which holds at most 10,000 rows and 100 columns (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns); lists stop at 5 by the list rule.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, the counts are the review states when the question is asked; no date is worked out.
- **who-may**: [legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover](../part-10-review-tables/legal-review-chat/answer-review-questions.md) · Review questions are answered for everyone with a chat, and nothing changes (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: 120 of 413 answers are verified. 65 need review and 4 are flagged.. What really happens: the three counts of the answers the progress line counts, then Start review, which opens review mode (screen.review-table.review-mode) (rule [legal-review-chat.answer-review-questions.r.many-answers-verified-answers-verified-need](../part-10-review-tables/legal-review-chat/answer-review-questions.md)).
- screen.bot-turn shows: You have 12 rows; 7 answers in them still need review.. What really happens: the rows assigned to the asker and the answers in them that need review; Review your 7 opens review mode on those (rule [legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers](../part-10-review-tables/legal-review-chat/answer-review-questions.md)).
- screen.bot-turn shows: Grace Coleman verified it on 26 Oct.. What really happens: the verifier and the date stored on the answer, with a chip that selects the cell (rule [legal-review-chat.answer-review-questions.r.verified-pylon-renewal-date-grace-coleman](../part-10-review-tables/legal-review-chat/answer-review-questions.md)).
- screen.bot-turn shows: 2 documents couldn’t be read: <chips>. Upload a better copy from each row.. What really happens: the rows marked unreadable; the last sentence only for those who may change documents, whose row has Upload a better copy (screen.review-table.better-copy-link) (rule [legal-review-chat.answer-review-questions.r.documents-couldnt-read-documents-couldnt-read](../part-10-review-tables/legal-review-chat/answer-review-questions.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.clavia-never-hangs-limit-100-columns](../conventions/review-table-chat.md) · At 100 columns or 10,000 documents, Clavia says so and stops (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-chat-how-a-documents-kind-is-counted](../part-10-review-tables/legal-review-chat/answer-review-questions.md) (two-way door, open): How many NDAs are in this table? is counted from the documents. Where does a document's kind come from when the table has no type column? If no answer: the Repository's type for a Repository row, and Clavia's reading of the file for an uploaded or folder row.
- [q.legal-review-chat-no-rows-assigned-words](../part-10-review-tables/legal-review-chat/answer-review-questions.md) (two-way door, open): A person with no rows assigned asks what's assigned to me? or what's left for me? What does Clavia say? If no answer: No rows are assigned to you in this table..
- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

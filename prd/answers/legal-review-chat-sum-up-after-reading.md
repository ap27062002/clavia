---
id: book.answer-legal-review-chat-sum-up-after-reading
kind: generated
title: What happens when someone does this: Sum up what stands out after the first columns, or a large reading, are read
status: generated
---

# What happens when: Sum up what stands out after the first columns, or a large reading, are read

Action `legal-review-chat.sum-up-after-reading`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/sum-up-after-reading.md](../part-10-review-tables/legal-review-chat/sum-up-after-reading.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action A reading of a review table starts, waits its turn, shows its progress and ends.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

When the first columns of a table have been read, or a large reading ends, Clavia posts one message in the table's
chat: the columns it set up and what it read, then what stands out, said as its readings, then how many answers are
verified and how many need review, with Start review. No person starts it; the reading does
(legal-review-reading.start). The message is part-1's (chat-turn); this page writes nothing of its own. Nothing of it
is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/sum-up-after-reading.md](../part-10-review-tables/legal-review-chat/sum-up-after-reading.md))

## 2. Rules it follows

#### legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large · After the first columns, and a large reading: what was set up, then what stands out, as Clavia's readings
**When** a reading of a table's first columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card) ends, or a large reading ends, **the system shall** post one message in the table's chat that names the columns set up and how many documents were read, then sums up what stands out, each count taken from the answers and said to be from its readings (From my readings, …), as in legal-review-chat.sum-up-after-reading.x.seven-columns-for-59-agreements and legal-review-chat.sum-up-after-reading.x.three-things-stand-out.
- Status: decided; open: q.legal-review-chat-what-is-a-large-reading.
- Example legal-review-chat.sum-up-after-reading.x.seven-columns-for-59-agreements: Given Grace Coleman's request made a table of 59 supplier master agreements, whose seven first columns were read. When the reading of the seven columns ends. Then Clavia posts I’ve set up seven columns for the review: Liability cap, Cap amount, Notice deadline, Notice period, Termination rights, Exit without cause and Change of control, and read all 59 agreements..
- Example legal-review-chat.sum-up-after-reading.x.three-things-stand-out: Given after the reading, 4 notice deadlines fall in the next 90 days, 35 of 59 have no exit without cause, 14 need consent on a change of control; no answer is verified and 65 need review. When the same message goes on. Then it says From my readings, three things stand out. 4 agreements have their renewal notice deadline in the next 90 days, so those decisions are due now. 35 of the 59 give us no way to end early without cause (we can walk away on notice from 15), so for most suppliers the renewal notice is our main lever. And 14 suppliers need our consent before a change of control, so a sale of any of them would come to us first.; it ends None of these answers is verified yet, and 65 need review. with Start review.

#### legal-review-chat.sum-up-after-reading.r.it-ends-with-how-many-need-review · It ends with how many are verified and need review, and Start review
**When** the sum-up is posted, **the system shall** end it with how many of the answers are verified and how many need review (legal-review-chat.sum-up-after-reading.t.none-verified-yet when none is verified), and offer Start review, which opens review mode (screen.review-table.review-mode).
- Status: decided.
- Uses the test [legal-review-answer.c.is-counted](../part-10-review-tables/legal-review-answer/00-about.md) (counted in the progress line): the answer is in a column shown to this person, and its cell is not Unreadable; for the owner, Edit, Legal Admins and View it may be on any row of the table, and for a Review person only on a row assigned to them (legal-review-row.c.is-assigned-to-them); the progress line's V and T count such answers, and so do Clavia's review counts. The answer of 30 Nov narrows §23 for a Review person
- Example legal-review-chat.sum-up-after-reading.x.three-things-stand-out: Given after the reading, 4 notice deadlines fall in the next 90 days, 35 of 59 have no exit without cause, 14 need consent on a change of control; no answer is verified and 65 need review. When the same message goes on. Then it says From my readings, three things stand out. 4 agreements have their renewal notice deadline in the next 90 days, so those decisions are due now. 35 of the 59 give us no way to end early without cause (we can walk away on notice from 15), so for most suppliers the renewal notice is our main lever. And 14 suppliers need our consent before a change of control, so a sale of any of them would come to us first.; it ends None of these answers is verified yet, and 65 need review. with Start review.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a message is copied only with its own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: n/a, it has no input; a reading with nothing found still names its columns and counts.
- **outside**: n/a, the message is posted in the app's own chat; nothing is sent out.
- **read-cap**: n/a, it counts every answer the reading wrote, at most 10,000 rows by 100 columns (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns).
- **same-time**: n/a, one reading runs at a time per table (legal-review-reading.c.another-runs-on-the-table), so one sum-up is posted per reading.
- **time**: n/a, it is posted when the reading ends; in the next 90 days counts from that day.
- **who-may**: n/a, no person starts it; the table's chat is read by its people (legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people).

## 8. Where the screen says something else

- screen.bot-turn shows: None of these answers is verified yet, and N need review.. What really happens: the end line when no answer is verified, N the answers that need review (65 in legal-review-chat.sum-up-after-reading.x.three-things-stand-out); Start review follows and opens review mode (screen.review-table.review-mode) (rule [legal-review-chat.sum-up-after-reading.r.it-ends-with-how-many-need-review](../part-10-review-tables/legal-review-chat/sum-up-after-reading.md)).
- screen.bot-turn shows: From my readings, …. What really happens: the sum-up of what stands out; every figure in it is counted from the answers just read (rule [legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large](../part-10-review-tables/legal-review-chat/sum-up-after-reading.md)).

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.clavia-never-hangs-limit-100-columns](../conventions/review-table-chat.md) · At 100 columns or 10,000 documents, Clavia says so and stops (decided).
- [legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people](../part-10-review-tables/legal-review-chat/00-about.md) · A review table's chat is read by the table's people (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-chat-what-is-a-large-reading](../part-10-review-tables/legal-review-chat/sum-up-after-reading.md) (two-way door, open): Clavia sums up after the first columns and after a large reading. Which readings are large? If no answer: a reading of 50 documents or more, or of 3 columns or more at once.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: legal-review-chat.sum-up-after-reading
kind: action
thing: legal-review-chat
verb: domain
title: Sum up what stands out after the first columns, or a large reading, are read
feature: feat.review-table-chat-answers.scope.after-reading
who_may: [actor.clavia]
started_from: []
started_by: [legal-review-reading.start]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-reading, legal-review-answer, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Sum up what stands out after the first columns, or a large reading, are read

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-sum-up-after-reading.md](../../answers/legal-review-chat-sum-up-after-reading.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When the first columns of a table have been read, or a large reading ends, Clavia posts one message in the table's
chat: the columns it set up and what it read, then what stands out, said as its readings, then how many answers are
verified and how many need review, with Start review. No person starts it; the reading does
(legal-review-reading.start). The message is part-1's (chat-turn); this page writes nothing of its own. Nothing of it
is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large · After the first columns, and a large reading: what was set up, then what stands out, as Clavia's readings
**When** a reading of a table's first columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card) ends, or a large reading ends (one of 50 documents or more, or of 3 columns or more at once), **the system shall** post one message in the table's chat that names the columns set up and how many documents were read, then sums up what stands out, each count taken from the answers and said to be from its readings (From my readings, …), as in legal-review-chat.sum-up-after-reading.x.seven-columns-for-59-agreements and legal-review-chat.sum-up-after-reading.x.three-things-stand-out.

```rule
id: legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large
ears: event
uses: [legal-review-reading.f.kind, legal-review-reading.f.state, legal-review-reading.f.columns, legal-review-reading.f.total, legal-review-answer.f.value]
cases: []
states: [legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.sum-up-after-reading.x.seven-columns-for-59-agreements, legal-review-chat.sum-up-after-reading.x.three-things-stand-out]
sources:
  - pm:request-2026-11-30-review-tables.md "- After the first columns are read (B3.1), and after a large reading, Clavia sums up what stands out, and says its counts are **its readings**, then how many need review:"
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

The request does not say which readings are large; one of 50 documents or more, or of 3 columns or more at once, is
group 3's answer to q.legal-review-chat-what-is-a-large-reading. A reading that is
stopped is not done, and gets the stop line of legal-review-reading.stop instead.

#### legal-review-chat.sum-up-after-reading.r.it-ends-with-how-many-need-review · It ends with how many are verified and need review, and Start review
**When** the sum-up is posted, **the system shall** end it with how many of the answers are verified and how many need review (legal-review-chat.sum-up-after-reading.t.none-verified-yet when none is verified), and offer Start review, which opens review mode (screen.review-table.review-mode).

```rule
id: legal-review-chat.sum-up-after-reading.r.it-ends-with-how-many-need-review
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.needs-review, legal-review-answer.c.is-counted]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.sum-up-after-reading.x.three-things-stand-out]
sources:
  - pm:request-2026-11-30-review-tables.md "None of these answers is verified yet, and 65 need review."
  - pm:request-2026-11-30-review-tables.md " + **Start review**."
  - pm:request-2026-11-30-review-tables.md "- G4 Says how many cited answers aren't verified yet; summary after reading says counts are Clavia's readings and ends with "
```

The request gives the end line only for none verified; with some verified it reads N of these answers are verified,
and M need review., the shape of legal-review-chat.answer-review-questions.t.n-of-m-verified.

## 3. Examples

The two examples below hold the request's own words for board 4, sample data.

```example
id: legal-review-chat.sum-up-after-reading.x.seven-columns-for-59-agreements
rules: [legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large]
case: happy path
states: [legal-review-reading.s.done]
given:
  - Grace Coleman's request made a table of 59 supplier master agreements, whose seven first columns were read
when: the reading of the seven columns ends
then:
  - Clavia posts I’ve set up seven columns for the review: Liability cap, Cap amount, Notice deadline, Notice period, Termination rights, Exit without cause and Change of control, and read all 59 agreements.
proof: none
```

```example
id: legal-review-chat.sum-up-after-reading.x.three-things-stand-out
rules: [legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large, legal-review-chat.sum-up-after-reading.r.it-ends-with-how-many-need-review]
case: happy path
states: [legal-review-reading.s.done, legal-review-answer.s.not-yet-verified]
given:
  - after the reading, 4 notice deadlines fall in the next 90 days, 35 of 59 have no exit without cause, 14 need consent on a change of control; no answer is verified and 65 need review
when: the same message goes on
then:
  - it says From my readings, three things stand out. 4 agreements have their renewal notice deadline in the next 90 days, so those decisions are due now. 35 of the 59 give us no way to end early without cause (we can walk away on notice from 15), so for most suppliers the renewal notice is our main lever. And 14 suppliers need our consent before a change of control, so a sale of any of them would come to us first.
  - it ends None of these answers is verified yet, and 65 need review. with Start review
proof: none
```

## 4. Ripple
None: the message changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.sum-up-after-reading.k.same-time | same-time | n/a: one reading runs at a time per table (legal-review-reading.c.another-runs-on-the-table), so one sum-up is posted per reading |
| legal-review-chat.sum-up-after-reading.k.copy | copy | n/a: a message is copied only with its own Copy, which is part-1's |
| legal-review-chat.sum-up-after-reading.k.outside | outside | n/a: the message is posted in the app's own chat; nothing is sent out |
| legal-review-chat.sum-up-after-reading.k.who-may | who-may | n/a: no person starts it; the table's chat is read by its people (legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people) |
| legal-review-chat.sum-up-after-reading.k.time | time | n/a: it is posted when the reading ends; in the next 90 days counts from that day |
| legal-review-chat.sum-up-after-reading.k.empty-input | empty-input | n/a: it has no input; a reading with nothing found still names its columns and counts |
| legal-review-chat.sum-up-after-reading.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.sum-up-after-reading.k.read-cap | read-cap | n/a: it counts every answer the reading wrote, at most 10,000 rows by 100 columns (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.sum-up-after-reading.t.none-verified-yet | screen.bot-turn | None of these answers is verified yet, and N need review. | the end line when no answer is verified, N the answers that need review (65 in legal-review-chat.sum-up-after-reading.x.three-things-stand-out); Start review follows and opens review mode (screen.review-table.review-mode) | legal-review-chat.sum-up-after-reading.r.it-ends-with-how-many-need-review | n/a: no code yet |
| legal-review-chat.sum-up-after-reading.t.from-my-readings | screen.bot-turn | From my readings, … | the sum-up of what stands out; every figure in it is counted from the answers just read | legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-what-is-a-large-reading
blocks: [legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large]
ask: Clavia sums up after the first columns and after a large reading. Which readings are large?
options: [a reading of 50 documents or more, or of 3 columns or more at once (recommended) | every reading of a whole column | only readings asked for in the chat]
recommended: a reading of 50 documents or more, or of 3 columns or more at once
default_if_no_answer: a reading of 50 documents or more, or of 3 columns or more at once
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: a reading of 50 documents or more, or of 3 columns or more at once, carried into legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large
```

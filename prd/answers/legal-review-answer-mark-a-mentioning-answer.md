---
id: book.answer-legal-review-answer-mark-a-mentioning-answer
kind: generated
title: What happens when someone does this: Mark an answer Needs review when an answer it mentions changes
status: generated
---

# What happens when: Mark an answer Needs review when an answer it mentions changes

Action `legal-review-answer.mark-a-mentioning-answer`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/mark-a-mentioning-answer.md](../part-10-review-tables/legal-review-answer/mark-a-mentioning-answer.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the marked it Needs review: <column> changed (a mentioned answer changed) kind on Answer history events; the Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) kind on Statuses of a review-table cell; the action Edit an answer by hand; the action Restore an earlier answer from History; the action Read an answer again in a re-run; the action Accept a re-run's different answer; the action Choose one of two possible answers; the action Change many answers by chat (bulk edit).
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A column whose prompt mentions other columns (@Renewal date, @Notice period: legal-review-column.f.mentions) uses
those columns' answers from the same row. When one of those answers changes (an edit, a bulk edit by chat, a
restore, Use on one of two answers, a re-run that changes it, or an accepted re-run), the answer of the same row in
each mentioning column is marked Needs review if it is not verified. A verified answer stays verified. Nothing is
read again: the mark asks a person to look, and a re-run of the mentioning column reads it again. Nothing of it is
built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/mark-a-mentioning-answer.md](../part-10-review-tables/legal-review-answer/mark-a-mentioning-answer.md))

## 2. Rules it follows

#### legal-review-answer.mark-a-mentioning-answer.r.an-unverified-mentioning-answer-is-marked-needs-review · A Not yet verified mentioning answer is marked Needs review
**When** an answer changes and another column's prompt mentions its column, **the system shall** set legal-review-answer.f.needs-review on the same row's answer in each mentioning column that is Not yet verified, leave its value, reasoning and citations as they are, write the History line legal-review-answer.mark-a-mentioning-answer.t.history-column-changed on it, and read nothing again; a Flagged mentioning answer stays Flagged, its flag's mark already showing in place of Needs review.
- Status: decided.
- Example legal-review-answer.mark-a-mentioning-answer.x.grace-edits-pylons-notice-period: Given Notice deadline's prompt is The last day to give notice: @Renewal date minus @Notice period; Pylon MSA's Notice deadline reads 1 Dec 2026, Not yet verified; Quill's reads 15 Feb 2027, Verified by Lena. When Grace edits Pylon's Notice period from 90 days to 60 days, and Matt edits Quill's Notice period from 30 days to 60 days. Then Pylon's Notice deadline still reads 1 Dec 2026 and now has the Needs review mark; History reads Clavia marked it Needs review: Notice period changed; Quill's Notice deadline stays Verified by Lena, with no mark and no new History line; read back: Lena opens review mode; Pylon's Notice deadline is in the queue (for those whose rows it is), Quill's is not.

#### legal-review-answer.mark-a-mentioning-answer.r.a-verified-answer-stays-verified · A verified mentioning answer stays verified
**While** the same row's answer in a mentioning column is Verified, **when** an answer it mentions changes, **the system shall** leave it Verified, unmarked, with no History line.
- Status: decided.
- Example legal-review-answer.mark-a-mentioning-answer.x.grace-edits-pylons-notice-period: Given Notice deadline's prompt is The last day to give notice: @Renewal date minus @Notice period; Pylon MSA's Notice deadline reads 1 Dec 2026, Not yet verified; Quill's reads 15 Feb 2027, Verified by Lena. When Grace edits Pylon's Notice period from 90 days to 60 days, and Matt edits Quill's Notice period from 30 days to 60 days. Then Pylon's Notice deadline still reads 1 Dec 2026 and now has the Needs review mark; History reads Clavia marked it Needs review: Notice period changed; Quill's Notice deadline stays Verified by Lena, with no mark and no new History line; read back: Lena opens review mode; Pylon's Notice deadline is in the queue (for those whose rows it is), Quill's is not.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- marked it Needs review: <column> changed (a mentioned answer changed) (kind.legal-review-answer-event.marked-needs-review-column-changed): the marked it Needs review: <column> changed (a mentioned answer changed) kind on Answer history events. Home: [kind.legal-review-answer-event.marked-needs-review-column-changed](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) (kind.legal-review-cell-status.needs-review): the Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.needs-review](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- marked it Needs review: <column> changed (a mentioned answer changed) (kind.legal-review-answer-event.marked-needs-review-column-changed). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type marked it Needs review: <column> changed (a mentioned answer changed) (kind.legal-review-answer-event.marked-needs-review-column-changed); see [kind.legal-review-answer-event.marked-needs-review-column-changed](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **copy**: n/a, a mark is never copied; a duplicated table reads its answers from the start.
- **deleted-link**: [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a removed column becomes plain text (decided).
- **empty-input**: n/a, it takes no input; a mentioned answer that changes to Not found or Not applicable marks the mentioning answer like any other change, and its next reading follows conv.review-reading.r.mentioned-answer-empty-answer-not-applicable.
- **outside**: n/a, it sets a mark in the app; nothing is sent and no one is notified.
- **read-cap**: n/a, it reads the mentions of the table's columns, at most 100 (legal-review-table.r.at-most-100-columns), and one answer per mentioning column in one row.
- **same-time**: n/a, setting the mark twice leaves it set; two changes of the mentioned answer each write their own History line.
- **time**: n/a, the mark is set when the mentioned answer changes, and ends when a person verifies, edits or flags the answer; no timer changes it.
- **who-may**: n/a, no person calls it; the change that starts it checks who may make it (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer).

## 8. Where the screen says something else

- screen.review-side-panel.tab-history shows: marked it Needs review: <column> changed. What really happens: History's line, under Clavia's quill, on a mentioning answer whose mentioned answer changed; the answer was not read again (rule [legal-review-answer.mark-a-mentioning-answer.r.an-unverified-mentioning-answer-is-marked-needs-review](../part-10-review-tables/legal-review-answer/mark-a-mentioning-answer.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a removed column becomes plain text (decided).
- [conv.review-reading.r.mentioned-answer-empty-answer-not-applicable](../conventions/review-reading.md) · When a mentioned answer is empty, so is the worked-out one (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

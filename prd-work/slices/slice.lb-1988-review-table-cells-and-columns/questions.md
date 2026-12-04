---
slice: slice.lb-1988-review-table-cells-and-columns
kind: questions
made_by: make-decisions
date: 2026-12-02
---

# Questions for the person: slice.lb-1988-review-table-cells-and-columns

One one-way question, a privacy one: what an answer's History lines copy and how long they stay. It is the
question the five history rows of `cases.md` name (legal-review-answer.history.events), a person answered it on
2026-11-30, and its decision is dec.2026-11-30.answer-history-lives-as-long-as-the-answer. This change adds no
new copy of a person and takes none away, so nothing new waits on the person.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-review-answer-history-store-and-keep | legal-review-answer.history.events (all five history rows) | person ids and the event, values in bold, kept as long as the answer | wait |

## q.legal-review-answer-history-store-and-keep

```question
id: q.legal-review-answer-history-store-and-keep
slice: slice.lb-1988-review-table-cells-and-columns
cases: [legal-review-answer.verify~legal-review-answer.history.events, legal-review-answer.flag~legal-review-answer.history.events, legal-review-answer.edit~legal-review-answer.history.events, legal-review-answer.accept-rerun~legal-review-answer.history.events, legal-review-answer.reject-rerun~legal-review-answer.history.events]
ask: Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). The cell card's Verify, Flag, pencil, Accept and Reject all write such a line.
options: [person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table; the same, but a person's id is dropped from the line when they leave the company, and the line says a former user; kept a fixed time (one year), then erased, whatever happens to the answer]
recommended: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table
default_if_no_answer: wait
reference: pm:request-2026-11-30-review-tables.md "Life of the answer (Rec.)"
reference_option: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table
door: one-way
door_tests:
- stored data: no, no new field or shape; the sample store writes a line in memory for the session, and the line's fields are the ones the book's history rule already names
- people part way: no, no answer already written changes meaning under any option, and an open page reads the lines fresh
- deletes data: no, nothing is removed by this change; a line goes with its answer, its row, its column or its table, as before
- sends to real people: no, no email, message or outside call leaves the app; a line is read only in the table
- money: no, nothing is charged
- law or privacy: yes, each line keeps the acting person's id, a personal field, for as long as the answer
- permissions: no, everyone on the table already sees every answer and its history
blocks: [legal-review-answer.verify~legal-review-answer.history.events, legal-review-answer.flag~legal-review-answer.history.events, legal-review-answer.edit~legal-review-answer.history.events, legal-review-answer.accept-rerun~legal-review-answer.history.events, legal-review-answer.reject-rerun~legal-review-answer.history.events]
who: Hitansh Chandra, for the PM team
batch: 1
status: answered
answer: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table (Hitansh Chandra, 2026-11-30; dec.2026-11-30.answer-history-lives-as-long-as-the-answer)
```

### 1. Restate the case
A reviewer verifies an answer, flags one, edits one, accepts a re-run or rejects it. Each act writes one History
line on the answer: who acted (a person's user id) and the values in bold. The five history rows of `cases.md` are
that line, for the five acts this ticket's cell card and cells call.

### 2. Who is hurt, and how many
Every person named in such a line, for as long as the answer lives. Nobody gains a read right: everyone on the
table may already read every answer and its history (legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table).
The number of people is the table's members, counted on the tenant.

### 3. What the reference product does
The PM team is the reference. pm:request-2026-11-30-review-tables.md "Life of the answer (Rec.)" — the request's
own recommendation, which Hitansh Chandra took for the PM team on 2026-11-30.

### 4. What our code does today
fe:data/reviewTables.ts "store.history.push({" writes one line per write in the sample store's own history, with
the acting person's id, what was done and when. The fields the line holds are the book's own
legal-review-answer.f.value, .f.clavias-reading, .f.verified-by and .f.flagged-by.

### 5. Options
1. Person ids and the event, values in bold, kept as long as the answer. 2. The same, but a person's id is dropped
when they leave the company. 3. Kept a fixed time (one year), then erased.

### 6. Cost to people part way through
None: the lines are read fresh each time the card opens, and nothing held for a person part way through changes.

### 7. Data shape and undo
Nothing new is stored under any option: the line's fields are the book's own, and in this ticket they live in the
sample store in memory for the session. A later change to what a line keeps is a change to what the store writes,
with no data move in this ticket.

### 8. Law and privacy
GDPR Art. 5(1)(c) and the retention principle: a line keeps one person's id, the event and the contract terms it
shows in bold. The id is the minimum needed for who acted to be seen, it stays only as long as its answer, and it
is erased with the answer's row, column or table.

### 9. Pick and why
The person picked the request's recommendation: person ids and the event, kept as long as the answer, erased with
the row or the table. dec.2026-11-30.answer-history-lives-as-long-as-the-answer carries it. Pre-mortem: a line
outlives its answer and keeps a name for ever. Guard: the line lives on the answer and is erased with it.

### 10. Proof that it works
Given an answer A on a table T is verified by a person P
When P presses Verify on A's cell card
Then A's History shows one line, written by P, with the answer's value in bold, and the line is gone once A's row
is removed and the Undo's 10 seconds have passed.
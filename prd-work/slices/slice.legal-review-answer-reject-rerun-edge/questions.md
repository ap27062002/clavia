---
slice: slice.legal-review-answer-reject-rerun-edge
kind: questions
made_by: make-decisions
date: 2026-12-03
---

# Questions for the person: slice.legal-review-answer-reject-rerun-edge

None: no one-way door is left open. The slice changes the words of one History line a Reject writes. The only
one-way row it touches is the history row
legal-review-answer.reject-rerun~legal-review-answer.history.events, which names the book's own question
q.legal-review-answer-history-store-and-keep (what a line copies, and how long it stays) — a person answered
it on 2026-11-30 and dec.2026-11-30.answer-history-lives-as-long-as-the-answer carries the answer. This change
adds no new field, copies no new personal value and erases nothing, so nothing new waits on the person. The
question is restated below, answered, so this slice's own history row has its one outcome.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-review-answer-history-store-and-keep | legal-review-answer.reject-rerun~legal-review-answer.history.events | person ids and the event, values in bold, kept as long as the answer | wait |

## q.legal-review-answer-history-store-and-keep

```question
id: q.legal-review-answer-history-store-and-keep
slice: slice.legal-review-answer-reject-rerun-edge
cases: [legal-review-answer.reject-rerun~legal-review-answer.history.events]
ask: Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). A Reject writes such a line with the answer it kept over the re-run's dropped reading.
options: [person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table | the same, but a person's id is dropped from the line when they leave the company, and the line says a former user | kept a fixed time (one year), then erased, whatever happens to the answer]
recommended: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table
default_if_no_answer: wait
reference: pm:request-2026-11-30-review-tables.md "Life of the answer (Rec.)"
reference_option: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table
door: one-way
door_tests:
- stored data: no, no new field or shape; the sample store writes a line in memory for the session, and the line's fields are the ones legal-review-answer.history.events already names
- people part way: no, no answer already written changes meaning, and the card reads its lines fresh
- deletes data: no, nothing is removed by this change; a line goes with its answer, its row, its column or its table, as before
- sends to real people: no, no email, message or outside call leaves the app
- money: no, nothing is charged
- law or privacy: yes, each line keeps the acting person's id, a personal field, for as long as the answer
- permissions: no, everyone on the table already sees every answer and its history
blocks: [legal-review-answer.reject-rerun~legal-review-answer.history.events]
who: Hitansh Chandra, for the PM team
batch: 1
status: answered
answer: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table (Hitansh Chandra, 2026-11-30; dec.2026-11-30.answer-history-lives-as-long-as-the-answer)
```

### 1. Restate the case
A reviewer presses Reject under a re-run's different reading. The answer stays as it was and the reading is
dropped, and the act writes one History line: who acted (a person's user id) and, in the book's words, what was
kept over what. The line's fields are the four legal-review-answer.history.events names.

### 2. Who is hurt, and how many
Every person named in such a line, for as long as the answer lives. Nobody gains a read right: everyone on the
table may already read every answer and its history (legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table).
The number is the table's members, counted on the tenant: on the sample table 4 people.

### 3. What the reference product does
The PM team is the reference. pm:request-2026-11-30-review-tables.md "Life of the answer (Rec.)" — the
request's own recommendation, which Hitansh Chandra took for the PM team on 2026-11-30.

### 4. What our code does today
fe:data/reviewTables.ts "touch(tableId, 'rejected a new reading')" writes the Reject's line with the acting
person's id, the words and when, and the card draws it (fe:clavia/reviewTables/ReviewTableScreen.tsx
"history.slice(-3).map((h) => ("). The line copies nothing new; only its words change.

### 5. Options
1. Person ids and the event, values in bold, kept as long as the answer. 2. The same, but a person's id is
dropped when they leave the company. 3. Kept a fixed time (one year), then erased.

### 6. Cost to people part way through
None: the lines are read fresh each time the card opens, and nothing held for a person part way through changes.

### 7. Data shape and undo
Nothing new is stored under any option: the line's fields are the book's own, and in this ticket they live in
the sample store in memory for the session. A Reject offers no Undo, as its rule says.

### 8. Law and privacy
GDPR Art. 5(1)(c) and the retention principle: a line keeps one person's id, the event and the contract terms
it shows in bold. The id is the minimum needed for who acted to be seen, it stays only as long as its answer,
and it is erased with the answer's row, column or table.

### 9. Pick and why
The person picked the request's recommendation on 2026-11-30; dec.2026-11-30.answer-history-lives-as-long-as-the-answer
carries it. Pre-mortem: a line outlives its answer and keeps a name for ever. Guard: the line lives on the
answer and is erased with it.

### 10. Proof that it works
Given an answer A on a table T reads 1 Mar 2027, Verified, and a re-run's 1 Apr 2027 waits under it
When a person presses Reject on A's cell card
Then A still reads 1 Mar 2027 with no waiting reading, and A's History's newest line reads the kept answer over
the re-run's reading, with no message and no Undo shown.

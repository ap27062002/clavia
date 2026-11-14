---
slice: slice.repository-list-empty-clear-filters
kind: decision-review
round: 1
reviewer: decision-reviewer-repo-list-2
judged: 75caac7d2ce63ce164f51b3efe8d5b0dadfb818c05cf245ffe1113f741438d8b
status: done
---

# Decision review, round 1: slice.repository-list-empty-clear-filters

The earlier review (round 1, 0 outcomes) passed and blind_doors.py moved it to agreed/decisions-review.2026-11-14; questions.md has changed since, so this review starts at round 1 again.

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 3 |
| two-way doors re-tested | 0 |
| pre-mortems written | 3 |

Outcomes: q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty, q.repository-list-in-process-beside-empty-state (all open PM questions, door one-way through asked_by). No decision page in prd/decisions/ names the slice. blind_doors.py wrote 0 blind copies (no two-way decision).

Read: questions.md, cases.md, hard-parts.md, today.md sections 6 to 8, pm:request-2026-11-12-repository.md (sections 6.2, 6.11, 7.6 and 9 in full), pm:answers.md (grep), the Intake book in prd/part-4-requests (grep for its empty states, since section 9 of the request makes the Intake PRD the reference for the shared list behaviour), and the code each step 4 cites.

Silent claims (pass 2): each holds. Section 9 of the request gives only two empty states, "No documents match these filters" and "Nothing matches"; "No documents yet" is nowhere in the request, pm:answers.md or the Intake book; section 6.11 says only that search and filters combine (AND), not which empty state wins; section 7.6 puts In process rows at the top and says nothing of the empty sentence under them.

Hidden one-way door? None. I ran the 7 tests myself on each question before reading the maker's: all `no`. Each option changes only the words or the button under an empty table; nothing is stored, sent, deleted, and who may see what does not change.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies). My own tests on the three one-way questions are all `no`, the same as the maker's.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-empty-repository-words; q.repository-list-filters-and-search-both-empty; q.repository-list-in-process-beside-empty-state | unclear | slice:questions.md "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. The outcome itself is right to go to the PM (the project rule does make every rule a PM answer), but the field is used for something it does not mean, and the cases.md and questions.md doors disagree. Better: keep the door two-way and send the question to the PM as a two-way question the project rule routes to product, or have the skill accept a project-rule reason in its own field. Not blocking: no door is hidden, and the PM still decides. | no | open |
| rv1.02 | q.repository-list-empty-repository-words; q.repository-list-filters-and-search-both-empty; q.repository-list-in-process-beside-empty-state | unclear | slice:questions.md "it keeps every value reachable, and it costs nothing to change later" · slice:questions.md "Then the state the PM picks shows". Step 9's reason is the same sentence on every question and does not fit these (no value is made reachable or unreachable by an empty-state sentence). Step 10 cannot fail until an answer exists ("as the PM picks"); after the answer it must name the expected words or button. Not blocking while the questions are open. | no | open |

## Pre-mortems
- It is 3 months later and q.repository-list-empty-repository-words failed. The likely reason: the PM never answered, default wait kept "No documents yet." on screen, and the book still has no row for it, so a later scan-gaps flags the code as off-book. Guarded: yes, the row is `unknown` with this question, so the gap is written down, not lost.
- It is 3 months later and q.repository-list-filters-and-search-both-empty failed. The likely reason: a person with a filter and a search sees "Nothing matches" and clears the search, and still sees nothing, because the filter alone empties the list. Guarded: partly; option 3 (one sentence naming both) is offered, and Clear filters shows beside the search state today.
- It is 3 months later and q.repository-list-in-process-beside-empty-state failed. The likely reason: a person who uploaded one file reads "No documents yet." under their own In process row and thinks the upload was lost. Guarded: yes, option 2 is offered and the proof names the case.

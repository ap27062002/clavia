---
slice: slice.legal-repository-list-end-date-range
kind: decision-review
round: 1
reviewer: decision-reviewer-repo-list-2
judged: 76875fd4fa583008611c187327665fcc0b4f79b41f381457266559d62f154a9c
status: done
---

# Decision review, round 1: slice.legal-repository-list-end-date-range

The earlier review (0 outcomes) passed and blind_doors.py moved it to agreed/decisions-review.2026-11-14; questions.md has changed since, so this review starts at round 1 again.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 1 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

Outcome: q.repository-list-range-taken-off-alone (open PM question, door one-way through asked_by). No decision page names the slice; blind_doors.py wrote 0 blind copies.

Read: questions.md, cases.md, hard-parts.md, today.md sections 6 to 8, pm:request-2026-11-12-repository.md sections 6.1, 6.2, 6.6, 6.7 and 6.9, pm:answers.md (grep), book:screens/part-6-vault.md screen.repository-list.filter-end-date-custom, and fe:clavia/repository/RepositoryListScreen.tsx lines 925 to 970 and 1040 to 1050.

Silent claim (pass 2): holds for the range itself. Section 6.7 says Apply adds or replaces a range and Back "drops the picks"; nothing takes an applied range off alone. Two nearby sentences are worth putting on the card (rv1.01).

Hidden one-way door? None. My own 7 tests, before reading the maker's: all `no`; an × or no × changes one menu control only.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies). My own tests on the one-way question are all `no`, the same as the maker's.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-range-taken-off-alone | unclear | pm:request-2026-11-12-repository.md "Ticking an option applies it at once; there is no Apply button. Unticking removes it." · pm:request-2026-11-12-repository.md "that turns grouping off." One option is left out: the chosen-range row is drawn as a ticked option (fe:clavia/repository/RepositoryListScreen.tsx "className={`mx-fpop-opt${hasRange ? ' is-on' : ''}`}"), so "click the ticked range row to untick it, as every other ticked option" fits section 6.2. The Group × is the request's own pattern for taking one choice off, and supports the recommended ×. Option 3 ("pressing Back with no days picked takes it off") changes what section 6.7 says Back does ("drops the picks"), which the card should say. Not blocking: the reference does not decide the case. | no | open |
| rv1.02 | q.repository-list-range-taken-off-alone | unclear | slice:questions.md "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. The outcome itself is right to go to the PM (the project rule does make every rule a PM answer), but the field is used for something it does not mean, and the cases.md and questions.md doors disagree. Better: keep the door two-way and send the question to the PM as a two-way question the project rule routes to product, or have the skill accept a project-rule reason in its own field. Not blocking: no door is hidden, and the PM still decides. | no | open |

## Pre-mortems
- It is 3 months later and q.repository-list-range-taken-off-alone failed. The likely reason: the PM picked "no ×", and people with several windows and a range ticked had to press Clear filters, losing every chip, to drop the range; or the × stayed, but the book never gained its control row, so a later scan flags it again. Guarded: partly; the row and question hold it, and a "yes" answer must add the × to screen.repository-list.filter-end-date-custom through write-prd.

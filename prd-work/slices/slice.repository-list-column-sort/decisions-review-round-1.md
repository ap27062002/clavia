---
slice: slice.repository-list-column-sort
kind: decision-review
round: 1
reviewer: decision-reviewer-repo-list-2
judged: f50cc339eaa86eb7320b92156ea0c3a9a987c94d82dcfda16da6df7519928cce
status: done
---

# Decision review, round 1: slice.repository-list-column-sort

The earlier review (0 outcomes) passed and blind_doors.py moved it to agreed/decisions-review.2026-11-14; questions.md has changed since, so this review starts at round 1 again.

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 2 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

Outcomes: q.repository-list-default-sort-has-no-heading, q.repository-list-sorted-column-grouped-away (open PM questions, door one-way through asked_by). No decision page names the slice; blind_doors.py wrote 0 blind copies.

Read: questions.md, cases.md, hard-parts.md, today.md sections 4 to 8, pm:request-2026-11-12-repository.md sections 7.1, 7.2 and 8.1, pm:answers.md (grep), book rules legal-repository-document.r.every-heading-sorts-and-blanks-go-last and legal-repository-document.r.one-level-of-grouping and field legal-repository-document.f.created-on, and the code each step 4 cites.

Hidden one-way door? None. My own 7 tests, before reading the maker's: all `no`; each option changes headings, arrows or the order shown only.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies). My own tests on the two one-way questions are all `no`, the same as the maker's.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-default-sort-has-no-heading | missed-reference-page | pm:request-2026-11-12-repository.md "A sort cannot be switched off, only moved to another column." · pm:request-2026-11-12-repository.md "Created on is not a visible column." · slice:questions.md "reference: silent: the request names no such case". The page is in `read` and the searched terms "Created on" and "default" find section 7.2. It answers the case: Created on has no heading (so no arrow at first), clicks go "First click ascending, second descending, and back again", and a sort only moves between columns, so no click returns to Created on. That is option 1. Options 2 and 3 go against these words and the decided rule legal-repository-document.r.every-heading-sorts-and-blanks-go-last. Not silent: reference_option is option 1, and the case is answered by the request and the book, so it should not be a PM question at all (see review-cases.md r2.01). | yes | open |
| rv1.02 | q.repository-list-sorted-column-grouped-away | missed-reference-page | pm:request-2026-11-12-repository.md "Inside a group, rows follow the current sort." · pm:request-2026-11-12-repository.md "The column being grouped by is hidden" · slice:questions.md "reference: silent: the request names no such case". The page is in `read` and the searched terms "sort" and "hidden" find section 8.1. It answers the case: the grouped column is hidden and rows inside a group keep the current sort ("Filters, search and sorting keep working"), which is option 1; option 2 (reset to newest first) goes against it and against legal-repository-document.r.one-level-of-grouping. Not silent (see review-cases.md r2.02). | yes | open |
| rv1.03 | q.repository-list-default-sort-has-no-heading; q.repository-list-sorted-column-grouped-away | unclear | slice:questions.md "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. The outcome itself is right to go to the PM (the project rule does make every rule a PM answer), but the field is used for something it does not mean, and the cases.md and questions.md doors disagree. Better: keep the door two-way and send the question to the PM as a two-way question the project rule routes to product, or have the skill accept a project-rule reason in its own field. Not blocking: no door is hidden, and the PM still decides. | no | open |

## Pre-mortems
- It is 3 months later and q.repository-list-default-sort-has-no-heading failed. The likely reason: the PM, told the request was silent, picked a third click back to newest first, which breaks the decided "ascending then descending" rule and the request's own words, and two rules now disagree. Guarded: no, see rv1.01.
- It is 3 months later and q.repository-list-sorted-column-grouped-away failed. The likely reason: the PM, told the request was silent, picked reset to newest first, against "Inside a group, rows follow the current sort", and grouped lists stop keeping the sort the person chose. Guarded: no, see rv1.02.

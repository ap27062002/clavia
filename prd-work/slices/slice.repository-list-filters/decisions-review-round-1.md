---
slice: slice.repository-list-filters
kind: decision-review
round: 1
reviewer: decision-reviewer-repo-list-2
judged: 70627ef2f98620da6ab3b67d0672ccf5ab6e53c432eb563d2d3b58fad08d3501
status: done
---

# Decision review, round 1: slice.repository-list-filters

The earlier review (0 outcomes) passed and blind_doors.py moved it to agreed/decisions-review.2026-11-14; questions.md has changed since, so this review starts at round 1 again.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 1 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

Outcome: q.repository-list-ticked-value-no-document-has (open PM question, door one-way through asked_by). No decision page names the slice; blind_doors.py wrote 0 blind copies.

Read: questions.md, cases.md, hard-parts.md, today.md sections 6 to 8, pm:request-2026-11-12-repository.md section 6.2 to 6.8, pm:answers.md (grep), book rule legal-repository-document.r.a-chip-offers-only-values-in-use, and fe:clavia/repository/RepositoryListScreen.tsx lines 310 to 330 and 466 to 495.

Hidden one-way door? None. My own 7 tests, before reading the maker's: all `no`. Showing or hiding a ticked value with 0 changes a menu only. Privacy checked: a ticked value no document has is labelled from the answer's facets or, failing that, from the raw value in the address (nameOf), so the menu never names a counterparty the person could not already see.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies). My own tests on the one-way question are all `no`, the same as the maker's.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-ticked-value-no-document-has | missed-reference-page | pm:request-2026-11-12-repository.md "A value no document has is not offered." · slice:questions.md "reference: silent: the request names no such case". The page is in `read`, and the searched term "value no document has" finds this sentence in section 6.2. The request is not silent: it says a value no document has is not offered, which leans to option 2, while the recommended option keeps such a value in the menu. reference_option must name option 2 (or say why the sentence does not reach a value already ticked), and the pick must say why it differs. | yes | open |
| rv1.02 | q.repository-list-ticked-value-no-document-has | unclear | slice:questions.md "list only values in use; the ticked value can only be taken off by Clear filters or All N" · slice:questions.md "2. list only values in use; the ticked value can only be taken off by Clear filters or All N". The `options:` list splits option 2 at its semicolon, so the PM card shows 3 options while step 5 has 2; the third card option is not a choice of its own. | no | open |
| rv1.03 | q.repository-list-ticked-value-no-document-has | unclear | slice:questions.md "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. The outcome itself is right to go to the PM (the project rule does make every rule a PM answer), but the field is used for something it does not mean, and the cases.md and questions.md doors disagree. Better: keep the door two-way and send the question to the PM as a two-way question the project rule routes to product, or have the skill accept a project-rule reason in its own field. Not blocking: no door is hidden, and the PM still decides. | no | open |

## Pre-mortems
- It is 3 months later and q.repository-list-ticked-value-no-document-has failed. The likely reason: the PM picked from a card that called the request silent, kept the 0 value, and a later review found the pick goes against the request's own "A value no document has is not offered", so the rule is reopened. Guarded: no, see rv1.01.

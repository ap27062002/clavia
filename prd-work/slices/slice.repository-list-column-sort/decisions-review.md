---
slice: slice.repository-list-column-sort
kind: decision-review
round: 2
reviewer: decision-reviewer-repo-list-3
judged: 1b331f3aa9f0c89e900e30378d6a6c8bea20999c9252f35e9c01376810f84b79
status: done
---

# Decision review, round 2: slice.repository-list-column-sort

Round 1 (decisions-review-round-1.md) had two blocking findings open. Since then the two questions are gone: cases.md now answers both rows `keep` from decided rules, with no question, and questions.md says "None: no one-way doors". No decision page in prd/decisions/ names the slice, and blind_doors.py has no two-way decision to copy.

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 2 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

Read: questions.md, cases.md (section 7), hard-parts.md, decisions-review-round-1.md, review-cases.md (round 3), book:part-6-vault/legal-repository-document/00-about.md (legal-repository-document.r.every-heading-sorts-and-blanks-go-last, legal-repository-document.r.one-level-of-grouping, legal-repository-document.f.created-on), pm:request-2026-11-12-repository.md sections 7.2 and 8.1, and the code the rows cite (fe:data/repository.ts, fe:clavia/repository/repositoryView.ts), each found again on this branch.

Re-check of round 1's findings: the two rows now carry the request's own answer. Request line "A sort cannot be switched off, only moved to another column." and the rule's "shall start newest first by Created on" hold the default-order row; "Inside a group, rows follow the current sort." and the rule's "hide the grouped column, order rows inside a group by the current sort" hold the grouped-away row. No outcome is left to judge; the `keep` answers are judged in review-cases.md round 3.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies), and no question is left.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-default-sort-has-no-heading | missed-reference-page | pm:request-2026-11-12-repository.md "A sort cannot be switched off, only moved to another column." · Round 2: slice:cases.md "the decided rule and the request answer it" and slice:questions.md "None: no one-way doors". The question is gone and the row is `keep` from the request and the decided rule; re-read and it holds. | yes | fixed |
| rv1.02 | q.repository-list-sorted-column-grouped-away | missed-reference-page | pm:request-2026-11-12-repository.md "Inside a group, rows follow the current sort." · Round 2: slice:cases.md "the decided rule answers it" and slice:questions.md "None: no one-way doors". The question is gone and the row is `keep`; re-read and it holds. | yes | fixed |
| rv1.03 | q.repository-list-default-sort-has-no-heading; q.repository-list-sorted-column-grouped-away | unclear | slice:questions.md (round 1) "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. Not blocking: no door is hidden, and the PM still decides. Round 2: both questions are gone, so no `asked_by` line is left in this slice. | no | fixed |

## Pre-mortems
- It is 3 months later and the default-order row (screen.repository-list.k.default-sort-no-heading, `keep`) failed. The likely reason: a tester expects an arrow on first open, finds none, and files a bug against the decided rule. Guarded: yes; the rule says the list starts by Created on, which "Not a visible column", so no arrow at first is the book's answer and a proof can say so.
- It is 3 months later and the grouped-away row (screen.repository-list.k.sorted-column-grouped-away, `keep`) failed. The likely reason: a person sorts by Counterparty, groups by it, and cannot see or turn the sort's direction. Guarded: yes; inside one Counterparty group the hidden sort orders nothing visible, and ungrouping brings the heading and its arrow back, as the decided rule says.

---
slice: slice.repository-list-filters
kind: decision-review
round: 2
reviewer: decision-reviewer-repo-list-3
judged: 6b14dd8f9f64801f4b2706d2fa2a46666c294f3764bde5a71d51ce5f7052e063
status: done
---

# Decision review, round 2: slice.repository-list-filters

Round 1 (decisions-review-round-1.md) had one blocking finding open. questions.md has changed since: the one question now quotes the request, names option 2 as reference_option, and gives differs_from_reference. No decision page in prd/decisions/ names the slice, and blind_doors.py has no two-way decision to copy.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 1 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

Outcome: q.repository-list-ticked-value-no-document-has (open PM question, `door: one-way` through `asked_by`).

Read: questions.md, cases.md, hard-parts.md, decisions-review-round-1.md, review-cases.md (round 3), pm:request-2026-11-12-repository.md section 6.2 (lines 160 to 170 around the quote), pm:answers.md (grep for chip, filter, ticked: nothing on this case), book rule legal-repository-document.r.a-chip-offers-only-values-in-use, and fe:clavia/repository/RepositoryListScreen.tsx lines 466 to 475.

Quote (pass 1): "A value no document has is not offered." is on line 166 of the request, in 6.2, which covers every chip menu; the next line says "Unticking removes it." It says what step 3 says: option 2 follows the request's words; the request does not speak of a value already ticked. reference_option and differs_from_reference now say so. Holds.

Hidden one-way door? None. My own 7 tests, before reading the maker's: all `no`. Listing or hiding a ticked value with 0 changes one menu; nothing is stored, sent or deleted; the label comes from the answer's facets or the raw address value, so no name the person could not see is shown.

Options and part way (pass 5): a third option is left out: keep the ticked 0 value in the chip's words (for example the chip reads "Counterparty: Gone Ltd") but not in the menu. It changes nothing the PM must weigh beyond option 2, so no finding. Part way: none, a list read has no one part way through.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies). My own tests on the one open question are all `no`, the same as the maker's.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-ticked-value-no-document-has | missed-reference-page | pm:request-2026-11-12-repository.md "A value no document has is not offered." · Round 2: slice:questions.md "reference_option: list only values in use, so the ticked value can only be taken off by Clear filters or All N" and slice:questions.md "differs_from_reference: the request never meets a value ticked in an older or shared address". The reference is quoted, its option named, and the pick says why it differs; re-read and it holds. | yes | fixed |
| rv1.02 | q.repository-list-ticked-value-no-document-has | unclear | Round 1: option 2 held a semicolon, so the card split it in three. Round 2: slice:questions.md "list only values in use, so the ticked value can only be taken off by Clear filters or All N" now uses a comma; `options:` has 2 entries, as step 5 has. | no | fixed |
| rv1.03 | q.repository-list-ticked-value-no-document-has | unclear | slice:questions.md (round 1) "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. Not blocking: no door is hidden, and the PM still decides. Round 2: slice:questions.md "asked_by: person: the PM team, by the project rule" is unchanged. | no | open |
| rv2.01 | q.repository-list-ticked-value-no-document-has | unclear | slice:questions.md "Then the menu shows or hides Gone Ltd as the PM picks." Step 10 cannot fail until the PM answers; once answered it must name which (shows Gone Ltd with 0, or not at all, and Clear filters takes it off). Not blocking while the question is open. | no | open |

## Pre-mortems
- It is 3 months later and q.repository-list-ticked-value-no-document-has failed. The likely reason: the PM picked option 1 (keep the 0 value), but the decided rule legal-repository-document.r.a-chip-offers-only-values-in-use was never changed through write-prd, so a later scan flags the 0 value as off-book again. Guarded: partly; the card says the pick goes against the request's words, so whoever saves the answer must change the rule too.

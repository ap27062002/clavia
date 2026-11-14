---
slice: slice.repository-list-empty-clear-filters
kind: decision-review
round: 1
reviewer: decision-reviewer-repo-list-3
judged: 81ed3806193566ae93a4dbf0b1b092eeb849a27c2c87a339b4bdad3d9d3fccd6
status: done
---

# Decision review, round 1: slice.repository-list-empty-clear-filters

The last review passed (no blocking finding open), so blind_doors.py moved it to agreed/decisions-review.2026-11-14.2; questions.md changed since (step 9 wording), so this is a fresh round 1.

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 3 |
| two-way doors re-tested | 0 |
| pre-mortems written | 3 |

Outcomes: q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty, q.repository-list-in-process-beside-empty-state (open PM questions, `door: one-way` through `asked_by`). No decision page in prd/decisions/ names the slice; blind_doors.py wrote 0 blind copies.

Read: questions.md, cases.md, hard-parts.md, pm:request-2026-11-12-repository.md (sections 6.11, 7.6 and 9 in full, lines 260 to 300), pm:answers.md (grep for In process, empty, Nothing matches), the Intake screens book prd/screens/part-4-requests.md (screen.intake-list.k rows: none names an empty-state wording or a filter-plus-search case), and the code each step 4 cites: fe:clavia/repository/repositoryView.ts "return 'none-yet'" (line 74, after "if (s.query.trim()) return 'no-match-search'" then "if (s.filtersOn) return 'no-match-filters'"), fe:clavia/repository/RepositoryListScreen.tsx "actions={filtersOn ? [{ label: 'Clear filters', onClick: clearFilters }] : undefined}" and "inProcess.length > 0) && body !== 'forbidden'", each found again.

Silent claims (pass 2), each holds: section 9 gives only "No documents match these filters" and "Nothing matches"; "No documents yet" is in neither the request nor pm:answers.md; section 9 makes the Intake PRD the reference for shared behaviour, and the Intake book names no empty wording for a filter plus a search; pm:answers.md "Only the uploader sees them, always at the top" places In process rows but says nothing of the sentence under them.

Step 4 (code) holds on all three: listBody tests the search before the filters, so a filter plus a search shows the search state, and the table shows while In process rows exist whatever the body is.

Hidden one-way door? None. My own 7 tests on each question, before reading the maker's: all `no`. Each option changes words or a button under an empty table.

Options and part way (pass 5): q.repository-list-empty-repository-words leaves out "the same words as Intake's empty list", which the request's section 9 would make natural; it is covered by option 3 ("another sentence the PM gives"), so no finding. No one is part way through a list read.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies). My own tests on the three questions are all `no`, the same as the maker's.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-empty-repository-words; q.repository-list-filters-and-search-both-empty; q.repository-list-in-process-beside-empty-state | unclear | slice:questions.md "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. The outcome is right to go to the PM (the project rule makes every rule a PM answer), but the field is used for something it does not mean. Not blocking: no door is hidden, and the PM still decides. | no | open |
| rv1.02 | q.repository-list-empty-repository-words; q.repository-list-filters-and-search-both-empty; q.repository-list-in-process-beside-empty-state | unclear | slice:questions.md "Then the list shows the words the PM picks" · slice:questions.md "Then the state the PM picks shows" · slice:questions.md "the empty-state sentence shows or not as the PM picks". Step 10 cannot fail until an answer exists; once answered each proof must name the words or button. Not blocking while the questions are open. (Round 1 of the earlier review also flagged step 9's reason; it now reads "it is what the code already does", which fits.) | no | open |

## Pre-mortems
- It is 3 months later and q.repository-list-empty-repository-words failed. The likely reason: nobody answered, default `wait` kept "No documents yet." on screen with no book row, and a later scan flags the code as off-book. Guarded: yes, the row is `unknown` with this question, so the gap stays written down.
- It is 3 months later and q.repository-list-filters-and-search-both-empty failed. The likely reason: a person with a filter and a search sees "Nothing matches", clears the search, and still sees nothing because the filter alone empties the list. Guarded: partly; option 3 names both, and Clear filters shows beside the search state today.
- It is 3 months later and q.repository-list-in-process-beside-empty-state failed. The likely reason: a person who uploaded one file reads "No documents yet." under their own In process row and thinks the upload was lost. Guarded: yes, option 2 is offered and the proof names the case.

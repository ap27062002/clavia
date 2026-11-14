---
slice: slice.legal-repository-list-end-date-range
kind: decision-review
round: 1
reviewer: decision-reviewer-repo-list-3
judged: 401f63f3a2b3ae7505607552f03715192545346309da17fc1a84f50267241dc6
status: done
---

# Decision review, round 1: slice.legal-repository-list-end-date-range

The last review passed (no blocking finding open), so blind_doors.py moved it to agreed/decisions-review.2026-11-14.2; questions.md changed since (small wording), so this is a fresh round 1.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 1 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

Outcome: q.repository-list-range-taken-off-alone (open PM question, `door: one-way` through `asked_by`). No decision page in prd/decisions/ names the slice; blind_doors.py wrote 0 blind copies.

Read: questions.md, cases.md, hard-parts.md, pm:request-2026-11-12-repository.md sections 6.2, 6.6, 6.7 and 6.9 (lines 160 to 212), pm:answers.md (grep for range, End date: nothing on this case), book:screens/part-6-vault.md screen.repository-list.filter-end-date-custom, and fe:clavia/repository/RepositoryListScreen.tsx lines 935 to 960. The step 4 quote "onClick={() => onChange({ ...value, from: '', to: '' })}" is on line 953 and keeps the windows (`...value`). Holds.

Silent claim (pass 2): holds. 6.7 says Apply "adds the range as a filter (replacing an earlier range)", Back "returns to the option list and drops the picks", and "reopening it starts from that range"; nothing takes an applied range off alone. Nearby words matter for the card, see rv1.02.

Hidden one-way door? None. My own 7 tests, before reading the maker's: all `no`; an × or no × changes one menu control only.

Options and part way (pass 5): an option "click the ticked range row to untick it" fits 6.2's "Unticking removes it.", but 6.7 says the row reopens the calendar from the range, and the code does that (line 947 "onClick={() => setView('calendar')}"), so it goes against the request; no finding. No one is part way through a list read.

## Blind door tests
None: no two-way decision in this slice (blind_doors.py wrote 0 copies). My own tests on the one open question are all `no`, the same as the maker's.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.repository-list-range-taken-off-alone | unclear | slice:questions.md "asked_by: person: the PM team, by the project rule" · CLAUDE.md "A rule becomes decided only when a PM answer confirms it". `asked_by: person:` is meant for a named person who asked to decide a choice; here no person asked, and the line cites a standing project rule instead. Every door test is `no` and cases.md writes the same rows `door: two-way`, so `door: one-way` rests only on this line. The outcome is right to go to the PM (the project rule makes every rule a PM answer), but the field is used for something it does not mean. Not blocking: no door is hidden, and the PM still decides. | no | open |
| rv1.02 | q.repository-list-range-taken-off-alone | unclear | pm:request-2026-11-12-repository.md "The current choice has a **×** (\"Remove grouping\") that turns grouping off." · pm:request-2026-11-12-repository.md "**Back** returns to the option list and drops the picks." The card says the request is silent and step 9 rests only on "what the code already does". The Group × is the request's own way to take one choice off, and backs option 1; option 3 changes what 6.7 says Back does, and since "reopening it starts from that range", Back would have days picked, so option 3 needs a third click first. The card would help the PM by saying both. Not blocking: the request does not decide the case. | no | open |
| rv1.03 | q.repository-list-range-taken-off-alone | unclear | slice:questions.md "When Ana takes the range off the way the PM picks, Then only the window stays ticked." Step 10 cannot fail until the PM answers; once answered it must name the control (the ×, Clear filters, or Back). Not blocking while the question is open. | no | open |

## Pre-mortems
- It is 3 months later and q.repository-list-range-taken-off-alone failed. The likely reason: the PM picked the ×, but its control row was never added to screen.repository-list.filter-end-date-custom through write-prd, so a later scan flags the × as off-book again. Guarded: partly; the row and question hold it, and the answer must add the control row.

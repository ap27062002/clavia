---
id: tasks-review.repository-list-list-end
kind: tasks-review
slice: slice.repository-list-list-end
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 6
range: 3 to 6
judged: f9a146039cd7e486783bd6630cd8bce11276ff7a64dee746c3e42d408b237e84
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.repository-list-list-end

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 1 | 1 rule in chg.md, no k row | yes |
| c.nobuild | rows that need no build | 1 | 1 | yes |
| c.items | build items | 0 | 0 | yes |
| c.proofs | proofs | 3 | 3, each screen, run (two agents each) | yes |
| c.range | range | 3 to 6 | proofs 3 to 6 | yes |
| c.count | tasks | 6 | 6, at the top of 3 to 6: a screen and a run task per proof | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.the-list-loads-as-the-intake-list-does | task:test-scrolls-in-batches-screen | yes: the list uses the shared ScrollMore foot with hasMore, loadingMore, failed and retry, and keeps rows on screen faded while a new read is out | fe:clavia/repository/RepositoryListScreen.tsx "<ScrollMore hasMore={list.hasMore} loadingMore={list.loadingMore}"; "const stale = list.loading && !!held.current.answer" |
| s.2 | same row | task:test-scrolls-in-batches-run | yes: the order by createdOn then row id and the 25-row reads are the proof's run part, which needs a run-time query | proof.repository-list-scrolls-in-batches-of-25 expected "run: the browser's reads of documents each ask for 25 rows" |
| s.3 | same row | task:test-failed-read-and-re-sort-screen, task:test-failed-read-and-re-sort-run | yes: the screen part (More could not be loaded, Retry, no blank table) needs a browser; the run part (name order then row id) needs a query. Not a twin: each checks a different part | proof.repository-a-failed-read-and-a-re-sort oracle "screen, run" |

Notes from the pass (not faults):
- 6 tasks for 1 row is at the top of the range, but each proof's screen part checks things the API does not return (Loading…, Loading more…, Retry, the address), so rule 3's one-task option does not apply. Not padding.
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.

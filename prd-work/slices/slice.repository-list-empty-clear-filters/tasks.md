---
id: tasks.repository-list-empty-clear-filters
kind: tasks
slice: slice.repository-list-empty-clear-filters
change: chg.2026-11-14.repository-list-empty-clear-filters
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.repository-list-empty-clear-filters

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 4 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 0 | section 4 |
| rows to build | 4 | rows to cover minus section 4 |
| proofs | 1 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 5 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 5 | size-first.json |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Legal Brain app | page | the list's empty states follow the PM's answers to three screen-word questions: the words for a Repository with no document, which state shows when filters and a search both leave nothing, and whether In process rows show beside an empty-state sentence | fe:clavia/repository/repositoryView.ts "return 'none-yet'" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     screen.repository-list.k.empty-repository  (cases.md)
     screen.repository-list.k.filters-and-search-both-empty  (cases.md)
     screen.repository-list.k.in-process-beside-empty-state  (cases.md)
     legal-repository-document.r.nothing-matches-says-why  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-nothing-matches-says-why  proves: legal-repository-document.r.nothing-matches-says-why
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:empty-state-choice-follows-the-answers | in app/src/clavia/repository/repositoryView.ts (listBody), the empty state chosen follows the PM's answers to q.repository-list-empty-repository-words and q.repository-list-filters-and-search-both-empty: with the recommended answers it stays as built (no document at all shows the none-yet state; filters and a search both empty show the search state); with other answers listBody picks the state the answer names, and repositoryView.test.ts follows; the two nothing-matches states for filters alone and a search alone stay as they are; callers: listBody in app/src: RepositoryListScreen.tsx and repositoryView.test.ts only | frontend | code-app: Legal Brain app | screen.repository-list.k.empty-repository, screen.repository-list.k.filters-and-search-both-empty, legal-repository-document.r.nothing-matches-says-why | proof.repository-nothing-matches-says-why | none | page | ua:code-app-agent | none: picks a state from the answer already read, reads no data | q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty |
| task:empty-state-words-and-in-process-follow-the-answers | in app/src/clavia/repository/RepositoryListScreen.tsx (the body switch and showTable), the empty-state words and buttons and the In process rows beside them follow the PM's answers to q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty and q.repository-list-in-process-beside-empty-state: with the recommended answers they stay as built ("No documents yet." with no button; Clear filters beside the search state only while a filter is on; In process rows and the sentence both show); with other answers the words, the button or the table follow the answer; callers: EmptyState in app/src is shared and not changed; showTable and the body switch are local to RepositoryListScreen.tsx | frontend | code-app: Legal Brain app | screen.repository-list.k.in-process-beside-empty-state, legal-repository-document.r.nothing-matches-says-why | proof.repository-nothing-matches-says-why | task:empty-state-choice-follows-the-answers | page | ua:code-app-agent | none: draws from the answer already read, reads no data | q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty, q.repository-list-in-process-beside-empty-state |
| task:test-nothing-matches-says-why | a screen test proves with filters that leave nothing the table area reads No documents match these filters with its hint and a Clear filters button that brings every document back, and a search that finds nothing reads Nothing matches with the text and the hint Try another word, or clear the search., with no Clear filters while no filter is ticked; an empty table never shows with no words | test | test: Ana ticks two filters that leave nothing on /repository, presses Clear filters, then searches for a word nothing holds | legal-repository-document.r.nothing-matches-says-why, screen.repository-list.k.empty-repository, screen.repository-list.k.filters-and-search-both-empty, screen.repository-list.k.in-process-beside-empty-state | proof.repository-nothing-matches-says-why | task:empty-state-choice-follows-the-answers, task:empty-state-words-and-in-process-follow-the-answers | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty, q.repository-list-in-process-beside-empty-state |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
None: every row of this slice waits on a PM answer or shares the only proof with them, so all four are build rows (section 3).

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- All three tasks wait on three open PM questions, all two-way and screen words only, default wait: q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty, q.repository-list-in-process-beside-empty-state. Each recommended answer is what the code shows now, so with those answers the two build tasks change no code and only the test runs.
- The rule legal-repository-document.r.nothing-matches-says-why works today for filters alone and a search alone, but it is named in the build tasks because its only proof is the one every task must name, and the answers may add to the states it covers.
- The proof does not set up an empty Repository, a both-empty case or an In process row, so the three k rows ride on the test as re-checks of the states the answers fix; write-proofs may add rows for them after the answers.

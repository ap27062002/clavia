---
id: tasks.rail-sign-out-and-phase-menu
kind: tasks
slice: slice.rail-sign-out-and-phase-menu
change: chg.2026-11-11.lb-573-slice
planned_by: lb-573-dev
status: draft
---

# Tasks: slice.rail-sign-out-and-phase-menu

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-threads | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 6 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 0 | section 4 |
| rows to build | 6 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 2 to 6 | weigh.py, the size sum in SKILL.md |
| first range | 2 to 6 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app | page | the rail, its menu and Sign out | fe:clavia/railNav.ts "export const HIDDEN_THIS_PHASE" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     screen.rail.sign-out.k.session-already-over  (cases.md)
     screen.rail.sign-out.k.call-fails  (cases.md)
     screen.rail.sign-out.k.pressed-twice  (cases.md)
     screen.rail.sign-out.k.unsaved-work  (cases.md)
     screen.rail.sign-out.k.browser-data  (cases.md)
     screen.rail.k.hidden-section-links  (cases.md)
     PROOFS. Each one goes in exactly one test task.
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:the-rail-lists-this-phases-sections | The rail lists three sections and the routes stay; searched: NAV in app/src/clavia | frontend | code-app: app | screen.rail.k.hidden-section-links | none | none | page | ua:code-app-agent | none: a fixed list | none |
| task:sign-out-handles-each-answer | Sign out sends waiting deletes, ends the session, and handles a 401, a failure and a second press; searched: logout in app/src | frontend | code-app: app | screen.rail.sign-out.k.session-already-over, screen.rail.sign-out.k.call-fails, screen.rail.sign-out.k.pressed-twice | none | none | page | ua:code-app-agent | none: one call | none |
| task:unsaved-work-and-browser-data-wait-for-the-pm | What the PM chooses for unsaved work and browser data | frontend | code-app: app | screen.rail.sign-out.k.unsaved-work, screen.rail.sign-out.k.browser-data | none | task:sign-out-handles-each-answer | page | ua:code-app-agent | none: no list | q.rail-sign-out-landing-and-unsaved-work, q.rail-sign-out-browser-data |

## 4. Rows that need no build
None: every row needed a build.

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
Unsaved work and browser data wait on the two questions. rv2.08 (a second press during the wait for deletes, and a hung delete) was fixed in the code after round 2 and no reviewer has re-read that fix. No proof row exists for these screen rows: write-proofs did not run, and vitest plus the tester's steps are the check until it does.

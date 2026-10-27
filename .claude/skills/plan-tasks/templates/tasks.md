---
id: tasks.<slice slug>
kind: tasks
slice: slice.<thing>-<slug>
change: chg.<yyyy-mm-dd>.<slug>
planned_by: <agent name>
status: draft
---
<!-- TEMPLATE for <work>/slices/<slice-id>/tasks.md. start.py writes it; the task planner fills it.
     Fill it in this order: section 1 feature, section 4, section 2, then run weigh.py. Only then section 3.
     Section 1: weigh.py writes every value except feature. Do not type numbers by hand.
     Section 2: one row per object, automation, page or data move that must change.
       entity: <kind>: <name>. kind: object, automation, code-app, app, page, record.
       layer: object, automation, page, data move.
     Section 3: the first 7 columns are the line's shape (LINE.md, S5); hand-to-nebula reads them.
       id: task:<plain-words>. task: what must be true when it is done, in one sentence.
       side: backend (object, automation, data move), frontend (page), test (test). Never both.
       entity: <kind>: <name>. A build or data move task uses an entity from section 2. A test uses test: <scenario>.
       rows, proofs, needs: ids split by ", ", or "none". Every task names at least one proof, and that proof
       locks one of its rows. needs: task ids only.
       layer: object, automation, page, data move, test.
       agent, by entity kind: object and record nebula:fde-agent; automation nebula:automation-agent;
       code-app nebula:code-app-agent (the code under <frontend>/src); app and page nebula:app-agent;
       test: split the proof's oracle cell on commas. Only screen: nebula:test-author-agent.
         A stored, api or run part, or a setup needing the engine, a timer or a worker: nebula:automation-agent (a test run).
         Both: two test tasks, one per agent; or one automation-agent task when the screen only reads what the API returns.
       scale: paging, tree read, a limit number and what replaces it, or "none: <reason>".
       waits on: q. ids of a person's answer the task waits for, or "none".
     Section 4: rows the code already does as cases.md answers. source: alias:path:line "quote", or "see <book row id>".
       test task: the test task that re-checks the row.
     Section 5: start.py lists every read limit; the planner fills "handled by": a task id whose scale names
       the number, or "left out: <reason>".
     A section with no rows has one line "None: <reason>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Tasks: slice.<thing>-<slug>

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.<name> | features.md row whose part holds the touched action |
| depth | <weigh.py> | features.md |
| rows to cover | <start.py> | cases.md, chg.md, decisions |
| rows that need no build | <weigh.py> | section 4 |
| rows to build | <weigh.py> | rows to cover minus section 4 |
| proofs | <start.py> | proofs.md |
| build items | <weigh.py> | section 2 |
| layers | <weigh.py> | section 2 |
| data moves | <weigh.py> | section 2 |
| rows per task at most | <weigh.py> | small 8, medium 5, full 3 |
| range | <weigh.py> | the size sum in SKILL.md |
| first range | <weigh.py> | size-first.json |

## 2. Build items
<!-- EXAMPLE ROW below. -->
| entity | layer | why it is touched | source |
|---|---|---|---|
| automation: Project CRUD | automation | the archive must cancel waiting reminders | app:server/projects.py:40 "def archive_project(" |

## 3. Tasks
<!-- EXAMPLE ROWS below. -->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:archive-cancels-reminders | archive cancels every waiting reminder of the project's tasks | backend | automation: Project CRUD | project.archive~task.s.reminder-due, project.archive.r.stop-reminders | proof.archive-stops-reminder | none | automation | nebula:automation-agent | paging: read the project's tasks 200 at a time until a page is short | none |
| task:test-archive-stops-reminder | a screen test proves an archived project's task sends no reminder | test | test: archive a project with waiting reminders | project.archive.r.stop-reminders | proof.archive-stops-reminder | task:archive-cancels-reminders | test | nebula:test-author-agent | none: one project, one task | none |

## 4. Rows that need no build
<!-- EXAMPLE ROW below. -->
| row | why no build | source | test task |
|---|---|---|---|
| project.archive~task.l.project | the code already keeps the project id on each task | see project.archive~task.l.project | task:recheck-archive-keeps |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.

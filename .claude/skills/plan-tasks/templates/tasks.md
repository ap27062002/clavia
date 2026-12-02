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
     Layers, kinds and agents: start.py writes them as a note above section 2, made from SIDE, KINDS and
       AGENT_OF_KIND in scripts/common.py. Take each layer, side, kind and agent from that note.
     Section 2: one row per item that must change, or per data move.
       entity: <kind>: <name>, with a kind from the note. layer: the note's layer that holds that kind.
       source: alias:path "quote", copied from the file. P06 opens the file and looks for the quote.
       inventory id: the item's id, copied from <work>/inventory.json, never typed from memory: a thing id for
       object or record, an automation id, a screen or control id for page or app, a source alias for code-app.
       A kind inventory.json does not list (an AI agent): the id its saved file <id>_<version>.json is named by,
       and its source quotes that file.
       An item that does not exist yet: "new, searched: <pattern> in <folders>".
     Section 3: the first 7 columns are the line's shape (LINE.md, S5); hand-to-nebula reads them.
       id: task:<plain-words>. task: what must be true when it is done, in one sentence.
       side: the side of the task's layer, from the note. Never two.
       entity: <kind>: <name>. A build or data move task uses an entity from section 2. A test uses test: <scenario>.
       rows, proofs, needs: ids split by ", ", or "none". Every task names at least one proof: a row of
       <book>/data/proofs.json whose proves cell names one of the task's rows. needs: task ids only.
       layer and agent: from the note, by the entity's kind.
       test: split the proof's oracle cell on commas. Only screen: ua:test-author-agent.
         A stored, api or run part, or a setup needing the engine, a timer or a worker: ua:automation-agent (a test run).
         Both: two test tasks, one per agent; or one automation-agent task when the screen only reads what the API returns.
       scale: paging, tree read, a limit number and what replaces it, or "none: <reason>".
       waits on: q. ids of a person's answer the task waits for, or "none".
       A task that makes a new helper, function, hook or component says in its task cell
       "searched: <pattern> in <folders>": the search you ran for one that already does the job.
       A task on an object names each automation that writes the object and has no task of its own:
       "writers: <automation id> no change, <why>". A code app task says "callers: <pattern> in <folders>: <callers>",
       the search you ran for every caller of the code it changes (P22).
     Section 4: rows the code already does as cases.md answers. source: alias:path "quote", or "see <book row id>".
       input that makes it run: the record, route or test that makes that code run. Code read alone is not proof.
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
| proofs | <start.py> | <book>/data/proofs.json |
| build items | <weigh.py> | section 2 |
| layers | <weigh.py> | section 2 |
| data moves | <weigh.py> | section 2 |
| rows per task at most | <weigh.py> | small 8, medium 5, full 3 |
| range | <weigh.py> | the size sum in SKILL.md |
| first range | <weigh.py> | size-first.json |

## 2. Build items
<!-- EXAMPLE ROW below. -->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Project CRUD | automation | the archive must cancel waiting reminders | app:server/projects.py "def archive_project(" | project-crud |

## 3. Tasks
<!-- EXAMPLE ROWS below. -->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:archive-cancels-reminders | archive cancels every waiting reminder of the project's tasks | backend | automation: Project CRUD | project.archive~task.s.reminder-due, project.archive.r.stop-reminders | proof.archive-stops-reminder | none | automation | ua:automation-agent | paging: read the project's tasks 200 at a time until a page is short | none |
| task:test-archive-stops-reminder | a screen test proves an archived project's task sends no reminder | test | test: archive a project with waiting reminders | project.archive.r.stop-reminders | proof.archive-stops-reminder | task:archive-cancels-reminders | test | ua:test-author-agent | none: one project, one task | none |

## 4. Rows that need no build
<!-- EXAMPLE ROW below. -->
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| project.archive~task.l.project | the code already keeps the project id on each task | see project.archive~task.l.project | archive project P1, which has 3 open tasks | task:recheck-archive-keeps |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.

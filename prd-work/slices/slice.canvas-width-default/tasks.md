---
id: tasks.canvas-width-default
kind: tasks
slice: slice.canvas-width-default
change: chg.2026-11-10.canvas-width-default
planned_by: planner-lb525
status: draft
---

# Tasks: slice.canvas-width-default

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-canvas | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 2 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 1 to 1 | weigh.py, the size sum in SKILL.md |
| first range | 1 to 1 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: canvas column | page | the layout's own canvas width, `--artifact-w` | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     canvas.set-width~canvas.history.none  (cases.md)
     canvas.f.width  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:canvas-default-width | the canvas opens at 70% of the main area with no width dragged, never leaving the conversation under 360 pixels; a dragged width still wins; searched: artifact-w in app/src | frontend | code-app: canvas column | canvas.f.width | proof.canvas-opens-at-the-default-width | none | page | ua:code-app-agent | none: a layout value, reads no data | none |
| task:test-canvas-default-width | a screen test opens a playbook beside its chat with no width dragged and reads the canvas at 70% of the main area, then on a narrow window reads the conversation at 360 pixels less the split, and finds no history row written | test | test: canvas default width | canvas.f.width, canvas.set-width~canvas.history.none | proof.canvas-opens-at-the-default-width | task:canvas-default-width | test | ua:test-author-agent | none: one canvas | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| canvas.set-width~canvas.history.none | the width writes no history row before or after the change | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" | opening a canvas with no width dragged | task:test-canvas-default-width |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 50 | fe:clavia/clavia.css:870 | unknown | left out: a CSS position, reads no data |
| 100 | fe:clavia/clavia.css:955 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:1798 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:1838 | unknown | left out: a CSS position, reads no data |
| 100 | fe:clavia/clavia.css:1920 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:2108 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:2625 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:3913 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:5011 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:5312 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:6321 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:6371 | unknown | left out: a CSS position, reads no data |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.

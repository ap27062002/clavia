---
id: tasks.lb-1779-new-upload-line-no-word-files
kind: tasks
slice: slice.lb-1779-new-upload-line-no-word-files
change: chg.2026-12-02.lb-1779-new-upload-line-no-word-files
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1779-new-upload-line-no-word-files

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-list | features.md row whose part holds the touched control (the New Template menu of the Templates list) |
| depth | full | features.md |
| rows to cover | 1 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 0 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 1 to 1 | weigh.py, the size sum in SKILL.md |
| first range | 1 to 1 | size-first.json |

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
| code-app: clavia | page | the New Template menu's second row line must read the book's words instead of the prototype's | fe:clavia/templates/list/NewTemplateMenu.tsx "desc: 'Upload one or more of your existing templates.'" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     k.menu-line-reads-as-the-book-row  (cases.md other)
     PROOFS. prd/proofs.md holds no agreed row that proves screen.templates-list.new-upload or
     feat.template-upload.scope.dialog, so this slice names the QA case that checks the line.
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:menu-line-drops-as-word-files | `NewTemplateMenu.tsx`: the second row's `desc` reads `Upload one or more of your existing templates.` — the name `Upload templates`, the place, the icon, the action and the other two rows are unchanged. The QA case qa.ui.template-upload.list-new-template-upload-item-words is what checks this line; callers: search for "existing templates" in app/src finds only this file, and the row's name is read by name in templates/chat/templateChat.ts ("(New template\|Upload templates\|Extract templates)"), which is left alone | frontend | code-app: clavia | k.menu-line-reads-as-the-book-row | none | none | page | ua:code-app-agent | none: three fixed rows, no read | none |

## 4. Rows that need no build
None: the only row of this slice is the line itself, and the build changes it.

## 5. Read limits
None: limits.md lists no read limit in the one file this slice cites (a menu that draws three fixed rows).

## 6. Notes for the person
- Nothing waits on a person: the line's words are already decided by the book row
  screen.templates-list.new-upload (source pm:request-2026-11-26-templates.md "Upload one or more of your
  existing templates."), and the change stores nothing, sends nothing and changes no right.
- size_slice.py chose the full path only because the copied book row names "Legal roles only" in its
  who-sees-it cell, which this change does not touch; the build itself is one string in app/src.
- prd/proofs.md holds no agreed row that proves this control's line, so this plan names the QA case
  qa.ui.template-upload.list-new-template-upload-item-words; the proof row for screen.templates-list.new-upload
  is the proofs step's work, and until it exists plan-tasks' P05 blocks with "names no proof" (the same
  block LB-1251's own hand-written plan records).

---
id: tasks.lb-1776-add-menu-sharepoint-row
kind: tasks
slice: slice.lb-1776-add-menu-sharepoint-row
change: chg.2026-12-02.lb-1776-add-menu-sharepoint-row
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1776-add-menu-sharepoint-row

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds the touched action |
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
| first range | 4 to 8 | size-first.json |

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
| code-app: Clavia app | page | the three template Add menus and the SharePoint picker are all in the one React app: the Create New Template page, the shared Upload/Extract dialog, and a hook that reads the company's connection and opens Microsoft's picker | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "const items = sourceMenu({ upload: { label: 'Upload files'" | fe |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:sharepoint-row-in-the-three-menus | in app/src/clavia/templates/chat/CreateNewTemplatePage.tsx, app/src/clavia/templates/chat/FileDialog.tsx and a new app/src/clavia/templates/chat/useSharePointSource.tsx, each of the three Add menus draws the SharePoint row after the Repository, with the SharePoint mark, and the row opens Microsoft's picker on the company's one connection with no step for the person; searched: sourceMenu in app/src: already drawn by app/src/clavia/templates/chat/marks.tsx, and no caller passed it; callers: sourceMenu in app/src: CreateNewTemplatePage.tsx, FileDialog.tsx | frontend | code-app: Clavia app | c.menus, c.picker, legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | proof.describe-the-plus-menu-offers-only-connected-sources | none | page | ua:code-app-agent | none: one connection read per open menu | none |
| task:sharepoint-row-only-when-connected | the row is drawn only while the company's SharePoint connection is there and only while an Add menu is open: nothing is read with every menu closed, and a company with no connection is offered no row; searched: useSharePoint in app/src: app/src/clavia/chat/useSharePoint.ts reads the connection and answers row 'add' only when connected; callers: useSharePoint in app/src: RepositoryListScreen.tsx, Composer.tsx (both keep their own rows) | frontend | code-app: Clavia app | c.not-connected, c.empty, legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | proof.describe-the-plus-menu-offers-only-connected-sources | none | page | ua:code-app-agent | none: one connection read per open menu | none |
| task:test-sharepoint-row-in-the-three-menus | a screen test proves the three Add menus list Upload files or From Computer, then Repository, then SharePoint, that the row opens the company's picker with no connect step, and that no row is drawn while the company has no connection | test | test: the three template Add menus with and without the company's SharePoint connection | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | proof.describe-the-plus-menu-offers-only-connected-sources | task:sharepoint-row-in-the-three-menus, task:sharepoint-row-only-when-connected | test | ua:test-author-agent | none: three menus, one connection read each | none |

## 4. Rows that need no build
None: every row of this slice needs the code above.

## 5. Read limits
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
None: no one-way door, no data move, and every read this slice adds is one connection status per open menu.
range changed: the cases were re-cut from seven rows to four (c.menus, c.picker, c.not-connected, c.empty), so weigh.py's first range fell from 4 to 8 to 3 to 5.

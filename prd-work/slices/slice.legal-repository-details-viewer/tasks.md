---
id: tasks.legal-repository-details-viewer
kind: tasks
slice: slice.legal-repository-details-viewer
change: chg.2026-11-14.legal-repository-details-viewer
planned_by: reviewer-self
status: draft
---

# Tasks: slice.legal-repository-details-viewer

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 1 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 1 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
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
None: the one row to cover needs no build (section 4) — `FileViewer` is already mounted on this branch.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-viewer-shows-signed-file-as-is  proves: legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-viewer-shows-signed-file-as-is | a screen test proves opening the document shows the stored scan's own page 7 wording unredacted, page 14's scanned signature as the image it is, and nothing in the pane can be typed into | test | test: open a multi-page scanned document on screen.repository-details.document and scroll it | legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is | proof.repository-details-viewer-shows-signed-file-as-is | none | test | ua:test-author-agent | none: one document, one open | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is | `RepositoryDocumentPage.tsx` already mounts the prebuilt, mandatory-reuse `FileViewer` on the Get answer's `fileUrl`, with `name` and `mimeType` from `fileFormat` — the gap row this slice closed (no viewer mounted) is already fixed on this branch; nothing left to build | fe:clavia/repository/RepositoryDocumentPage.tsx "mimeType={mimeFromFormat[d.fileFormat] ?? undefined}" | opening a document that has a stored file (`d.fileUrl` set) on screen.repository-details.document | task:test-viewer-shows-signed-file-as-is |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.

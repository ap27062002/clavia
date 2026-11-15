---
id: tasks.legal-repository-document-download-group
kind: tasks
slice: slice.legal-repository-document-download-group
change: chg.2026-11-14.repository-download-group
planned_by: sonnet-planner
status: draft
skill_version: git:3c1df3f5 files:a85c1012
---

# Tasks: slice.legal-repository-document-download-group

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-download-and-delete | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 3 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 5 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 5 to 5 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 3 | size-first.json |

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
None: no build item. The "group" op's own code already takes the caller's filters, search, groupBy, group and today and builds the .zip only from what its own List call returns for them, already drops a document held for delete, already names files in the zip apart, and already returns "Nothing to download yet." when none are left; the open pull request for this feature's UI wires the group menu's Download ZIP to call it with the screen's own current state. This slice changes neither automation nor the frontend, so it names no build item.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.download-group.k.scope  (chg.md changed)
     legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered  (chg.md changed)
     legal-repository-document.download-group.t.downloading-n  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-download-zip-holds-filtered-group-only  proves: legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered
     proof.repository-download-zip-names-duplicate-files-apart  proves: legal-repository-document.download-group.r.files-in-the-zip-are-named-apart
     proof.repository-download-zip-with-nothing-left-says-nothing-to-download  proves: legal-repository-document.download-group.r.nothing-ready-says-so
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-download-group-filtered-scope | a screen test proves that picking Download ZIP on a group's menu, with the list filtered, searched and grouped, saves a .zip holding only that group's added documents matching the list's current filters and search, leaving out every In process row, and shows "Downloading N documents from <group> as one .zip file" with N the documents in it | test | test: pick Download ZIP on a group's ⋯ menu while the list has a filter and a search on | legal-repository-document.download-group.k.scope, legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, legal-repository-document.download-group.t.downloading-n | proof.repository-download-zip-holds-filtered-group-only | none | test | ua:test-author-agent | none: one group, already loaded, no paging | none |
| task:test-download-group-duplicate-names | a screen test proves that a group's .zip names two same-named documents apart, each file keeping its own counterparty's bytes, neither one overwriting the other | test | test: pick Download ZIP on a group whose documents share one file name | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | proof.repository-download-zip-names-duplicate-files-apart | none | test | ua:test-author-agent | none: one group, two documents, already loaded | none |
| task:test-download-group-nothing-left | a screen test proves that picking Download ZIP on a group whose only document is already gone, on a list that has not reloaded, saves no file and shows "Nothing to download yet." | test | test: pick Download ZIP on a group whose list has not reloaded since its only document was removed elsewhere | legal-repository-document.download-group.r.nothing-ready-says-so | proof.repository-download-zip-with-nothing-left-says-nothing-to-download | none | test | ua:test-author-agent | none: one group, one document, already loaded | none |
| task:test-download-group-zip-name-sanitization | a screen test proves a group's .zip strips every trailing dot or space from a file's base name (repeating until none remain, falling back to "Document" if that leaves it empty), then caps the base name at 150 characters and strips any trailing dot or space the cut itself leaves (again falling back to "Document" if that leaves it empty) | test | test: pick Download ZIP on a group with a document named past 150 characters, one named all dots and spaces, and one with an ordinary trailing dot or space | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | proof.repository-download-zip-strips-trailing-dots-and-spaces-and-caps-at-150-chars | none | test | ua:test-author-agent | none: one group, three documents, already loaded, no paging | none |
| task:test-download-group-multi-counterparty-filing | a screen test proves a document with several Counterparty names, grouped by Counterparty, is filed byte for byte into every one of those names' group .zips, unchanged by how many names it holds | test | test: pick Download ZIP on each of 2 Counterparty groups that share one multi-name document | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | proof.repository-download-zip-files-a-multi-counterparty-document-under-each-name | none | test | ua:test-author-agent | none: two groups, one shared document, already loaded | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.download-group.k.scope | the "group" op already takes the caller's filters, search, groupBy, group and today, and builds the .zip only from what its own List call returns for them; the open pull request for this feature's UI wires the group menu's Download ZIP to send the screen's own current state; this slice changes neither automation | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "op group, one .zip of a group's documents as the list filters and searches them now" | a Legal user picks Download ZIP on a group's ⋯ menu while the list is filtered, searched and grouped on screen | task:test-download-group-filtered-scope |
| legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | same as above: the .zip the automation returns can only ever hold the rows its own List call matched, so a filter or a search on screen already keeps every other row out, and an In process row is never among those rows | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "op group, one .zip of a group's documents as the list filters and searches them now" | a Legal user picks Download ZIP on a group's ⋯ menu while the list is filtered, searched and grouped on screen | task:test-download-group-filtered-scope |
| legal-repository-document.download-group.t.downloading-n | the automation already builds and returns the "Downloading N documents from <group> as one .zip file" text itself, counted from the same files it zips | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "Downloading ' + n + (n == 1" | a Legal user picks Download ZIP on a group's ⋯ menu | task:test-download-group-filtered-scope |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:685 | legal_repository_document | left out: this is the already-built List automation's own document read (hp.full-table-read-per-zip); this slice changes neither the List nor the Download automation; out of slice: slice.legal-repository-document-list-workflow-full-table-read |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:856 | legal_counterparty_name | left out: not reached by the download-group op; a different object read inside the same already-built List automation file, unrelated to a group's .zip |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:911 | legal_request | left out: not reached by the download-group op; a different object read inside the same already-built List automation file, unrelated to a group's .zip |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:1119 | legal_repository_import | left out: not reached by the download-group op; a different object read inside the same already-built List automation file, unrelated to a group's .zip |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json:838 | legal_repository_document | left out: this is the already-built Download automation's own unpaged group read (hp.group-over-5000-truncated), the same no-row-limit promise the slice's own edge sibling owns; out of slice: slice.legal-repository-document-download-group-edge |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.

---
id: tasks.legal-repository-field-highlight
kind: tasks
slice: slice.legal-repository-field-highlight
change: chg.2026-11-14.legal-repository-field-highlight
planned_by: task-planner-LB-754-highlight
status: draft
---

# Tasks: slice.legal-repository-field-highlight

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 4 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 4 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 3 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 3 | weigh.py, the size sum in SKILL.md |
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
None: this slice builds nothing. The feature's page already carries both pieces of behaviour this
slice's decisions ask for: the highlight clears when the open document changes by any means,
because `RepositoryDocumentPage` remounts fully on every `documentId` (fe:clavia/repository/
RepositoryDocumentPage.tsx "return <DocumentPage key={documentId} />"), which resets `hlKey` no
matter whether the new document is reached through the switcher, the browser's Back/Forward
buttons, or by leaving the page and reopening the same document; and a `.doc` document's click
shows the decided note instead of doing nothing (fe:clavia/repository/RepositoryDocumentPage.tsx
"if (d.fileFormat === 'doc') toast(\"Preview isn't available for this file, so nothing can be
highlighted\")"). Both landed in commit 6393e761 ("Details page starts fresh per document; a .doc
file says why nothing highlights"), ahead of this slice's own write-proofs/plan-tasks/write-back
steps. The server-side closeness check this slice's sentence keeps (`legal-repository-field.r.an-
edited-value-highlights-only-while-close`) was already read as true in `today.md` (t.01, t.02)
before this slice began, and the custom-field click/highlight path itself predates this slice.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     screen.repository-details.custom-field.k.switch-document  (cases.md)
     screen.repository-details.custom-field.k.doc-file-kind  (cases.md)
     legal-repository-field.r.a-click-highlights-the-source-passage  (chg.md changed)
     legal-repository-field.r.an-edited-value-highlights-only-while-close  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-highlight-on-click-and-after-edit  proves: legal-repository-field.r.a-click-highlights-the-source-passage, legal-repository-field.r.an-edited-value-highlights-only-while-close
     proof.repository-details-highlight-clears-on-document-change  proves: legal-repository-field.r.a-click-highlights-the-source-passage
     proof.repository-details-highlight-doc-file-kind-note  proves: legal-repository-field.r.a-click-highlights-the-source-passage
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-highlight-on-click-and-after-edit | a screen test proves clicking a custom field highlights and scrolls to its source passage, a Document Field highlights nothing and does not clear an existing highlight, no hint line ever shows under the document, and an edited value keeps highlighting only while it stays close (70%-or-more text similarity) to the value read, across values on both sides of that line | test | test: click custom fields and a Document Field, with and without edits, on a Repository document | legal-repository-field.r.a-click-highlights-the-source-passage, legal-repository-field.r.an-edited-value-highlights-only-while-close | proof.repository-details-highlight-on-click-and-after-edit | none | test | ua:test-author-agent | none: one document, its own handful of custom fields | none |
| task:test-highlight-clears-on-document-change | a screen test proves a highlighted custom field's highlight clears the moment the open document changes by any means — the in-page switcher, the browser's Back/Forward buttons, or leaving the page and reopening the same document — even when the new document has a custom field with the same key | test | test: highlight a field, then reach a different (and the same) document by the switcher, Back, Forward, and Escape-then-reopen | legal-repository-field.r.a-click-highlights-the-source-passage, screen.repository-details.custom-field.k.switch-document | proof.repository-details-highlight-clears-on-document-change | none | test | ua:test-author-agent | none: two documents | none |
| task:test-highlight-doc-file-kind-note | a screen test proves clicking a custom field on a `.doc` document shows the note "Preview isn't available for this file, so nothing can be highlighted", tied to that click and regardless of the field's own `highlight` flag, with nothing in the document pane ever highlighted | test | test: click two custom fields in turn on a `.doc` document | legal-repository-field.r.a-click-highlights-the-source-passage, screen.repository-details.custom-field.k.doc-file-kind | proof.repository-details-highlight-doc-file-kind-note | none | test | ua:test-author-agent | none: one document, both its fields | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| screen.repository-details.custom-field.k.switch-document | `RepositoryDocumentPage` already remounts whole on every `documentId`, which resets `hlKey`; this holds whichever control changed the route — the switcher, Back/Forward, or leaving and reopening the same document — so nothing more to build | fe:clavia/repository/RepositoryDocumentPage.tsx "return <DocumentPage key={documentId} />" | a Legal user highlights a custom field, then reaches a different document through the switcher, Back/Forward, or by leaving the page and reopening the same one | task:test-highlight-clears-on-document-change |
| screen.repository-details.custom-field.k.doc-file-kind | `pickHighlight` already fires the decided note for any custom-field click on a `.doc` document, independent of that field's own `highlight` flag | fe:clavia/repository/RepositoryDocumentPage.tsx "d.fileFormat === 'doc') toast(" | a Legal user clicks a custom field on a `.doc` Repository document | task:test-highlight-doc-file-kind-note |
| legal-repository-field.r.a-click-highlights-the-source-passage | the click-and-highlight path, the remount-on-document-change reset, and the `.doc` note are all already in the page; see the rows above for the new clauses this slice's sentence adds, and `legal-repository-field.x.liability-cap-on-page-7` for the pre-existing "stays until another field is clicked" clause, already read true by `today.md` before this slice began | fe:clavia/repository/RepositoryDocumentPage.tsx "const highlightText = hlField?.highlight ? hlField.sourceSentence : ''" | a Legal user clicks a custom field on a Repository document | task:test-highlight-on-click-and-after-edit |
| legal-repository-field.r.an-edited-value-highlights-only-while-close | unchanged by this slice (chg.md's own note); the server already computes closeness per field, read true in `today.md` t.01-t.02 before this slice began | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json "highlight: closeTo(x.value, x.read)" | a Legal user edits a custom field's value and clicks it | task:test-highlight-on-click-and-after-edit |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.

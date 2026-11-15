---
id: tasks.legal-repository-document-download-group-edge
kind: tasks
slice: slice.legal-repository-document-download-group-edge
change: chg.2026-11-14.repository-download-group-edge-cases
planned_by: sonnet-planner
status: draft
---

# Tasks: slice.legal-repository-document-download-group-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-download-and-delete | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 8 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 6 | section 4 |
| rows to build | 2 | rows to cover minus section 4 |
| proofs | 5 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | automation |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 6 to 8 | weigh.py, the size sum in SKILL.md |
| first range | 6 to 8 | size-first.json |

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
| automation: Legal Repository \| Download | automation | `n_grp`'s groovy name sanitizer only replaces the Windows-reserved characters today; it has no strip for a trailing dot or space, no length cap, and no branch for a document that holds more than one Counterparty name, all three newly decided | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "replaceAll" | new, searched: "Legal Repository \| Download" in backend/entities/WORKFLOW_DEFINITION; id 6af6f0e72b51f02afcc90e53 exists on backend (version 7, deployed per today.md) but prd-work/inventory.json has no automation entry for it yet (stale; see section 6) |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.add~legal-repository-document.l.envelope  (cases.md)
     legal-repository-document.add~legal-repository-document.history.none  (cases.md)
     legal-repository-document.download-group.k.zip-name-sanitization  (cases.md)
     legal-repository-document.download-group.r.files-in-the-zip-are-named-apart  (chg.md changed)
     legal-repository-document.download-group.r.nothing-ready-says-so  (chg.md changed)
     legal-repository-document.download-group.t.nothing-to-download  (chg.md changed)
     legal-repository-document.f.name  (chg.md changed)
     legal-repository-document.f.file-format  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-add-one-document-per-passed-import  proves: legal-repository-document.add.r.one-document-per-passed-import
     proof.repository-download-zip-names-duplicate-files-apart  proves: legal-repository-document.download-group.r.files-in-the-zip-are-named-apart
     proof.repository-download-zip-strips-trailing-dots-and-spaces-and-caps-at-150-chars  proves: legal-repository-document.download-group.r.files-in-the-zip-are-named-apart
     proof.repository-download-zip-files-a-multi-counterparty-document-under-each-name  proves: legal-repository-document.download-group.r.files-in-the-zip-are-named-apart
     proof.repository-download-zip-with-nothing-left-says-nothing-to-download  proves: legal-repository-document.download-group.r.nothing-ready-says-so
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:download-zip-sanitize-and-multi-counterparty | change `n_grp`'s groovy so a document's base name also has every trailing dot or space stripped (repeating the strip until none remain, falling back to the placeholder base name "Document" if stripping leaves it empty), then is cut to 150 characters before the extension if longer, then has any trailing dot or space that cut leaves stripped again (same placeholder fallback), and so a document whose legal-repository-document.f.counterparty holds more than one name is filed into the .zip of every one of those names' Counterparty groups, each copy keeping that same naming rule's own file name unchanged; the Windows-reserved-character replacement and the duplicate-number " (1)" rule already there are kept unchanged; one task since both changes land in the same `n_grp` edit, flagged for the automation owner to build, since this plan cannot touch backend itself | backend | automation: Legal Repository \| Download | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart, legal-repository-document.download-group.k.zip-name-sanitization | proof.repository-download-zip-strips-trailing-dots-and-spaces-and-caps-at-150-chars, proof.repository-download-zip-files-a-multi-counterparty-document-under-each-name | none | automation | ua:automation-agent | none: the strip, the cap and the per-name filing loop each run once per file name, no page or added read | none |
| task:test-download-zip-strip-cap | a screen test proves Ana's Download ZIP on the Other group saves a .zip whose opened file list reads as clean, bounded names, none ending in a dot or space and none longer than 150 characters before the extension | test | test: pick Download ZIP on the Other group and open the saved .zip | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart, legal-repository-document.download-group.k.zip-name-sanitization | proof.repository-download-zip-strips-trailing-dots-and-spaces-and-caps-at-150-chars | task:download-zip-sanitize-and-multi-counterparty | test | ua:test-author-agent | none: one group, three documents | none |
| task:test-download-zip-multi-counterparty | a screen test proves Ana's Download ZIP on each of a multi-counterparty document's two groups shows one file downloaded and saves a .zip holding that one file, named the same in both | test | test: pick Download ZIP on each of the document's two Counterparty groups in turn | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | proof.repository-download-zip-files-a-multi-counterparty-document-under-each-name | task:download-zip-sanitize-and-multi-counterparty | test | ua:test-author-agent | none: one document, two groups | none |
| task:recheck-download-zip-duplicate-apart | a screen test proves the unchanged duplicate-number rule still gives a second file of the same name ' (1)' before the extension, unaffected by the new strip-and-cap logic | test | test: build a group .zip holding two documents of the same name | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | proof.repository-download-zip-names-duplicate-files-apart | task:download-zip-sanitize-and-multi-counterparty | test | ua:test-author-agent | none: one group, two documents | none |
| task:recheck-download-zip-nothing-to-download | a screen test proves the unchanged n_grp check still shows 'Nothing to download yet.' and saves no file when a group's only document is gone by the time the .zip is built; the UI trigger for this message is wired by the sibling slice.legal-repository-document-download-group, not this one | test | test: delete a group's only document, then pick Download ZIP on that group without reloading | legal-repository-document.download-group.r.nothing-ready-says-so, legal-repository-document.download-group.t.nothing-to-download | proof.repository-download-zip-with-nothing-left-says-nothing-to-download | none | test | ua:test-author-agent | none: one group, one document | none |
| task:recheck-download-add-context | a screen test proves the unchanged add flow still makes exactly one document per passed import, with the Name and File format fields this slice's naming rule reads; read here for context only | test | test: upload one signed file and wait for it to pass | legal-repository-document.add.r.one-document-per-passed-import, legal-repository-document.add~legal-repository-document.l.envelope, legal-repository-document.add~legal-repository-document.history.none, legal-repository-document.f.name, legal-repository-document.f.file-format | proof.repository-add-one-document-per-passed-import | none | test | ua:test-author-agent | none: one document | none |
| task:recheck-download-add-context-stored | an automation test run proves the unchanged add flow writes the Name and File format fields this slice's naming rule reads, and writes no history row; read here for context only | test | test: upload one signed file, wait for it to pass, then read the document row | legal-repository-document.add.r.one-document-per-passed-import, legal-repository-document.add~legal-repository-document.l.envelope, legal-repository-document.add~legal-repository-document.history.none, legal-repository-document.f.name, legal-repository-document.f.file-format | proof.repository-add-one-document-per-passed-import | none | test | ua:automation-agent | none: one document | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.add~legal-repository-document.l.envelope | unchanged by this slice; add's envelope link is context only, touched because this slice opens the whole legal-repository-document page to read the naming fields | see legal-repository-document.add | a signed file is uploaded and passes | task:recheck-download-add-context |
| legal-repository-document.add~legal-repository-document.history.none | unchanged by this slice; add already writes no history row, matching the book | see legal-repository-document.add | a signed file is uploaded and passes | task:recheck-download-add-context-stored |
| legal-repository-document.download-group.r.nothing-ready-says-so | the deployed download automation's `n_grp` groovy already returns ok false with the exact message when a group's documents are all gone by the time the .zip is built; chg.md marks this row's code as already following it. The screen trigger for Download ZIP is wired by the sibling slice.legal-repository-document-download-group, not this edge slice | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "Nothing to download yet." | the .zip is built for a group whose documents are all gone | task:recheck-download-zip-nothing-to-download |
| legal-repository-document.download-group.t.nothing-to-download | the same already-deployed `n_grp` groovy already returns this exact message text | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "Nothing to download yet." | the .zip is built for a group whose documents are all gone | task:recheck-download-zip-nothing-to-download |
| legal-repository-document.f.name | unchanged by this slice; the field this slice's naming rule reads, touched because the rule opens the whole legal-repository-document page | see legal-repository-document | a document's name feeds the .zip's file name | task:recheck-download-add-context |
| legal-repository-document.f.file-format | unchanged by this slice; the field this slice's naming rule reads for the file's extension | see legal-repository-document | a document's format feeds the .zip's file extension | task:recheck-download-add-context |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json:838 | legal_repository_document | left out: out of slice — this is node n_gdocs's own page read of a group's member documents (op "group"), unrelated to the naming and multi-counterparty-filing decisions this slice builds; a group over the limit is a scale concern for the base download-group slice, not for the sanitizer |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Depth: full, chosen by the person (dec.2026-11-12.repository-depth), for feat.repository-download-and-delete. Not proposed-only.
- `prd-work/inventory.json` is stale for this feature: it has no automation entry for `6af6f0e72b51f02afcc90e53` ("Legal Repository | Download"), even though it exists and is deployed on backend (read directly from `backend/entities/WORKFLOW_DEFINITION/`). This plan could not run the tenant sync or the code-reader refresh that would normally fix this (no tenant access in this task); the automation owner should refresh `inventory.json` before building task:download-zip-sanitize-and-multi-counterparty.
- This build task is already decided (a two-way door, agreed by Sujal Aggarwal, 2026-11-15) and names no open question, so it waits on no `q.` id.
- This build task is for the automation owner to pick up: this plan can confirm from the code exactly what `n_grp` does today and does not do, but cannot build or sync the automation itself in this task.
- The screen trigger for Download ZIP (the group header's menu) is wired by the sibling slice.legal-repository-document-download-group, not by this edge slice; the two no-build rows that depend on reaching that trigger (nothing-ready-says-so, t.nothing-to-download) are re-checked here at the automation level, and their own screen-level re-check rides on that sibling slice's own build.

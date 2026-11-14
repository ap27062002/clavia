---
id: hard-parts.slice.legal-document-view-only-docx-preview
kind: hard-parts
slice: slice.legal-document-view-only-docx-preview
change: chg.2026-11-11.legal-document-view-only-docx-preview
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-document-view-only-docx-preview/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-document-view-only-docx-preview

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.decided-rules-reversed | view only takes away typing in place, Show changes with Accept and Reject, and the editor beside a chat, which the PM decided | no rule may change before the PM answers | book.1 | legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | q.legal-document-view-only-docx-preview; q.legal-document-view-only-accept-reject-in-word; q.legal-document-view-only-chat-panel | kept |
| hp.typed-versions | versions typed into before the next upload open on their stored file | their typed words must stay reachable | book.2 | legal-document.edit-in-place.r.typed-text-stays-on-its-version | q.legal-document-view-only-docx-preview; proof: with the switch off, Show with edits on a version typed into draws the Word file made from its snapshot | kept |
| hp.tabs-write-while-view-only | the Playbook and Ask tabs wrote to the document while it was view only | their lock ignored the switch | code.1 | fe:clavia/intake/DocAsk.tsx "locked: writeLock(locked)," | proof: with the switch off, Apply in the Playbook tab is refused with the view-only reason and nothing is sent to /api/doc | kept |
| hp.editor-first-render | with the switch on, the editor drew a tick late on the first document | the comment selection read the element once | code.2 | fe:clavia/intake/editorParts.tsx "if (Loaded) return <Loaded {...props} />" | proof: with the switch on, a loaded editor draws in the same render, so selecting words in the first document opened starts a comment | kept |
| hp.frame-cannot-be-selected | a drawn Word file cannot be selected in | comments on words, Ask about a selection and the Playbook highlight lose the page | code.3 | fe:clavia/intake/documentPane.ts "if (!editing) return !s.drawsWord && s.hasBlocks" | q.legal-comment-view-only-anchored-comments; q.legal-document-view-only-ask-and-playbook-on-the-file | kept |
| hp.tracked-changes-for-everyone | every version's tracked changes, and any Word comments inside its file, would be shown to everyone who opens it | main drew none on an older version, and requesters saw people's edits plain | findings.1 | fe:clavia/shared/docxView/render.ts "renderChanges: true," | q.legal-document-view-only-tracked-changes-for-everyone; q.legal-document-view-only-word-comments | kept |
| hp.zip-bomb | a file that inflates past its declared sizes could crash the tab | the browser parses every part | scale.1 | fe:clavia/shared/docxView/load.ts "export const DOCX_INFLATED_MAX = 100 * MB" | proof: a .docx whose parts inflate past 100 MB, or past 50 MB of markup, is refused while unzipping, whatever sizes it declares | kept |
| hp.export-on-click | making the Word file with the latest edits takes about 30 seconds | made on every view it would be a write and a wait on each open | scale.2 | fe:clavia/intake/VersionDocxView.tsx "{view.building ? 'Making the Word file…' : view.behind.action}" | q.legal-document-view-only-docx-preview; proof: opening a version makes no file, and Show with latest edits makes it once, for the person who clicked | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing stored changes; the live doc, its tracked changes, the snapshots and the threads stay as they are |
| Scale and read limits | hp.zip-bomb; hp.export-on-click |
| Abuse | hp.zip-bomb |
| Who may do it | hp.tabs-write-while-view-only |
| How it reaches people | does not apply: nothing is sent to anyone; the view only reads files |
| Links to other things | does not apply: no link row changes; the document keeps its versions, live doc and threads |
| History that must survive a delete | does not apply: nothing is deleted, and no history row is written or changed |
| People part way through | hp.typed-versions |
| Different behaviour per kind | hp.tracked-changes-for-everyone; hp.frame-cannot-be-selected |
| Two things at the same time | hp.editor-first-render |
| A trigger or timer that runs twice | does not apply: the change adds no trigger or timer |
| Old data and the move to the new rule | hp.typed-versions; hp.decided-rules-reversed |

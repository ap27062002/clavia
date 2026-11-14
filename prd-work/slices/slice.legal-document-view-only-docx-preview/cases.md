---
id: cases.legal-document-view-only-docx-preview
kind: cases
slice: slice.legal-document-view-only-docx-preview
change: chg.2026-11-11.legal-document-view-only-docx-preview
status: draft
---

# Cases: slice.legal-document-view-only-docx-preview

## 1. What changes
the request's document is view only for now, and the editor is kept behind DOCUMENT_EDITING

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.edit-in-place | legal-document | domain | chg names legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | yes |
| legal-document.accept-reject-change | legal-document | domain | chg names legal-document.accept-reject-change.r.changes-are-settled-in-word | yes |
| legal-document.propose-edits-by-chat | legal-document | domain | chg names legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.edit-in-place~legal-document.l.artifact | ripple | legal-document.l.artifact | keep | keep | the view only reads the version's doc (its revision, to say when the file lacks edits) and writes nothing to it, so the doc keeps its id and words | none | two-way | fe:clavia/intake/versionDocx.ts "path: `/api/doc/${artifactId}/outline`" |
| legal-document.edit-in-place~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | opening or reading a version in the app writes no Activity line; edits made in Word still write theirs through Word's sync, and the kept editor's only with DOCUMENT_EDITING on | none | two-way | fe:clavia/intake/documentEditing.ts "export const DOCUMENT_EDITING: boolean = import.meta.env.VITE_DOCUMENT_EDITING === '1'" |
| legal-document.accept-reject-change~legal-document.l.artifact | ripple | legal-document.l.artifact | n/a | keep | the doc is kept as it is: the app settles no change since dec.2026-11-13.the-request-document-is-view-only; Word settles it and its sync writes the doc | none | two-way | see legal-document.accept-reject-change.r.changes-are-settled-in-word |
| legal-document.propose-edits-by-chat~legal-document.l.artifact | ripple | legal-document.l.artifact | keep | keep | Clavia's proposal writes into the live doc as before; the panel only shows it, so the doc keeps its id | none | two-way | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "if (!DOCUMENT_EDITING) {" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.

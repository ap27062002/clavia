---
slice: slice.legal-document-view-only-docx-preview
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-view-only
made_at: 2026-11-11T12:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.view-only-document
---

# Today: the document pane is an editor, and the Word file's view is a fallback

Read on origin/main (3839f4f5), 2026-11-11, for prd-work/pm/request-2026-11-11-view-only-docx-preview.md.

## What the request page shows

- **The newest version, legal:** typed into in place. `fe:clavia/intake/RequestPage.tsx "const typesHere = !snapEdits && !!doc?.artifactId && !!ver && editWhy === null"`, mounting `fe:clavia/intake/RequestPage.tsx "<LiveDocEditor"`, whose page is `fe:clavia/intake/LiveDocEditor.tsx "contentEditable={editable}"`. It holds Show changes with Accept and Reject (`fe:clavia/intake/LiveDocEditor.tsx "/** the legal side: Accept and Reject are theirs; everyone else reads the changes */"`), the Saving line, the Word clash bar and the restart-approval question on leaving (LB-460).
- **The newest version, outside legal:** the live doc read only (`fe:clavia/intake/RequestPage.tsx "const readsLive ="`), the editor with `readOnly`.
- **"v<n> with edits":** `SnapshotView`, the snapshot drawn as HTML with a clean-copy toggle.
- **Any other .docx version:** the uploaded file drawn by docx-preview in the page itself, `fe:clavia/shared/DocxPreview.tsx "renderChanges: false,"`, `fe:clavia/shared/DocxPreview.tsx "renderComments: false,"` and `fe:clavia/shared/DocxPreview.tsx "ignoreLastRenderedPageBreak: true,"`: tracked changes are flattened, Word comments are not shown, and every section starts a new page. The file chosen is the stored one: `fe:clavia/intake/RequestPage.tsx "const docxUrl = !snapEdits && ver?.url && /\.docx$/i.test(ver.file ?? '') && !(ver as LiveVersion).redline?.length ? ver.url : undefined"`.
- **A comparison** is drawn from its stored redline rows; a version with no .docx shows its text or "Download it to read it".

## The panel beside a chat

`fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "const typesHere = !!doc?.artifactId && !!ver && editWhy === null"`: the same editor, opened with its changes for Accept and Reject (legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat).

## Kept as they are

Download and Open in Word (`fe:clavia/intake/requestDocuments.ts "export function useDocumentFiles"`), Compare (`CompareDialog`), the version menu, the comments pane.

## What the book says

Decided: legal-document.edit-in-place (typing in place), legal-document.accept-reject-change (Accept and Reject in the app), legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat, comments started on selected words. The request asks the opposite; four open questions carry it (chg.md).

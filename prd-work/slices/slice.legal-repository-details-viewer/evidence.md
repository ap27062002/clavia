# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.

Book-wiring gap: this slice's `chg.md` names only the screen-control id
`screen.repository-details.document`, never the rule id
`legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is` it carries out (the same gap
as `slice.legal-repository-field-highlight`'s own `chg.md`). `prove.slice_proofs` finds no proof
for this slice, so `check_ui_evidence.py` reports "the slice has no agreed row with a screen:
part". No single proof row of this feature is dedicated to the read-only, every-page viewer by
itself; the closest the log has is recorded below for traceability.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-highlight-on-click-and-after-edit | http://localhost:5232/repository/e_6af82245bba6107ebbfa765b | see prd/proofs.md | the test document's file is 150 pages; clicking Supplier obligation moved the viewer to page 2 and clicking Effective Date kept it on page 1 — never a jump through every page in between, and nothing on the page let the file itself be typed into or changed. Seen: "2.1 The supplier shall provide the services described in this schedule in a timely manner." with "2 / 150" | none: the log records no network call for this row | pass | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: the viewer reads only the document's own stored `fileUrl`, which this page never shows before the document itself has loaded (no id waiting on a first record) | | | | |
| selector | none: the viewer renders one document's own file; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/components/FileViewer.tsx | `PdfView`'s page controls (ChevronLeft/ChevronRight, "page / numPages") and `DocxView`, read-only (no editable control inside either) | proof.repository-details-highlight-on-click-and-after-edit |

siblings: renderTextLayer

| sibling | why no change |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx's own call site (`<FileViewer url={d.fileUrl} ... />`) | passes only `url`/`name`/`mimeType`/`highlightText`, the same four props every other `FileViewer` caller passes; no new prop or editing affordance was added for the Repository details page |
| app/src/clavia/chat/MediaViewer.tsx | its own, separate PDF page renderer for chat-shared files (same `renderTextLayer` prop from `react-pdf`); it is not `FileViewer` and was not touched by this slice |

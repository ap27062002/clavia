# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.

Book-wiring gap (fixed 14 Nov 2026): this slice's `chg.md` named only the screen-control id
`screen.repository-details.custom-field`, never the 2 rule ids it carries out (unlike
`slice.legal-repository-details-layout`'s own `chg.md`, which added its rule ids by hand so
`prove`'s `slice_proofs` could find them). `chg.md` now adds
`legal-repository-field.r.a-click-highlights-the-source-passage` and
`legal-repository-field.r.an-edited-value-highlights-only-while-close`, the same way. The row
below, `proof.repository-details-highlight-on-click-and-after-edit`, is the one agreed row that
proves them, and `check_ui_evidence.py` now reads it: its `expected` screen: parts name the
book's own sample fields ("Liability cap", "Payment terms", "Governing law"), which were not on
UAT, so the row is recorded `blocked`, not `pass`, below.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-highlight-on-click-and-after-edit | - | see prd/proofs.md | the row's own setup (a document whose "Liability cap", "Payment terms" and "Governing law" custom fields were read from specific clauses, one edited far from its read value, one edited close to it) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): clicked Term: the passage is highlighted in the file; Supplier obligation: viewer moved to page 2 and highlighted it; Effective Date: highlighted on page 1. Edited Term to "two (2) years from the date abov" (close): still highlights; to "five years": nothing highlighted; put back: highlights again. Seen: marks: "This Agreement lasts for two (2) years from the date above."; "2.1 The supplier shall provide the services described in this schedule in a timely manner." with "2 / 150"; "This MASTER SERVICES AGREEMENT is made on 2 May 2025 between Quillmere Inc. and Long Harbour Ltd." | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | `hlKey` starts `null` (no field ever clicked) until a field is clicked once | before any custom field is clicked (`hlKey` null, nothing highlighted) | after clicking "Term" (`hlKey` set, the passage highlighted) | clicking "Term" highlighted its passage; nothing was highlighted before any click | pass |
| selector | none: the highlight reads one document's own fields and file; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/lib/textHighlight.ts | `applyHighlightToContainer`/`findSentenceAcrossSpans`, called from `FileViewer` for every click | proof.repository-details-highlight-on-click-and-after-edit |
| app/src/lib/textHighlight.test.ts | unit coverage beside the manual run; not itself the run | none: a unit test feeds typed spans/needles directly, not the real file render; the browser row above is the run |
| app/src/components/FileViewer.tsx | `PdfView`/`DocxView`'s own text search across pages, applying the highlight once the target page renders | proof.repository-details-highlight-on-click-and-after-edit |
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `hlField`/`highlightText`, cleared to `''` when the clicked field's own `highlight` flag is false (an edit moved too far from the source) | proof.repository-details-highlight-on-click-and-after-edit |

siblings: applyHighlightToContainer\(
siblings: hlKey
siblings: hlField\?\.highlight

| sibling | why no change |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx `Row`/`DateField` (Document Fields) | Document Fields never set `hlKey` (only a custom field's `onHighlight` does), so a Document Field highlights nothing in the file, by construction, with no extra guard needed |

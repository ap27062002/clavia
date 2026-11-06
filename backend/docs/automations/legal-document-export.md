---
nebula: 3
slug: "legal-document-export"
name: "Legal Document | Export"
summary: "Callable automation that gives one version of a document as a file: its own file (an upload, a signed copy), or its text as Word or PDF. Word is written by python with every mark a real Word tracked change (LB-514); PDF draws the marks (LB-522)."
entities: [{"kind":"automation","name":"Legal Document | Export"}]
planIds: []
updatedAt: "2026-11-06T16:00:00.000Z"
---
Automation id `6add049f4c0e205463f2d4f5`, saved version 4, deployed as version 4 on orbit UAT (2026-11-06, LB-514).
Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`). Export:
`backend/entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json` (draft v4, the deployed one).

Callers: `Legal Document | Word Comments` op write (`n_exp`, Word: the Word copy behind Download and Open in Word) and
`Legal Intake | DocuSign` (`n_pdf`, PDF with `signers`).

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `documentId` | string | |
| in | `version` | integer | default the latest |
| in | `format` | string | `docx` (default), `pdf` or `original` |
| in | `signers` | array | DocuSign only: `[{n, side, name, org}]`, hidden anchors on each signer's block (S-12) |
| out | `ok`, `error`, `file`, `fileName`, `marks` | | `file` is `{name, source, sourceType, fileType, mimeType, size}` |

What it gives: `original`, or a version with no text, is the version's own file. A text version is read from the live doc
(the newest text version, typing included) or its snapshot (an older one), then:

- **Word** (since LB-514, v4): `n_wdoc` (python, the writer Clean Copy and Compare use) writes the markdown straight to
  .docx: headings, paragraphs with their alignment and left indent, lists, tables, bold, italic, underline, line breaks.
  Every `<ins>`/`<del>` mark is a `w:ins`/`w:del` with its author (the mark's `data-name`, "Clavia" for Clavia's, else
  "Unknown") and date (`data-at`); words typed with tracking off are plain. `n_wup` (Upload Base64 Content,
  `uniqueFilePath: false`, which is the setting that gives each file its own folder) stores it. When the writer fails,
  `n_wdIf` falls back to the HTML converter (`n_docx`), whose marks are drawn.
- **PDF**: the HTML page (`n_html`) through the PDF converter, marks drawn as the app draws them (LB-522), with the
  DocuSign anchors when `signers` is given.
- A comparison saved before LB-492 (`redline`) still goes through the HTML converter.

## Draft v4 (2026-11-06, deployed as v4): LB-514

- New `n_wIf` (a text version?) after "PDF?": yes → `n_wdoc` → `n_wdIf` (made?) → `n_wup` → `n_stopW`; no, or the
  writer failed → `n_docx` → `n_stop` as before.
- Draft v3 stored the file with `uniqueFilePath: true`, which writes `workflow_uploads/<customer>/<name>` (the same path
  for two exports of the same name); v4 uses `false` (`workflow_uploads/<customer>/<time>/<name>`).
- Tested on orbit: a draft run on a document with a person's tracked change, a Clavia insertion and plain edits gave
  2 `w:ins` and 1 `w:del` by Naman Kumar and Clavia, the plain edit plain; then live through Open in Word
  (`legal-document-open-in-word-catches-up.md`).

## Draft v2 (2026-11-06, deployed as v3): LB-522

Draws the marks Add writes since LB-506 in PDF and Word exports instead of printing their tags; S-12 signer anchors
(legal-brain #404).

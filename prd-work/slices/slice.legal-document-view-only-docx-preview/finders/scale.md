---
finder: scale
slice: slice.legal-document-view-only-docx-preview
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | a .docx whose parts inflate far past their declared sizes could hang or crash the tab | the view parses every part in the browser, and the zip's declared sizes can lie | fe:clavia/shared/docxView/load.ts "export const DOCX_INFLATED_MAX = 100 * MB" |
| scale.2 | Show with latest edits makes the Word file from the live doc, which takes about 30 seconds on a long document | made on every view it would be a write and a wait on each open, so it is made on the click only | fe:clavia/intake/VersionDocxView.tsx "{view.building ? 'Making the Word file…' : view.behind.action}" |

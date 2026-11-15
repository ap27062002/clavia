---
finder: code
slice: slice.legal-document-compare-preview-matches-word
status: done
---

# Hard parts found by reading: code

1. **Download is a second place.** `useDocumentFiles.wordFile` (request page and the chat's
   request-document viewer) returned the stored copy for every redline before any call. It now goes
   through `saveWordFile`, which makes a `docMarks` comparison from its doc like the pane.
2. **Failure paths.** A make that fails, or a doc whose revision cannot be read, must not drop a
   good stored .docx for text or say "no Word file of its own" / "latest edits". `comparisonView`
   keeps the stored file on show in both, with a comparison's own line only on a failed make.
3. **Settle.** The follower waits the long settle when a stored file is on show; a comparison shows
   nothing until its first file is made, so it is treated as nothing on show (FIRST_SETTLE_MS).

`docxChoice` has one caller (`VersionDocxView`, and `viewPane` in `documentPane.ts`, which only
reads `choice.k`). No stored shape changes; `docMarks` is only read. Known costs: see today.md §4.

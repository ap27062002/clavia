---
finder: book
slice: slice.legal-review-reading-read-the-rest-edge
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | Both rules this slice builds are `level: edge` and decided, and the page's own question is answered: their wording is the whole specification, so a code reading that drifts from it fails the rules without failing any other row | the second-press rule and the leaves-out rule are the only rows that say what a press does, and neither has a proof row yet (`proof: none` on both examples) | legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since |
| book.2 | The new reading is a reading of kind read-the-rest of the stopped reading's columns, and the stopped reading stays Stopped: it is not a re-run of the stop | legal-review-reading.f.kind fixes the kind, and legal-review-reading.stop.r.stop-keeps-what-was-read keeps the stopped reading as it was, so a build that resumes the stopped reading instead of starting a new one contradicts both rows | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |

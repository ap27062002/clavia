---
finder: book
slice: slice.legal-review-column-preview
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | A table of 5 rows or fewer is read whole, and Run then only takes the Preview tag off | the 5-row cap and the small-table case are two rules that read the same cap; a build that hard-codes "5 cells" would leave a 3-row table with two unread rows and Run with nothing to do | legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole |
| book.2 | Preview is offered only in + Add column and Add columns; the chat, a suggestion and the first request read every document | all five ways call the same store write; a preview flag that defaults on, or one the store decides itself, would preview a chat column too | legal-review-column.preview.r.preview-only-from-add-column-and-add-columns |
| book.3 | The toolbar box is one box for every preview column of the table, and Discard is off while the 5 are read | the box counts the table's preview columns, not the ones this person just added, and its Discard state follows the reading, not the click | legal-review-column.preview.r.while-in-preview |
| book.4 | The card's Add checks hold for Preview unchanged | a second path to add would let a preview through where Add refuses: no prompt, a taken name, or a 101st column | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order |
---
finder: book
slice: slice.legal-review-column-discard-preview
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The one-preview-column discard comes from two different controls — × on the card and Delete column on the menu — but is one rule with one message | a build that gives each control its own words can drift: the rule names one screen text, "Removed the preview of <name>", for both | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu |
| book.2 | A discard is gone at once with no ask and no Undo, and only 5 answers per column are lost | the code's other column delete (legal-review-column.remove) offers a 10-second Undo; copying it here would add an Undo the book forbids | legal-review-column.discard-preview.k.confirm-first |
| book.3 | While that column's 5 rows are still being read, × and Delete column are off, as the toolbar's Discard is | the busy state is per reading, not per click: xy and Delete column must know the column is still being read | legal-review-column.discard-preview.k.input-while-busy |
| book.4 | A column that is no longer a preview is removed with legal-review-column.remove instead | the same × and Delete column must take the two different paths by the column's `preview` tag, not by which control was pressed | legal-review-column.discard-preview (1. What it does) |

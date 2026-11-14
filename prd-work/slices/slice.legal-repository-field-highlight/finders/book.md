---
finder: book
slice: slice.legal-repository-field-highlight
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. The two touched rules (`legal-repository-field.r.a-click-highlights-the-source-passage`,
`legal-repository-field.r.an-edited-value-highlights-only-while-close`) and the screen control
(`screen.repository-details.custom-field`) are already `status: decided`, each with its own
examples and (for the second rule) its one question already answered by the PM
(`q.legal-repository-field-how-close-an-edit-is`). `legal-repository-field/00-about.md` section 7
("Points at me") shows nothing else reaches a custom field except its own document's delete and
retention erase, which take the whole list — unrelated to this click/highlight behaviour. No
ripple, part-way state, step kind or history rule the book holds for `legal-repository-field` is
left out of `cases.md` (there are 0 because no action page's `touches` row names this thing or
either rule — the behaviour runs on data a document's own open/view already loaded, not through a
write action). The book itself names no hard part for this change; everything found below came
from the code, not the book.

---
finder: book
slice: slice.legal-review-column-rename-edge
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The rename rule compares names the way the add rule does — without capitals, without spaces at either end and with doubled spaces inside taken as one — so the fix must compare the same way or the two rules disagree | a comparison that only trims would let "Governing  law" and "Governing law" both stand, which the add rule refuses | legal-review-column.add.r.a-name-already-in-the-table-is-refused |
| book.2 | A refused rename keeps the card open with the name as typed and shows the name-taken words; an empty name keeps the old one with no refusal | the refusal and the empty-name case both land on the same card, and their words differ, so a wrong reading shows the refusal for an empty name | legal-review-column.rename.r.a-taken-or-empty-name |
| book.3 | A rename keeps each mention on the same column and reads no answer again, so the mention must render from the column and must not re-run the reading | re-running on a rename would read every answer again, which the rule forbids | legal-review-column.rename.r.renaming-renames-the-mention |

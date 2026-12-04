---
slice: slice.legal-review-instruction-remove
round: 1
status: done
checked: []
---

# Case review: slice.legal-review-instruction-remove, round 1

Rows checked: none. `list_rows.py` found no required grid row for this change (`required rows: 0`): the remove
touches one action and no link, no part-way row, no step kind row and no history row, so there is no one-way
row to check and the every-5th sample is empty.

Read: `chg.md`, `cases.md`, `hard-parts.md` and the book rows the change touches
(`legal-review-instruction.remove.r.answers-already-in-the-table-dont-change`,
`legal-review-instruction.remove.r.an-instruction-it-cannot-find`, `legal-review-instruction.remove.k.who-may`,
`legal-review-instruction.f.number`, `legal-review-table.c.may-change-columns`).

The change deletes data (the instruction goes) but not through a link: the instruction stores its table's id
(`legal-review-instruction.l.table`) and its own page answers what happens when the table goes, so the remove
needs no ripple row of its own. `legal-review-instruction.remove.k.who-may` is the door the finders kept
(`hp.who-may-lives-elsewhere`), and it is a rule of the book already decided
(`legal-review-instruction.save.r.owner-edit-and-legal-admin-only`), not a question.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-review-instruction.remove.k.who-may | holds | the book's own who-may case names `legal-review-instruction.save.r.owner-edit-and-legal-admin-only`, which reaches `legal-review-table.c.may-change-columns` (owner, Legal Admin or Edit; never Review or View); `hp.who-may-lives-elsewhere` carries the same reading as a proof, and the code must read it through the store's own `roleOn` | no | fixed |

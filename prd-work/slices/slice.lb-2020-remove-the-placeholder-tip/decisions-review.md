---
id: decisions-review.lb-2020-remove-the-placeholder-tip
kind: decisions-review
slice: slice.lb-2020-remove-the-placeholder-tip
status: done
---

# Decisions review: slice.lb-2020-remove-the-placeholder-tip

No new one-way door, and no question written to the PM team. The one decision this slice carries is
already in the book, written through write-prd in S1:

- dec.2026-12-02.the-placeholder-tip-is-removed — Vinay Khatri, 2026-12-02, two-way: the tip and its ×
  come off the template page for everyone, in Clavia mode and Word mode. It changes
  legal-template.r.the-hint-hides-for-good-for-that-person (now removed), screen.template-page.hint,
  screen.template-page.hint-close and legal-template-field.add.t.hint (now removed), and drops the
  hidden tip from q.legal-template-where-a-persons-choices-are-kept, which still asks about the column
  choice alone.

The selected field's strip is untouched and stays decided by
legal-template-field.r.a-selected-field-lights-every-place, and the bracket typing that makes a
placeholder and its field stays decided by
legal-template-field.add.r.a-closing-bracket-makes-the-placeholder. Both are why the tip's own row
cannot be deleted outright: a reader must still find the strip and the typing in the book.

## Findings
| id | outcome | kind | evidence | blocking |
|---|---|---|---|---|
| r.01 | the tip is off the template page for every person, and the book says so | follows dec.2026-12-02.the-placeholder-tip-is-removed | chg.md rows: screen.template-page.hint, screen.template-page.hint-close, legal-template-field.add.t.hint, legal-template.r.the-hint-hides-for-good-for-that-person | no |
| r.02 | the selected field's strip stays, and the book still says so | follows legal-template-field.r.a-selected-field-lights-every-place | cases.md other.2 | no |
| r.03 | typing a name in brackets still makes the placeholder and its field | follows legal-template-field.add.r.a-closing-bracket-makes-the-placeholder | cases.md other.3, legal-template-field.add~legal-template.history.field-added | no |
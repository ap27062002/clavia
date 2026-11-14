---
slice: slice.legal-repository-field-highlight
kind: questions
made_by: make-decisions
date: 2026-11-14
skill_version: git:a264ba28 files:829bc25f
---

# Questions for the person: slice.legal-repository-field-highlight

None: no one-way doors. `q.legal-repository-field-highlight-clears-on-switch` and
`q.legal-repository-field-highlight-doc-file-kind` tested two-way on all 7 door tests (stored
data, people part way, deletes data, sends to real people, money, law or privacy, permissions)
and are decided in `<book>/decisions/`: `dec.2026-11-14.legal-repository-field-highlight-clears-on-switch`
and `dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note`.
`q.legal-repository-field-how-close-an-edit-is` names no row or hard part in this slice
(`list_open.py` lists it with `rows: none`) and is already answered in the book itself
(`legal-repository-field.r.an-edited-value-highlights-only-while-close`, `status: answered`,
`decided_by: Sujal Aggarwal, 2026-11-14`, quoting `pm:answers.md "a text similarity of 70% or
more between the edited value and the value read"`). This slice's outcome for it is the person's
book decision reused, `dec.2026-11-14.legal-repository-field-how-close-an-edit-is` (no `slice:`
key, `decided_by: person: Sujal Aggarwal, 2026-11-14`, backed by that same `pm:` row): no new
wording is picked, and the mismatch `hp.closeto-vs-70-percent` found (the server's shipped
`closeTo` formula is not literally "a text similarity of 70% or more") is left for the PM team,
not corrected by an agent here.

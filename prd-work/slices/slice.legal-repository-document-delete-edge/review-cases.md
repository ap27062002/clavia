---
slice: slice.legal-repository-document-delete-edge
round: 1
status: done
checked: [legal-repository-document.delete.k.same-time, legal-repository-document.delete~legal-repository-import.l.document]
skill_version: git:3c1df3f5 files:a85c1012
---

# Review: slice.legal-repository-document-delete-edge, round 1

Rows checked: 2 (1 one-way, 1 two-way sample — fewer than 5 two-way rows exist, so only number 1 was checked per the method).

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| none | — | — | — | — | — |

## Notes on what was checked

### legal-repository-document.delete.k.same-time (one-way)
- `cases.md` section 7 gives `other end: legal-repository-document.delete.r.when-the-delete-is-made`, `book says: unknown`, `answer: unknown`, `question: q.legal-repository-document-delete-when-the-browser-is-cut-off`, `door: one-way`.
- Checked against `book:prd/part-6-vault/legal-repository-document/delete.md`: the rule `legal-repository-document.delete.r.when-the-delete-is-made` is `status: unknown`, `decision: none`, `questions: [q.legal-repository-document-delete-when-the-browser-is-cut-off]` — matches the row's "book says" exactly.
- Checked the question itself: `book:prd/part-6-vault/legal-repository-document/delete.md` `id: q.legal-repository-document-delete-when-the-browser-is-cut-off ... door: one-way ... status: open` — matches the row's `door: one-way` and the cited question id.
- Checked "after the change?": the chg's three edge rules (`a-gone-document-refuses-what-an-open-page-sends`, `an-in-process-row-cannot-be-deleted`, `leaving-the-page-sends-it`) are each already `status: decided` in the book and none of them resolves *when* the server-side hold/erase actually fires relative to the frontend's own "now" send — that is still owned by the unresolved `r.when-the-delete-is-made` / `r.a-browser-cut-off-while-the-message-shows` pair. So the row is right that this change cannot answer more than the book's own open rule does.
- Tried a Given/When/Then the row doesn't cover: two Legal users both viewing the document while one leaves the Repository (firing the "now" send) at the same moment the automation's own already-scheduled erase would have fired anyway — still falls inside "no row yet says which one wins," so the row's scope holds; no narrower case was found that the `unknown` answer wrongly leaves open.
- Door check: the question's own `door: one-way` field confirms the row correctly calls this one-way (a stored-deletion-timing decision), not two-way.
- No wrong-answer, wrong-fact, wrong-door or should-be-unknown found. Not wrong.

### legal-repository-document.delete~legal-repository-import.l.document (two-way sample, row 1 of 2)
- `cases.md` section 3 gives `book says: cascade`, `answer: cascade`, `door: two-way`, reason: the three edge rules don't touch the import link, and the cascade is already decided (`dec.2026-11-12.a-deleted-document-is-gone-for-good`).
- Checked against `book:prd/part-6-vault/legal-repository-document/delete.md` section 4 "Ripple": the row `legal-repository-document.delete~legal-repository-import.l.document` there also reads `cascade`, `status: decided`, citing the same rule `legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file` — matches.
- Checked the source rule's text: "the system shall delete the document row with the list of custom fields it holds, the import it came from and its stored file, together" — does say cascade, and its `decision:` field is `dec.2026-11-12.a-deleted-document-is-gone-for-good`, matching the reason's citation.
- Checked "after the change?": none of the chg's three rules edits `writes_fields`, `touches` or the import link — `an-in-process-row-cannot-be-deleted` and `a-gone-document-refuses-what-an-open-page-sends` both refuse the call before any cascade runs, and `leaving-the-page-sends-it` only moves the timing of an already-decided cascade earlier, not its shape. So "do not touch the import link" holds.
- Tried a Given/When/Then: a document still `In process` has no import yet finished linking to it in the sense this ripple row means — but that case is excluded upstream by `an-in-process-row-cannot-be-deleted`, which refuses the whole delete before the ripple is ever reached, so it does not create an uncovered case here.
- Door check: already `decided` by a person (`dec.2026-11-12.a-deleted-document-is-gone-for-good`) and not reopened by this change — correctly `two-way` (closed, not a fresh one-way decision).
- No wrong-answer, wrong-fact, wrong-door or should-be-unknown found. Not wrong.

No blocking or non-blocking findings from this round.

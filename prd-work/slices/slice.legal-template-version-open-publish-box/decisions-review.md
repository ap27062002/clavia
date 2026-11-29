---
id: decisions-review.legal-template-version-open-publish-box
kind: decisions-review
slice: slice.legal-template-version-open-publish-box
status: draft
---

# Decisions review: slice.legal-template-version-open-publish-box

Two-way-door choices the build made where the book is silent. No one-way door is decided here; those go to questions.md.

| id | choice | why | door |
|---|---|---|---|
| dec.tpl-publish-box-no-call | The screen draws the box from `publishBoxOf` on the page's own reads; `openPublishBox` exists for the backend seam but the screen does not call it. | The rule says opening the box makes no call of its own and writes nothing. | two-way |

One-way doors met in this slice: the stored shape of the backend automation (owed, not decided here).

Reviewed by slice-writer (Opus 5.5 agent): pass. Each choice is screen words or placement, changes no stored data and can be undone; none overrides a decided book rule.

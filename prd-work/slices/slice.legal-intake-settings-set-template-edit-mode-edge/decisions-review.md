---
id: decisions-review.legal-intake-settings-set-template-edit-mode-edge
kind: decisions-review
slice: slice.legal-intake-settings-set-template-edit-mode-edge
status: draft
---

# Decisions review: slice.legal-intake-settings-set-template-edit-mode-edge

Two-way-door choices the build made where the book is silent. No one-way door is decided here; those go to questions.md.

| id | choice | why | door |
|---|---|---|---|
| dec.tpl-edit-mode-live-in-one-browser | A switch shows at once on every open template page in the same browser, not on the next read. | The in-memory store is one object for the whole app; the real backend reads the mode per page read, as the book says. | two-way |

One-way doors met in this slice: the stored shape of the backend automation (owed, not decided here).

Reviewed by slice-writer (Opus 5.5 agent): pass. Each choice is screen words or placement, changes no stored data and can be undone; none overrides a decided book rule.

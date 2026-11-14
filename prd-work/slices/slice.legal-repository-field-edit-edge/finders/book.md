---
finder: book
slice: slice.legal-repository-field-edit-edge
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | `legal-repository-field.edit`'s own same-time case (`k.same-time`) maps only to the document's edit-vs-edit stale-write rule; nothing in the action's rules or cases maps a save against a *concurrent delete* of the same document, as distinct from "the document was already deleted before the save started" | `legal-repository-field.edit.r.a-save-on-a-document-that-is-gone` answers only "the document was deleted or erased while its details page was open" (a delete that finished before the save call reaches the server); the action's "Other cases" row `legal-repository-field.edit.k.same-time -> legal-repository-document.r.two-people-change-one-document` is about two edits racing each other (`legal-repository-document.r.two-people-change-one-document`: "If two Legal users change one document at once"), never an edit racing a delete |
| book.2 | The value compared for the "close enough to still highlight" rule is "the edited value" with no cross-reference to the trim-spaces rule in this same action, so it is not written down anywhere that the *trimmed* (saved) value, not the raw keystrokes, is what later gets compared to the read value | `legal-repository-field.edit.r.spaces-around-a-value` ("the system shall trim them before it compares and saves") lives on `legal-repository-field.edit`; `legal-repository-field.r.an-edited-value-highlights-only-while-close` ("highlight the passage it was read from only while the value is still close to the value read from the document") lives on `legal-repository-field` and names only "the value", with no row crossing to the trim rule |

## 0 rows note
n/a — 2 rows found.

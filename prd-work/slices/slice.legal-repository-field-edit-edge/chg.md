---
slice: slice.legal-repository-field-edit-edge
title: LB-746: the code follows the book
written_by: write_short_slice.py (hand-run, levels.slice_rows split)
---

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-repository-field-edit-edge
why: target text kept; the code must follow it (gap rows missing-action:legal-repository-field.edit.r.a-save-on-a-document-that-is-gone, missing-action:legal-repository-field.edit.r.picking-the-same-day, missing-action:legal-repository-field.edit.r.spaces-around-a-value, missing-action:legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does)
decisions: [dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard]
added: []
changed: [legal-repository-field.edit.r.a-save-on-a-document-that-is-gone, legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.spaces-around-a-value, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does]
removed: []
```

### part-6-vault/legal-repository-field/edit.md, 2. Rules

#### legal-repository-field.edit.r.a-save-on-a-document-that-is-gone · A save on a document that was deleted is refused
**If** the document was deleted or erased, or is held for delete inside the Undo window, while its details page was open, **then the system shall** refuse the save, keep nothing, and show the page's document as deleted (conv.deleted-link.r.a-deleted-link-reads-as-deleted).

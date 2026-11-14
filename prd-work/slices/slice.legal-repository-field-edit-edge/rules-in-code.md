# Rules in code: editing a custom field — edge cases

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:292-301 `CustomTextField` → `FieldText` | the typed value is trimmed before Save turns on and before it is sent, so spaces around a value never make an unchanged value look changed, and are never saved | legal-repository-field.edit.r.spaces-around-a-value |
| app/src/clavia/shared/DatePicker.tsx:232-247 the calendar's "Today" link | clicking Today saves today's date the same way a picked day does, through the same `onPick` | legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:304-313 `CustomDateField`'s `onSave={(v) => void run('field', v, f.key)}` | picking the same day the field already holds still calls `run()`/the Update op; the no-op (no message, no moved Last updated) is the server's own answer (`changed: false`), not a client-side skip | legal-repository-field.edit.r.picking-the-same-day |
| app/src/data/repository.ts:643, 663-673; RepositoryDocumentPage.tsx:476-479 `parseUpdateAnswer`'s `deleted` branch, `run()`'s `if (res.deleted)` | a save on a document that was deleted, erased, or held for delete inside the Undo window is refused, keeps nothing, and shows the page's document as deleted | legal-repository-field.edit.r.a-save-on-a-document-that-is-gone |

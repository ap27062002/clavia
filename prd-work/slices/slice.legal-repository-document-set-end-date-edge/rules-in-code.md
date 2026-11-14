# Rules in code: setting the End date — edge cases

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:486-489, 669-678 `run()`'s `if (res.needsConfirm)`, `ClaviaConfirm` | a new End date that makes the document newly due for the 7-year erase stops and shows the server's own warning before saving again with `confirm: true`; the status/clock rework itself is the server's answer, never recomputed in the browser | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock |
| app/src/clavia/shared/DatePicker.tsx:232-247 the calendar's "Today" link | Today saves today's date through the same `onPick` as a picked day | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does |

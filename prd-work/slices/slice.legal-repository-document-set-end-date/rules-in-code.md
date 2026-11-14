# Rules in code: setting a document's End date

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:564-570, 469-492 the End date `DateField`, `run('endDate', v)` | picking a day, Today or Clear all save the document's End date through the same Update `endDate` op | screen.repository-details.end-date |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:486-489, 669-678 `run()`'s `if (res.needsConfirm)`, the `ClaviaConfirm` dialog | a save the server flags `needsConfirm` (an End date more than 7 years in the past) stops and shows the server's own warning before saving again with `confirm: true`; a status or clock change the server reports is never recomputed client-side | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock |
| app/src/clavia/shared/DatePicker.tsx:232-247 the calendar's "Today" link | clicking Today saves today's date through the same `onPick`, as every other date field does | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:569 `onClear={() => void run('endDate', '')}` | Clear saves an empty End date | legal-repository-document.set-end-date.r.clear-empties-the-end-date |

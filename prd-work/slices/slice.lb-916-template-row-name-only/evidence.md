# Evidence: LB-916, the template picker shows only each template's name

Run 2026-11-18, local dev server (`vite`, port 5191) on the QA backend, signed in as Vinay, window 1440x900.
Screenshots are on the Atlas ticket LB-916, not in git.

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| screen.request-form.template-row | http://localhost:5191/intake → New Request → Fill in a form → Our templates | each row shows the template's name only, no kind or version | Mutual NDA · One-way NDA · Master Services Agreement — short form · Data Processing Addendum · Order Form · Notice of Non-renewal (each row's whole text, nothing under the name) | pass | LB-916 comment, lb-916-picker.png |
| screen.request-form.remove-item | same, after ticking Mutual NDA and pressing Done | the chosen template's line shows its name and whose paper, no kind or version | Mutual NDA / Our paper | pass | LB-916 comment, lb-916-chosen.png |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: the change only drops text from a static label; it reads no key that can be empty | n/a | n/a | n/a | n/a |
| selector | none: the picker lists the app's templates the same way whatever workspace or filter the Intake page is on; nothing the change touches depends on a selector | n/a | n/a | n/a | n/a |

Also: `tsc -b` 0 errors; `oxlint` clean on RequestForm.tsx; `vitest run src/clavia/intake` 55 files, 653 tests passed.

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/intake/RequestForm.tsx | Intake → New Request → Fill in a form → Our templates (TemplatePicker rows), then Done (the chosen `items` line) | screen.request-form.template-row |

siblings: mx-tpk-row|PAPER_LABEL\.ours

| sibling | why no change |
|---|---|
| app/src/clavia/clavia.css | styles for the picker rows; no kind or version text lives there |
| app/src/clavia/intake/CompareDialog.tsx | its rows pick document versions to compare, not templates; the version is the thing being picked |
| app/src/clavia/shared/Menus.tsx | a shared list that draws whatever `sub` its caller gives; no caller passes a template's kind or version |

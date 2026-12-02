---
slice: slice.lb-1779-new-upload-line-no-word-files
round: 1
status: done
checked: [k.menu-line-reads-as-the-book-row]
---

# Case review: slice.lb-1779-new-upload-line-no-word-files, round 1

Rows checked: 1 (the first of the 1 not-one-way row in file order; there is no one-way row and no
`no one is part way through` line). One-way rows checked: 0.

Read: chg.md, cases.md, hard-parts.md, book:screens/part-3-templates.md
(screen.templates-list.new-upload), book:part-3-templates/feature-template-upload.md
(feat.template-upload.scope.dialog), the code quotes in app/src/clavia/templates/list
(NewTemplateMenu.tsx, found again on this branch), app/src/clavia/shared/Menus.tsx and
app/src/clavia/templates/chat/FileDialog.tsx.

Per row:
- k.menu-line-reads-as-the-book-row: `keep`, no question, two-way. The book row it names,
  screen.templates-list.new-upload, reads "Upload templates, with the line Upload one or more of your
  existing templates." The code's own line is `desc: 'Upload one or more of your existing templates as
  Word files.'`, so the answer keeps the row's name and drops only " as Word files" — the row's name is
  what the change must leave alone, and the review found the name read elsewhere
  (`/^(New template|Upload templates|Extract templates)$/.test(t.title)` in templateChat.ts), so renaming
  it would stop an Upload chat taking the name of the template it made. The dialog the row opens takes
  PDF as well as Word (`accept=".pdf,.doc,.docx"`), so the book's shorter line is the true one.
  Given/When/Then tried: a person opens the menu, reads the second row, presses it — the line they read is
  the menu's own words, and the dialog that opens accepts a PDF, so the line and the dialog now agree.
  Door: nothing is stored, sent or deleted, and nobody's rights change, so two-way is right.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | none | unclear | proto:prototype/src/modules.js "Upload one or more of your existing templates as Word files." — outside sample. The prototype keeps the longer line and is not changed by this slice. Not a fault: the prototype decides looks only, and the book row decides these words (prototype.md rule on behaviour), so the difference is allowed under B (a decided book row says otherwise). Recorded so the next reader of the prototype sees why the two differ. | no | open |

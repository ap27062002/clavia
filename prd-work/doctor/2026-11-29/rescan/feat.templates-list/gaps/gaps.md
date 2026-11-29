# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/private/tmp/claude-501/-Users-vinaykhatri-Desktop-legal-brain/9d4d9fd7-8df2-4700-b937-fcf059982671/scratchpad/lb-main/prd`
- As-built book: `none`
- Inventory: `/private/tmp/claude-501/-Users-vinaykhatri-Desktop-legal-brain/9d4d9fd7-8df2-4700-b937-fcf059982671/scratchpad/lb-main/prd-work/inventory.json`
- Made: 2026-11-29T10:04:00Z

**0 confirmed, 3 still to check, 6 dropped.**

## Counts

No confirmed rows by severity yet.

No confirmed rows by kind yet.

No confirmed rows by slice yet.

No confirmed rows by part yet.

## Still to check (3)

| id | kind | part | book id | code does | hint |
|---|---|---|---|---|---|
| missing-action:legal-template.clone | missing-action | part-3-templates | legal-template.clone | the inventory has no action legal-template.clone. The book marks it no-code-yet. | - |
| missing-action:legal-template.clone.r.no-published-version-no-clone-for-others | missing-action | part-3-templates | legal-template.clone.r.no-published-version-no-clone-for-others | the inventory has no action legal-template.clone, so this edge rule is not built either | - |
| missing-action:legal-template.clone.r.two-clones-at-once-make-two-copies | missing-action | part-3-templates | legal-template.clone.r.two-clones-at-once-make-two-copies | the inventory has no action legal-template.clone, so this edge rule is not built either | - |

## Dropped (6)

| id | reason |
|---|---|
| seed:legal-template-f-title-has-no | the target row is a book question, not a code gap: legal-template.f.title names no longest length, so no length the code allows or refuses can be wrong against it. The browser-only store takes any name (app:src/clavia/data/templateStore.ts "name: `${src.name} copy`,") |
| seed:legal-template-r-a-dialog-while | the target row is a book question, not a code gap: the book names no refusal Clone can reach and no words for it. No Clone dialog is built (legal-template.clone is ours: no-code-yet; the row menu has only a dialog-less Duplicate at app:src/clavia/templates/TemplatesListScreen.tsx "{ label: 'Duplicate', onSelect: (row) => duplicate(row.id) }"), and that missing action is already the row missing-action:legal-template.clone |
| seed:screen-template-clone-dialog-k-speed | the target row is a book question, not a code gap: the screen case points at another feature's speed target (target.templates-library-load where target.templates-list-load looks meant). The Clone dialog has no code yet, so no code can differ from it |
| seed:f-legal-comment-page-lists-no-dec-2026-11 | the target row is a book question, not a code gap: part-4's legal-comment fields table lists requestId, documentId and the rest but no playbookId, playbookClauseId or template id column; the fix is to the book page. Template threads are not built (legal-template-comment.add is ours: no-code-yet, already the row missing-action:legal-template-comment.add) |
| seed:f-legal-comment-page-lists-no-dec-2026-11-2 | book work, not a code gap: the same finding as seed:f-legal-comment-page-lists-no-dec-2026-11 (one finding, seeded once per id it names): the target row is a book question, not a code gap |
| seed:f-legal-comment-page-lists-no-q-legal-template | book work, not a code gap: the same finding as seed:f-legal-comment-page-lists-no-dec-2026-11 (one finding, seeded once per id it names): the target row is a book question, not a code gap |

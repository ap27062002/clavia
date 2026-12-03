---
id: tasks.lb-1987-create-new-review-table-page
kind: tasks
slice: slice.lb-1987-create-new-review-table-page
change: chg.2026-12-02.lb-1987-create-review-page
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1987-create-new-review-table-page

This is a build-only slice on the frontend: `cases.md` holds no required grid row, so `plan-tasks`'
`start.py` refuses for want of an agreed proof row. The plan below is the same shape the merged build-only
slices use, one row per piece of the change.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | The Create page `app/src/clavia/reviewTables/CreateReviewTablePage.tsx` and its logic `createPageModel.ts`: the back link, the heading with Clavia's quill, the ask box with chips, the + menu of two items (Upload files, Add from Repository), the drag target, Send, the refusal's words and the draft kept for the person | UI | screen.review-create-page, screen.review-create-page.plus-menu, screen.review-create-page.upload-files, screen.review-create-page.repository, screen.review-create-page.drop-files, screen.review-create-page.send, legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx | proof.review-tables-create-page-refuses-other-types (write-proofs for feat.review-table-start) | this PR |
| task.2 | The route `/review-tables/new` in `app/src/App.tsx`, behind `LegalOnly`, and New review table's Start from a template opening it | UI | screen.review-tables-list.new-start-from-a-template, screen.review-create-page | proof.review-tables-create-page-opens-from-start-from-a-template (write-proofs for feat.review-table-start) | this PR |
| task.3 | `app/src/data/reviewTables.ts`: Send makes the table through the one sample store and adds its chips as rows with their sources | UI | legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat | proof.review-tables-one-send-makes-one-table (write-proofs for feat.review-table-start) | this PR |
| task.4 | The Create page's own tests `app/src/clavia/reviewTables/CreateReviewTablePage.dom.test.ts` and `createPageModel.test.ts`: the two menu items, the refusal on a drop and a pick, Send on with text or a chip, the draft kept, and the chip's × | UI | legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen, legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip, legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | proof.review-tables-create-page-refuses-other-types (write-proofs for feat.review-table-start) | this PR |
| task.5 | The book rows the decision changes: the + menu's two items, its Repository item's name, its folder-source rows marked gone, the Add files menu's where cell, the refusal rule's smaller list, and `feat.review-table-start.scope.create-page`, carried by `dec.2026-12-03.the-create-pages-plus-menu-has-two-items` | book | screen.review-create-page.plus-menu, screen.review-create-page.repository, screen.review-create-page.sharepoint, screen.review-create-page.google-drive, screen.review-add-files-menu, legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types, feat.review-table-start.scope.create-page | proof.review-tables-create-page-plus-menu-has-two-items (write-proofs for feat.review-table-start) | this PR |

## Not run
None: this slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test
Studio case.

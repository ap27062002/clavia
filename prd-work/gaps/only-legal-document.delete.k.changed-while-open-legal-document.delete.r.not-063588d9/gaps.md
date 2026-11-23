# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd`
- As-built book: `none`
- Inventory: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd-work/inventory.json`
- Made: 2026-11-23T19:09:06Z

**1 confirmed, 0 still to check, 1 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 1 |

| kind | rows |
|---|---|
| rule-differs | 1 |

| slice | rows |
|---|---|
| slice.legal-document-delete | 1 |

| part | rows |
|---|---|
| unplaced | 1 |

## Confirmed: normal (1)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| seed:f-2026-11-21-a-deleted | rule-differs | legal-document.delete.k.changed-while-open | n/a: the request page reloads its document list after the delete call, so the deleted document simply disappears from the tab | After Legal Document \| Change answers ok, doDeleteDoc only marks the documents read stale (refresh, a React Query invalidate of the gated Legal Intake \| List Documents read); nothing takes the deleted document out of what the tab shows. The tab draws only the rows of that re-read, so a re-read that still returns the row (as QA saw in R-20) keeps it on screen, and a re-read that fails keeps the old rows, the deleted one included, under an error line (docsView: rows?.length gives kind list with a reason). | fe:clavia/intake/RequestPage.tsx "refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalComment, ENTITY.legalRequest)" | slice.legal-document-delete |

## Dropped (1)

| id | reason |
|---|---|
| missing-action:legal-document.delete | code does what the target says; the inventory holds the document delete under action legal-document.change (Legal Document \| Change v26, op delete), started from screen.request-page.do-delete-doc at fe:clavia/intake/RequestPage.tsx "onConfirm={() => void doDeleteDoc(confirmDeleteDoc)}"; v26 deletes the comment threads (n_cmtGone) and the document row by id (n_docGone). The full list's drop of this row still holds. |

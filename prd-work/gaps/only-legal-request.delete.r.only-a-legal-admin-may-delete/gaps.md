# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd`
- As-built book: `none`
- Inventory: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd-work/inventory.json`
- Made: 2026-11-23T19:04:53Z

**1 confirmed, 0 still to check, 2 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 1 |

| kind | rows |
|---|---|
| access | 1 |

| slice | rows |
|---|---|
| slice.legal-request-delete | 1 |

| part | rows |
|---|---|
| part-4-requests | 1 |

## Confirmed: normal (1)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| seed:f-2026-11-23-delete-gate-dec-2026-11 | access | legal-request.delete.r.only-a-legal-admin-may-delete | A legal admin deletes any request, the assignee deletes the one assigned to them, and nobody else sees Delete. If the caller is neither a legal admin nor the person the request is assigned to, the system shall refuse the delete with "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted." before it deletes anything, and shall show Delete, on the request menu and on a list row, to nobody but those two. | Legal Intake \| Delete Request v23 allows only a caller holding both the Legal side role and the Admin level role; it never reads the request's assignee, so a Senior or Junior assignee is refused, and the refusal says 'Only a legal admin can delete a request', naming the admin alone. Both screens draw Delete from isLegalAdmin(signedIn) alone (RequestPage.tsx and IntakeListScreen.tsx: const mayDelete = isLegalAdmin(signedIn)), so the assignee never sees Delete. | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "Only a legal admin can delete a request" | slice.legal-request-delete |

## Dropped (2)

| id | reason |
|---|---|
| missing-action:legal-request.delete | code does what the target says; the inventory files it as legal-comment.legal-intake-delete-request, filing the hard delete under the legal-comment thing, so find.py did not see it as legal-request.delete. Code does what the target says: both Delete controls call Legal Intake \| Delete Request v23 (fe:data/intakeActions.ts "id: LEGAL_DELETE_REQUEST.id,", started from fe:clavia/intake/RequestPage.tsx "onConfirm={() => void runDelete({ id: r.id, key: r.request_k" and fe:clavia/intake/IntakeListScreen.tsx "onConfirm={() => void removeRow(confirmRow)}"), which refuses while a contract opened from the request exists and deletes the thread, documents, versions and comments, then the request row, for good. |
| seed:f-2026-11-23-delete-gate-legal-request-delete | same as seed:f-2026-11-23-delete-gate-dec-2026-11 (one finding, f.2026-11-23-delete-gate-is-still-admin-only, seeded twice from its two named ids) |

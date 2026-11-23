# gap-confirmer-lb1022-p4 notes (part-4-requests)

## Rows
- missing-action:legal-request.delete — dropped, same as inventory action
  `legal-comment.legal-intake-delete-request` (Legal Intake | Delete Request, 6ae43df83687116aedfd403d, v23).
  Both screen controls call it (RequestPage.tsx runDelete, IntakeListScreen.tsx removeRow via
  useDeleteRequest in data/intakeActions.ts). The full gap list already holds it dropped; that still holds.

## Book / inventory work
- The inventory names the hard delete under thing `legal-comment` (id legal-comment.legal-intake-delete-request,
  verb delete) though it deletes legal_request rows. That misfiling is why find.py reports
  missing-action:legal-request.delete each run. The inventory id should map to legal-request.delete
  (e.g. an `old_ids`/alias on the book page, or a thing guess that prefers legal_request among `writes`).
- The candidate's "Also" text (crossing / no-change siblings) is not a code gap of this row; the no-change
  sibling row is already in gaps.json as dropped (sibling-differs:legal-request.delete.no-change).
- Who may: the automation refuses anyone who is not a legal admin
  ("Only a legal admin can delete a request, so nothing was deleted."), while the page front matter says
  who_may: [actor.legal-admin, actor.lawyer]. That is the unplaced/delete-gate agent's row
  (legal-request.delete.r.only-a-legal-admin-may-delete); not written here.

## Could not place
- none

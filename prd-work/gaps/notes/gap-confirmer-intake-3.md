# gap-confirmer-intake-3 notes

List: prd-work/gaps/todo/part-4-requests-3.json (22 rows, the `obj-lb-request` pages).
Result: 4 confirmed, 18 dropped, 0 added. No one-way-door row. Every id was placed.

## What I confirmed

The 4 `stale-code` rows. Each old automation is still saved and still writes OBJ_lb_request.
Nothing starts them:

- All 4 have a CALLABLE trigger.
- No screen calls them. The app calls the `Legal Intake | ...` set
  (`fe:data/intakeActions.ts "LB-72: Intake writes go to the agent team"`).
- No AI agent calls them. I searched `backend/entities/ai_agent` and `app/src` for their ids.
- In `backend/.nebula/wiring.json`, the only calls are `LB | intake.create_request` calling
  `check_details` and `route_request`. Nothing calls `create_request` or `change_status`.

Severity is `normal`: nothing runs them, so nobody is part way through them.
Deleting them is the person's call (LB-74). The rows only say they are not used.

## What I dropped, and why

The 18 screen-text rows sit on a removed page. Each now falls in one of 3 groups:

- **Fixed in the live code (9):** assign.t.picker (the You mark now ships),
  change-status.t.reopen, change-status.t.status-menu, change-status.t.waiting-side,
  check-details.t.ai-summary, check-details.t.nothing-missing, create-request.t.ai-submit,
  route-request.t.no-match, route-request.t.reroute.
- **Same as a live page row (7):** assign.t.list-picker, assign.t.menu-label (the row itself says
  the finding no longer holds), delete.t.menu-item, delete.t.no-warning, delete.t.row-item,
  change-status.t.cancelled, create-request.t.submit.
- **Control gone, or book question (2):** check-details.t.check-what-is-missing (now a
  "Check again" button on the stored list), route-request.t.unassigned (its rule is removed;
  book work below).

## For the other agents (live pages)

- **Delete is a soft delete now, against a decided rule.** Both delete controls call
  `useSoftDeleteRequest` (`fe:clavia/intake/RequestPage.tsx`, `fe:clavia/intake/IntakeListScreen.tsx`).
  The code says it overrides `dec.2026-10-28.delete-is-a-hard-delete`, on the call of
  `dec.2026-10-30.delete-is-reversible-for-now`, pending the PM
  (`fe:data/intakeActions.ts "IT OVERRIDES A DECIDED PM RULE"`). The dialog now says "It is not
  gone". `legal-request.delete.t.menu-item` still quotes the hard-delete words. This belongs to the
  agent with `legal-request.delete` (list part-4-requests-1).
- **`legal-activity.legal-intake-update-field.t.status-option-cancelled` is stale.** It says "the
  option has no code". The menu offers Cancelled today (`fe:clavia/intake/common.tsx "'cancelled',"`).
  For the agent with list part-4-requests-2.

## Book work

- The live book has no action page for check details or route request on `legal_request`
  (list part-4-requests-1 has them as `stale-code`). So the rules on the removed
  `obj-lb-request.lb-intake-check-details` and `...lb-intake-route-request` pages have no live id.
  The about page says they are "owed a new id". Until then, nothing in the live book checks them.
- `obj-lb-request.lb-intake-route-request.t.unassigned` asks the list to tell "never routed" from
  "no rule fitted". Its rule is `status: removed`, and no decided rule says so. If the PM wants it,
  it needs a live rule. Today both show "Unassigned".
- The 4 stale-code candidates say "the target book has no page". The pages exist with
  `status: removed`. find.py should say "the page is removed" instead.

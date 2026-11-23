# gap-confirmer-lb1022-unplaced

List: todo/unplaced.json (2 seeded rows from f.2026-11-23-delete-gate-is-still-admin-only).

## Placement
- Both seeds placed on `legal-request.delete.r.only-a-legal-admin-may-delete` (prd/part-4-requests/legal-request/delete.md), part `part-4-requests`.
- Slice `slice.legal-request-delete`, feature `feat.intake-work.scope.prototype-controls` (the action's `feature:` front matter, and what gaps.json uses for `missing-action:legal-request.delete`). Level blank: the rule names none.
- Seed 1 confirmed, kind changed `missing-action` -> `access` (who may delete differs from the target; the action exists). Severity `normal`: the code refuses the assignee; it does nothing irreversible itself.
- Seed 2 dropped: same gap as seed 1 (one finding seeded once per id it names).

## Evidence (code on origin/main)
- `Legal Intake | Delete Request` highest saved version is 23 (`6ae43df83687116aedfd403d_23.json`). Code line 45: allows only `HOLDS_T(roleText, LEGAL_SIDE_T) && HOLDS_T(roleText, ADMIN_LEVEL_T)`; nothing reads the request's assignee. Line 46 refusal: "Only a legal admin can delete a request, so nothing was deleted." (target wording names the assignee too).
- `app/src/clavia/intake/RequestPage.tsx` line 1070 and `IntakeListScreen.tsx` line 279: `const mayDelete = isLegalAdmin(signedIn)`.

## One-way doors
- None marked. The code's gap is a refusal, not an irreversible act. Worth the PM's eye anyway: the fix itself hands the non-atomic hard delete (the page's own note: a part-way failure leaves rows gone for good) to Senior and Junior assignees for the first time. That is a permissions door the PM already decided (dec.2026-11-23); the build should keep the S-29 envelope block and the contract block for the assignee path too.

## Book work
- delete.md section 1 and the rule's note say "Both ends still test the Legal team's id rather than the side role" / "the code still tests the Legal team's id and the Admin role id it holds itself". Stale: v23 reads side and level role ids from `legal_intake_settings.legalAccess` (code lines 1-7, 45). The book note should be updated.
- The rule's `sources:` quote `6ae43df83687116aedfd403d_2.json`; the live version is 23.
- Stale code comment (not a gap, for the builder): RequestPage.tsx around line 4462 still says Delete is "Offered only to a lawyer or a legal admin" and that the who-may question "is still open".

## Could not place
- None.

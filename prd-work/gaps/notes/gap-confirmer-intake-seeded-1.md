# gap-confirmer-intake-seeded-1 notes (2026-11-03)

41 rows: 11 confirmed, 30 dropped, 0 added. check.py --draft: 0 block lines.

## Book work

- **legal-request.delete who_may disagrees with a decision.** The page says lawyer and legal admin. The PM answered legal admin only. dec.2026-10-31.intake-people-are-platform-users widened it to any signed-in user, and the code follows that. A person must settle which one stands (one-way door: permissions, deleting data).
- **The legal-side picker rule lives on a removed page.** obj-lb-request.assign.r.only-the-legal-side-may-be-picked is decided, but obj-lb-request/assign.md has status removed. The live action (legal-activity.legal-intake-update-field) has no rule saying who may be picked. I placed the picker row on that action. The rule should move to it.
- **No create-request rule for an empty checklist.** The finding names `a-check-that-could-check-nothing-leaves-the-list-alone` on the create page, but no such heading exists there. I placed the row on `…r.a-draft-must-be-ready`. The create page needs the rule that Check Details and Update Draft already have.
- **clavia_agent has no saved export.** Only legal_brain_word_agent is in backend/entities/ai_agent. The CLAUDE.md rule says every backend entity is saved. The row can not be checked from code until it is.
- **Route Request has no take-turns logic.** The gated create passes a fixed route, and Route Request (6ae3110f…_4) has no "turns" code. So a routing rule that says to take turns may never take turns now. Not checked against a book rule; worth a look by the triage/route agent.
- **Dead code in the old chat path.** chatStore.ts `requestThread`, `requestTurn`, RequestArtifact `SubmitButton` and requestDraft `needsDoc`/`ready` have no caller since Submit with AI moved to /assistant. A stale-code row for part-1-chat or part-4.

## Pairs with other lists (a person drops one after the join)

- seed:legal-request-delete-is-shown-to-dec-2026-10 and rule-differs:obj-lb-request.delete.t.menu-item / t.row-item (part-4-requests-3).
- seed:legal-request-the-assignee-picker-offers and rule-differs:obj-lb-request.assign.t.picker / t.list-picker (part-4-requests-3).
- seed:legal-request-the-prototype-s-status (dropped) and rule-differs:obj-lb-request.lb-intake-change-status.t.cancelled, missing-screen-control:screen.request-page.status-option-cancelled.
- seed:legal-request-the-row-menu-offers (dropped) and rule-differs:obj-lb-request.lb-intake-change-status.t.reopen, missing-screen-control:screen.intake-list.row-reopen.
- seed:legal-request-the-list-offers-a (dropped) and missing-screen-control:screen.intake-list.view-following.
- seed:legal-request-a-check-that-reads (dropped) and rule-differs:obj-lb-request.lb-intake-check-details.t.nothing-missing.
- seed:legal-request-submit-with-ai-never (dropped) and rule-differs:obj-lb-request.lb-intake-create-request.t.ai-submit.
- seed:legal-request-the-ai-summary-said (dropped) and rule-differs:obj-lb-request.lb-intake-check-details.t.ai-summary.
- seed:legal-request-legal-intake-create-request and rule-differs:legal-intake-settings.legal-intake-create-request.t.submit (part-4-requests-4), if that row is about who may submit.
- seed:legal-request-the-requester-view-says and rule-differs:screen.requester-portal.not-ok-answer (both in this list, same slice; both name the documents read).

## Ids I could not place

None. Every row has a book id and a part.

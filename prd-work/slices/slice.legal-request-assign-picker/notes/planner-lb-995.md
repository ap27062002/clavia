# Notes: planner-lb-995

- Proof rows missing (to the proofs step, not decide-cases): legal-activity.legal-intake-change-deal-team.k.assignee-under-another-name (hp.assignee-row-matched-by-name), legal-activity.legal-intake-update-field.k.side-read-answers-empty (hp.side-read-empty-passes-as-nobody), the assignee's own Deal Team row (hp.assignee-own-row-two-answers). proof.lb995-the-assignee-picker-and-the-server-offer-nobody-when-the-legal-side-is-unread-or-empty is still draft.
- No row missing from cases.md that I can see. legal-activity.legal-intake-update-field.k.holder-off-the-legal-side may grow backend rows once q.legal-request-assign-old-non-legal-owners is answered (the automations that grant the assignee's rights); that goes back to decide-cases then.
- The v34 export task (task:auto-update-field-save-v34-export) carries the ripple row legal-activity.legal-intake-update-field~legal-request.l.assignee, because that row's source quote is the stale _12 export (hp.export-older-than-qa).
- sync_items.py and the solution refresh were skipped on the coordinator's order (backend/ is another agent's); skills_todo.py was not run because it writes outside the slice folder.

---
finder: code
slice: slice.lb-867-legal-raises-its-own
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The raiser is the caller, not the submitter | the wrapper accepts a submitter who is not the caller, so the check reads the run's user and their teams, never `submitter` | be:6ae307518ca2527ac1dab5bb "Stored cleanly, so route it?" |
| code.2 | Team membership can be static or dynamic | the caller check reads the static, dynamic and user groups, and the team id comes from `legalAccess.legalTeamId` with the known id as fallback | backend/docs/automations/legal-intake-create-request-legal-raises.md |
| code.3 | A failed owner write must not leave a half-made request | the owner is read back; a missing or different owner fails the run into the LB-93 undo | backend/docs/automations/legal-intake-create-request-legal-raises.md |
| code.4 | Route Request must not run at all for a legal raiser | its guard reads only `triaged`, so it would overwrite the owner; the wrapper skips the call instead | be:6ae3110f56c6807dc1e6dbdf "triaged && !onPurpose" |
| code.5 | The confirmation read only Route Request's answer | with no routing it would say "It waits in Unassigned."; it now falls back to the stored row's `assigneeName` | fe:clavia/intake/RequestForm.tsx "created.route?.assigneeName ?" |
| code.6 | Existing test rows assume a routed caller | rows r1-r11 need a runner not on the Legal team, and r12-r14 need one who is; the test file note says so | tests/automations/6ae307518ca2527ac1dab5bb.json |

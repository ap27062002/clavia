---
nebula: 3
slug: "lb-1324-routing-line-brothers"
name: "Get Request and Before Turn keep the routing line on the server (LB-1324 brothers)"
summary: "Legal Intake | Get Request v43 no longer sends a reader outside legal an internal line just because they wrote it (or Clavia wrote it for them), as List Activity (gated) v35. Legal Intake | Before Turn needs the same change but QA's compiler refuses to save it; it waits on the backend owner."
entities: [{"kind":"automation","name":"Legal Intake | Get Request"},{"kind":"automation","name":"Legal Intake | Before Turn"}]
planIds: []
updatedAt: "2026-12-01T00:00:00.000Z"
---
## What changed (QA, 2026-12-01)
Built on QA (`qa.unifyapps.com`), solution Legal Brain `e_6af4bf612d067e7ff85c719f`. UAT has none of this.
Slice: `prd-work/slices/slice.lb-1324-routing-line-brothers/`. Book: legal-activity.r.the-routing-line-is-kept-and-not-shown.

| Automation | id | Version | Deployed | Change |
|---|---|---|---|---|
| Legal Intake \| Get Request | 6adca357a9322f77ca4a339d | v43 (was v42 saved, definition 41 live as deploy 33) | deploy #34 | `n_assemble`'s `actSeen` used to keep for a reader outside legal every line whose `who.userId` or `who.onBehalfOf.userId` is the reader, internal or not. Now that writer clause also needs `ownOk(a)`: `internal == false`, no `internal` mark, or a `replyTo` (List Activity (gated) v35's exact test). The mention clause, the requester clause and legal's read are unchanged. |
| Legal Intake \| Before Turn | 6adcef0b3eb44e40e00be9a4 | v148, unchanged | deploy 121, unchanged | **Not changed: QA's compiler refuses to save it** (below). |

Get Request's inputs and answer are unchanged (`{ok, error, request, documents, people, activity, counts, comments, summary}`); a reader outside legal gets fewer activity rows. Callers: Clavia's `get_request` agent action (`e_6ae47738854fc532385f40dd`) and the Clavia Legal App (the app's request page reads `Legal Intake | Get Request (gated)` instead). Data sources cannot be linked to a solution.

Get Request was `standard: true` on QA. The flag was cleared with the helper `LB-599 QA unstandard playbook.archive (Claude, temp, delete me)` 6afb30065d7fcf776683ccb1 (its allow-list already held this id): find run 6b0df3de3f3b26613f92de92 (true), clear run 6b0df3f23f3b26613f92e029, read back false 6b0df3f33f3b26613f92e048 and again before deploy 6b0df85d3f3b26613f933e7c. A later import can set it again and put the old code back.

Export: `backend/entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json` (replaces `_40`; the one book quote moved by `repoint_quotes.py --scope`). It is the raw definition read back from QA after deploy 34.

Solution link: already linked directly to the QA solution Legal Brain (read back with `find_entity_solutions`, 2026-12-01).

## Before Turn: the change that waits (needs-backend)
`compile_and_save_workflow` on Before Turn v148 is refused with errors in steps this change does not touch:
`n_mdSet` (set_session_variable with the `{ua_taskExecutionModel: ...}` map: REQUIRED_INPUT_MISSING field_name and UNKNOWN_INPUT_KEY),
`n_draft` (a filter on `properties.thread.last.caseId`: INVALID_FILTER_COLUMN, `thread.last` is not a declared sub-field of legal_request),
and six Groovy steps holding the text `'{{'` (MALFORMED_PILL; `'{' + '{'` passes). `raw()` does not get past the first two.
The QA test user hk2 has no EDIT on the automation, so the builder's save endpoint refuses the raw definition too.
Whoever can save it (the builder, as a user with EDIT) makes this change in `n_brief` and in `n_note`, nothing else:

```groovy
List EV_OPEN = ['submit', 'status', 'team', 'version', 'field', 'assign']
// LB-1324: a line the reader wrote (or Clavia wrote for them) that is marked internal is theirs to hear only when it is their reply
// under a line, so the routing line never reaches Clavia's brief for a reader outside legal (legal-activity.r.the-routing-line-is-kept-and-not-shown)
def ownOk = { Map a -> a.internal == false || a.internal == null || a.replyTo != null }
def lineSeen = { Map a -> legalRd || (readerRd && (((str(asMap(a.who).userId) == readerRd || str(asMap(asMap(a.who).onBehalfOf).userId) == readerRd) && ownOk(a)) ||
    asList(a.mentions).any { str(asMap(it).userId) == readerRd })) || (askerRd && (a.internal == false || (a.internal == null && EV_OPEN.contains(str(a.ev))))) }
```

Then test-run it with `{agentId: "clavia_agent", caseId: "e_6b0df677bd719918f3b77992"}` as a user outside legal: the brief's "Latest activity" must list L10 and L9 only (today it also lists L8 and both "could not route this request" lines, run 6b0df6b03f3b26613f931bd3), and hk2's brief must stay whole (run 6b0df67abd719918f3b7799f).

## Test runs (QA)
Fixture: "QA test only - LB-1324 brothers R1 requester read", RQ-91324 (e_6b0df39ed35a2d505df3aab7), raised by 19752 (no Legal side role, no Admin role), assigned to hk2 (531623, Legal side and Admin), with lines L1 submit, L2 legal's reply marked for the requester, L3 internal note naming 19752, L4 internal note naming nobody, L5 19752's reply under L3 (internal, replyTo), L6 routing line by Clavia for 19752, L7 routing line with 19752 as writer, L8 internal Clavia note for 19752 naming nobody, L9 19752's own field line (no mark), L10 19752's reply under L2 (marked false).

| Case | Before (v42 / definition 41) | After (v43) |
|---|---|---|
| RQ-91324 as 19752 | 6b0df3bc3f3b26613f92d90d: L10 L9 L8 L7 L6 L5 L3 L2 L1 | test 6b0df40e3f3b26613f92e305, 6b0df60a3f3b26613f930f5f; deployed 6b0df8693f3b26613f933f8e: L10 L9 L5 L3 L2 L1 |
| RQ-2799 as 19752 (real routing line by Clavia for 19752) | deployed 6b0df4aa3f3b26613f92f16f: version, "could not route this request" (internal), submit | test 6b0df4893f3b26613f92ede1; deployed 6b0df8f33f3b26613f934b0e: version, submit |
| RQ-2749 as 19752 (routing line with 19752 as writer) | | test 6b0df4903f3b26613f92ee84: version, submit |
| RQ-91324 as hk2 (legal), through Clavia's get_request on screen | | deployed 6b0df94fbd719918f3b77a15: all ten lines |
| an id that does not exist / no id | | 6b0df4983f3b26613f92efd0 / 6b0df49b3f3b26613f92f019: Request not found |
| LB-1324's request B (19752 on the deal team, no number) | | 6b0df4973f3b26613f92efb5: Request not found (pre-existing: a request with no number counts as a draft) |

Screen (worktree dev server localhost:5724 → QA, signed in as hk2): the request page of RQ-91324 shows its activity as before; on `/intake/RQ-91324/ask` two chat turns answered normally (chat e_6b0df677bd719918f3b77992), the second through get_request listing all ten lines.

Test records (QA): legal_request e_6b0df39ed35a2d505df3aab7; legal_activity e_6b0df3aad35a2d505df3b028 to e_6b0df3aad35a2d505df3b02f, e_6b0df3b2d35a2d505df3b071, e_6b0df3b2d35a2d505df3b072. User 531502 ("QA Legal Admin") is named in text only.

## Not built / left open
- Before Turn (above): needs a user with EDIT, or a compiler fix, to save.
- Pre-existing: Get Request counts a request with no number as a draft, so a deal-team member of such a request is refused.
- The uacode copy of Get Request lacks this change; a sync from it would undo it on QA.

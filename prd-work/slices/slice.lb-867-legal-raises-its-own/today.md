---
slice: slice.lb-867-legal-raises-its-own
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb867
made_at: 2026-11-17T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-17.lb-867-legal-raises-its-own
---

# Today: every request is routed, whoever raises it

The code was read on origin/main before the change: app/src/clavia/intake/RequestForm.tsx, the
saved export of the gated Create Request (backend/entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json)
and of Route Request (backend/entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json). On QA the
gated Create Request was read live at v14 before it was changed (backend/docs/automations/legal-intake-create-request-legal-raises.md).

## 1. The ask
> a request raised by a legal team member is auto assigned to that user

(pm:request-2026-11-15-legal-raises-its-own.md, Atlas LB-867.) Follow-ups answered by the PM on
LB-867, 2026-11-16: "leave the request alone"; "the person who raised it gets it if they are from legal team".

| gap id | kind | book id | code does |
|---|---|---|---|
| (none: a feature) | | | |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | the raiser on the Legal team owns the request as it is stored | t.01, t.02 |
| legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | no routing rule runs over a request legal raised | t.01, t.03 |
| legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | routing for anyone else; unchanged | t.03 |
| legal-intake-settings.legal-intake-create-request.t.submitted-toast | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | the confirmation names who has the request | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:6ae307518ca2527ac1dab5bb (Create Request, gated) | v7 export; QA live v14 | v7 | yes | stores the request, then always calls Route Request at "Stored cleanly, so route it?" |
| be:6ae3110f56c6807dc1e6dbdf (Route Request) | v4 export | v4 | yes | first matching rule decides owner, handling, due date and rule name; sets triaged |
| fe:clavia/intake/RequestForm.tsx | n/a | n/a | yes | the confirmation names `route.assigneeName`, else says it waits in Unassigned |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every stored request is routed: the wrapper calls Route Request whoever the caller is. | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | be:6ae307518ca2527ac1dab5bb "Stored cleanly, so route it?" | no |
| t.02 | The owner comes only from a rule's assign_to; nothing reads whether the caller is on the Legal team. | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | be:6ae3110f56c6807dc1e6dbdf "hit.assign_to) : ''" | no |
| t.03 | Routing writes handling, due date, rule name and triaged for every request it runs on. | legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing | be:6ae3110f56c6807dc1e6dbdf "triaged && !onPurpose" | no |
| t.04 | The confirmation reads only Route Request's answer for the owner's name. | legal-intake-settings.legal-intake-create-request.t.submitted-toast | fe:clavia/intake/RequestForm.tsx "created.route?.assigneeName ?" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep `6ae307518ca2527ac1dab5bb` and `useCreateRequest` across app/src | 2 (RequestForm.tsx, ChatRequestArtifact.tsx) |
| shared-code | the form and chat Submit both call the gated wrapper | 1 |
| stored-json | `submitter` is a JSON object on the row; the owner is `assignee` + `assigneeName` | 1 |
| history | the routing run writes an `assign` activity line | 1 |
| address | n/a: nothing in a URL | 0 |
| setting | the Legal team id is `legal_intake_settings` `legalAccess.legalTeamId` | 1 |

### Found
(none beyond the table)

## 6. Book and code disagree
The book now says a request legal raises is its raiser's and is not routed (t.01, t.02, t.03). The
code routes every request. This is a feature: the book rows came first, from the PM.

## 7. Already true?
Answer: no. t.01, t.02 and t.03.

## 8. Open points for decide-cases
(none: the PM answered both follow-ups on LB-867. Who may press Assign is unchanged
(dec.2026-11-02.who-may-change-a-request); no stored field is added.)

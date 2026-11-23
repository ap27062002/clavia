---
slice: slice.legal-request-rules
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1023
made_at: 2026-11-23T19:48:36Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: who may read a request, and what a level adds

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.roles-widen-who-may-read | rule-differs | legal-request.r.roles-widen-who-may-read | The gates read the Senior and Junior level role ids only to check the setting is filled; no read uses the Senior level, so no Senior gets their reportees' requests (no reporting-line store exists). And level is ignored on the Legal side: a Legal Senior or Legal Junior reads every request, because seesAll is true for anyone holding the Legal side role; only a Non-Legal Admin is widened by level. |
| rule-differs:legal-request.r.who-may-read-a-request | rule-differs | legal-request.r.who-may-read-a-request | Every gated read (List Requests v21, Get Request v23, List Activity v22, List Documents v24, List Comments v22) lets anyone holding the Legal side role read every request, its thread and documents, whether or not they are on it; the base test for everyone else is submitter or deal team only, and never the assignee. |

Both rows were found by scan-gaps on 2026-11-23, after dec.2026-11-23.a-level-narrows-which-requests-a-person-reads took the blanket legal read away (Atlas LB-1023, role test rows R-01 and R-30). The line caught them itself, so this is a bug slice with no hunt (LINE.md, "A bug the line caught itself").

**The code has moved since the gap rows were written.** Commit 274b9388 (2026-11-23) deployed new versions of the five gated reads on QA: List Requests v22, Get Request v24, List Activity v23, List Documents v25, List Comments v23. Their sources are kept in `backend/docs/access-rollout/after/`, and the versions they replace in `backend/docs/access-rollout/before/`. `backend/entities/` still holds the older exports (v21, v23, v22, v24, v22), so this file reads the `after/` sources, which are what runs on QA. The claims below are about the new versions.

Seeds given to find_touched.py: legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request | part-4-requests/legal-request/00-about.md | reads | thing of both seed rules; no field or state of it changes | n/a: the reads write nothing on the request |
| legal-request.r.who-may-read-a-request | part-4-requests/legal-request/00-about.md | changes | seed: the base test is the requests a person is on, legal included; the code now follows it in the five gated reads, but two other reads still let the legal side read every request | t.02, t.03, t.05, t.06, t.08, t.09, t.11, t.12 |
| legal-request.r.roles-widen-who-may-read | part-4-requests/legal-request/00-about.md | changes | seed: an Admin of either side reads every request (built); a Senior adds their reportees (not buildable: no reporting line); its note still says the level layer has no code | t.01, t.04, t.07, t.10, t.13, t.15 |
| legal-request.x.the-three-groups-who-may-read | part-4-requests/legal-request/00-about.md | changes | added by reader: the example of the base rule still says Ana, a lawyer with no part on RQ-1052, reads it because she is legal; the rule and the code now say she does not | t.14 |
| legal-request.r.a-junior-reports-to-one-named-senior | part-4-requests/legal-request/00-about.md | reads | added by reader: it is the reporting line the Senior's reportee half needs; the book builds it later in the flow, and nothing stores it | t.10 |
| legal-request.r.a-person-is-one-team-and-one-role | part-4-requests/legal-request/00-about.md | reads | added by reader: every gate reads the side and level role ids from the settings row's legalAccess, as this rule says; nothing in it changes | t.01, t.03 |
| legal-request.f.deal-team | part-4-requests/legal-request/00-about.md | reads | added by reader: the base test reads dealTeam[].userId, a person id kept inside JSON | t.02 |
| legal-request.f.assignee | part-4-requests/legal-request/00-about.md | reads | added by reader: the base test now reads the assignee, which the old reads never did | t.02, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts | 22 | 22 | yes | added by reader: Legal Intake \| List Requests (gated) v22, the source deployed on QA by 274b9388; builds the list filter |
| be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts | 24 | 24 | yes | added by reader: Legal Intake \| Get Request (gated) v24; picks the one request a caller may read |
| be:docs/access-rollout/after/6ae7293a2d67f044dba61625_v23.ts | 23 | 23 | yes | added by reader: Legal Intake \| List Activity (gated) v23; the thread gate |
| be:docs/access-rollout/after/6ae7293d2d67f044dba6168a_v25.ts | 25 | 25 | yes | added by reader: Legal Intake \| List Documents (gated) v25; the documents gate |
| be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts | 23 | 23 | yes | added by reader: Legal Intake \| List Comments (gated) v23; the comments gate |
| be:docs/access-rollout/before/6ae72a5f6c50a7193ca4b114_v21.ts | 21 | 21 | yes | added by reader: List Requests v21, the version the gap row read; kept to say what changed |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json | 24 | 24 | yes | added by reader: Legal Intake \| Get Request (not the gated one); its "may act" test still lets the legal side in on every request |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json | 16 | 16 | yes | added by reader: Legal Intake \| Request Summary; the same "may act" test as Get Request |
| fe:data/gatedReads.ts | n/a | n/a | yes | added by reader: the app's one map from each screen read to its gated data source |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the side picks the legal or the requester view of a request the server let through |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | List Requests v22 lets a caller list every request only when they hold an Admin level role, whatever their side. | legal-request.r.roles-widen-who-may-read | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "var seesAll = holds(ADMIN_LEVEL)" | yes |
| t.02 | For anyone else, List Requests v22 lists only rows whose submitter, deal team member or assignee is the caller. | legal-request.r.who-may-read-a-request | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "field: 'properties_assignee', values: [uid]" | yes |
| t.03 | List Requests v22 still works out whether the caller is on the Legal side, but only hands it back; it no longer widens the list. | legal-request.r.who-may-read-a-request | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "out.isLegal = holds(LEGAL_SIDE)" | yes |
| t.04 | Get Request v24 sees every request only for an Admin level role, whatever the side. | legal-request.r.roles-widen-who-may-read | be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts "res.seesAll = HOLDS_T(roleText, ADMIN_LEVEL_T)" | yes |
| t.05 | Get Request v24 hands a submitted request to its submitter, assignee or a deal team member; a draft only to its submitter or an Admin. | legal-request.r.who-may-read-a-request | be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts "(all \|\| mine \|\| asg \|\| team)" | yes |
| t.06 | List Activity v23 lets in an Admin, the submitter, the assignee or a deal team member, and nobody else. | legal-request.r.who-may-read-a-request | be:docs/access-rollout/after/6ae7293a2d67f044dba61625_v23.ts "(seesAll \|\| submitter \|\| assignee \|\| dealTeam)" | yes |
| t.07 | List Activity v23 still reads the Legal side to decide which lines a reader past the gate sees. | legal-request.r.roles-widen-who-may-read | be:docs/access-rollout/after/6ae7293a2d67f044dba61625_v23.ts "boolean legal = signedIn && ACCESS_SET_T && HOLDS_T(roleText, LEGAL_SIDE_T)" | yes |
| t.08 | List Documents v25 lets in an Admin, the submitter, the assignee or a deal team member, and nobody else. | legal-request.r.who-may-read-a-request | be:docs/access-rollout/after/6ae7293d2d67f044dba6168a_v25.ts "(seesAll \|\| submitter \|\| assignee \|\| dealTeam)" | yes |
| t.09 | List Comments v23 lets in an Admin, the submitter, the assignee or a deal team member, and nobody else. | legal-request.r.who-may-read-a-request | be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts "(seesAll \|\| submitter \|\| assignee \|\| dealTeam)" | yes |
| t.10 | The Senior level role ids are read only to check the setting is filled in; no read widens a Senior by their reportees, and no store holds a reporting line. | legal-request.r.roles-widen-who-may-read | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "SENIOR_LEVEL.length > 0" | no |
| t.11 | Legal Intake \| Get Request (not gated) still lets anyone on the Legal side act on any request, drafts included, whether or not they are on it. | legal-request.r.who-may-read-a-request | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json "boolean seesAll = legal \|\| (signedIn" | no |
| t.12 | Legal Intake \| Request Summary has the same test, so the legal side still reads any request's summary. | legal-request.r.who-may-read-a-request | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json "boolean seesAll = legal \|\| (signedIn" | no |
| t.13 | The request page sends anyone not on the Legal side to the requester view; the server's reads decide whether they see the request at all. | legal-request.r.roles-widen-who-may-read | fe:clavia/intake/RequestPage.tsx "const view = requestView(signedIn)" | yes |
| t.14 | A lawyer on no part of a request is not listed it: the List Requests v22 filter holds no Legal side branch. | legal-request.x.the-three-groups-who-may-read | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "field: 'properties_dealTeam_userId', values: [uid]" | no |
| t.15 | List Activity v23 reads a level role to widen the thread to every request: an Admin of either side gets every request's thread. | legal-request.r.roles-widen-who-may-read | be:docs/access-rollout/after/6ae7293a2d67f044dba61625_v23.ts "boolean seesAll = signedIn && ACCESS_SET_T && HOLDS_T(roleText, ADMIN_LEVEL_T)" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the base test's fields in the five after/ sources; legal-request.f.deal-team is a json field holding person ids | 1 |
| used-by | grep of fe:data for the five gated data source exports; every screen read goes through fe:data/gatedReads.ts | 1 |
| history | grep of the five after/ sources for a write or an activity line; a read writes none | 0 |
| timer | grep of backend/entities for a schedule that calls a gated read; none | 0 |
| shared-code | grep of backend/entities WORKFLOW_DEFINITION, highest versions, for the copied "seesAll = legal" test outside the five reads | 1 |
| copy | no copy or clone carries a request's readers; the reads copy nothing | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-request | person | `dealTeam[].userId` | a person taken off the deal team leaves the list at once, since the filter reads the live array; nothing else holds a copy | legal-request.f.deal-team | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "field: 'properties_dealTeam_userId', values: [uid]" |
| h.02 | used-by | Intake list and request page | List Requests (gated) | n/a | every screen read of a request uses the gated reads, so narrowing them narrows every screen; nothing reads the legal objects around them | legal-request.r.a-read-asks-who-is-reading | fe:data/gatedReads.ts "requests: LEGAL_INTAKE_LIST_REQUESTS_GATED" |
| h.03 | shared-code | Get Request and Request Summary | the role test | n/a | the same "legal or Admin sees all" test was copied into two more automations and was not narrowed with the five reads, so a Legal Junior still acts on, and reads the summary of, a request they are not on | legal-request.r.who-may-read-a-request | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json "boolean seesAll = legal \|\| (signedIn" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.10 | legal-request.r.roles-widen-who-may-read | a Senior sees the requests they are on and their reportees' | a Senior sees only the requests they are on; the reportee half has no store to read from (f.2026-11-23-no-reporting-line-for-a-seniors-reportees) | wrong-fact |
| d.02 | t.11 | legal-request.r.who-may-read-a-request | the legal side reads a request on the same test as everyone else and no other | Get Request (not gated) v24 still lets the whole legal side act on every submitted request | wrong-fact |
| d.03 | t.12 | legal-request.r.who-may-read-a-request | the legal side reads a request on the same test as everyone else and no other | Request Summary v16 still lets the whole legal side read every request's summary | wrong-fact |
| d.04 | t.14 | legal-request.x.the-three-groups-who-may-read | Ana, a lawyer with no part on RQ-1052, reads it because she is legal | a lawyer with no part on a request is not listed it and cannot open it; the rule says the same | wrong-fact |
| d.05 | t.15 | legal-request.r.roles-widen-who-may-read | its note says the level layer has no code, so no Admin sees more requests than their three groups give them | an Admin of either side reads every request in all five gated reads since 274b9388 | source-stale |

## 7. Already true?
Answer: part
- The base test and the Admin's blanket read are true in the five gated reads (t.01 to t.09): a person reads only the requests they are on, the assignee now counts, the legal side no longer widens the read, and the side still picks the view (t.07, t.13).
- Not true: the Senior's reportee half (t.10, d.01), which waits on a reporting line no store holds; and two more reads, Get Request and Request Summary, that still let the legal side in everywhere (t.11, t.12).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Where a Junior's reporting line is stored, and so when a Senior can read their reportees' requests. Not a door for this slice: the PM decided the rule (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads) and its shape, one named Senior per Junior, built later in the flow (legal-request.r.a-junior-reports-to-one-named-senior); where it lives is the devs' to choose (f.2026-11-23-no-reporting-line-for-a-seniors-reportees). This slice builds no store; its Senior half is a task blocked on that finding. | no | t.10 |
| o.02 | Get Request and Request Summary still let the legal side in on every request. Narrowing them follows the decided rule; it is the same permission the PM already settled, applied to two more reads. | no | t.11, t.12 |
| o.03 | A draft is read by its submitter or an Admin only, not by an assignee or deal team member; a draft has no number and has reached nobody yet, so the rule's "on it" does not reach it. | no | t.05 |
| o.04 | proof.each-level-widens-who-reads-a-request was agreed before the decision and still expects a Legal Senior and a Legal Junior to list every request; legal-request.r.who-may-read-a-request has no proof row. Both go to the proofs step. | no | t.01, t.02 |

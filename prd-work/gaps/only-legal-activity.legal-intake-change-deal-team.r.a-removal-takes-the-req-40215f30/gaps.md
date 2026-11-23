# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd`
- As-built book: `none`
- Inventory: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd-work/inventory.json`
- Made: 2026-11-23T19:07:00Z

**2 confirmed, 0 still to check, 1 dropped.**

## Counts

| severity | rows |
|---|---|
| privacy | 2 |

| kind | rows |
|---|---|
| access | 2 |

| slice | rows |
|---|---|
| slice.legal-request-rules | 2 |

| part | rows |
|---|---|
| part-4-requests | 2 |

## Confirmed: privacy (2)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:legal-request.r.roles-widen-who-may-read | access | legal-request.r.roles-widen-who-may-read | [decided] A level says how far past the requests you are on you read: an Admin reads every request, a Senior adds their reportees', a Junior adds none: The system shall give each person, on either side, the requests their level adds on top of [legal-request.r.who-may-read-a-request](00-about.md): an Admin shall see every request and all the things inside each; a Senior shall see the requests they are on and their reportees' requests, and all the things inside those; a Junior shall see only the requests they are on, and the level adds them nothing; and each of the three levels may raise a request. A Legal Senior and a Legal Junior read no further than this, so neither reads a request they are not on. What a request shows once it is open is the person's side: Legal gets the legal view, Non-Legal gets the requester view and may read and reply on the activity — per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which this rule does not restate. | The gates read the Senior and Junior level role ids only to check the setting is filled; no read uses the Senior level, so no Senior gets their reportees' requests (no reporting-line store exists). And level is ignored on the Legal side: a Legal Senior or Legal Junior reads every request, because seesAll is true for anyone holding the Legal side role; only a Non-Legal Admin is widened by level. | be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_21.json "SENIOR_LEVEL = roleIds(LEGAL_ACCESS_T" | slice.legal-request-rules |
| rule-differs:legal-request.r.who-may-read-a-request | access | legal-request.r.who-may-read-a-request | [decided] Everybody reads the requests they are on, legal included; a level adds more on top; everyone else reads nothing: The system shall let a person read a request when they are on it — the person who asked, the person it is assigned to, or somebody on its deal team or stakeholders — and with it its whole thread and every document on it, at the row level: whether a request shows up for them at all. A person on the legal side shall read a request on the same test and no other, so being a lawyer is not by itself a reason to see a request. The system shall let nobody else read it, and shall tell them nothing, not even whether it exists; what a level role adds on top of this is legal-request.r.roles-widen-who-may-read. What sub-parts of a readable request each of those readers sees further in — an internal note, a comment, a document marked for the requester's side — is the separate, already-settled split this rule does not reopen. | Every gated read (List Requests v21, Get Request v23, List Activity v22, List Documents v24, List Comments v22) lets anyone holding the Legal side role read every request, its thread and documents, whether or not they are on it; the base test for everyone else is submitter or deal team only, and never the assignee. | be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_21.json "var seesAll = out.isLegal \|\| (holds(ADMIN_LEVEL)" | slice.legal-request-rules |

## Dropped (1)

| id | reason |
|---|---|
| rule-differs:legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away | same as rule-differs:legal-request.r.who-may-read-a-request: the removal itself is honoured, since List Requests (gated) v21 filters on properties_dealTeam_userId and Get Request (gated) v23 at "boolean team = me && asList(p.dealTeam).any" re-test the stored deal team on every read (List Activity, Documents and Comments (gated) the same), and the one way a removed person still reads the request is the blanket Legal-side read that row confirms; the fix is the same line, so no separate gap |

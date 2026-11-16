# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/harshalkotti/Desktop/Legal brain/lb-838/prd`
- As-built book: `none`
- Inventory: `/Users/harshalkotti/Desktop/Legal brain/lb-838/prd-work/inventory.json`
- Made: 2026-11-15T07:23:11Z

**4 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| part-way | 1 |
| normal | 3 |

| kind | rows |
|---|---|
| rule-differs | 2 |
| stale-code | 2 |

| slice | rows |
|---|---|
| slice.legal-request-signed-moves-itself | 4 |

| part | rows |
|---|---|
| part-4-requests | 4 |

## Confirmed: part-way (1)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:legal-request.r.a-fully-signed-request-moves-itself | rule-differs | legal-request.r.a-fully-signed-request-moves-itself | [decided] When every document is signed, the request moves itself to Signed and leaves the dashboard: When the last document on a request that needs signing is signed, the system shall move the request to Signed itself, with nobody pressing anything. | The highest saved signing run (Signing v18) never moves the status to done: on the last signature it keeps the S-30 branch (status picks only signature, waiting or negotiation) and writes the Activity line 'everything on this request is signed: mark it completed when you are ready'. LB-838 says the live tenant already moves it; if so, the repo export of that version is missing and is owed in the slice's PR. | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "String k = outN == n ? 'signature'" | slice.legal-request-signed-moves-itself |

## Confirmed: normal (3)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:feat.intake-list.scope.status-filter | rule-differs | feat.intake-list.scope.status-filter | a Status filter offering Signed among the seven; a signed request leaves the dashboard's default view and stays in the list under the Signed filter (q.legal-request-where-a-signed-request-can-still-be-found: only from the default view: the Status filter still finds it) | In the default view Open, and in Unassigned and Assigned to Me, requestWhere pushes status IN OPEN_STATUSES and then ANDs the picked statuses on top, so picking Signed (done) or Cancelled lists nothing and its count is 0. Only Following and All can find a signed request. | fe:data/intakeRecords.ts "where.push(open)" | slice.legal-request-signed-moves-itself |
| stale-code:feat.intake-list.scope.row-actions | stale-code | feat.intake-list.scope.row-actions | from a row: open it. Marking it completed went on 2026-11-14, when the PM ruled that a fully signed request moves itself to Signed | The Intake list row menu still offers Mark as Completed to the assignee or a legal admin on every open request, moving it to done. | fe:clavia/intake/IntakeListScreen.tsx "label: 'Mark as Completed', icon: 'use'" | slice.legal-request-signed-moves-itself |
| stale-code:legal-request.r.legal-closes-a-signed-request-by-hand | stale-code | legal-request.r.legal-closes-a-signed-request-by-hand | [removed] Nothing moves a request to Done on its own: when everything is signed, the assignee is prompted and closes it by hand. Overruled on 2026-11-14; what holds now is legal-request.r.a-fully-signed-request-moves-itself. | The request page still draws the ready banner 'Everything on this request is signed. Mark it completed when you are ready.' with a Mark as completed button (readyToComplete in envelopeCard.ts), the prompt of the removed rule. | fe:clavia/intake/RequestPage.tsx "const readyBanner = readyToComplete(r.legal_status, docs)" | slice.legal-request-signed-moves-itself |

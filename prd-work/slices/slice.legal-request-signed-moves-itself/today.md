---
slice: slice.legal-request-signed-moves-itself
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb838
made_at: 2026-11-15T07:40:00Z
status: draft
slice_kind: bug
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: a fully signed request moves itself to Signed, and the Signed filter finds it from every view

The code was read on origin/main d493df72, in the worktree of branch lb-838-signed-moves-itself, with the
inventory read again on 2026-11-15.

## 1. The ask
> PM ruled 14 Nov (PRD PR #632, merged) rule legal-request.r.a-fully-signed-request-moves-itself.
> Backend already moves a fully signed request to status done (label Signed). UI changes needed:
> 1. Status filter "Signed" lists nothing in default views Open/Unassigned/Assigned to Me. Expected: picked
> statuses replace the view's open-status rule; other view conditions stay; counts follow.
> 2. Remove Mark as Completed from Intake list row menu.
> 3. Remove request page ready banner "Everything on this request is signed. Mark it completed when you are
> ready." and its button.
> 4. The request page ⋯ menu still offers Mark as Completed. PRD #632 does not name it.

(Atlas LB-838, urgent, Harshal Kotti.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.a-fully-signed-request-moves-itself | rule-differs | legal-request.r.a-fully-signed-request-moves-itself | the highest saved signing run (v18) never moves the status to done; it writes a mark-it-completed Activity line |
| rule-differs:feat.intake-list.scope.status-filter | rule-differs | feat.intake-list.scope.status-filter | Open, Unassigned and Assigned to Me AND their open statuses with the picked ones, so Signed lists nothing there |
| stale-code:feat.intake-list.scope.row-actions | stale-code | feat.intake-list.scope.row-actions | the list row menu still offers Mark as Completed |
| stale-code:legal-request.r.legal-closes-a-signed-request-by-hand | stale-code | legal-request.r.legal-closes-a-signed-request-by-hand | the request page still draws the ready banner and its Mark as completed button |

Seeds given to find_touched.py: legal-request.r.a-fully-signed-request-moves-itself,
feat.intake-list.scope.status-filter, feat.intake-list.scope.row-actions,
legal-request.r.legal-closes-a-signed-request-by-hand, screen.intake-list.row-mark-completed.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request.r.a-fully-signed-request-moves-itself | part-4-requests/legal-request/00-about.md | changes | seed; the decided rule the code must follow (target text kept) | t.01, t.02, t.03, t.04, t.05 |
| feat.intake-list.scope.status-filter | part-4-requests/feature-intake-list.md | changes | seed; the row must say a picked status replaces the view's open-status test | t.03, t.04, t.05 |
| feat.intake-list.scope.row-actions | part-4-requests/feature-intake-list.md | changes | seed; its source quotes the Mark as Completed item the fix takes away | t.06 |
| screen.intake-list.row-mark-completed | screens/part-4-requests.md | changes | seed; still written as a live control though the feature row says it went | t.06 |
| legal-request.r.legal-closes-a-signed-request-by-hand | part-4-requests/legal-request/00-about.md | changes | seed; already removed in the book; its note that the request page shows Mark as completed becomes history once the banner goes | t.07 |
| legal-request | part-4-requests/legal-request/00-about.md | reads | thing of the two seed rules | n/a: no row of the thing page changes beyond the rule |
| screen.request-page.more-mark-completed | screens/part-4-requests.md | reads | added by reader: point 4 of the ask; the book still writes it as a live, built control | t.08 |
| screen.intake-list.status-option | screens/part-4-requests.md | reads | added by reader: the status menu still offers Signed by hand, which no ruling changed | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | yes | added by reader: Legal Intake Signing, the run that counts signatures and picks the status |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | yes | added by reader: DocuSign actions; calls the signing run with via docusign-sync and writes no status itself |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: requestWhere builds every view's and filter's where, for rows and counts |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | added by reader: the list, its default view and its row menu |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the ready banner and the ⋯ menu |
| fe:clavia/intake/envelopeCard.ts | n/a | n/a | yes | added by reader: readyToComplete, the banner's test |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | added by reader: useStatusMove and the seven statuses of the status menu |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On the last signature the saved signing run picks the status from signature, waiting or negotiation only, so it never moves a fully signed request to done. LB-838 says the live tenant already moves it; no saved export (v18 here, v19 to v21 untracked in the main checkout) holds that. | legal-request.r.a-fully-signed-request-moves-itself | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "String k = outN == n ? 'signature'" | no |
| t.02 | When everything is signed the run writes the Activity line asking legal to mark it completed. | legal-request.r.a-fully-signed-request-moves-itself | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "everything on this request is signed: mark it completed" | no |
| t.03 | The list opens on the Open view, which lists open statuses only, so a signed request is off the default view. | legal-request.r.a-fully-signed-request-moves-itself | fe:clavia/intake/IntakeListScreen.tsx "readListUrl(params, VIEW_KEYS, 'open')" | yes |
| t.04 | Open, Unassigned and Assigned to Me push status IN OPEN_STATUSES, and a picked status is ANDed on top, so picking Signed or Cancelled in those views lists nothing. Searched the function: nothing drops the open test when statuses are picked. | feat.intake-list.scope.status-filter | fe:data/intakeRecords.ts "filter: { operator: 'IN', value: OPEN_STATUSES }" | no |
| t.05 | The count beside each view and option reads the same requestWhere, so the Signed option counts 0 in those views. | feat.intake-list.scope.status-filter | fe:data/intakeRecords.ts "const where = useMemo(() => requestWhere(filters, me), [filters, me])" | no |
| t.06 | The list row menu offers Mark as Completed on every open request to the assignee or a legal admin, and it moves the request to done. | feat.intake-list.scope.row-actions | fe:clavia/intake/IntakeListScreen.tsx "label: 'Mark as Completed', icon: 'use' as const, onSelect" | no |
| t.07 | The request page draws a banner when every document to sign is signed, with a Mark as completed button for the assignee or a legal admin; readyToComplete is its only test. | legal-request.r.legal-closes-a-signed-request-by-hand | fe:clavia/intake/RequestPage.tsx "const readyBanner = readyToComplete(r.legal_status, docs)" | no |
| t.08 | The request page ⋯ menu offers Mark as Completed first, while the request is open, to the assignee or a legal admin. | screen.request-page.more-mark-completed | fe:clavia/intake/RequestPage.tsx "label: 'Mark as Completed', icon: 'use' as const, run" | yes |
| t.09 | The status menu offers all seven statuses, Signed among them, on every request. | screen.intake-list.status-option | fe:clavia/intake/common.tsx "export const REQUEST_STATUSES" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; grep of the signing run for ids kept inside envelopes | 0 |
| used-by | inventory callers of 6addd56ffabd1f57db884308: Update Field v12 and DocuSign actions v7 | 0 |
| history | grep of the signing run for act( lines written at the last signature | 1 |
| timer | inventory automations with a schedule that call the signing run; DocuSign sync arrives through DocuSign actions, not a timer | 0 |
| shared-code | grep of app/src for useStatusMove and readyToComplete | 1 |
| copy | grep for a copy of requestWhere or OPEN_STATUSES used by another list | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | history | legal-request | obj-lb-request-activity | the request's activity list | once the run moves the status, the mark-it-completed line is wrong and a moved-this-to line is the true one | legal-request.r.a-fully-signed-request-moves-itself | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "act(CLAVIA, 'status', 'moved this to ' + LABEL[k])" |
| h.02 | shared-code | legal-request | legal-request | n/a: one hook | the list row, the ⋯ menu, the banner and the status menu share one move; taking two callers away must keep it for the other two | screen.request-page.more-mark-completed | fe:clavia/intake/common.tsx "export function useStatusMove()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-request.r.a-fully-signed-request-moves-itself | the request moves itself to Signed with nobody pressing anything | the saved run keeps the S-30 branch and only writes a mark-it-completed line | wrong-fact |
| d.02 | t.04, t.05 | feat.intake-list.scope.status-filter | a signed request leaves the default view and the Status filter still finds it there | the picked status is ANDed with the view's open statuses, so Signed finds nothing in Open | wrong-fact |
| d.03 | t.06 | feat.intake-list.scope.row-actions | from a row: open it; marking it completed went on 2026-11-14 | the row menu still offers Mark as Completed; screen.intake-list.row-mark-completed also still says it is live | wrong-fact |
| d.04 | t.07 | legal-request.r.legal-closes-a-signed-request-by-hand | removed: overruled on 2026-11-14 | the banner of the removed rule is still drawn | wrong-fact |

## 7. Already true?
Answer: part
- Signed is off the default view already (t.03). The move itself is not in any saved run (t.01, t.02), the Signed filter cannot find it from the default view (t.04, t.05), and both by-hand prompts are still drawn (t.06, t.07).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | A picked status replaces the view's open-status test. The PM's answer names Signed only; the ask makes it every status, so Cancelled is found from Open too. Confirm that the view's other tests (unassigned, assigned to me) stay. | no | t.04, t.05 |
| o.02 | The request page ⋯ menu still offers Mark as Completed (screen.request-page.more-mark-completed, built from pm:request-2026-10-28). The 2026-11-14 ruling does not name it. Does it stay as a manual close, or go with the list row's item? Who may press it stays as q.legal-activity-update-field-who-may-change-status-assignee-done settled it; whether it is offered at all is asked of the PM, not decided here. A menu item can be put back, so it is not a one-way door. | no | t.08 |
| o.03 | The ticket says the live signing run already moves a fully signed request to done; no saved export holds it. Read the live version and save its export in the slice's PR, or build the move. | no | t.01 |

---
status: done
round: 3
scan: intake
sample: prd-work/gaps/review/intake-sample-round-3.json
gap_list: prd-work/gaps/gaps.json
target_book: prd
as_built_book: none
inventory: prd-work/inventory.json (read 2026-11-03)
last_round: prd-work/gaps/review/intake-round-2.md
reviewer: a fresh agent; it confirmed, dropped and reviewed no row of this scan
---

# Gap review, intake, round 3 (last round)

- Every source path exists. Every quote was found again: 14 backend quotes in the raw file (8 also
  inside a code node by `show_code.py --check`; the other 6 are automation titles), and 16 frontend
  quotes by a plain text search in app/src.
- Every backend file is the only, and so the highest, saved version. No row is `stale`. No code
  commit came after the inventory (last one LB-287, 2026-11-03 00:58 +04).
- 28 rows were in round 1 or round 2. I judged them again myself. 2 rows are new:
  the messages-column tags row and the requester-view wait row.
- The book has no `slices.md`, so a slice is checked only for naming its thing and action.

| rows in the sample | rows checked | rows upheld | rows refuted |
|---|---|---|---|
| 30 | 30 | 29 | 1 |

## Findings

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| i3.01 | rule-differs:screen.playbook-comments-pane.comment.not-ok-answer | upheld | fe:clavia/playbooks/PlaybookComments.tsx "available && !!error && total === 0". Part part-2-playbooks and its own slice are right. | no |
| i3.02 | stale-code:legal-activity.legal-intake-mask-at-completion | upheld | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json "Legal Intake \| Mask at completion". No caller. Deleting it is a person's call. | no |
| i3.03 | seed:legal-request-status-stayed-new-unassigned | upheld | fe:clavia/intake/RequesterPortal.tsx "Waiting to be picked up by legal". The file reads neither handling nor delegatedTo. | no |
| i3.04 | rule-differs:legal-activity.legal-intake-update-field.t.row-mark-completed | upheld | fe:clavia/intake/IntakeListScreen.tsx "label: 'Mark as Completed', icon: 'use'" and fe:data/intakeRecords.ts "done: 'Signed',". Small overstatement, as round 1 said: "every menu and toast" is too wide, since fe:data/intakeRecords.ts "The request page says Answered for advice and Sent for a notice". Normal is right. | no |
| i3.05 | seed:legal-activity-the-read-of-a | upheld | fe:clavia/requests/RequestDetailPage.tsx "const requestActivity = useRequestActivity(linkedId)". No page count and no Show earlier there. | no |
| i3.06 | stale-code:obj-lb-request-activity.lb-intake-post-activity | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "LB \| intake.post_activity". No caller. | no |
| i3.07 | seed:legal-request-delete-is-shown-to-dec-2026-10 | upheld | fe:clavia/intake/RequestPage.tsx "const mayDelete = !!followerId(people.me)". The newer decision widened it only "until roles exist" (prd:decisions/dec.2026-10-31.intake-people-are-platform-users.md "Both narrow again with roles"), and roles now exist (dec.2026-11-02.who-may-change-a-request). The page calls it a defect: prd:part-4-requests/legal-request/delete.md "a defect for the developers to close". Book note: the page's who_may still names a lawyer, but pm:answers.md "a legal admin only, and nobody else sees Delete at all". | no |
| i3.08 | missing-action:legal-email.mark-sent | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "what to look for: a draft's sent copy". Built by polling; the page says `ours: no-code-yet`. marked-not-built is right. | no |
| i3.09 | missing-action:legal-document.delete | upheld | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json "fieldName: 'properties.removed', setValue: del". The PM ruled after the reversible decision: pm:answers.md "the permanent rule stands as the target" (2026-10-31). Kind rule-differs and severity privacy are right. | no |
| i3.10 | stale-code:obj-lb-request.lb-intake-route-request | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_3.json "LB \| intake.route_request". Only the uncalled create_request names it. | no |
| i3.11 | seed:legal-intake-settings-the-create-automation | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Map w = asMap(asMap(st.design).settings)". The agent's direct call cannot be read from code (no clavia_agent export), as round 1 said. | no |
| i3.12 | seed:legal-activity-legal-intake-add-note | upheld | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json "no member record is read and no role is checked". Access and normal are right. | no |
| i3.13 | seed:legal-activity-a-deal-team-entry-dec-2026-10 | upheld | fe:clavia/intake/RequestPage.tsx "onPick={(id) => void changeTeam('add', id)}". Only the user id is sent. | no |
| i3.14 | stale-code:legal-activity.legal-intake-docusign-send | upheld | be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json "Legal Intake \| DocuSign". No caller and no settings key. | no |
| i3.15 | seed:legal-activity-legal-activity-mentions-is | upheld | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json "mentions: asList(p.mentions).collect { asMap(it) }" against an empty piiFields on legal_activity_1.json. Kind rule-differs, severity privacy. | no |
| i3.16 | seed:legal-activity-the-requester-view-s-dec-2026-11 | upheld | New row. fe:clavia/intake/RequesterPortal.tsx "const said = (activityRows ?? []).filter((a) => a.portal === true)". The read itself asks only for internal false (fe:data/intakeRecords.ts "r.internal === false"), and List Activity v3 never reads mentions. The rule is decided: prd:part-4-requests/legal-activity/00-about.md "today no screen reads tags at all". Normal is right: the reader sees less, not more. | no |
| i3.17 | seed:legal-activity-a-status-move-never | upheld | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "ev: ev, what: what, at: at]". Note for the fix: List Activity v3 already sends status lines with no internal flag to a requester, and the app drops them (fe:data/intakeRecords.ts "r.internal === false"). So the fix may sit in the app read, not only in Update Field. | no |
| i3.18 | seed:legal-document-the-download-run-gives-dec-2026-11 | upheld | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_23.json "boolean limited = !(legal \|\| handles)". Privacy is right. | no |
| i3.19 | missing-action:legal-document.reclaim-as-version | upheld | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_14.json "a live session closes here (reclaimedAt)". Built; the page says not built. | no |
| i3.20 | missing-action:legal-document.reconnect-editor | upheld | fe:clavia/intake/RequestPage.tsx "Open in Word's SharePoint file is live". No Not syncing band and no document Reconnect. | no |
| i3.21 | rule-differs:legal-email.log-reply.r.matches-by-conversation-id | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "replies are watched for 30 days after sending". No decision names 30 days. | no |
| i3.22 | seed:legal-request-legal-request-keeps-the | upheld | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "set('followers', f); act('changed who follows this'". | no |
| i3.23 | seed:legal-request-legal-intake-update-draft | upheld | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "case 'noDeal': set.noDeal =". Declaring the columns is the safe fix, as round 2 said. | no |
| i3.24 | seed:legal-request-no-read-of-a | upheld | fe:data/bindings.ts "export const FETCH = {" with includeCurrentUserPermissions false. Kind access, severity privacy. | no |
| i3.25 | seed:legal-document-the-app-has-no | upheld | fe:clavia/intake/RequestPage.tsx "Out for signature or signed, Word gets". No signing controls in app/src. | no |
| i3.26 | stale-code:obj-lb-request.lb-intake-change-status | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json "LB \| intake.change_status". No caller. | no |
| i3.27 | stale-code:obj-lb-request.lb-intake-check-details | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "LB \| intake.check_details". Only the uncalled create_request names it. | no |
| i3.28 | stale-code:obj-lb-request.lb-intake-create-request | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "LB \| intake.create_request". No caller. | no |
| i3.29 | rule-differs:screen.request-page.not-ok-answer | upheld | fe:clavia/intake/RequestPage.tsx "const { data: docRows, loading: docsLoading } = useRequestDocuments(r?.id)". The round 2 fix is right: slice.request-page-not-ok-answer, feature feat.intake-work.scope.tabs. | no |
| i3.30 | seed:legal-request-the-requester-view-says | wrong-fact | New row. The code is as written: fe:clavia/intake/RequesterPortal.tsx "const docRows = useMemo(() => allDocRows ?? [], [allDocRows])". But target_says is not what the rule says. The rule is `status: today` and describes this very behaviour: prd:part-4-requests/legal-request/00-about.md "showing No messages yet and Nothing shared yet until they do". So against the book there is no gap. The wish to fix it lives only in prd-work/findings.md "f.requester-view-says-no-messages-while-loading". It is book work first: write-prd should rewrite the rule (the messages half already shows Loading the messages) and get it decided. Then a code row can follow. Also the slice slice.requester-portal-try-again does not name this rule; suggest slice.requester-portal-wait. | yes |

## Round 2 refuted rows: is the fix right?

| round 2 id | gap row id | fix applied | right? |
|---|---|---|---|
| i2.02 | missing-action:legal-request.delete | kept confirmed, normal, waits on the PM | Partly. Keeping it is fair: a row whose fix waits on the PM can still be real, and pm:answers.md "permanently, like a request" ties the two deletes. But two things are still wrong. target_says leaves out the override, prd:decisions/dec.2026-10-30.delete-is-reversible-for-now.md "this overrides her decision of 2026-10-28"; it should say so. And the kind should be rule-differs, not missing-action: a delete exists and only differs (fe:clavia/intake/RequestPage.tsx "await setRemoved({ id: target.id, removed: true })"). That matches the document delete row. |
| i2.08 | rule-differs:screen.request-page.not-ok-answer | own slice, feature feat.intake-work.scope.tabs | Yes (i3.29). |
| i2.11 | seed:legal-request-submitting-a-draft-empties | dropped | Yes. gaps.json shows status dropped with the DEFAULT_DETAILS reason. |
| i2.13 | seed:legal-activity-add-a-stakeholder-fails | kind access | Yes. gaps.json shows kind access, severity normal. The UAT retry with a Legal-role user is still owed before a ticket. |
| i2.18 | missing-action:legal-document.delete | severity privacy | Yes (i3.09). |

The 6 round 1 fixes were checked in round 2 and still hold in gaps.json.

## Label changes suggested

| gap row id | field | now | suggested |
|---|---|---|---|
| seed:legal-request-the-requester-view-says | status | confirmed | dropped as a code gap; write-prd rewrites legal-request.r.the-requester-view-waits-for-who-is-looking first |
| seed:legal-request-the-requester-view-says | slice | slice.requester-portal-try-again | slice.requester-portal-wait (if it comes back) |
| missing-action:legal-request.delete | kind | missing-action | rule-differs |
| missing-action:legal-request.delete | target_says | leaves out dec.2026-10-30 | name the override and that the row waits on the PM |

## After my pass: what the confirm notes said

- gap-confirmer-intake-seeded-1 put the wait row in one slice with rule-differs:screen.requester-portal.not-ok-answer, because both name the documents read. That explains the try-again slice. It does not change i3.30: the wait rule itself is `today` and allows the empty words.
- gap-confirmer-intake-seeded-2 kept the messages-column tags row and dropped a sibling. That matches i3.16.

## Open for a person after round 3

- i3.30: the requester-view wait rule is `today`, not decided. The PM or write-prd must decide it.
- missing-action:legal-request.delete: the PM (Apoorva Ankit) must say whether dec.2026-10-30 still holds for requests.
- seed:legal-activity-add-a-stakeholder-fails: retry on UAT with a Legal-role user.

Rows checked: 30. Upheld: 29. Refuted: 1. Refuted share: 3%.

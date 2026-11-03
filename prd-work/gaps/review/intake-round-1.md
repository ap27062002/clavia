---
status: done
round: 1
scan: intake
sample: prd-work/gaps/review/intake-sample-round-1.json
gap_list: prd-work/gaps/gaps.json
target_book: prd
as_built_book: none
inventory: prd-work/inventory.json (made 2026-11-02T21:23:21Z, read 2026-11-03)
reviewer: a fresh agent; it confirmed and dropped no row of this scan
---

# Gap review, intake, round 1

- Every source path exists. Every quote was found again: `show_code.py --check` for the 16
  backend quotes, a plain text search for the 14 frontend quotes.
- Every backend quote is from the highest saved version, and that version matches
  `prd-work/inventory.json`. No row is `stale`.
- No row is fixed already. Commits after the inventory (LB-287, LB-288, LB-289, LB-133) do not
  touch the quoted lines.
- The book has no `slices.md`, so a slice is checked only for naming its thing and action.

| rows in the sample | rows checked | rows upheld | rows refuted |
|---|---|---|---|
| 30 | 30 | 24 | 6 |

## Findings

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| i1.01 | rule-differs:legal-activity.legal-intake-update-field.t.row-mark-completed | upheld | fe:data/intakeRecords.ts "done: 'Signed'," and be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "pass force=true to mark it". Small overstatement: the request page says Answered or Sent by ladder (fe:data/intakeRecords.ts "The request page says Answered for advice and Sent for a notice"), so not every place says Signed. Normal is right. | no |
| i1.02 | seed:legal-request-the-assignee-picker-offers | wrong-fact | A newer decision changed the target. dec.2026-10-31.intake-people-are-platform-users chose "the signed-in platform user and the app's platform users" for the pickers, after the 2026-10-29 PM answer. The screens row says the same: prd/screens/part-4-requests.md "one item per user of the app (dec.2026-10-31.intake-people-are-platform-users)". The quoted rule sits on prd/part-4-requests/obj-lb-request/assign.md, which is `status: removed`. Not a code gap. It is a book conflict: prd/screens/part-4-requests.md "lists the legal side" (assignee-button row) disagrees with the option row. The PM should say again who the picker offers. Also its slice differs from the other update-field row (i1.01). | yes |
| i1.03 | missing-action:legal-email.mark-sent | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "what to look for: a draft's sent copy". Sync (6ae729e36db84f2d754854f0_0) runs every 2 minutes and calls Check. Check sets `sent` and writes "emailed v" lines. The page says `ours: no-code-yet`. marked-not-built is right. | no |
| i1.04 | seed:legal-activity-a-deal-team-entry-dec-2026-10 | upheld | fe:clavia/intake/RequestPage.tsx "onPick={(id) => void changeTeam('add', id)}". It is the only caller of changeDealTeam. The decided rule asks for the part and side. | no |
| i1.05 | rule-differs:legal-activity.legal-intake-add-note.t.sent-to-the-assignee | wrong-label | The gap is real: fe:clavia/intake/RequesterPortal.tsx "toast.success(`Sent to ${assignee ? assignee.split" and Add Note has no mail node. But one-way-door does not fit. Nothing is sent and nothing is lost. The reply is written on the request the lawyer works from, and the request is marked active (be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json "properties.lastActivityAt"). Changing the toast words, or adding a notice later, undoes the harm fully. The "screen promises an effect" rule in SKILL.md fits an outward message such as an email to members. Here the promised effect is an in-app hand-off that half happens. Suggest severity normal, and drop the `cannot undo` reason. | yes |
| i1.06 | seed:legal-request-delete-is-shown-to-dec-2026-10 | upheld | fe:clavia/intake/RequestPage.tsx "const mayDelete = !!followerId(people.me)". dec.2026-10-31.intake-people-are-platform-users widened delete on purpose, "until roles are added". Roles now exist on the screens (dec.2026-11-02.who-may-change-a-request, isLegalAdmin), so that condition is met, and prd/part-4-requests/legal-request/delete.md calls the wide gate a defect. dec.2026-10-30.delete-is-reversible-for-now makes the delete restorable, so normal is right. | no |
| i1.07 | seed:legal-document-the-deployed-send-picks | upheld | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json "provider: str(p.provider) ?: 'clavia'". No connection check. No app file and no other automation names Signing's id. Normal is right, because nothing calls it today. | no |
| i1.08 | seed:legal-request-clavia-agent-has-the | upheld | fe:clavia/assistant/agent.ts "export const CLAVIA_AGENT_ID = 'clavia_agent'". backend/entities/ai_agent holds only legal_brain_word_agent_1.json. | no |
| i1.09 | seed:legal-activity-the-read-of-a | upheld | fe:clavia/requests/RequestDetailPage.tsx "const requestActivity = useRequestActivity(linkedId)". `pages` defaults to 1, and the page has no Show earlier control. | no |
| i1.10 | seed:legal-intake-settings-the-create-automation | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Map w = asMap(asMap(st.design).settings)", with built-in DEFAULT_RULES. Note: the claim that the agent's submit tool calls this run directly cannot be read from code, because the clavia_agent export is missing (i1.08). The saved caller is the gated create, 6ae307518ca2527ac1dab5bb_7. | no |
| i1.11 | stale-code:legal-activity.legal-intake-docusign-send | upheld | be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json "Legal Intake \| DocuSign". No file in app/src, backend/entities or prototype/src names its id, and no automation in the inventory calls it. | no |
| i1.12 | stale-code:legal-activity.legal-intake-mask-at-completion | upheld | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json "Legal Intake \| Mask at completion". No caller anywhere. It would erase words for good if called, so deleting it is a person's call. | no |
| i1.13 | seed:legal-activity-legal-activity-mentions-is | wrong-label | Real: be:entities/ENTITY_TYPE/legal_activity_1.json "piiFields" is empty and `mentions` items are strings, against dec.2026-10-31.a-mention-is-an-id-and-a-name. But the kind `privacy` means data kept, copied or not erased against the target. The decision keeps the name on purpose, and no erase exists yet. The gap is the store declaration differing from a decided shape and mark. Suggest kind rule-differs; severity privacy can stay, since the decided rule is "marked personal". Note `who` (name and email) is unmarked too, on the same store. The fix drops and re-adds a field that holds rows, which is a one-way door for the builder. | yes |
| i1.14 | seed:legal-activity-no-reply-path-exists-legal-activity-legal | upheld | fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, kind: 'reply', text: body })" is the only composer; Messages rows have no reply. Document comments do offer Reply (fe:clavia/intake/RequesterPortal.tsx "canReply={mayReply(c, isLegal, meId)}"), so half the rule is met. The Messages column also shows replies, not tagged lines, which the row does not say. | no |
| i1.15 | seed:legal-activity-a-status-move-never | upheld | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "ev: ev, what: what, at: at]". The word `internal` is nowhere in that file. | no |
| i1.16 | rule-differs:screen.playbook-comments-pane.comment.not-ok-answer | wrong-label | Real: fe:clavia/playbooks/PlaybookComments.tsx "available && !!error && total === 0" and fe:data/callable.ts "if (result.success === false) {". But this is the Playbooks comments pane, feature feat.playbooks-build.scope.edit. Its part should be part-2-playbooks, not part-4-requests, and it belongs in the Playbooks gap list. Its slice names stale-code rows that were all dropped; suggest slice.playbook-comments-pane-not-ok-answer. | yes |
| i1.17 | missing-action:legal-document.delete | wrong-label | Real against the decided rule legal-document.r.a-documents-own-delete-is-permanent: be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json "fieldName: 'properties.removed', setValue: del". But a newer decision changes the picture. dec.2026-10-30.delete-is-reversible-for-now keeps every deleted request, with its documents, in the store on purpose, and names the document's own restore as the behaviour it matches. So a hidden document keeps the same data a hidden request already keeps by decision. privacy overstates it; suggest severity normal and Dev Category Product: the PM (Apoorva Ankit) must say whether the document rule still stands under that decision. A fix to hard delete would itself be a one-way door. | yes |
| i1.18 | seed:legal-document-the-download-run-gives-dec-2026-11 | upheld | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_23.json "boolean limited = !(legal \|\| handles)". dec.2026-11-01.teams-and-roles-decide-visibility calls it a defect. Really privacy: the Word copy hands threads to a person who may not read them. | no |
| i1.19 | missing-action:legal-document.reclaim-as-version | upheld | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_14.json "a live session closes here (reclaimedAt)". Editor Sync (6ae81b0ba34aee0d4eefa93d_5) runs every 5 minutes; idle is 10 minutes by default. The page says `ours: no-code-yet`. | no |
| i1.20 | missing-action:legal-document.reconnect-editor | upheld | fe:clavia/intake/RequestPage.tsx "Open in Word's SharePoint file is live". No "Not syncing" text or document Reconnect control exists in app/src; the only Reconnect is on the Settings connectors pages. | no |
| i1.21 | rule-differs:legal-email.log-reply.r.a-docx-reply-offers-a-new-version | upheld | fe:clavia/intake/RequestPage.tsx "replied && e.email?.has_attachments && e.email.message_id". The flag is Outlook's own: be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "hasAttachments: m.hasAttachments == true", true for any file type. | no |
| i1.22 | seed:legal-request-legal-request-keeps-the | upheld | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "set('followers', f); act('changed who follows this'". fe:data/automationTypes.ts still lists `'followers'` as a field. | no |
| i1.23 | seed:legal-request-no-read-of-a | wrong-label | Real: fe:data/bindings.ts "export const FETCH = {" with "includeCurrentUserPermissions": false, and CREATE, UPDATE and DELETE beside it. Privacy severity is right, because internal notes and other people's requests can be read. But the kind is a missing check on who may call, and it also lets a caller write and delete, which is not privacy. Suggest kind access, severity privacy. Platform role permissions on these data sources cannot be read from the repo; a person should try the call on UAT before a ticket. | yes |
| i1.24 | stale-code:obj-lb-request-activity.lb-intake-post-activity | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "LB \| intake.post_activity". No caller in app/src or any automation. | no |
| i1.25 | stale-code:obj-lb-request.lb-intake-change-status | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json "LB \| intake.change_status". No caller. | no |
| i1.26 | stale-code:obj-lb-request.lb-intake-check-details | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "LB \| intake.check_details". Its only caller is 6ae1a4eee88be842a1321ac6_4, which nothing calls. | no |
| i1.27 | stale-code:obj-lb-request.lb-intake-create-request | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "LB \| intake.create_request". No caller. | no |
| i1.28 | stale-code:obj-lb-request.lb-intake-route-request | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_3.json "LB \| intake.route_request". Only the stale create_request calls it. | no |
| i1.29 | seed:legal-request-status-stayed-new-unassigned | upheld | fe:clavia/intake/RequesterPortal.tsx "Waiting to be picked up by legal". The file never reads `handling` or `delegated`. | no |
| i1.30 | rule-differs:screen.requester-portal.not-ok-answer | upheld | fe:clavia/intake/RequesterPortal.tsx "const { data: allDocRows } = useRequestDocuments(r?.id)": the error is never read, so a failed read shows "No documents yet". fe:data/intakeActions.ts "if (result.ok === false) throw new Error(result.error" takes a missing status as success. | no |

## Label changes suggested

| gap row id | field | now | suggested |
|---|---|---|---|
| rule-differs:legal-activity.legal-intake-add-note.t.sent-to-the-assignee | severity | one-way-door | normal (drop the `cannot undo` reason) |
| seed:legal-request-the-assignee-picker-offers | status | confirmed | dropped as a code gap; raise the book conflict and a PM question instead |
| seed:legal-activity-legal-activity-mentions-is | kind | privacy | rule-differs (severity privacy stays) |
| rule-differs:screen.playbook-comments-pane.comment.not-ok-answer | part, slice | part-4-requests, slice.legal-comment-legal-playbook-comments-add | part-2-playbooks, slice.playbook-comments-pane-not-ok-answer |
| missing-action:legal-document.delete | severity | privacy | normal, with a PM question on dec.2026-10-30.delete-is-reversible-for-now |
| seed:legal-request-no-read-of-a | kind | privacy | access (severity privacy stays) |

## After my pass: what the confirm notes said

- gap-confirmer-intake-seeded-2 changed the mentions row's kind to privacy on purpose. I still think
  rule-differs fits better; it already noted the one-way door in the fix.
- gap-confirmer-intake-seeded-1 pairs the assignee picker row with rule-differs:obj-lb-request.assign.t.picker
  and t.list-picker. Those rows rest on the same removed page, so they likely fall with i1.02.
- gap-confirmer-intake-2 chose one-way-door for the toast row by the screen-promise rule, as I expected.

Rows checked: 30. Upheld: 24. Refuted: 6. Refuted share: 20%.

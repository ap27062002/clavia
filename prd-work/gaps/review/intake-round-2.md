---
status: done
round: 2
scan: intake
sample: prd-work/gaps/review/intake-sample-round-2.json
gap_list: prd-work/gaps/gaps.json
target_book: prd
as_built_book: none
inventory: prd-work/inventory.json (made 2026-11-02T21:23:21Z, read 2026-11-03)
last_round: prd-work/gaps/review/intake-round-1.md
reviewer: a fresh agent; it confirmed, dropped and reviewed no row of this scan
---

# Gap review, intake, round 2

- Every source path exists. Every quote was found again: 25 backend quotes in the raw file (15 also
  inside a code node by `show_code.py --check`; the other 10 are node titles, node settings or text outside a split code line), and
  20 frontend quotes by a plain text search.
- Every backend file is the highest saved version, and it matches `prd-work/inventory.json`. No
  row is `stale`. The inventory was made after the last code commit (LB-287, 2026-11-03 00:56 +04).
- 18 rows were also in round 1. I judged them again myself. 11 rows are new.
- The book has no `slices.md`, so a slice is checked only for naming its thing and action.

| rows in the sample | rows checked | rows upheld | rows refuted |
|---|---|---|---|
| 29 | 29 | 24 | 5 |

## Findings

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| i2.01 | rule-differs:screen.playbook-comments-pane.comment.not-ok-answer | upheld | fe:clavia/playbooks/PlaybookComments.tsx "available && !!error && total === 0". The round 1 fix is right: part-2-playbooks and slice.playbook-comments-pane-not-ok-answer. No book page names this screen; its id comes from the inventory, which the skill allows. | no |
| i2.02 | missing-action:legal-request.delete | wrong-fact | A newer decision changed the target. prd:decisions/dec.2026-10-30.delete-is-reversible-for-now.md "chosen: hide it with an undo" overrides dec.2026-10-28 until the PM rules again. The book page says so: prd:part-4-requests/legal-request/delete.md "so the request menu and the". The code does what that decision says (fe:clavia/intake/RequestPage.tsx "await setRemoved({ id: target.id, removed: true })"). target_says leaves the override out. So this is not a code gap today. It is a book conflict for the PM (Apoorva Ankit): pm:answers.md "One rule covers a request and a single document alike" against dec.2026-10-30. Privacy is also too high, because the data is kept on purpose by that decision. Round 1 (i1.06, i1.17) already read dec.2026-10-30 this way. The same page also contradicts itself: prd:part-4-requests/legal-request/delete.md "It is not the `removed` flag". | yes |
| i2.03 | stale-code:obj-lb-request.lb-intake-route-request | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_3.json "LB \| intake.route_request". Its id is named only in 6ae1a4eee88be842a1321ac6_4.json, which nothing calls. No settings key points at it. | no |
| i2.04 | seed:legal-activity-the-read-of-a | upheld | fe:clavia/requests/RequestDetailPage.tsx "const requestActivity = useRequestActivity(linkedId)". No page count and no Show earlier in that file. Rule legal-activity.r.the-thread-must-page-to-its-end is decided. | no |
| i2.05 | rule-differs:legal-email.log-reply.r.matches-by-conversation-id | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "replies are watched for 30 days after sending". The decided rule has no time limit. No decision names 30 days. Normal is right. | no |
| i2.06 | seed:legal-activity-eighteen-of-the-twenty | upheld | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "set('obligations', value); break" and the mainDocumentId case call no act(). The PM answered: pm:answers.md "yes, both should write a line". Book work: the rule still reads status today with the question open (prd:part-4-requests/legal-activity/legal-intake-update-field.md "questions: [q.legal-activity-update-field-silent-changes]"). write-prd should fold the answer in. | no |
| i2.07 | seed:legal-activity-a-status-move-never | upheld | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "ev: ev, what: what, at: at]". The requester read keeps only fe:data/intakeRecords.ts "portal: row.internal === false,". | no |
| i2.08 | rule-differs:screen.request-page.not-ok-answer | wrong-label | Real. fe:clavia/intake/RequestPage.tsx "const { data: docRows, loading: docsLoading } = useRequestDocuments(r?.id)" never reads the error. fe:clavia/intake/RequestPage.tsx "void uploadVersion(d, [file], v)" runs after the dialog is closed, so a failed upload loses the typed name and comment. But the slice slice.legal-document-download names one call, not this screen. Suggest slice.request-page-not-ok-answer, the same shape round 1 gave the Playbook pane. The feature (open-in-word) has the same problem; a person should pick the feature that owns the request page. | yes |
| i2.09 | missing-action:legal-document.reconnect-editor | upheld | fe:clavia/intake/RequestPage.tsx "Open in Word's SharePoint file is live". No "Not syncing" text and no document Reconnect in RequestPage.tsx. | no |
| i2.10 | stale-code:obj-lb-request.lb-intake-change-status | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json "LB \| intake.change_status". No file in app/src or backend/entities names its id. | no |
| i2.11 | seed:legal-request-submitting-a-draft-empties | not-a-gap | The code_does is wrong. A type with no workspace list falls back to built-in lists: be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "l ?: (DEFAULT_DETAILS[type] ?: [])". DEFAULT_DETAILS has a list for all 7 types the app allows, and every label in it maps to a field in LABEL_FIELD. So a submitted draft is always measured. The settings page only shows the lists and cannot edit them (fe:clavia/settings/RequestDetailsPage.tsx "Nothing asked for"). The only way to check nothing is a hand-written settings row whose labels are all unknown. Nothing in the app can write that. If a person wants it covered, it is a new narrow row, not this one. | yes |
| i2.12 | seed:legal-activity-legal-intake-add-note | upheld | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json "no member record is read and no role is checked". The request is read by id through storage, with no check of who calls. The gate only refuses a caller who is not signed in. Rule decided by dec.2026-10-29.only-people-on-the-request-may-post. dec.2026-11-02.no-member-records does not change who may post. Access and normal are right. | no |
| i2.13 | seed:legal-activity-add-a-stakeholder-fails | wrong-label | Likely real, but the kind is wrong. A lawyer the action allows (who_may: lawyer, legal admin) is refused, which is the kind access ("who may do it differs from the target"), not rule-differs. Evidence is one run on UAT: prd-work/findings.md "User does not have any of the required permissions". The code only shows the step: be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json "standard_entities_fetch_user". The finding does not say the refused user held a Legal role. The cause is a platform permission that the repo cannot show. A person should retry with a Legal-role user on UAT before a ticket. Suggest kind access, severity normal. | yes |
| i2.14 | stale-code:legal-activity.legal-intake-docusign-send | upheld | be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json "Legal Intake \| DocuSign". No file names its id. No settings key (sign, doc_api, email_check and others) points at it; it calls `sign` itself. | no |
| i2.15 | stale-code:legal-activity.legal-intake-mask-at-completion | upheld | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json "Legal Intake \| Mask at completion". No caller and no settings key. | no |
| i2.16 | seed:legal-activity-legal-activity-mentions-is | upheld | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json "mentions: asList(p.mentions).collect { asMap(it) }" against be:entities/ENTITY_TYPE/legal_activity_1.json "piiFields": [] (empty). The round 1 fix is right: kind rule-differs, severity privacy. | no |
| i2.17 | seed:legal-activity-an-internal-note-is | upheld | fe:clavia/intake/RequesterPortal.tsx "useRequestActivity(r?.id, activityPages, true)". The rule's own words cover tagged internal notes: prd:part-4-requests/legal-activity/00-about.md "every Non-Legal reader, the" requester included, gets the lines somebody named them in. Nothing reads mentions back. Normal is right: the reader sees less, not more. | no |
| i2.18 | missing-action:legal-document.delete | wrong-label | Real: be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json "fieldName: 'properties.removed', setValue: del". The round 1 fix rested on a wrong reason. Round 1 said the PM must say again whether the document rule stands under dec.2026-10-30. She already did, on 2026-10-31, after that decision: pm:answers.md "the permanent rule stands as the target". The 10-second Undo is only what ships in the meantime. So a deleted document and every version, with names and typed notes, stay in the store against a decided rule. No PM question is needed. Severity privacy is the first that fits; suggest putting it back. | yes |
| i2.19 | seed:legal-document-legal-document-lastedited-is | upheld | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_7.json "Map version = [n: n, name: vname". No automation and no app file writes lastEdited; only be:entities/ENTITY_TYPE/legal_document_5.json declares it. PM answer q.legal-document-last-edited-by: written by the save-version automation. Note: that automation is Document Add today, since reclaim is not built; slice.legal-document-add may fit better than slice.legal-document-reclaim-as-version. | no |
| i2.20 | rule-differs:legal-email.mark-sent | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json "Emails still watched": one read, limit 200, newest createdAt first, status draft or sent, no paging. Rows past 200 are never checked. Normal is right. Book work: mark-sent.md and log-reply.md still say a webhook and not built; the code polls. | no |
| i2.21 | seed:legal-request-legal-request-keeps-the | upheld | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "set('followers', f); act('changed who follows this'". fe:data/automationTypes.ts still lists 'followers'. | no |
| i2.22 | seed:legal-request-legal-intake-update-draft | upheld | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "case 'noDeal': set.noDeal =" with "skipSchemaValidation"; be:entities/ENTITY_TYPE/legal_request_3.json names neither column. Note for the fix: Create Request reads both columns (be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "if (f == 'files') return !asList(d.draftFiles).isEmpty()"), so stopping the writes would break submit. Declaring them is the safe side. | no |
| i2.23 | seed:legal-request-no-read-of-a | upheld | fe:data/bindings.ts "export const FETCH = {" with includeCurrentUserPermissions false. Rule decided by dec.2026-11-01.reads-go-through-gated-automations. The round 1 fix is right: kind access, severity privacy. | no |
| i2.24 | seed:legal-document-the-app-has-no | upheld | fe:clavia/intake/RequestPage.tsx "Out for signature or signed, Word gets". No Send dialog, envelope card, Remind, Void or Sign now in app/src, and no app file names the Signing run 6addd56ffabd1f57db884308. Rule decided. | no |
| i2.25 | stale-code:obj-lb-request-activity.lb-intake-post-activity | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "LB \| intake.post_activity". No caller. | no |
| i2.26 | stale-code:obj-lb-request.lb-intake-check-details | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "LB \| intake.check_details". Only the uncalled create_request names it. | no |
| i2.27 | stale-code:obj-lb-request.lb-intake-create-request | upheld | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "LB \| intake.create_request". No caller. | no |
| i2.28 | seed:legal-request-status-stayed-new-unassigned | upheld | fe:clavia/intake/RequesterPortal.tsx "Waiting to be picked up by legal". The file reads neither handling nor delegatedTo; the one "handling" is a sentence on screen. | no |
| i2.29 | rule-differs:screen.requester-portal.not-ok-answer | upheld | fe:clavia/intake/RequesterPortal.tsx "const { data: allDocRows } = useRequestDocuments(r?.id)" and fe:data/intakeActions.ts "if (result.ok === false) throw new Error(result.error". | no |

## Round 1 refuted rows: is the fix right?

| round 1 id | gap row id | fix applied | right? |
|---|---|---|---|
| i1.02 | seed:legal-request-the-assignee-picker-offers | dropped as a book question | Yes. The question lives in prd-work/findings.md "The assignee picker offers every user of the app". One note: roles now exist (prd:decisions/dec.2026-11-02.no-member-records.md "Whoever holds an app Legal role"). So the PM option "keep the rule and wait for roles" can be built now. The question should go to the PM soon. |
| i1.05 | rule-differs:legal-activity.legal-intake-add-note.t.sent-to-the-assignee | one-way-door to normal, reason dropped | Yes. gaps.json shows severity normal and an empty reason. |
| i1.13 | seed:legal-activity-legal-activity-mentions-is | kind rule-differs, severity privacy | Yes (i2.16). |
| i1.16 | rule-differs:screen.playbook-comments-pane.comment.not-ok-answer | part-2-playbooks, slice.playbook-comments-pane-not-ok-answer | Yes (i2.01). |
| i1.17 | missing-action:legal-document.delete | severity normal, PM question | No (i2.18). The PM ruled on 2026-10-31 that the permanent rule stands. Severity privacy fits; no new question is needed. |
| i1.23 | seed:legal-request-no-read-of-a | kind access, severity privacy | Yes (i2.23). |

## Label changes suggested

| gap row id | field | now | suggested |
|---|---|---|---|
| missing-action:legal-request.delete | status | confirmed | dropped as a code gap (the code follows dec.2026-10-30); raise the conflict with the document rule for the PM |
| seed:legal-request-submitting-a-draft-empties | status | confirmed | dropped: DEFAULT_DETAILS covers all 7 types |
| seed:legal-activity-add-a-stakeholder-fails | kind | rule-differs | access (retry on UAT with a Legal-role user first) |
| rule-differs:screen.request-page.not-ok-answer | slice | slice.legal-document-download | slice.request-page-not-ok-answer |
| missing-action:legal-document.delete | severity | normal | privacy (PM answered 2026-10-31; no new question) |
| seed:legal-document-legal-document-lastedited-is | slice (optional) | slice.legal-document-reclaim-as-version | slice.legal-document-add |

## After my pass: what the confirm notes said

- gap-confirmer-intake-3 saw that Delete overrides the decided rule "pending the PM". It still kept
  the request delete row confirmed. I read that override as the current target, as round 1 did.
- gap-confirmer-intake-seeded-2 also said a person should retry the stakeholder add on UAT. That
  matches i2.13.
- gap-confirmer-intake-1 asked for the email pages to say polling, the 30-day watch and the 200-row
  read. That book work is still open.

Rows checked: 29. Upheld: 24. Refuted: 5. Refuted share: 17%.

## What was applied (by the scan's lead, after this round)

- Applied: the draft-checklist seed is dropped; the add-stakeholder seed is kind access; the request page row has its own slice, `slice.request-page-not-ok-answer`, with feature `feat.intake-work.scope.tabs`; the document delete row is back to privacy, because the PM's answer of 2026-10-31 (`q.legal-document-delete-is-reversible-after-all`) keeps the permanent rule as the target.
- Not applied as asked: `missing-action:legal-request.delete` stays confirmed, at severity normal. The PM's 2026-10-30 answer says one rule covers a request and a document alike, and her 2026-10-31 answer confirms the permanent rule for documents. The request-level override (`dec.2026-10-30.delete-is-reversible-for-now`) still stands until she rules on requests. So the row stays, and its ticket waits on her.

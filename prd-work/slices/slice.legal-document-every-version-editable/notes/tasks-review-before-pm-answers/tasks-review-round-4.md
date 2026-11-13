---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-round-4
verdict: pass
round: 4
goes_to: none
cost: 0 reader runs, about 40k tokens, about 10 minutes (a closing re-check of the two round-3 Reconnect gaps)
task_count: 150
range: 78 to 251
judged: a608a219d70219b859cd664f54d216468093bca872a9d32d44fe41afa93c01c0
skill_version: git:none files:e3b0c442
---

# Size check: slice.legal-document-every-version-editable

Round 4 is a closing round. Rounds 1 to 3 opened 69 rows (tasks-review-round-1.md to -round-3.md); this round
re-checks only the two Reconnect gaps round 3 sent back, and re-counts the tasks.

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.count | tasks | 150 | 150 task rows, 150 distinct ids (ev.size-check-count.4) | yes |
| c.kinds | tasks by kind | 27 backend, 16 frontend, 107 test | 27, 16, 107 (ev.size-check-count.4) | yes |
| c.range | range | 78 to 251 | 78 to 251, as round 3 worked out by the size sum (ev.size-check-count.3); 150 is inside | yes |
| c.rows | rows to cover | 102 | unchanged since round 3 (ev.size-check-count.3); the round-4 edits change task text only | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.reconnect-editor~legal-document.l.request (the pause mark) | task:sharepoint-reconnect-catches-up-each-version | yes: part (a) now has every SharePoint v26 sync run that meets an expired or revoked token mark the session paused on the version's editor file entry, and keep what changed on both sides; today v26 treats it as a failed read and nothing changes. v26 is still the highest version | ev.size-check-reconnect.4; backend/entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json |
| s.2 | legal-document.reconnect-editor~legal-document.l.request (re-authorise) | task:document-row-shows-not-syncing-and-reconnect | yes: Reconnect now goes through the platform's sign-in for the SharePoint connection before it calls the op; app/src/clavia/chat/useSharePoint.ts already uses the platform connect popup (useHandleCreateConnection, OAUTH_CHANNEL), so the flow exists to reuse; section 6 sends the proof back to write-proofs if it does not | ev.size-check-reconnect.4; app:src/clavia/chat/useSharePoint.ts "the connect popup when they have none" |
| s.3 | legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued | task:test-reconnecting-v1s-word-file-catches-up-in-order-stored, -screen | yes: both tests depend on the two tasks above, and the proof's setup (revoked token) and action (Reconnect, signs in) now each have a task that makes them possible | prd/proofs.md line 109 |

## 3. Send back
None: both round-3 Reconnect gaps are closed in tasks.md (ev.size-check-reconnect.4), and the count, 150, is inside 78 to 251.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.

---
slice: slice.legal-activity-messages-column
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-326
made_at: 2026-11-10T16:30:00Z
status: draft
slice_kind: bug
---

# Today: a person a line names sees it under Messages and can reply under it, but the book, the gaps and the backend export still said otherwise

## 1. The ask
> a person named on a request sees that line in their requester view, and can reply to it

(Atlas LB-326, Pranshu's backend asks, PR #454.) The three confirmed gap rows of this slice, on origin/main 12858b89:

| gap id | kind | book id | code does |
|---|---|---|---|
| seed:legal-activity-an-internal-note-is | rule-differs | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | the gap row says an internal line never arrives; on main the gated read keeps every line that reaches the reader (t.01, t.02) |
| seed:legal-activity-no-reply-path-exists-legal-activity-legal | rule-differs | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | the gap row says no reply control; on main a line that names the reader has a Reply that calls Add Note with `replyTo` (t.04, t.05) |
| seed:legal-activity-the-requester-view-s-dec-2026-11 | rule-differs | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | the gap row says nothing reads mentions; on main `reachesViewer` reads them (t.01) |

Seeds given to find_touched.py: the three rules below. It reached 54 book rows and 49 code files through the
`legal_activity` table; the table in section 2 keeps the rows this change reads or changes, and section 3 the files whose
code decides who sees a line and who may answer it. Code read at origin/main 12858b89 plus this branch.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity | part-4-requests/legal-activity/00-about.md | reads | thing of legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags; thing of legal-activity.r.a-tagged-reply-moves-nothing; thing of a seed; this change does not alter it | n/a: not changed by this slice |
| legal-activity.c.requester-may-see | part-4-requests/legal-activity/00-about.md | reads | row of legal-activity; this change does not alter it | n/a: not changed by this slice |
| legal-activity.history.thread | part-4-requests/legal-activity/00-about.md | reads | history row written by legal-activity.legal-intake-add-note; history rule of legal-activity; this change does not alter it | n/a: not changed by this slice |
| legal-activity.keep.with-request | part-4-requests/legal-activity/00-about.md | reads | keep rule of legal-activity; this change does not alter it | n/a: not changed by this slice |
| legal-activity.l.contract | part-4-requests/legal-activity/00-about.md | reads | row of legal-activity; this change does not alter it | n/a: not changed by this slice |
| legal-activity.l.document | part-4-requests/legal-activity/00-about.md | reads | row of legal-activity; this change does not alter it | n/a: not changed by this slice |
| legal-activity.l.request | part-4-requests/legal-activity/00-about.md | reads | row of legal-activity; this change does not alter it | n/a: not changed by this slice |
| legal-activity.l.who | part-4-requests/legal-activity/00-about.md | reads | row of legal-activity; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note | part-4-requests/legal-activity/legal-intake-add-note.md | reads | seed action; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.call-fails | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.changed-while-open | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.copy | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.input-while-busy | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.outside | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.part-done | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.same-time | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.time | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.k.who-may | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | part-4-requests/legal-activity/legal-intake-add-note.md | changes | seed; the rule the reply and the sight rest on | t.01, t.03, t.06 |
| legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | part-4-requests/legal-activity/legal-intake-add-note.md | reads | the other half of who gets a Reply (LB-523) | t.04 |
| legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.t.never-shown-a-note | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.t.or-reply-to-the-channel | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.t.posted-toast | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.t.send-answer | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.t.send-the-reply | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.t.sent-to-the-assignee | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note.t.the-requester-sees-this | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note~legal-activity.l.document | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.legal-intake-add-note~legal-activity.l.who | part-4-requests/legal-activity/legal-intake-add-note.md | reads | row of legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.r.a-tagged-reply-moves-nothing | part-4-requests/legal-activity/00-about.md | changes | seed; its prose and example said no reply path exists | t.04, t.05 |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | part-4-requests/legal-activity/00-about.md | changes | seed; the gap rows' book id; its example's "today" line was stale | t.01, t.02, t.07 |
| legal-request.history.activity | part-4-requests/legal-request/00-about.md | reads | history row written by legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| screen.request-page.more-message | screens/part-4-requests.md | reads | control calls legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| screen.request-page.say-box | screens/part-4-requests.md | reads | control calls legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| screen.request-page.say-send | screens/part-4-requests.md | reads | control calls legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| screen.request-page.version-upload-dialog | screens/part-4-requests.md | reads | control calls legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| screen.requester-portal.line-reply | screens/part-4-requests.md | reads | the Reply under a line | t.04 |
| screen.requester-portal.send-answer | screens/part-4-requests.md | reads | control calls legal-activity.legal-intake-add-note; this change does not alter it | n/a: not changed by this slice |
| legal-activity.f.internal | part-4-requests/legal-activity/00-about.md | reads | added by reader: a reply to a line keeps that line's `internal` | t.05 |
| legal-activity.f.mentions | part-4-requests/legal-activity/00-about.md | reads | added by reader: the grant of sight | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_activity_1.json | n/a | 1 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | n/a | 7 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 7); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | n/a | 7 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | n/a | 11 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 11); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | n/a | 6 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json | n/a | 30 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 16); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json | n/a | 7 | no | skipped: runs legal-activity.legal-intake-add-note (inventory version 5); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | yes | Legal Intake \| Add Note v7: the `replyTo` gate and the reply's `internal` |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json | n/a | 6 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 0); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | n/a | 6 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | n/a | 18 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | n/a | 27 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | n/a | 10 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | n/a | 2 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json | n/a | 16 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json | n/a | 16 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 9); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | n/a | 0 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | n/a | 0 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | n/a | 0 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | n/a | 3 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 3); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | n/a | 6 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | n/a | 2 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | n/a | 3 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | n/a | 7 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 7); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | n/a | 3 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 3); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | n/a | 4 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 4); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | n/a | 5 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 5); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | n/a | 1 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 1); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_1.json | n/a | 2 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 1); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | n/a | 2 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | n/a | 10 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 6); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | n/a | 5 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 5); names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | n/a | 12 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json | n/a | 12 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 5); it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | n/a | 25 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | yes | Legal Intake \| List Activity (gated) v3: the only export on disk |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | n/a | 3 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | n/a | 0 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | n/a | 0 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | n/a | 1 | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names automation 6add009a4c0e205463f23018; it does not decide who sees a line or who may answer one |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| fe:data/callables.ts | n/a | n/a | no | skipped: names automation 6add009a4c0e205463f23018; it does not decide who sees a line or who may answer one |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| fe:data/intakeRecords.ts | n/a | n/a | yes | `useRequestActivity`, `reachesViewer`, `mayAnswerLine`, `adaptActivity` |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_activity; it does not decide who sees a line or who may answer one |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | added by reader: the Messages list, the Reply under a line, the answers drawn under their line |
| fe:clavia/intake/requesterFeed.ts | n/a | n/a | yes | added by reader: `groupAnswers`, moved here by this PR |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The requester view keeps a line for the reader when it is marked for the requester, when its mentions hold the reader's user id, or when the reader (or Clavia for them) wrote it as an answer to a line. | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:data/intakeRecords.ts "export function reachesViewer(" · fe:clavia/intake/RequesterPortal.tsx "const said = (activityRows ?? []).filter((a) => reachesViewer(a, viewerId))" | yes |
| t.02 | Through the gated read the view keeps what reaches the reader; only the direct store read still asks for `internal` equal false. | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:data/intakeRecords.ts "filter: { operator: 'EQUAL' as const, value: false }" | yes |
| t.03 | The only List Activity (gated) export on disk is v3, which never sends an internal note to anyone outside legal; the app's comments name a v5 that sends the lines that name the reader, and no v5 export is saved in backend/. | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json "never comments, internal notes, emails or Clavia lines" · fe:clavia/intake/RequesterPortal.tsx "person reading (List Activity v5, LB-318)" | no |
| t.04 | A line gets a Reply when it names the reader, or when it is legal's message to the person who asked; Send calls Add Note with `replyTo`, and a refused answer keeps the words and says why. | legal-activity.r.a-tagged-reply-moves-nothing | fe:clavia/intake/RequesterPortal.tsx "const mayAnswer = mayAnswerLine(a, meId, r.submitter_user_id)" · fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })" | yes |
| t.05 | Add Note v7 refuses a reply to a line that does not name the caller, and a reply keeps the `internal` of the line it answers; it writes one activity line and moves the request's last activity time, as for every post, and nothing else. | legal-activity.r.a-tagged-reply-moves-nothing | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "boolean open = replyTo ? toLine.internal == false : reply" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "You can reply only to a line that names you" | yes |
| t.06 | A reply to an internal note from the requester view is shown to legal and to its writer only: the Reply sends no tags, so another person the note names is not shown it. Add Note itself stores whatever tags a caller sends on a reply. | legal-activity.f.internal | fe:data/intakeRecords.ts "return wrote && !!a.reply_to" | not-in-book |
| t.07 | An answer is drawn under the first line of its chain when that line is on screen, and keeps its own place otherwise; a line that answers itself is never looped on. | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:clavia/intake/requesterFeed.ts "while (root.reply_to && byId.has(root.reply_to) && !seen.has(root.reply_to))" | yes |
| t.08 | No store holds a Junior or Senior Non-Legal split: the app tests the reader's own id alone, so it would show every Non-Legal reader every line that names them, as far as the server sends such lines (which rests on List Activity v5, not on disk: see t.03). | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:clavia/intake/RequesterPortal.tsx "const viewerId = isLegal ? r?.submitter_user_id : meId" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `mentions[].userId` on legal_activity is the grant of sight; `replyTo` points a reply at its line; touched.json's paths `ref.docId` and `who.userId` were read too: a reply sends no `ref`, and `who.userId` is the author test of `reachesViewer` | 3 |
| used-by | grep for callers of `reachesViewer`, `mayAnswerLine`, `groupAnswers` | 1 |
| history | a reply writes one legal_activity line, the thread's own history row; nothing new | 0 |
| timer | none | 0 |
| shared-code | `reachesViewer` is used by the activity read hook and by the requester view | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal_activity | platform user | `mentions[].userId` | a mention without a user id grants no sight | legal-activity.f.mentions | fe:data/intakeRecords.ts "return (a.mentions ?? []).some((m) => !!m.user_id && String(m.user_id) === String(userId))" |
| h.05 | json | legal_activity | platform user | `who.userId`, `who.onBehalfOf.userId` | a reader's own answer is found by these; `ref.docId` is not written on a reply | legal-activity.l.who | fe:data/intakeRecords.ts "who_for_user_id: row.who?.onBehalfOf?.userId," |
| h.02 | json | legal_activity | legal_activity | `replyTo` | a reply whose line is gone or off screen must still be drawn | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:clavia/intake/requesterFeed.ts "export function groupAnswers<L extends { id: string; reply_to?: string }>(" |
| h.03 | shared-code | the activity read hook, the requester view | `reachesViewer` | data/intakeRecords.ts | a change to who a line reaches changes the read and the list together | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:data/intakeRecords.ts "export function reachesViewer(" |
| h.04 | used-by | the requester view | `groupAnswers` | clavia/intake/requesterFeed.ts | the list leaves out every line `answered` holds | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:clavia/intake/RequesterPortal.tsx "const { answers, answered } = groupAnswers(said)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | the gated read sends the reader the lines that name them (List Activity v5) | the only export on disk is v3, which sends no internal note | source-stale |
| d.02 | t.06 | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | nothing on who sees a reply to an internal note | legal and the writer only | missing-in-book |
| d.03 | t.08 | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | a Junior Non-Legal sees only their own, a Senior all their tags (decided) | no split: the app shows every Non-Legal reader every line that names them, as far as the server sends it (v5, t.03) | missing-in-book |

## 7. Already true?
Answer: part
- The three gap rows are fixed on main by LB-318 (#357) and LB-523 (#432): t.01, t.02, t.04, t.05, t.07.
- Not true yet: the backend export of List Activity (gated) v5 is not saved (t.03, d.01); who sees a reply to an internal note is not in the book (t.06, d.02); the Junior and Senior split is unbuilt (t.08, d.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Who sees a tagged reader's reply to an internal note: legal and the writer, as built, or also everyone else the note names. Privacy: for the PM. | yes | t.06 |
| o.02 | Notes written before LB-318 under the legal-only line now reach the people they name. People part way and privacy: for the PM. | yes | t.01 |

Settled, not open: the Junior and Senior split (t.08) is decided by q.legal-activity-messages-column-by-role on
part-4-requests/legal-activity/00-about.md; only its build is missing, and the rule's prose says so. The missing
List Activity (gated) v5 export (t.03) is work for the backend, written as f.list-activity-gated-v5-not-exported in
prd-work/findings.md.

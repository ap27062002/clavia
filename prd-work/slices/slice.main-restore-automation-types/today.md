---
slice: slice.main-restore-automation-types
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-main-restore
made_at: 2026-11-13T06:03:02Z
status: draft
slice_kind: bug
skill_version: git:6b5b727b files:0eade814
---

# Today: main builds again, and the book's quotes of the app's call types are back

On 13 Nov at 05:48 UTC the Code Builder bot pushed b072240d straight to main ("Yes, all 13 data sources have been created on
the platform…"). It regenerated app/src/data/automationTypes.ts from QA's automations, including LB-561 test copies, and added
304 lines to app/src/data/callables.ts. About 40 types the app imports were dropped or renamed, so `tsc -b` failed with 94
errors and the build broke; 8 book rows quoting that file failed K24. This branch puts both files back exactly as they were
before b072240d.

## 1. The ask
> do option 1, yes fix the main for the good

(Sujal Aggarwal, 13 Nov 2026: restore the two files the bot rewrote.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note.source-type-gone | rule-differs | legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note | after b072240d the type file no longer documents or exports LegalAddNoteInput, and the app does not build |

Seeds given to find_touched.py: legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (thing of a seed); the change only restores two generated type files | n/a: not touched |
| legal-activity.c.requester-may-see | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (row of legal-activity); the change only restores two generated type files | n/a: not touched |
| legal-activity.history.thread | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (history row written by legal-activity.legal-intake-add-note; history rule of legal-activity); the change only restores two generated type files | n/a: not touched |
| legal-activity.keep.with-request | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (keep rule of legal-activity); the change only restores two generated type files | n/a: not touched |
| legal-activity.l.contract | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (row of legal-activity); the change only restores two generated type files | n/a: not touched |
| legal-activity.l.document | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (row of legal-activity); the change only restores two generated type files | n/a: not touched |
| legal-activity.l.request | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (row of legal-activity); the change only restores two generated type files | n/a: not touched |
| legal-activity.l.who | part-4-requests/legal-activity/00-about.md | not touched | reached through legal-activity (row of legal-activity); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (seed action); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.call-fails | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.changed-while-open | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.copy | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.input-while-busy | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.outside | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.part-done | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.same-time | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.time | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.k.who-may | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note | part-4-requests/legal-activity/legal-intake-add-note.md | changes | the gap row's rule: its code source is back; target text kept | t.01 |
| legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.t.never-shown-a-note | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.t.or-reply-to-the-channel | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.t.posted-toast | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.t.send-answer | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.t.send-the-reply | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.t.sent-to-the-assignee | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note.t.the-requester-sees-this | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note~legal-activity.l.document | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-activity.legal-intake-add-note~legal-activity.l.who | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | reached through legal-activity (row of legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| legal-request.history.activity | part-4-requests/legal-request/00-about.md | not touched | reached through legal-activity (history row written by legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| screen.request-page.more-message | screens/part-4-requests.md | not touched | reached through legal-activity (control calls legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| screen.request-page.say-box | screens/part-4-requests.md | not touched | reached through legal-activity (control calls legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| screen.request-page.say-send | screens/part-4-requests.md | not touched | reached through legal-activity (control calls legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| screen.request-page.version-upload-dialog | screens/part-4-requests.md | not touched | reached through legal-activity (control calls legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| screen.requester-portal.line-reply | screens/part-4-requests.md | not touched | reached through legal-activity (control calls legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |
| screen.requester-portal.send-answer | screens/part-4-requests.md | not touched | reached through legal-activity (control calls legal-activity.legal-intake-add-note); the change only restores two generated type files | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/automationTypes.ts | n/a | n/a | yes | restored to its state before b072240d: the types every app call imports |
| fe:data/callables.ts | n/a | n/a | yes | restored to its state before b072240d: the 304 lines the bot added are gone, none was used |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 12 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json | 16 | 30 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json | 5 | 7 | no | skipped: reached by a table name (runs legal-activity.legal-intake-add-note (inventory version 5)); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_activity; names automation 6add009a4c0e205463f23018); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json | 0 | 6 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json | 9 | 18 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_1.json | 1 | 2 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | 6 | 10 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json | 5 | 12 | no | skipped: reached by a table name (writes legal_request, which a seed or called automation reads (inventory version); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| fe:data/bindings.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| fe:data/contracts.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_activity); this change only puts two type files back |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A note kind other than reply is documented, on the input type the app sends, as becoming an internal note with no error. | legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note | fe:data/automationTypes.ts "silently becomes an internal note" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's JSON paths (`ref.docId` on legal-activity, `who.userId` on legal-activity): the type files read and write none | 0 |
| used-by | tsc -b over app/src: 0 errors after the restore, 94 before | 0 |
| history | the type files write no history row | 0 |
| timer | none | 0 |
| shared-code | automationTypes.ts and callables.ts are read by app/src/data/* and the screens through them; all type-check | 0 |
| copy | none of the 304 lines removed from callables.ts is imported anywhere (grep) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main (b072240d) the type is gone and the app does not build; t.01 holds only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

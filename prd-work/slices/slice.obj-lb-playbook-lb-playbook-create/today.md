---
slice: slice.obj-lb-playbook-lb-playbook-create
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb763
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: bug
---

# Today: New Playbook now opens a playbook only after the server says it made it

Read on branch fix/lb-763-create-waits (origin/main 25d4e90b, one code commit on top). The quotes below are
on this branch; the "before" lines quoted in section 7 are from `git diff origin/main...HEAD`.

## 1. The ask

> LB-763: New Playbook opens a playbook only after the server says it made it.

(Atlas LB-763. This is its own gap, confirmed by this slice: `rule-differs:obj-lb-playbook.create.r.build-manually-makes-a-blank-draft.unconfirmed-key`,
found reading the code this slice touches. The one gap row that pre-existed for `obj-lb-playbook.create` and
`screen.new-playbook-menu`, `missing-action:obj-lb-playbook.create`, is a different, bigger gap, about no
automation running at all so the Legal-team check never ran; that automation (`LB | playbook.create`,
`be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_7.json`) already exists and already runs, so that
row and its slice (`slice.obj-lb-playbook-create`) are left as they are, untouched by this slice.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.create.r.build-manually-makes-a-blank-draft.unconfirmed-key | rule-differs | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | Build manually fell back to the browser's own guessed key whenever the automation's answer carried no `playbook_key`, including one with no `success` field at all |

Seeds given to find_touched.py: `obj-lb-playbook.create`, `screen.new-playbook-menu.build-manually`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.create | part-2-playbooks/obj-lb-playbook/create.md | reads | seed action; its own prose and front matter are unchanged, only one child rule's source | t.01, t.02 |
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | part-2-playbooks/obj-lb-playbook/create.md | changes | row of obj-lb-playbook.create; its source quote went stale (d.01) | t.01 |
| obj-lb-playbook.create.r.a-create-that-stops-half-way | part-2-playbooks/obj-lb-playbook/create.md | reads | row of obj-lb-playbook.create; still holds, unchanged | t.02 |
| obj-lb-playbook.create.k.call-fails | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action; the fix changes only how a failed or unconfirmed answer is read | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.part-done | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action; the fix changes only how a failed or unconfirmed answer is read | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.copy | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.deleted-link | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.empty-input | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.outside | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.same-time | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.time | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.k.who-may | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.r.a-second-press-does-nothing | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.create.r.only-the-legal-team-creates | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action; the server check is unchanged | n/a: the fix changes only how the browser reads the answer |
| obj-lb-playbook.create.t.way | part-2-playbooks/obj-lb-playbook/create.md | not touched | a row of the action; the button's own words are unchanged | n/a: the fix changes only how the answer is read |
| screen.new-playbook-menu.build-manually | screens/part-2-playbooks.md | reads | seed control; starts obj-lb-playbook.create | t.03 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of a seed | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | history row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | keep row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.l.shared-with | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.l.source-eb-artifact | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | state row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | state row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | state row of obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | action linked to obj-lb-playbook; the clause write itself is unchanged | n/a: the fix changes only how the answer is read |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | not touched | link row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | not touched | link row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | action linked to obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | action linked to obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | action linked to obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | action linked to obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | action linked to obj-lb-playbook; its own navigation is unchanged | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | action linked to obj-lb-playbook | n/a: the fix changes only how the answer is read |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| canvas.close | part-1-chat/canvas/close.md | not touched | action linked through canvas.l.playbook | n/a: the fix changes only how the answer is read |
| canvas.close~canvas.l.playbook | part-1-chat/canvas/close.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | link row | n/a: the fix changes only how the answer is read |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | action linked through canvas.l.playbook; it opens an existing playbook, not a new one | n/a: the fix changes only how the answer is read |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| canvas.set-version | part-1-chat/canvas/set-version.md | not touched | action linked through canvas.l.playbook | n/a: the fix changes only how the answer is read |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | link row | n/a: the fix changes only how the answer is read |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | not touched | action linked through chat-thread.l.playbook | n/a: the fix changes only how the answer is read |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | ripple row | n/a: the fix changes only how the answer is read |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | link row | n/a: the fix changes only how the answer is read |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/playbookActions.ts | n/a | n/a | yes | `confirmCreated`: throws unless the answer's `success` is `true` and it names a `playbook_key`; `useCreatePlaybookDraft`'s `create` now returns `confirmCreated(await call(...))` |
| fe:clavia/playbooks/NewPlaybookDialog.tsx | n/a | n/a | yes | Build manually's `makeBlank`: awaits `create(...)`, then navigates to `created.playbook_key` only (no more fallback to the browser's own key); the half-made-draft catch path (`failureResult(...)?.playbook_key`) is unchanged |
| fe:data/confirmCreated.test.ts | n/a | n/a | yes | unit tests for `confirmCreated`: a confirmed success with a key passes through; no status, `success: true` with no key, a blank key, or `undefined` all throw; the thrown failure still carries the answer (`result.id`) |
| fe:data/callable.ts | n/a | n/a | yes | unchanged: `useCallable` throws on `success === false` and on a thrown call, but an answer with no `success` field at all is not itself turned into a thrown failure there — `confirmCreated` is the extra check this fix adds on top, scoped to create |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, legal_request`); not relevant to this fix |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | n/a | 1 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook_clause`); not relevant to this fix |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_4.json | n/a | 4 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook`); not relevant to this fix |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_6.json | n/a | 6 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause`); not relevant to this fix |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | n/a | 1 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/ENTITY_TYPE/legal_activity_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/ENTITY_TYPE/legal_comment_4.json | n/a | 4 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, legal_request`); not relevant to this fix |
| be:entities/ENTITY_TYPE/legal_document_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/ENTITY_TYPE/legal_email_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/ENTITY_TYPE/legal_request_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_71.json | n/a | 71 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | n/a | 7 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | n/a | 7 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | n/a | 12 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | n/a | 6 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | n/a | 30 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | n/a | 7 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | n/a | 6 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | n/a | 27 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | n/a | 2 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | n/a | 18 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_8.json | n/a | 8 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_8.json | n/a | 8 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | n/a | 1 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | n/a | 1 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | n/a | 1 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_11.json | n/a | 11 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | n/a | 2 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_10.json | n/a | 10 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | n/a | 7 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | n/a | 4 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | n/a | 1 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | n/a | 2 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | n/a | 10 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_33.json | n/a | 33 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | n/a | 26 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json | n/a | 9 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json | n/a | 15 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | n/a | 6 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | n/a | 2 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | n/a | 4 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | n/a | 5 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | n/a | 3 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json | n/a | 2 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_7.json | n/a | 7 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_6.json | n/a | 6 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | n/a | 4 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | n/a | 9 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | n/a | 1 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | n/a | 7 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | n/a | 8 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | n/a | 10 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | n/a | 11 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | n/a | 7 | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | n/a | 0 | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause`); not relevant to this fix |
| fe:App.tsx | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook`); not relevant to this fix |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook_clause`); not relevant to this fix |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook`); not relevant to this fix |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:data/bindings.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request`); not relevant to this fix |
| fe:data/contracts.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook_clause, legal_request`); not relevant to this fix |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook_clause`); not relevant to this fix |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version`); not relevant to this fix |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:data/signing.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook`); not relevant to this fix |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table legal_request`); not relevant to this fix |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook`); not relevant to this fix |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: found only by the thing-table search (`names table OBJ_lb_playbook_clause`); not relevant to this fix |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Build manually calls the create automation, then opens the playbook only at the `playbook_key` the server's answer names; an answer with no `success: true`, or `success: true` with no key, throws instead of opening anything. The rule's own source still quotes the old line with a local `key` variable, which the code no longer has (d.01). | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | fe:data/playbookActions.ts "if (result?.success === true && key) return { ...result, playbook_key: key }" | no |
| t.02 | A create that stops after the playbook row (the clause write fails) still throws through `confirmCreated`-style failure handling further up the chain; the half-made draft's key comes from the thrown failure's own answer (`failureResult`), never from the browser-made key, and the sheet still offers Add Clause. | obj-lb-playbook.create.r.a-create-that-stops-half-way | fe:clavia/playbooks/NewPlaybookDialog.tsx "const half = failureResult<CreatePlaybookResult>(failure)?.playbook_key" | yes |
| t.03 | Build manually is the only way in asking for a blank draft; it still starts `obj-lb-playbook.create`, and the button's own words are unchanged. | screen.new-playbook-menu.build-manually | fe:clavia/playbooks/NewPlaybookDialog.tsx "name: 'Build manually'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `confirmCreated` reads only `success` and `playbook_key` off the automation's own answer; it stores nothing and adds no JSON path | 0 |
| used-by | grep for `confirmCreated` and `useCreatePlaybookDraft` in app/src: only `playbookActions.ts` (definition), `confirmCreated.test.ts` and `NewPlaybookDialog.tsx`; no other caller reads the old fallback-to-the-browser-key shape | 0 |
| history | the create writes no history row (`obj-lb-playbook.history.playbook-events` is unchanged by this fix) | 0 |
| timer | none: the check runs once, inline in the button's own click handler | 0 |
| shared-code | `useCallable`'s own `success === false` and thrown-call handling (`fe:data/callable.ts`) is shared by every other playbook automation wrapper (archive, duplicate, publish, restore, edit); this fix adds a second, create-only check (`confirmCreated`) on top, so none of those other wrappers changed | 1 |
| copy | grep for "could not be created" in app/src: only `playbookActions.ts`'s `CREATE_FAILED` constant and `NewPlaybookDialog.tsx`'s own toast default; the shown words are unchanged | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | `confirmCreated` | `useCallable`'s shared success/failure handling | fe:data/callable.ts | nothing: the new check is strictly additional and scoped to `useCreatePlaybookDraft`, so every other playbook automation wrapper keeps its own behaviour | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | fe:data/callable.ts "Tests for the FAILING value, not for truthiness" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | sources `fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await create({ playbookKey: key })"` | the line now reads `const created = await create({ playbookKey: newPlaybookKey() })` (no local `key` variable; checked by `check.py prd`'s K24) | source-stale |

## 7. Already true?
Answer: no
- Before this branch, `NewPlaybookDialog.tsx` read `navigate(`/playbooks/${created.playbook_key || key}`)`: an answer with no `success` field, or one that stopped before naming a `playbook_key`, still opened the browser-made key — a playbook that may not exist. On this branch (t.01) that call is `confirmCreated(await call(...))`, which throws unless `success === true` and a `playbook_key` is present, so `NewPlaybookDialog.tsx` only ever navigates with `created.playbook_key` (t.01, t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

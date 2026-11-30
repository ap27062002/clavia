---
id: tasks-review.legal-template-list
kind: tasks-review
slice: slice.legal-template-list
reviewed_by: size-checker-tpl-list-a3-r2
verdict: send-back
goes_to: make-decisions
cost: 1 reader run (no tenant sync, repo backend copy only), about 22 tool calls, about 120k tokens, about 15 minutes
task_count: 231
range: 123 to 394
judged: ec3bfe57a01dec4d8d9d322b3f72c3ae4a0fef632eecdceec916f238f2ade4ed
---

# Size check: slice.legal-template-list

Round 2. Round 1's five reasons (tasks-review-round-1.md), re-checked:

| # | round 1 reason | now |
|---|---|---|
| 1 | task:first-draft-from-the-published-version builds a row another slice owns | fixed: the task is gone; legal-template-version.publish.k.first-draft-reads-the-published-version is in section 4 and section 6 names the missing slice. One stale mention left (section 3 line 3 below) |
| 2 | open points (tasks.md 6.1 F) built on a guess, waiting on none | still open: no q. id for F.2a, F.2b, F.3, F.4, F.5, F.10, F.13, F.15, F.17b, F.17c or F.18 exists in questions.md, and the eight tasks still wait on none. The planner wrote them for make-decisions (notes/planner-tpl-list-a3.md, tasks.md section 6); that is the right hand-off, but the plan cannot pass until make-decisions writes them |
| 3 | no-build re-checks on proofs that never run the row's action | fixed in the main: 83 of 108 rows now ride on a proof of their action's flow, and the 25 others say no proof of this slice runs it. Their input cells still claim a check the proof does not make (section 3 line 2) |
| 4 | two-agent proofs given one automation-agent task | fixed: 93 proofs have one ua:automation-agent and one ua:test-author-agent task, 6 screen-only proofs have one ua:test-author-agent task |
| 5 | task:ui-picker-reads-stored-templates names no read | fixed in the main: it names List Templates (gated), status view published, paging until a short piece. But its needs leave that read out (section 3 line 1) |

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (size-first.json "depth how": chosen; feat.templates-list) | yes |
| c.rows | rows to cover | 175 | 175 listed by start.py in section 3, 175 distinct (ev.tpl-list-r2-size-check-s4-match.1) | yes |
| c.nobuild | rows that need no build | 108 | 108 in section 4, none also in a build task | yes |
| c.build | rows to build | 67 | 67 rows to cover in build and move tasks; 0 rows in neither | yes |
| c.items | build items | 7 + 1 data move | section 2: 3 objects, 3 automations, 1 code app, 1 record data move | yes |
| c.layers | layers | 3 | object, automation, page | yes |
| c.proofs | proofs | 99 | 99 proofs named by test tasks | yes |
| c.range | range | 123 to 394 | low: max(7, ceil(67/3) = 23) + 1 + 99 = 123. High: max(7, 67 x 3 = 201) + 1 + 99 + 93 two-agent proofs = 394. The move from 397 is in size-first.json with its why | yes |
| c.count | tasks | 231 | 9 object + 12 automation + 17 page + 1 data move + 192 test = 231, inside 123 to 394 | yes |
| c.per-row | tasks per row to build | 67 rows on 39 build and move tasks | no build task names more than 3 rows (cap 3) | yes |
| c.agents | test agents | 192 test tasks | 93 proofs x 2 agents + 6 screen-only proofs x 1 = 192; no screen-only proof has an automation-agent twin | yes |
| c.too-many | padding | - | no verify twins of a build task; the 93 pairs are the "Both" rule, not padding | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-template-version.publish.k.first-draft-reads-the-published-version | none (section 4) | yes: no task builds it now; section 6 says slice.legal-document-add-reads-the-published-version must be opened | tasks.md section 4 row and section 6 |
| s.2 | legal-template.make-a-draft.k.request-form-hands-on-the-key, legal-template.r.every-published-template-is-offered-in-intake | task:ui-picker-reads-stored-templates | the change is right, the order is not: the picker today reads the browser store (fe:clavia/intake/RequestForm.tsx "useTemplateStore((s) => s.templates)", lines 70 and 130); the task now reads List Templates (gated) with paging, but its needs name only task:move-the-six-stored-rows, not the read it calls | tasks.md section 3, task:ui-picker-reads-stored-templates needs cell |
| s.3 | canvas.open-template.k.page-and-chat-find-the-stored-row, canvas.open-template.r.a-template-opens-beside-the-conversation | task:ui-chat-finds-stored-template | yes: chatStore finds the template in the browser store today (fe:clavia/chat/chatStore.ts "useTemplateStore.getState().templates.find"); the task needs task:page-read-by-key | app/src/clavia/chat/chatStore.ts line 141 |
| s.4 | legal-template.r.the-list-loads-as-the-intake-list-does | task:ui-list-reads-the-gated-read | yes: TemplatesListScreen imports only useFitColumns from the shared ListPage (fe:clavia/templates/list/TemplatesListScreen.tsx "import { useFitColumns }"); callers named; no app code reads a stored template list today | grep "List Templates\|listTemplates" in app/src: none |
| s.5 | legal-template.c.may-see, legal-template.r.a-non-legal-person-sees-published-and-shared-drafts | task:list-read-gate-and-may-see | built on F.2a and F.2b (privacy, one-way) with waits on none; no q. id exists | questions.md: 9 q.legal-template-list-* ids, none on a failed roles or chat-share read |
| s.6 | legal-template.r.a-draft-you-may-not-see-says-ask-the-owner | task:page-read-by-key | built on F.15 (is the page read gated; privacy, one-way), which dec.2026-11-29.legal-template-list-open-view-grant and this rule answer differently; waits on none | tasks.md 6.1 F.15 |
| s.7 | legal-template.r.the-status-view-counts, legal-template.r.the-list-counts-follow-the-other-narrowing | task:list-read-counts | yes as a count query over every template the person may see (scale cell); rests on F.10 (two-way, open), waits on none | tasks.md 6.1 F.10 |
| s.8 | legal-template.r.the-column-choice-is-kept-for-the-person | task:object-list-settings, task:settings-read-write-reset | rests on F.18 (two-way, open), waits on none | tasks.md 6.1 F.18 |
| s.9 | legal-template.f.status, legal-template.f.owner | task:object-template-status-and-owner | yes: its writers claim holds in the repo copy (round 1 s.1); no change since | tasks.md section 3 |
| s.10 | legal-template-version.publish.k.old-stored-rows, legal-template.f.live | task:move-the-six-stored-rows | yes: lists first, writes after a person confirms, second run adds nothing; waits on the one-way q.legal-template-list-owner-of-old-rows | check.py R03 |
| s.11 | legal-template.r.the-custom-range-calendar | task:test-list-the-range-calendar-stays-inside-at-two-widths-screen | yes: the browser measuring part now goes to ua:test-author-agent | tasks.md section 3 |
| s.12 | legal-template.r.empty-nothing-matches-the-search and two more | task:test-list-empty-states-for-filters-search-and-a-status-screen | yes: screen part with ua:test-author-agent | tasks.md section 3 |
| s.13 | all 108 section 4 rows | the test task each names | 71 ride on a proof that proves a rule of the row's action; 12 on a proof of the same flow (describe, upload, extract, edit with chat), taken as holding; 25 on the gated-read test, with an input cell that says no proof of this slice runs the action, plus a claim that the test checks links and history rows, which the agreed proof does not | ev.tpl-list-r2-size-check-s4-match.1 |
| s.14 | legal-template.restore-a-version~legal-template-version.l.template | task:test-list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers | the no-build reason holds (restore-a-version is not built here and no code of this slice writes the link); the input cell's "checks no link or history row of them changed" is not in the proof's expected | prd/proofs.md proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were, hash 0e0e667376267c32 |
| s.15 | legal-template-field.delete-placeholder~legal-template.history.field-deleted | task:test-list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers | same as s.14 | ev.tpl-list-r2-size-check-s4-match.1 |
| s.16 | legal-template.describe~legal-template.history.created | task:test-describe-a-lost-connection-while-it-builds-makes-one-template | yes: the proof runs the describe flow, which makes the template | prd/proofs.md proves cell (legal-template.start-describing.r.makes-one-draft-template) |
| s.17 | legal-template-suggestion.accept~legal-template-suggestion.l.template | task:test-template-suggestion-a-new-placeholder-is-one-suggestion | yes: the proof presses Accept | prd/proofs.md proves cell (legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft) |
| s.18 | read limit 50, be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json:148 | none (left out: out of slice) | holds now: the picker no longer calls Legal Intake \| List Templates, so no row of this slice depends on that limit | tasks.md section 5; task:ui-picker-reads-stored-templates scale cell |
| s.19 | read limit 100, be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json:4273 | none (left out) | the reason holds (no task touches Legal Document Add), but it names task:first-draft-from-the-published-version, which no longer exists | tasks.md section 5 |
| s.20 | waits on q. ids (R03): task:list-read-published-only-cells, task:page-read-published-only-copy, task:ui-page-published-only-copy, task:ui-list-row-use-template, task:move-the-six-stored-rows | the same | yes: each q. id exists in questions.md; the data move waits on a one-way question | check.py R03 |

## 3. Send back
- **Open points still built on a guess (round 1 reason 2, goes_to make-decisions)**: task:list-read-gate-and-may-see (F.2a, F.2b), task:page-read-by-key and task:ui-page-reads-the-stored-row (F.15, F.17b, F.17c), task:list-read-search-sort-last-updated (F.3, F.4, F.5), task:list-read-counts (F.10), task:ui-list-empty-states (F.13), task:object-list-settings and task:settings-read-write-reset (F.18) wait on none, and questions.md holds no q. id for any of these points. F.2a, F.2b and F.15 decide who sees a draft (privacy, one-way). make-decisions writes the questions from notes/planner-tpl-list-a3.md (or decides the two-way ones as decision pages); then the planner names each q. id in `waits on`, or cites the decision page and drops the point from 6.1 F.
- **The 25 section 4 rows on the gated-read test claim a check the proof does not make**: their input cells say task:test-list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers "reads the stored templates before and after the list read and checks no link or history row of them changed". The agreed expected of that proof reads rows, counts, the three old reads and one first draft, never a link or a history row (ev.tpl-list-r2-size-check-s4-match.1). Keep "no proof of this slice runs <action>; proved by the slice that builds it" and drop the claimed check, or ask write-proofs for a proof that makes it.
- **task:ui-picker-reads-stored-templates needs the read it calls**: it reads List Templates (gated) with status view published, but its needs name only task:move-the-six-stored-rows. Add task:list-read-gate-and-may-see and task:list-read-filters-and-zone (the status view), as every other UI task on that read does.
- **Section 5, the 100 limit at be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json:4273**: its reason names task:first-draft-from-the-published-version, which is gone. Say "Legal Document Add's Activity read, which no task of this slice touches".

## 4. Skill problems
- plan-tasks check.py P10: it does not check that a page task needs the automation task that builds the read it names (task:ui-picker-reads-stored-templates names List Templates (gated) and needs only the data move). Smallest fix: P10 reports a page or code-app task whose task cell names a section 2 automation that no task in its needs builds.
- plan-tasks check.py P13: it accepts a section 4 input cell that says a test checks something its proof's expected never names. Smallest fix: when the input cell names a check ("checks ..."), P13 asks for a proof whose expected holds the row's thing, or reports it.
- size-checker card, step 5 and goes_to: a fault that only make-decisions can fix came back unchanged in round 2 because the plan was re-sent to a size checker before make-decisions ran. Smallest fix: the card (or next-step) says a send-back with goes_to other than none is not re-checked until that step has written something new for the slice.
- plan-tasks check.py P15: it reads point ids and limit values as figures ("F.2a", "6.1", "the 100 limit at ...:4273") and asks for a reading on send-back lines 1 and 4, which rest on no count. Smallest fix: P15 skips digits inside an id (a letter or dot next to them) and the value of a section 5 limit row the line quotes.

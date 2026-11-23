---
id: tasks.legal-request-rules
kind: tasks
slice: slice.legal-request-rules
change: chg.2026-11-24.a-person-reads-the-requests-they-are-on
planned_by: task-planner-lb1023
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Tasks: slice.legal-request-rules

**How this file was made.** `start.py` refused to write it (it wrote nothing, exit 1): legal-request.r.who-may-read-a-request has no agreed row in prd/proofs.md, and neither has legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away, which a case row cites. The one agreed row the slice touches, proof.each-level-widens-who-reads-a-request, was agreed before dec.2026-11-23.a-level-narrows-which-requests-a-person-reads and still expects a Legal Senior and a Legal Junior to list every request. This run may not edit prd/, so the planner wrote the plan by hand in start.py's shape, and the size numbers below were counted by hand from cases.md and chg.md, not by weigh.py. The proofs step (write-proofs for feat.intake-work, `--slice prd-work/slices/slice.legal-request-rules`) must run before `check.py --final` can pass P20 and P07; see section 6.

**Tasks 1 to 5 are built.** Commit 274b9388 deployed them on QA on 2026-11-23 (backend/docs/access-rollout/ledger.json, entries with why "LB-1023, R-01/R-30"). They are listed as the work the rows needed, so review and prove can read them; they are not to be built again.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-work | features.md row whose part holds the touched action (part-4-requests; both rules say `feature: feat.intake-work.scope.prototype-controls`) |
| depth | full | features.md (chosen: dec.2026-10-28.intake-depth) |
| rows to cover | 8 | cases.md sections 3 to 7 (6 rows) and chg.md's 2 changed rules; the changed example is not a row kind start.py counts |
| rows that need no build | 2 | section 4 |
| rows to build | 6 | rows to cover minus section 4 |
| proofs | 1 | prd/proofs.md: proof.each-level-widens-who-reads-a-request (agreed, stale) |
| build items | 9 | section 2 |
| layers | 2 | section 2: automation, object |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full |
| range | 10 to 14 | build max(9, ceil(6/3)=2)=9 to max(9, 6x2=12)=12; data moves 0; proofs 1 to 2 (the one proof needs both test agents); 12 tasks |
| first range | 10 to 14 | by hand; size-first.json not written (weigh.py not run) |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Legal Intake \| List Requests (gated) | automation | the list filter: Admin of either side reads all, everyone else only rows they are on (built v22) | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "var seesAll = holds(ADMIN_LEVEL)" | 6ae72a5f6c50a7193ca4b114 |
| automation: Legal Intake \| Get Request (gated) | automation | the one-request read, assignee counted, legal side no longer widens (built v24) | be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts "res.seesAll = HOLDS_T(roleText, ADMIN_LEVEL_T)" | 6ae72c41bd879d1920d323be |
| automation: Legal Intake \| List Activity (gated) | automation | the thread gate (built v23) | be:docs/access-rollout/after/6ae7293a2d67f044dba61625_v23.ts "(seesAll \|\| submitter \|\| assignee \|\| dealTeam)" | 6ae7293a2d67f044dba61625 |
| automation: Legal Intake \| List Documents (gated) | automation | the documents gate (built v25) | be:docs/access-rollout/after/6ae7293d2d67f044dba6168a_v25.ts "(seesAll \|\| submitter \|\| assignee \|\| dealTeam)" | 6ae7293d2d67f044dba6168a |
| automation: Legal Intake \| List Comments (gated) | automation | the comments gate (built v23) | be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts "(seesAll \|\| submitter \|\| assignee \|\| dealTeam)" | 6ae7293f2d67f044dba616d4 |
| automation: Legal Intake \| Get Request | automation | its may-act test still lets the whole legal side in on every request and has no assignee branch (t.11) | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json "boolean seesAll = legal \|\| (signedIn" | 6adca357a9322f77ca4a339d |
| automation: Legal Intake \| Request Summary | automation | the same may-act test as Get Request (t.12) | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json "boolean seesAll = legal \|\| (signedIn" | 6ae868b4fbdd550a9a51b0ff |
| automation: Legal Intake \| Refresh Summary | automation | lets the whole legal side refresh any request's summary (hp.ungated-reads-copy-the-old-test) | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_35.json "(legal \|\| submitter \|\| team)" | 6ae500e33687116aedcd57db |
| object: Junior reporting line | object | a Senior's reportees need one named Senior per Junior (legal-request.r.a-junior-reports-to-one-named-senior); no store holds it | see legal-request.r.a-junior-reports-to-one-named-senior | new, searched: reportee\|reportsTo\|reporting in backend/entities and app/src (no store) |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:list-requests-lists-only-requests-you-are-on | built, QA v22 (274b9388): an Admin of either side lists every request; anyone else, lawyers included, lists only requests they raised, are assigned or are on the deal team of, read from the live dealTeam array | backend | automation: Legal Intake \| List Requests (gated) | legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read, legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | paging: limit at most 100 per call, offset paging kept; the OR filter over submitter, dealTeam.userId and assignee runs in the store, not in memory (hp.every-lawyer-runs-the-slowest-filter) | none |
| task:get-request-gated-follows-the-base-test | built, QA v24 (274b9388): a submitted request goes to its submitter, assignee, a deal team member or an Admin; the legal side alone no longer widens it; a draft keeps today's test until q.legal-request-who-reads-a-draft is answered | backend | automation: Legal Intake \| Get Request (gated) | legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read, legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | none: reads one request by one key | none |
| task:list-activity-follows-the-base-test | built, QA v23 (274b9388): the thread opens for an Admin, the submitter, the assignee or a deal team member only; the legal side still picks which lines show | backend | automation: Legal Intake \| List Activity (gated) | legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | paging: limit at most 100 per call (fe:data/intakeRecords.ts), unchanged | none |
| task:list-documents-follows-the-base-test | built, QA v25 (274b9388): documents open for an Admin, the submitter, the assignee or a deal team member only | backend | automation: Legal Intake \| List Documents (gated) | legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | none: read caps of 100 documents and 25 text paths left out of slice (slice.legal-document-read-limits) | none |
| task:list-comments-follows-the-base-test | built, QA v23 (274b9388): comments open for an Admin, the submitter, the assignee or a deal team member only | backend | automation: Legal Intake \| List Comments (gated) | legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | none: newest 1000 threads cap left out of slice (slice.legal-comment-read-limits) | none |
| task:get-request-follows-the-base-test | not built: Legal Intake \| Get Request lets a submitted request act only for its submitter, assignee, a deal team member or an Admin of either side, with the same five-key legalAccess test as the gated reads | backend | automation: Legal Intake \| Get Request | legal-document.update.k.ungated-reads-follow-the-rule, legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | none: reads one request; its 200 document, 50 activity and 200 comment caps are unchanged | none |
| task:request-summary-follows-the-base-test | not built: Legal Intake \| Request Summary gives a request's summary only to the people on it or an Admin of either side | backend | automation: Legal Intake \| Request Summary | legal-document.update.k.ungated-reads-follow-the-rule, legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | none: reads one request; its 200 document and 50 activity caps are unchanged | none |
| task:refresh-summary-follows-the-base-test | not built: Legal Intake \| Refresh Summary refreshes a request's summary only for the people on it, an Admin of either side, or the system | backend | automation: Legal Intake \| Refresh Summary | legal-document.update.k.ungated-reads-follow-the-rule, legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | none | automation | ua:automation-agent | none: acts on one request | none |
| task:drafts-read-as-the-pm-answers | not built, waits on the PM: every read (the five gated reads, Get Request, Request Summary, Refresh Summary) gives a draft to the readers the answer to q.legal-request-who-reads-a-draft names, and the same readers in all eight | backend | automation: Legal Intake \| Get Request (gated) | legal-document.update.k.a-draft-is-read-by, legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | task:get-request-gated-follows-the-base-test | automation | ua:automation-agent | none: one request per read | q.legal-request-who-reads-a-draft |
| task:a-senior-reads-their-reportees | blocked on f.2026-11-23-no-reporting-line-for-a-seniors-reportees: once a store holds each Junior's one named Senior, a Senior also reads their reportees' requests in all five gated reads; until then a Senior reads only what they are on, which is what runs today; searched: reportee\|reportsTo\|reporting in backend/entities and app/src | backend | object: Junior reporting line | legal-request.r.roles-widen-who-may-read | proof.each-level-widens-who-reads-a-request | task:list-requests-lists-only-requests-you-are-on | object | ua:fde-agent | none: not built; a new row proves it once the line exists (the agreed row says it does not prove this half) | none |
| task:test-each-level-on-screen | screen test: Lena, Sara and Jay on the Legal side and Nadia, Omar, Nick and Shay on the Non-Legal side each list and open what their level and the requests they are on give them, and Dev, Nick and Shay get Request not found on U | test | test: each level reads what it is on | legal-request.r.roles-widen-who-may-read, legal-request.r.who-may-read-a-request | proof.each-level-widens-who-reads-a-request | task:list-requests-lists-only-requests-you-are-on, task:get-request-gated-follows-the-base-test | test | ua:test-author-agent | none: seven people, four requests | none |
| task:test-each-level-hand-reads | test run: a hand read of LBW1-<run> Omar as Nick, Shay and Dev through the request page's read and List Activity (gated) answers not found, holds no title, field or thread line, and writes no row | test | test: hand reads refused for people not on it | legal-request.r.roles-widen-who-may-read, legal-request.r.who-may-read-a-request, legal-activity.legal-intake-change-deal-team~legal-activity.l.request, legal-activity.legal-intake-change-deal-team~legal-activity.history.thread | proof.each-level-widens-who-reads-a-request | task:list-activity-follows-the-base-test, task:get-request-gated-follows-the-base-test | test | ua:automation-agent | none: three callers, one request | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | the thread keeps its lines; who may read them is decided at read time by the narrowed gates, so nothing on the thread changes | see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | Omar's request LBW1-<run> Omar with its thread, opened by Nick through List Activity (gated) | task:test-each-level-hand-reads |
| legal-activity.legal-intake-change-deal-team~legal-activity.history.thread | the line is kept for ever with its personal copies (dec.2026-10-29.kept-for-ever-and-only-free-text-masked); a read writes no line | see legal-activity.history.thread | the hand reads of LBW1-<run> Omar, after which no row and no line is written | task:test-each-level-hand-reads |

## 5. Read limits
| limit | where | reads | handled by |
|---|---|---|---|
| 100 | fe:data/intakeRecords.ts, List Activity page size | legal_activity | task:list-activity-follows-the-base-test |
| 200 | fe:data/intakeRecords.ts | unknown | left out: screen paging of the list and thread, not changed by who may read |
| 50 | be:docs/access-rollout/after/6ae7293a2d67f044dba61625_v23.ts | legal_activity | task:list-activity-follows-the-base-test |
| 50 | be:docs/access-rollout/after/6ae7293d2d67f044dba6168a_v25.ts | legal_document | left out: out of slice: slice.legal-document-read-limits |
| 100 | be:docs/access-rollout/after/6ae7293d2d67f044dba6168a_v25.ts | legal_document | left out: out of slice: slice.legal-document-read-limits |
| 50, 200, 1000 | be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts | legal_comment | left out: out of slice: slice.legal-comment-read-limits |
| 200, 50, 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json | legal_document, legal_activity, legal_comment | task:get-request-follows-the-base-test |
| 200, 50 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json | legal_document, legal_activity | task:request-summary-follows-the-base-test |

## 6. Notes for the person
- **Waits on the PM (one-way):** task:drafts-read-as-the-pm-answers waits on q.legal-request-who-reads-a-draft (questions.md). Nothing changes for drafts until it is answered.
- **Blocked on a finding:** task:a-senior-reads-their-reportees waits on f.2026-11-23-no-reporting-line-for-a-seniors-reportees (where a Junior's reporting line is stored is the devs' choice). A Senior reads only what they are on until then.
- **Proofs step owed before build sign-off:** proof.each-level-widens-who-reads-a-request was agreed before dec.2026-11-23.a-level-narrows-which-requests-a-person-reads and still expects Sara (Legal Senior) and Jay (Legal Junior) to list all four requests; run as written it fails against the built gates for the right reason. legal-request.r.who-may-read-a-request and legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away have no agreed row. write-proofs must rewrite and agree them; then re-run start.py, weigh.py and check.py --final, and the size checker.
- **Not built yet in this slice:** Get Request, Request Summary and Refresh Summary still let the whole legal side in (three tasks above).
- **Out of slice:** slice.legal-request-senior-reportees, slice.legal-activity-legal-intake-change-deal-team (Change Deal Team checks no caller), slice.legal-contract-linked-request-when-refused, slice.legal-request-stale-read-notes, slice.legal-comment-read-limits, slice.legal-document-read-limits.
- **Range by hand:** weigh.py did not run because start.py refused; the range in section 1 was worked by hand from the size sum.
- **plan-tasks check.py, this run (2026-11-24):** still blocks on P20 (2 rules with no agreed row: the proofs step, which writes prd/proofs.md, could not run here), and on what follows from it: P07 and P14 (no weigh.py, and check.py counts 23 rows to cover because it also pulls the rows of dec.2026-10-29.kept-for-ever-and-only-free-text-masked, named in chg.md as the answer to the history row's question), P05 (three lb995 proofs of the deal-team rows with no test task), P06 (the after/ sources do not resolve under plan-tasks' be alias), P09, P10, P11 and P19. tasks-review.md (the size checker) is not written: a review now could only send the plan back to the proofs step (LINE.md lesson 7). After the proofs step: start.py, weigh.py, then this plan re-cut in start.py's file and checked.

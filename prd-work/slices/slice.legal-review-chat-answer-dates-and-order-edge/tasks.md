---
id: tasks.legal-review-chat-answer-dates-and-order-edge
kind: tasks
slice: slice.legal-review-chat-answer-dates-and-order-edge
change: chg.2026-12-04.legal-review-chat-answer-dates-and-order-edge
planned_by: rt-planner-s2
status: draft
skill_version: git:217936b40 files:15578cd5
---

# Tasks: slice.legal-review-chat-answer-dates-and-order-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.review-table-chat-answers | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 2 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 2 | <book>/data/proofs.json |
| build items | 4 | section 2 |
| layers | 3 | ai agent, automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 6 to 6 | weigh.py, the size sum in SKILL.md |
| first range | 6 to 6 | size-first.json |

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
| automation: LB \| Review Table Chat Answers | automation | each answer row's `document` link must name the row and a column (t.01, t.02); DONE on QA: id 6b11a0c052d0f03f2988afd0, v5 to v6, deploy 3 to 4, linked to solution e_6af4bf612d067e7ff85c719f (be:docs/features/review-tables/ledger-fix-1871-1792.json) | be:docs/features/review-tables/automations/review-table-chat-answers.ts "document: '#rvt-doc/' + r.id + (docCol" | 6b11a0c052d0f03f2988afd0 |
| ai-agent: review-table-chat | ai agent | the skill tells Clavia to pass the tool's 3-part link on unchanged in the small table (t.03); DONE on QA: skill id e_6b11a29c0b62907895780251, v7 to v8, live (be:docs/features/review-tables/ledger-fix-1901-skill.json) | be:docs/features/review-tables/agent/skill-review-table-chat.md "opening the document at that column's clause" | e_6b11a29c0b62907895780251 |
| ai-agent: clavia_review_tables_agent | ai agent | the copilot runs the agent's own instructions copy, not the skill, so the same pass-unchanged line goes in its instructions; DONE on QA: agent id e_6b113846592ad16c7bbb8757, draft v12 then published v14 (be:docs/features/review-tables/ledger-fix-1901-skill.json, ledger-publish-agent-v14.json) | be:docs/features/review-tables/agent/clavia_review_tables_agent.instructions.md "opening the document at that column's clause" | e_6b113846592ad16c7bbb8757 |
| code-app: Clavia app | page | the screen must read `#rvt-doc/<rowId>/<columnId>` and open the document view at that column's clause (today.md o.01); NOT on main and NOT in this PR: main's chat only has the sample citation press below | fe:clavia/reviewTables/ReviewTableChat.tsx "onOpenDocument: (doc: ChatDocument) => void" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document  (chg.md changed)
     legal-review-chat.answer-dates-and-order.k.who-may  (chg.md changed)
     legal-review-table.c.may-open-the-document  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.rt-chat-small-table-a-review-person-opens-only-their-own-rows-document  proves: legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document, legal-review-table.c.may-open-the-document
     proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell  proves: legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:chat-answers-link-names-the-column | each answer row's `document` is `#rvt-doc/<rowId>/<columnId>`: the column asked about, else the sort column, else a condition's column, else the table's first answer column. DONE, live on QA: automation 6b11a0c052d0f03f2988afd0 v6, deploy 4, linked to the QA solution. Evidence is a stub-runtime test only: the changed Groovy step run on QA's Groovy runtime with stubbed gate, columns and rows through run_connector_operation, writing nothing (4 cases: asked column, sort column, no column, a condition's column; be:docs/features/review-tables/ledger-fix-1871-1792.json); the one real test-lane run, 6b11f7fb52d0f03f29194612, was refused NOT_ALLOWED because the builder account is not Legal. No Legal user has run v6 for real | backend | automation: LB \| Review Table Chat Answers | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell | none | automation | ua:automation-agent | none: v6 adds no read; its reads are left out under Read limits | none |
| task:skill-passes-the-link-unchanged | skill review-table-chat tells Clavia to put each row's `document` link in the small table exactly as the tool gave it, `#rvt-doc/<rowId>/<columnId>`. DONE, live on QA: skill e_6b11a29c0b62907895780251 v8, saved on top of live v7 (be:docs/features/review-tables/ledger-fix-1901-skill.json). No test of the skill's words: a copilot chat does not load skills | backend | ai-agent: review-table-chat | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell | task:chat-answers-link-names-the-column | ai agent | ua:agent-builder | none: words only, no read | none |
| task:agent-instructions-pass-the-link-unchanged | the agent's own instructions copy (what the copilot runs) carries the same pass-unchanged line. DONE, live on QA: agent e_6b113846592ad16c7bbb8757, draft v12, published v14 (be:docs/features/review-tables/ledger-fix-1901-skill.json, ledger-publish-agent-v14.json). Evidence: test case e_6b11f7e10b629078958129d1 ran draft v12 but was refused as the builder, not Legal, so the link was never shown; the `#rvt-doc/<rowId>/<columnId>` link has NOT been seen live by a Legal user in the copilot | backend | ai-agent: clavia_review_tables_agent | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell | task:skill-passes-the-link-unchanged | ai agent | ua:agent-builder | none: words only, no read | none |
| task:app-opens-the-document-at-the-column | NOT DONE, left for the Review Tables app work (branch review-tables-full, not this PR and not on main): the chat's link reader reads `#rvt-doc/<rowId>/<columnId>` (and still the older `#rvt-doc/<rowId>`) and opens the document view at that column's first citation; the ledger names the files `app/src/clavia/reviewTables/table/views/chat/changeBlock.ts` (linkTarget) and `app/src/clavia/reviewTables/table/views/chat/TableChatThread.tsx`, which main does not have. searched: rvt-doc, rvt-cell in app/src: none on main. callers: rvt-doc in app/src: none on main; main's sample chat opens a document only through onOpenDocument in clavia/reviewTables/ReviewTableChat.tsx | frontend | code-app: Clavia app | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell | task:chat-answers-link-names-the-column | page | ua:code-app-agent | none: reads one link from a reply already on screen | none |
| task:test-name-opens-the-document-at-the-clause | screen: pressing '<tag> Brook MSA' in the first reply opens the document view of '<tag> Brook MSA.pdf' scrolled to clause 14.1, with 'renews on 1 June 2027' lit, not the top of page 1; pressing Cedar's Renewal date value selects that cell; pressing '<tag> Alpha MSA' in the second reply, whose column is Notice deadline, opens it at clause 14.2. NOT RUN: the proof's test_case is empty, and it can pass only once task:app-opens-the-document-at-the-column ships | test | test: name opens the document at the asked column's clause, a value selects its cell | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell | task:chat-answers-link-names-the-column, task:skill-passes-the-link-unchanged, task:agent-instructions-pass-the-link-unchanged, task:app-opens-the-document-at-the-column | test | ua:test-author-agent | none: one test table of three documents | none |
| task:test-a-review-person-opens-only-their-own-rows-document | screen: L2, Review on T with only the Alpha row, pressing '<tag> Alpha MSA' opens it at clause 14.1 in the first reply and at clause 14.2 in the second; no press in L2's replies opens Brook or Cedar, a clause or a quote of them. Re-checks the no-build rows legal-review-chat.answer-dates-and-order.k.who-may and legal-review-table.c.may-open-the-document. NOT RUN: needs a second Legal test user and the app link reader | test | test: a Review person opens only their own rows' documents from the chat | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document, legal-review-chat.answer-dates-and-order.k.who-may, legal-review-table.c.may-open-the-document | proof.rt-chat-small-table-a-review-person-opens-only-their-own-rows-document | task:chat-answers-link-names-the-column, task:skill-passes-the-link-unchanged, task:agent-instructions-pass-the-link-unchanged, task:app-opens-the-document-at-the-column | test | ua:test-author-agent | none: one test table of three documents | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-review-chat.answer-dates-and-order.k.who-may | v6 changed only the link string; the Review filter that decides which rows get a document link was already there and is unchanged: a Review person's listed rows, and so their links, are only their own rows (t.04) | be:docs/features/review-tables/automations/review-table-chat-answers.ts "List citable = review ? matched.findAll { str(it.assigneeId) == me } : matched" | a Review person (L2, only the Alpha row assigned) asks in the table's chat, the test of proof.rt-chat-small-table-a-review-person-opens-only-their-own-rows-document | task:test-a-review-person-opens-only-their-own-rows-document |
| legal-review-table.c.may-open-the-document | the backend half holds today: View is refused before any answer, so View gets no link; Review gets links only for their own rows (the citable filter); owner, Edit and Legal Admin get every listed row. The screen re-check of a typed link is out of slice (hard-parts hp.screen-checks-who-may) | be:docs/features/review-tables/automations/review-table-chat-answers.ts "View has no chat: you can look at this table but not ask about it." | the same L2 Review question, the test of proof.rt-chat-small-table-a-review-person-opens-only-their-own-rows-document | task:test-a-review-person-opens-only-their-own-rows-document |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 10000 | be:docs/features/review-tables/automations/review-table-access.ts:168 | unknown | left out: not this change; the gate LB \| Review Table Access is unchanged by v6 (hard-parts hp.access-gate-sibling, dropped) |
| 500 | be:docs/features/review-tables/automations/review-table-chat-answers.ts:139 | unknown | left out: not this change; the column read is as in v5, v6 only picks one of the columns it already reads (hard-parts hp.column-read-500, dropped: Add Columns caps a table's columns below this read) |
| 10000 | be:docs/features/review-tables/automations/review-table-chat-answers.ts:167 | unknown | left out: not this change; v6 adds no read, and the row read matches the book's unchanged document cap (hard-parts hp.row-read-10000, dropped) |
| 10000 | be:docs/features/review-tables/automations/review-table-chat-answers.ts:260 | unknown | left out: not this change; v6 adds no read, the answer read is as in v5 (hard-parts hp.row-read-10000, dropped) |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Built before this plan: tasks 1 to 3 are DONE and live on QA (automation 6b11a0c052d0f03f2988afd0 v6 deploy 4; skill e_6b11a29c0b62907895780251 v8; agent e_6b113846592ad16c7bbb8757 published v14; QA solution e_6af4bf612d067e7ff85c719f). The evidence is a stub-runtime test (the changed Groovy step on QA's Groovy runtime, stubbed inputs, run_connector_operation, nothing written) plus test-lane run 6b11f7fb52d0f03f29194612 and agent test case e_6b11f7e10b629078958129d1, both refused because the builder is not Legal. The link has not been seen live by a Legal user in the copilot.
- Not done: task:app-opens-the-document-at-the-column. The app's link reader is on branch review-tables-full only, not in this PR and not on main. Both proof tests wait on it and are not run.
- P06: prd-work/inventory.json holds none of the three tenant ids (the automation and both AI agent items), and their exports in be:docs/features/review-tables/ are not saved as <id>_<version>.json, so P06 cannot resolve them. The ids are the real QA ids from the ledgers. sync_items.py was not run on purpose: from this worktree it writes the main checkout.
- Out of slice, from hard-parts: hp.no-citation-at-column, hp.two-link-shapes, hp.screen-checks-who-may (the screen re-check), hp.deleted-row-or-column, all in slice.lb-1989-review-table-chat-panel. hp.preview-column-fallback and hp.which-column-of-several were kept as proof ideas, but cases.md has no row for them (see notes/rt-planner-s2.md).

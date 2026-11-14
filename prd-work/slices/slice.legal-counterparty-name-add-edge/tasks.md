---
id: tasks.legal-counterparty-name-add-edge
kind: tasks
slice: slice.legal-counterparty-name-add-edge
change: chg.2026-11-14.legal-counterparty-name-add-edge
planned_by: me
status: draft
---

# Tasks: slice.legal-counterparty-name-add-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 3 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 2 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 2 to 4 | weigh.py, the size sum in SKILL.md |
| first range | 2 to 4 | size-first.json |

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
None: this slice builds nothing. `today.md` (S1) already found both rule bodies true in the live code — t.01: no caller anywhere can reach `op: 'counterparty'` from a chat draft's own in-memory state, only from a submit/save that fires once, so "joins only on submit" already holds by absence of any other path; t.02: the shared node's `val = str(p.value)` trims before match/store, so spaces already never reach a stored name. `hp.add-page-says-not-built` (hard-parts.md) explains why the action's own page still reads "Nothing of this is built yet" — that is stale prose `write-back` (S9) will fix, not a build gap this slice must close.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-counterparty-name.add~legal-counterparty-name.history.none  (cases.md)
     legal-counterparty-name.add.r.a-drafts-name-joins-on-submit  (chg.md changed)
     legal-counterparty-name.add.r.spaces-around-a-name  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-counterparty-typed-new-name-trimmed  proves: legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored, legal-counterparty-name.add.r.spaces-around-a-name, legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list
     proof.repository-details-counterparty-drafts-name-joins-only-on-submit  proves: legal-counterparty-name.add.r.a-drafts-name-joins-on-submit, legal-counterparty-name.add.r.a-new-name-is-stored-as-saved
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-counterparty-typed-trimmed-screen | a screen test proves a counterparty name typed with leading and trailing spaces into the Repository details Counterparty box is trimmed, stored, and shown back on reopen; a name typed as only spaces makes no change and shows no message | test | test: type a spaced counterparty name and an only-spaces name into the Counterparty dropdown's search box on two Repository documents | legal-counterparty-name.add.r.spaces-around-a-name | proof.repository-details-counterparty-typed-new-name-trimmed | none | test | ua:test-author-agent | none: one document, one typed name | none |
| task:test-counterparty-typed-trimmed-stored | an automation test run proves a run-time read of `legal_counterparty_name` holds exactly one new row for the typed name with no leading or trailing space, the only-spaces try adds no second row, the unrelated document's counterparty is unchanged, and the save writes no history row | test | test: read `legal_counterparty_name` and the two documents' history after the typed-name save and the only-spaces try | legal-counterparty-name.add.r.spaces-around-a-name, legal-counterparty-name.add~legal-counterparty-name.history.none | proof.repository-details-counterparty-typed-new-name-trimmed | none | test | ua:automation-agent | none: two documents, one typed name | none |
| task:test-counterparty-drafts-join-screen | a screen test proves a counterparty name left in an unsubmitted Intake chat draft does not appear in any Repository document's Counterparty dropdown until a second, submitted Intake request's own counterparty is saved | test | test: leave one request's counterparty typed in an unsent chat draft, then submit a second request whose counterparty is a new name | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | proof.repository-details-counterparty-drafts-name-joins-only-on-submit | none | test | ua:test-author-agent | none: one draft request, one submitted request | none |
| task:test-counterparty-drafts-join-stored | an automation test run proves a run-time read of `legal_counterparty_name` finds no row for the draft's name while it stays unsubmitted, and exactly one new row once the second request is submitted | test | test: read `legal_counterparty_name` before the submit and again right after it | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | proof.repository-details-counterparty-drafts-name-joins-only-on-submit | none | test | ua:automation-agent | none: one draft request, one submitted request | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-counterparty-name.add~legal-counterparty-name.history.none | `cases.md` (S2) answers this row `keep`, two-way: the book already says `legal-counterparty-name.add` writes no history row, and neither edge rule this change brings into line (join-on-submit, trim) touches a history row | see legal-counterparty-name.history.none | Raj saves a counterparty name on a Repository document (screen.repository-details.counterparty-input) | task:test-counterparty-typed-trimmed-stored |
| legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | `today.md` t.01: no caller anywhere reaches `op: 'counterparty'` from a chat draft's own in-memory state — the only caller is a submit/save that fires once — so the rule already holds by absence of any other path; nothing to build | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "case 'counterparty':" | Priya's chat draft holds a counterparty name she never submits; Ben submits a different Intake request with a new counterparty name | task:test-counterparty-drafts-join-screen |
| legal-counterparty-name.add.r.spaces-around-a-name | `today.md` t.02: the shared node's `val = str(p.value)` already trims before the match/store, so leading and trailing spaces never reach a stored name; nothing to build | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "def str = { Object v -> v == null ? '' : v.toString().trim() }" | Raj types "  Birch Labs Ireland Ltd  " into the Counterparty search box and presses Enter | task:test-counterparty-typed-trimmed-screen |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.

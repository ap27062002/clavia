---
id: tasks.lb-629-company-name
kind: tasks
slice: slice.lb-629-company-name
change: chg.2026-11-14.lb-629-company-name
planned_by: task-planner-lb-629
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.lb-629-company-name

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-requester-view | features.md row whose part holds the touched action |
| depth | medium | features.md |
| rows to cover | 7 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 0 | section 4 |
| rows to build | 7 | rows to cover minus section 4 |
| proofs | 6 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 5 | medium depth |
| range | 8 to 13 | weigh.py, the size sum in SKILL.md |
| first range | 7 to 12 | size-first.json |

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
| code-app: Legal Brain app | page | the requester view's header shows the intake settings row's company, cut to one line, and Settings › General drops its seeded workspace name and company | fe:data/intakeRecords.ts "export function useIntakeSettings(): UseDataResult<LegalIntakeSettingsRow[]> {" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     feat.intake-requester-view.k.company-read-sends-the-whole-row  (cases.md)
     feat.intake-requester-view.k.settings-read-fails  (cases.md)
     legal-intake-settings.k.company-unset-on-an-environment  (cases.md)
     legal-intake-settings.k.who-edits-the-company  (cases.md)
     feat.intake-requester-view.k.long-company-name  (cases.md)
     legal-request.r.the-requester-view-names-the-company  (chg.md changed)
     legal-intake-settings.f.company  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.requester-view-names-northwind-and-no-other  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-shows-the-quill-alone-with-no-company  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-ends-a-long-company-name-in-an-ellipsis  proves: legal-request.r.the-requester-view-names-the-company
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:company-name-from-the-settings-row | in app/src/data/intakeRecords.ts, companyName and useCompanyName take the trimmed `company` of the `default` intake settings row through the existing useIntakeSettings read (the whole row, as decided), and give blank text, never a made-up name, while the read runs, when it fails, or when the row or its company is missing; searched: companyName\|useCompanyName\|company in app/src/data; callers: useIntakeSettings in app/src: ChannelsPage.tsx, RequestDetailsPage.tsx, RequestPage.tsx, RequestDocumentArtifact.tsx, unchanged because useIntakeSettings itself does not change and the new hook shares its read key | frontend | code-app: Legal Brain app | legal-request.r.the-requester-view-names-the-company, legal-intake-settings.f.company, legal-intake-settings.k.company-unset-on-an-environment, feat.intake-requester-view.k.company-read-sends-the-whole-row, feat.intake-requester-view.k.settings-read-fails | proof.requester-view-shows-the-quill-alone-with-no-company, proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails | none | page | ua:code-app-agent | none: reads the one settings row by its unique key, as useIntakeSettings already does | none |
| task:requester-header-shows-the-company | in app/src/clavia/intake/RequesterPortal.tsx, the header beside the quill shows useCompanyName's name and nothing at all when it is blank, with no Lumen Legal written into the screen; callers: RequesterPortal in app/src: the requester view route only | frontend | code-app: Legal Brain app | legal-request.r.the-requester-view-names-the-company | proof.requester-view-names-northwind-and-no-other, proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs | task:company-name-from-the-settings-row | page | ua:code-app-agent | none: no read of its own; it uses the settings read of the task it needs | none |
| task:long-company-name-ends-in-an-ellipsis | in app/src/clavia/clavia.css, the name in .rqo-brand stays on one line and ends in an ellipsis, while the quill keeps its width; Exit requester view stays whole and in the window at every width, and Signed in as stays whole wherever the bar shows it (wider than 640 pixels); the existing `@media (max-width: 640px) { .rqo-as { display: none; } }` in clavia.css stays, as the rule now says; searched: \.rqo-(bar\|brand\|q\|as\|exit) and @media in app/src/clavia/clavia.css: the base rules and that one media rule; callers: rqo-brand\|rqo-q\|rqo-as\|rqo-exit in app/src: RequesterPortal.tsx only | frontend | code-app: Legal Brain app | legal-request.r.the-requester-view-names-the-company, feat.intake-requester-view.k.long-company-name | proof.requester-view-ends-a-long-company-name-in-an-ellipsis | task:requester-header-shows-the-company | page | ua:code-app-agent | none: styles only, no read | none |
| task:general-drops-name-and-company | in app/src/clavia/data/settings.ts and app/src/clavia/settings/GeneralPage.tsx, WORKSPACE_DEFAULT holds no workspace name and no company and General draws no Workspace name and no Company field, so no screen shows or edits a company of its own; callers: WORKSPACE_DEFAULT in app/src: GeneralPage.tsx only | frontend | code-app: Legal Brain app | legal-intake-settings.k.who-edits-the-company, legal-request.r.the-requester-view-names-the-company | proof.settings-general-shows-no-company-name | none | page | ua:code-app-agent | none: a seed compiled into the browser, no read | none |
| task:test-names-northwind-and-no-other | a screen test proves the top left shows the quill and Northwind Ltd, then Contoso Holdings after the row changes, whole at 1280 px and 375 px, and the page's whole text holds no Lumen Legal | test | test: requester view names the stored company | legal-request.r.the-requester-view-names-the-company | proof.requester-view-names-northwind-and-no-other | task:long-company-name-ends-in-an-ellipsis, task:general-drops-name-and-company | test | ua:test-author-agent | none: one request and the one settings row | none |
| task:test-shows-the-quill-alone-with-no-company | a screen test proves on opens with an empty, a cleared or an unread company, every reading that shows the quill shows it alone, the page shows RQ-1052, and no fallback name or warning about the company shows | test | test: requester view with no company stored | legal-request.r.the-requester-view-names-the-company | proof.requester-view-shows-the-quill-alone-with-no-company | task:long-company-name-ends-in-an-ellipsis, task:general-drops-name-and-company | test | ua:test-author-agent | none: one request and the one settings row | none |
| task:test-shows-the-quill-alone-when-the-settings-read-fails | a screen test proves with every settings read answered by a server error, every reading that shows the quill shows it alone, the page shows RQ-1052 and Signed in as Roger, and no error words for the settings read show | test | test: requester view when the settings read fails | legal-request.r.the-requester-view-names-the-company | proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails | task:long-company-name-ends-in-an-ellipsis, task:general-drops-name-and-company | test | ua:test-author-agent | none: one request and the one settings row | none |
| task:test-shows-the-quill-alone-while-the-settings-read-runs | a screen test proves while the settings read is held every reading that shows the quill shows it alone beside RQ-1052, and within 3 s after the read is let through the top left shows the quill and Northwind Ltd | test | test: requester view while the settings read runs | legal-request.r.the-requester-view-names-the-company | proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs | task:long-company-name-ends-in-an-ellipsis, task:general-drops-name-and-company | test | ua:test-author-agent | none: one request and the one settings row | none |
| task:test-ends-a-long-company-name-in-an-ellipsis | a screen test proves at 1280 px, 700 px, 641 px and 375 px the name sits beside the quill on one line, holds all 120 characters and ends in an ellipsis where it does not fit, the quill and Exit requester view stay whole in the window with no sideways scroll, and Signed in as stays whole and not under the name at 1280 px, 700 px and 641 px | test | test: requester view with a long company name | legal-request.r.the-requester-view-names-the-company | proof.requester-view-ends-a-long-company-name-in-an-ellipsis | task:long-company-name-ends-in-an-ellipsis, task:general-drops-name-and-company | test | ua:test-author-agent | none: one request and the one settings row | none |
| task:test-settings-general-shows-no-company-name | a screen test proves Settings › General draws exactly four fields, Email domain, Legal mailbox, Time zone and Working days, none labelled Workspace name or Company, and the page's whole text holds no Northwind Ltd, no Lumen Legal and no Lumen Analytics Ltd | test | test: Settings › General shows no company name | legal-request.r.the-requester-view-names-the-company, legal-intake-settings.k.who-edits-the-company | proof.settings-general-shows-no-company-name | task:long-company-name-ends-in-an-ellipsis, task:general-drops-name-and-company | test | ua:test-author-agent | none: one request and the one settings row | none |

## 4. Rows that need no build
None: on main the header shows a name written into the screen and General shows a seed (today.md section 7 answers no), so every row of this slice is built by a task in section 3.

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 100 | fe:data/intakeRecords.ts:2488 | unknown | left out: the page size of the gated activity read; this change does not call that read |
| 200 | fe:data/intakeRecords.ts:2716 | unknown | left out: useCounterparties, a read this change does not call or change |
| 200 | fe:data/intakeRecords.ts:2725 | unknown | left out: useDeals, a read this change does not call or change |
| 100 | fe:data/intakeRecords.ts:2808 | unknown | left out: useConnectors, a read this change does not call or change |
| 200 | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json:1168 | legal_document | left out: Legal Intake \| DocuSign actions reads the company column but is not changed by this slice, and its document read is not reached by the requester view |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Depth medium is chosen in features.md (dec.2026-10-28.intake-depth), not only proposed.
- No task waits on a question. The one one-way door, q.intake-requester-view-company-read (privacy: every requester's browser gets the whole settings row), is answered: read the whole row as built (dec.2026-11-14.the-requester-view-reads-the-whole-settings-row). task:company-name-from-the-settings-row builds that answer.
- Every proof sets the company by a hand write to the `default` legal_intake_settings row and writes the old value back after; no screen edits it. The test author needs that store write, and for the failing and held reads it answers or holds the settings read in the browser. A person should confirm Test Studio can do both before the tests run.
- Out of slice: the Publish dialog's "Everyone at <workspace>" takes the tenant name from the session (hp.publish-dialog-names-the-tenant-otherwise), for slice.playbook-publish-audience-company-name.
- Each environment's `default` row must carry its company before release; QA and production are not checked here (hp.company-set-by-hand-per-environment).

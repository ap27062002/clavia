---
id: tasks.lb-629-settings-general
kind: tasks
slice: slice.lb-629-settings-general
change: chg.2026-11-16.lb-629-settings-general-today
planned_by: planner-lb629
status: draft
skill_version: git:c887d863 files:882d9a07
---

# Tasks: slice.lb-629-settings-general

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.settings-app | both touched actions name it (save-profile-field: feat.settings-app.scope.general; save-company: feat.settings-app.scope.the-company-name-lands-here) |
| depth | <weigh.py> | features.md |
| rows to cover | 21 | start.py: cases.md 18, chg.md changed 3 |
| rows that need no build | <weigh.py> | section 4 |
| rows to build | <weigh.py> | rows to cover minus section 4 |
| proofs | 26 | start.py: <book>/proofs.md |
| build items | <weigh.py> | section 2 |
| layers | <weigh.py> | section 2 |
| data moves | <weigh.py> | section 2 |
| rows per task at most | <weigh.py> | small 8, medium 5, full 3 |
| range | <weigh.py> | the size sum in SKILL.md |
| first range | <weigh.py> | size-first.json |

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
| code-app: Legal Brain app | page | the box hook wipes text typed while a save runs (k.same-box-while-saving), lets two saves of one box land out of order (k.same-time), leaves the profile boxes on after a failed read (k.read-failed); the modal closes on Escape without saving a changed box (k.close-with-a-change); the Instructions line waits on q.ai-agent-user-setting-the-chat-reads-the-profile | fe:clavia/settings/SettingsTabs.tsx "() => setDraft(null)," | fe |
| automation: Legal Intake \| Save Profile | automation | o.06 (k.second-writer): a person takes this unused second writer of the profile row out of service | be:entities/WORKFLOW_DEFINITION/6afab75de73a62468def1807_0.json "Save Profile" | 6afab75de73a62468def1807 |
| automation: Legal Intake \| Save Settings | automation | waits only: the length limits, the stored shape of the profile row, who counts as a legal admin and a blank company name each change this automation if the PM answer differs from today | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "int limit = field == 'instructions' ? 8000 : 120" | 6afa18a6e8190f4d6232ac95 |
| object: ai_agent_user_setting | object | waits only: direct read and write through the general data sources (k.direct-call) and the keep and erase rule (k.keep-and-erase) | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "ai_agent_user_setting" | ai-agent-user-setting |
| object: legal_intake_settings | object | waits only: direct write of the company name through the general data sources (k.direct-call); other writers Create Request (6adca356a9322f77ca4a336b), Create Request gated (6ae307518ca2527ac1dab5bb) and Settings (6adde3a9fabd1f57db8a6177) need no change (section 6) | be:entities/ENTITY_TYPE/legal_intake_settings_2.json "legal_intake_settings" | legal-intake-settings |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     ai-agent-user-setting.save-profile-field~ai-agent-user-setting.history.none  (cases.md)
     ai-agent-user-setting.save-profile-field.k.the-chat-reads-the-profile  (cases.md)
     ai-agent-user-setting.save-profile-field.k.keep-and-erase  (cases.md)
     ai-agent-user-setting.save-profile-field.k.length-limits  (cases.md)
     legal-intake-settings.save-company.k.length-limits  (cases.md)
     ai-agent-user-setting.save-profile-field.k.stored-shape  (cases.md)
     legal-intake-settings.save-company.k.who-is-a-legal-admin  (cases.md)
     ai-agent-user-setting.save-profile-field.k.direct-call  (cases.md)
     legal-intake-settings.save-company.k.direct-call  (cases.md)
     ai-agent-user-setting.save-profile-field.k.same-box-while-saving  (cases.md)
     legal-intake-settings.save-company.k.same-box-while-saving  (cases.md)
     ai-agent-user-setting.save-profile-field.k.same-time  (cases.md)
     legal-intake-settings.save-company.k.same-time  (cases.md)
     ai-agent-user-setting.save-profile-field.k.close-with-a-change  (cases.md)
     legal-intake-settings.save-company.k.close-with-a-change  (cases.md)
     legal-intake-settings.save-company.k.name-reaches-envelopes-and-word  (cases.md)
     ai-agent-user-setting.save-profile-field.k.read-failed  (cases.md)
     ai-agent-user-setting.save-profile-field.k.second-writer  (cases.md)
     legal-intake-settings.f.company  (chg.md changed)
     legal-intake-settings.save-company.r.only-a-legal-admin  (chg.md changed)
     legal-request.r.the-requester-view-names-the-company  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.requester-view-names-northwind-and-no-other  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-shows-the-quill-alone-with-no-company  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs  proves: legal-request.r.the-requester-view-names-the-company
     proof.requester-view-ends-a-long-company-name-in-an-ellipsis  proves: legal-request.r.the-requester-view-names-the-company
     proof.settings-general-shows-the-one-company-name  proves: legal-request.r.the-requester-view-names-the-company
     proof.settings-first-full-name-save-makes-the-one-row  proves: ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving, ai-agent-user-setting.r.one-row-per-person, ai-agent-user-setting.save-profile-field.r.only-your-own-row, ai-agent-user-setting.r.a-blank-name-shows-the-platform-name
     proof.settings-a-profile-box-left-unchanged-saves-nothing  proves: ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving
     proof.settings-two-tabs-the-later-full-name-stands  proves: ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving
     proof.settings-an-emptied-name-shows-the-platform-username  proves: ai-agent-user-setting.r.a-blank-name-shows-the-platform-name, ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving
     proof.settings-a-failed-profile-save-keeps-the-words-and-says-why  proves: ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so
     proof.settings-a-save-with-no-signed-in-user-is-refused  proves: ai-agent-user-setting.save-profile-field.r.only-your-own-row
     proof.settings-a-save-naming-another-id-writes-only-the-callers-row  proves: ai-agent-user-setting.save-profile-field.r.only-your-own-row, ai-agent-user-setting.r.one-row-per-person
     proof.settings-a-save-of-an-unknown-field-is-refused  proves: ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused
     proof.settings-typing-long-profile-values-fast-keeps-every-character  proves: ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving
     proof.settings-typing-a-64-character-company-name-fast-keeps-every-character  proves: legal-intake-settings.save-company.r.a-legal-admin-saves-the-company
     proof.settings-a-legal-admin-renames-the-company-and-the-requester-view-shows-it  proves: legal-intake-settings.save-company.r.a-legal-admin-saves-the-company, legal-intake-settings.save-company.r.only-a-legal-admin
     proof.settings-a-lawyer-sees-the-company-name-disabled-and-the-server-refuses  proves: legal-intake-settings.save-company.r.only-a-legal-admin
     proof.settings-a-requester-sees-the-company-name-disabled-and-the-server-refuses  proves: legal-intake-settings.save-company.r.only-a-legal-admin, ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving, ai-agent-user-setting.save-profile-field.r.only-your-own-row
     proof.settings-an-admin-of-another-team-sees-the-company-name-disabled  proves: legal-intake-settings.save-company.r.only-a-legal-admin
     proof.settings-an-emptied-company-name-is-saved-blank  proves: legal-intake-settings.save-company.r.a-blank-name-is-saved-blank
     proof.settings-a-company-save-with-no-settings-row-is-refused  proves: legal-intake-settings.save-company.r.no-settings-row-refuses, legal-intake-settings.save-company.r.a-failed-save-says-so
     proof.settings-a-failed-company-save-keeps-the-words-and-says-why  proves: legal-intake-settings.save-company.r.a-failed-save-says-so
     proof.settings-two-saves-of-the-company-the-later-stands  proves: legal-intake-settings.save-company.r.a-legal-admin-saves-the-company
     proof.journey-lena-sets-up-settings-general  proves: legal-intake-settings.save-company.r.a-legal-admin-saves-the-company, legal-intake-settings.save-company.r.only-a-legal-admin, ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving, ai-agent-user-setting.r.one-row-per-person, ai-agent-user-setting.save-profile-field.r.only-your-own-row
     proof.settings-long-names-stay-inside-their-boxes-at-two-widths  proves: ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving, legal-intake-settings.save-company.r.a-legal-admin-saves-the-company
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| ai-agent-user-setting.save-profile-field~ai-agent-user-setting.history.none | Save Settings writes only the profile row and the settings row, never an activity or audit row, so a profile save copies nothing, as the answer keep says | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row" | a first Full Name save by a person with no profile row (proof.settings-first-full-name-save-makes-the-one-row), then no new legal_activity row | task:test-first-full-name-save-makes-the-one-row |
| legal-intake-settings.f.company | Clavia Read playbooks already hands the settings row's company to the Word add-in as ourCompany, as the changed meaning says (copy v9 here, v11 in the main checkout; the tenant holds v13, a sync is owed before the build) | be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json "ourCompany: str(binding.hasVariable('company') ? company : null)" | a legal admin renames the company (proof.settings-a-legal-admin-renames-the-company-and-the-requester-view-shows-it) | task:test-legal-admin-renames-the-company |
| legal-intake-settings.save-company.r.only-a-legal-admin | Save Settings refuses a company save from anyone not on the Legal team with its Admin role, from ids held in code, with the rule's sentence, and the box is disabled for them | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Only a legal admin can change the company name. Nothing was saved." | a Save Settings call with field company by a lawyer (proof.settings-a-lawyer-sees-the-company-name-disabled-and-the-server-refuses) | task:test-lawyer-company-refused |
| legal-request.r.the-requester-view-names-the-company | the requester view shows the settings row's trimmed company beside the quill, and nothing while the row has none or its read has not answered | fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}" | the requester view opened on a settings row whose company is Northwind (proof.requester-view-names-northwind-and-no-other) | task:test-requester-view-names-northwind |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 200 | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json:1168 | legal_document | todo |
| 200 | fe:data/bindings.ts:113 | unknown | todo |
| 100 | fe:data/intakeRecords.ts:2521 | unknown | todo |
| 200 | fe:data/intakeRecords.ts:2749 | unknown | todo |
| 200 | fe:data/intakeRecords.ts:2758 | unknown | todo |
| 100 | fe:data/intakeRecords.ts:2868 | unknown | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:815 | legal_request | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:915 | legal_template | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:817 | legal_document | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:872 | legal_activity | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:927 | legal_comment | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json:358 | legal_request | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json:1195 | legal_document | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json:1289 | legal_comment | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:932 | legal_template | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:981 | service_hub_attachment | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:1245 | OBJ_lb_routing_rule | todo |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json:2673 | legal_activity | todo |
| 1000 | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json:469 | legal_comment | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:939 | legal_document | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:1169 | legal_document | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1334 | legal_activity | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1383 | legal_document | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1747 | legal_document | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2304 | legal_activity | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2557 | legal_activity | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2882 | legal_activity | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2931 | legal_document | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3547 | legal_activity | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3596 | legal_document | todo |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json:604 | legal_document | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json:831 | OBJ_lb_routing_rule | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1060 | legal_request | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1131 | legal_activity | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1174 | legal_document | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json:455 | legal_template | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1402 | legal_document | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1451 | legal_comment | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json:216 | legal_request | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json:1122 | e_asset | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json:1333 | e_asset | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json:1988 | legal_comment | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json:2401 | unknown | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json:3426 | legal_comment | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json:2400 | legal_comment | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json:211 | legal_document | todo |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json:323 | OBJ_lb_playbook | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json:428 | legal_document | todo |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json:479 | legal_email | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json:499 | legal_document | todo |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json:811 | legal_email | todo |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json:1462 | legal_email | todo |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json:1533 | legal_email | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json:216 | legal_email | todo |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:733 | legal_document | todo |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:788 | legal_activity | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:685 | legal_repository_document | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:856 | legal_counterparty_name | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:911 | legal_request | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:1119 | legal_repository_import | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json:478 | legal_counterparty_name | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json:838 | legal_repository_document | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json:750 | legal_counterparty_name | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json:952 | legal_repository_import | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json:1303 | legal_document | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json:1352 | legal_repository_import | todo |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json:1400 | legal_repository_document | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json:2210 | legal_repository_import | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json:2628 | legal_repository_import | todo |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json:1823 | legal_repository_document | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json:1916 | legal_counterparty_name | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json:1956 | legal_repository_document | todo |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json:2011 | legal_request | todo |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json:2304 | legal_repository_document | todo |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json:2505 | legal_repository_document | todo |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- STOPPED before section 3 on q.settings-app-depth: feat.settings-app is now in part-0-front/features.md with depth unknown (q.settings-app-depth, the PM team, Harshal Kotti; recommended medium), so weigh.py stops ("depth open, with no proposal; ask the person how deep to build first"). No depth is chosen here. Once it is answered, weigh.py runs and section 3 cuts tasks for the 5 build items in section 2: code-app: Legal Brain app, automation: Legal Intake \| Save Profile, automation: Legal Intake \| Save Settings, object: ai_agent_user_setting, object: legal_intake_settings, plus one test task per proof (26).
- When section 3 is cut: 9 rows wait on the 7 open one-way questions in questions.md and get waiting tasks only; Legal Intake | Save Profile is retired only after a person says so in chat (cases.md answers o.06 as two-way, with no q. id).
- P22 for object: legal_intake_settings: its task cell will say writers: 6adca356a9322f77ca4a336b no change, its saved file (v7) never names company; writers: 6ae307518ca2527ac1dab5bb no change, its saved file (v7) never names company; writers: 6adde3a9fabd1f57db8a6177 no change, its saved file (v0) never names company, and nothing calls it. The waiting task only changes who may write the row through the general data sources.
- Clavia | Read playbooks: the backend copy here is v9 (v11 in the main checkout), the tenant holds v13; sync it before the build quotes it.

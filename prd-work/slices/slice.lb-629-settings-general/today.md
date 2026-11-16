---
slice: slice.lb-629-settings-general
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb629
made_at: 2026-11-16T10:14:30Z
status: draft
slice_kind: feature
book_change: chg.2026-11-16.lb-629-settings-general
skill_version: git:c887d863 files:882d9a07
---

# Today: Settings › General saves each person's profile, and a legal admin names the company

## 1. The ask
Harshal Kotti, on the PM team, on 2026-11-16 (prd-work/pm/request-2026-11-16-settings-general.md), word for word:

> remove the preference that app language field also from the settings remove the usage and memory tab
>
> Okay, so workspace name is not used currently. And nothing related to it exists in PRD. If this is true, then remove the workspace name
>
> Also in GitHub, an extensions remove the Chrome extension and desktop app and only add-in should be shown.
>
> I guess full name used here is same as the username that user has ... Check from the enterprise search app
>
> For non-admin role, the company name field should not be even editable. It should be disabled.
>
> Okay, but I'll be at least writing whatever data that we feel in the settings record. So the backend agent can pick from there.

The feature's rows are in the book already, through chg.2026-11-16.lb-629-settings-general.

Seeds given to find_touched.py: ai-agent-user-setting, ai-agent-user-setting.save-profile-field, legal-intake-settings.save-company, legal-intake-settings.f.company, legal-request.r.the-requester-view-names-the-company, screen.settings.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| ai-agent-user-setting | part-9-settings/ai-agent-user-setting/00-about.md | changes | seed; the profile record the save writes | t.15, t.20, t.29 |
| ai-agent-user-setting.history.none | part-9-settings/ai-agent-user-setting/00-about.md | reads | history rule of the profile; the save writes no history row | t.15 |
| ai-agent-user-setting.keep.until-the-pm-says | part-9-settings/ai-agent-user-setting/00-about.md | reads | keep rule of the profile; nothing deletes a row | t.39 |
| ai-agent-user-setting.save-profile-field | part-9-settings/ai-agent-user-setting/save-profile-field.md | changes | seed action | t.13, t.32 |
| ai-agent-user-setting.save-profile-field.k.call-fails | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | t.18 |
| ai-agent-user-setting.save-profile-field.k.changed-while-open | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save; each save writes one field, the later stands | t.15 |
| ai-agent-user-setting.save-profile-field.k.copy | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | n/a: nothing copies a profile row; no copy action exists in the code read |
| ai-agent-user-setting.save-profile-field.k.deleted-link | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save; the upsert makes a missing row | t.15 |
| ai-agent-user-setting.save-profile-field.k.empty-input | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | t.20 |
| ai-agent-user-setting.save-profile-field.k.input-while-busy | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save; each box saves on its own blur | t.12 |
| ai-agent-user-setting.save-profile-field.k.outside | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | t.29 |
| ai-agent-user-setting.save-profile-field.k.same-time | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | t.15 |
| ai-agent-user-setting.save-profile-field.k.server-check | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | t.14 |
| ai-agent-user-setting.save-profile-field.k.time | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | n/a: nothing about a profile runs on a clock; no scheduled automation names ai_agent_user_setting |
| ai-agent-user-setting.save-profile-field.k.who-may | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | row of the save | t.14 |
| ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | rule of the save | t.12, t.15 |
| ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | rule of the save | t.18 |
| ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | rule of the save | t.17 |
| ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | rule of the save; its limits wait on a question | t.16 |
| ai-agent-user-setting.save-profile-field.r.only-your-own-row | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | rule of the save | t.14, t.15 |
| ai-agent-user-setting.save-profile-field.t.failed | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | screen text of the save | t.18 |
| ai-agent-user-setting.save-profile-field.t.instructions-promise | part-9-settings/ai-agent-user-setting/save-profile-field.md | reads | screen text of the save; the promise is not kept today | t.10, t.29 |
| legal-intake-settings | part-9-settings/legal-intake-settings/00-about.md | reads | thing of the company save | t.25 |
| legal-intake-settings.f.company | part-9-settings/legal-intake-settings/00-about.md | changes | seed; a third reader is missing from its row | t.25, t.30, t.37 |
| legal-intake-settings.history.none | part-9-settings/legal-intake-settings/00-about.md | reads | history rule of the settings row; the company save writes nothing beside it | t.25 |
| legal-intake-settings.keep.with-the-workspace | part-9-settings/legal-intake-settings/00-about.md | reads | keep rule of the settings row; a blank save leaves the row | t.26 |
| legal-intake-settings.save-company | part-9-settings/legal-intake-settings/save-company.md | changes | seed action | t.25 |
| legal-intake-settings.save-company.k.call-fails | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | t.27 |
| legal-intake-settings.save-company.k.changed-while-open | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save; the later save stands | t.25 |
| legal-intake-settings.save-company.k.copy | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | n/a: there is one settings row and no code copies it |
| legal-intake-settings.save-company.k.deleted-link | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | t.24 |
| legal-intake-settings.save-company.k.empty-input | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | t.26 |
| legal-intake-settings.save-company.k.outside | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save; DocuSign actions reads it on later runs | t.37 |
| legal-intake-settings.save-company.k.same-time | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | t.25 |
| legal-intake-settings.save-company.k.server-check | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | t.22 |
| legal-intake-settings.save-company.k.time | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | n/a: the save writes at once; no scheduled automation reads or writes company |
| legal-intake-settings.save-company.k.who-may | part-9-settings/legal-intake-settings/save-company.md | reads | row of the company save | t.21, t.22 |
| legal-intake-settings.save-company.r.a-blank-name-is-saved-blank | part-9-settings/legal-intake-settings/save-company.md | reads | rule of the company save | t.26 |
| legal-intake-settings.save-company.r.a-failed-save-says-so | part-9-settings/legal-intake-settings/save-company.md | reads | rule of the company save | t.27 |
| legal-intake-settings.save-company.r.a-legal-admin-saves-the-company | part-9-settings/legal-intake-settings/save-company.md | reads | rule of the company save | t.25 |
| legal-intake-settings.save-company.r.no-settings-row-refuses | part-9-settings/legal-intake-settings/save-company.md | reads | rule of the company save | t.24 |
| legal-intake-settings.save-company.r.only-a-legal-admin | part-9-settings/legal-intake-settings/save-company.md | changes | rule of the company save; its note names the wrong test | t.21, t.22, t.38 |
| legal-intake-settings.save-company.r.trimmed-and-at-most-120 | part-9-settings/legal-intake-settings/save-company.md | reads | rule of the company save; its limit waits on a question | t.23 |
| legal-intake-settings.save-company.t.refused | part-9-settings/legal-intake-settings/save-company.md | reads | screen text of the company save | t.22 |
| legal-intake-settings.save-company.t.too-long | part-9-settings/legal-intake-settings/save-company.md | reads | screen text of the company save | t.23 |
| legal-request | part-4-requests/legal-request/00-about.md | reads | thing of the requester view rule | t.28 |
| legal-request.r.the-requester-view-names-the-company | part-4-requests/legal-request/00-about.md | changes | seed | t.28 |
| screen.settings | screens/part-9-settings.md | changes | seed | t.01 |
| screen.settings.general-call-me | screens/part-9-settings.md | changes | control of the profile save | t.09 |
| screen.settings.general-company-name | screens/part-9-settings.md | changes | control of the company save | t.21 |
| screen.settings.general-full-name | screens/part-9-settings.md | changes | control of the profile save | t.08 |
| screen.settings.general-instructions | screens/part-9-settings.md | changes | control of the profile save | t.10 |
| screen.settings.tab | screens/part-9-settings.md | changes | added by reader: the ask takes Usage and Memory out of the tab list | t.01, t.31 |
| screen.settings.general-avatar | screens/part-9-settings.md | changes | added by reader: the avatar reads the saved full name | t.11 |
| screen.settings.general-language | screens/part-9-settings.md | changes | added by reader: the ask takes the app language row out | t.04 |
| screen.settings.general-workspace-name | screens/part-9-settings.md | changes | added by reader: the ask takes the workspace name out | t.05 |
| screen.settings.usage-summary | screens/part-9-settings.md | changes | added by reader: the ask takes the Usage tab out | t.02 |
| screen.settings.memory-generate | screens/part-9-settings.md | changes | added by reader: the ask takes the Memory tab out | t.03 |
| screen.settings.memory-start-import | screens/part-9-settings.md | changes | added by reader: the ask takes the Memory tab out | t.03 |
| screen.settings.memory-list | screens/part-9-settings.md | changes | added by reader: the ask takes the Memory tab out | t.03 |
| screen.settings.memory-ask | screens/part-9-settings.md | changes | added by reader: the ask takes the Memory tab out | t.03 |
| screen.settings.memory-ask-go | screens/part-9-settings.md | changes | added by reader: the ask takes the Memory tab out | t.03 |
| screen.settings.get-app-chrome | screens/part-9-settings.md | changes | added by reader: the ask takes the Chrome extension card out | t.07 |
| screen.settings.get-app-desktop | screens/part-9-settings.md | changes | added by reader: the ask takes the desktop app card out | t.07 |
| screen.settings.get-app-add-in | screens/part-9-settings.md | changes | added by reader: the ask keeps only the add-in | t.06 |
| screen.settings.k.loads-in-pieces | screens/part-9-settings.md | changes | added by reader: General now reads the profile row too | t.34 |
| screen.rail.account | screens/part-1-chat.md | changes | added by reader: the rail shows the saved full name | t.19 |
| ai-agent-user-setting.r.the-chat-reads-the-profile | part-9-settings/ai-agent-user-setting/00-about.md | reads | added by reader: the ask's last sentence, the backend agent picks from the record | t.29 |
| ai-agent-user-setting.r.one-row-per-person | part-9-settings/ai-agent-user-setting/00-about.md | reads | added by reader: the save keys the row by the caller's user id | t.15 |
| ai-agent-user-setting.r.a-blank-name-shows-the-platform-name | part-9-settings/ai-agent-user-setting/00-about.md | reads | added by reader: the ask's full name sentence, the fallback to the username | t.20 |
| ai-agent-user-setting.f.user-id | part-9-settings/ai-agent-user-setting/00-about.md | reads | added by reader: the save writes it on a record another app shares | t.33 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_intake_settings_2.json | 2 | 2 | yes | the settings object: company is a plain text column; legalAccess holds who counts as legal on this tenant |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | yes | Legal Intake \| Create Request: writes the request counter on the settings row; never company |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | yes | Legal Intake \| Get Request: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | yes | Legal Intake \| List Requests: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | yes | Legal Intake \| Update Field: reads legal_intake_settings.legalAccess first for who counts as legal; never reads or writes company |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | yes | Legal Intake \| Before Turn: the chat's turn-start action; reads the case, the request, its messages, documents, activity, comments and the settings row, and never ai_agent_user_setting; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | yes | Legal Intake \| Update Draft: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | yes | Legal Intake \| Change Comment: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | yes | Legal Document \| Add: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | yes | Legal Document \| Compare: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | yes | Legal Document \| Change: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | yes | Legal Document \| Export: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | yes | Legal Intake \| Signing: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_0.json | 0 | 0 | yes | Legal Intake \| Settings: writes the design column of the settings row only; never company |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | yes | Legal Document \| Doc API: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | yes | Legal Document \| Save Version: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | yes | Legal Intake \| Create Request (gated): gives the request number back on the settings row; never company |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | yes | Legal Intake \| Check Details: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | yes | Legal Intake \| Route Request: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | yes | Legal Intake \| QA test records (test only): reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | yes | Legal Intake \| Show Request: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | yes | Legal Intake \| Refresh Summary: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | yes | Legal Intake \| DocuSign: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | yes | Legal Intake \| DocuSign Sync: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | yes | Legal Document \| Word Comments: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | yes | Legal Document \| SharePoint: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | yes | Legal Document \| SharePoint Sync: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json | 9 | 9 | yes | Clavia \| Read playbooks: reads the settings row company and returns it as ourCompany for the Word add-in |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | yes | Legal Email \| Clean Copy: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | yes | Legal Email \| What Changed: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | yes | Legal Email \| Create: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | yes | Legal Email \| Check: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | yes | Legal Email \| Sync: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | yes | Legal Email \| Reply To Version: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | yes | Legal Intake \| Request Summary: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | yes | Legal Intake \| DocuSign Event: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | yes | Legal Document \| Propose Edit: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | yes | Legal Document \| Word Clash: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | yes | Legal Document \| Presence: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | yes | Legal Document \| Document Card: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | yes | Legal Document \| Sync Now: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | yes | Legal Intake \| DocuSign actions: reads the settings row and names our side by its company on every run |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | yes | Legal Document \| Word Add-in: reads the settings row for its own columns (access, cutoff or counter), never writes company |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | yes | Legal Repository \| List: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json | 8 | 8 | yes | Legal Repository \| Get: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | yes | Legal Repository \| Update: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json | 8 | 8 | yes | Legal Repository \| Delete: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | Legal Repository \| Download: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | yes | Legal Repository \| Import: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 11 | yes | Legal Repository \| Check: reads the settings row for its own columns, never writes it; the word company here is a counterparty's, not the settings row's column |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json | 1 | 1 | yes | Legal Intake \| Save Settings: the one save of Settings › General, every branch read (guest, unknown field, profile upsert, admin test, length, no row, company update) |
| be:entities/WORKFLOW_DEFINITION/6afab75de73a62468def1807_0.json | 0 | 0 | yes | Legal Intake \| Save Profile: the profile half on its own, deployed v1; no binding in fe:data/callables.ts calls it |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | names the settings row only for the workspace cutoff; not company |
| fe:data/bindings.ts | n/a | n/a | yes | names legal_intake_settings as ENTITY.legalIntakeSettings, used by the settings read and the re-read after a save |
| fe:data/intakeRecords.ts | n/a | n/a | yes | useCompanyName: the settings row company, trimmed; read by Settings and the requester view |
| fe:data/saveSettings.ts | n/a | n/a | yes | the request to Save Settings, and the re-read of the settings row after a company save |
| fe:data/userProfile.ts | n/a | n/a | yes | reads the person's own ai_agent_user_setting row and saves one field through Save Settings |
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | added by reader: General, Connectors, Skills and Get App tabs; the profile and company boxes and their save on blur |
| fe:clavia/settings/settingsStore.ts | n/a | n/a | yes | added by reader: the list of four tabs, and which is open |
| fe:clavia/settings/SettingsModal.tsx | n/a | n/a | yes | added by reader: the side list of tabs; a tab click shows that tab; a closed modal draws nothing |
| fe:clavia/settings/settings.css | n/a | n/a | yes | added by reader: the disabled box look and the red error line |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: the rail's signed-in name reads the saved full name first |
| fe:data/members.ts | n/a | n/a | yes | added by reader: isLegalAdmin, the screen's legal admin test with ids held in code |
| fe:data/callables.ts | n/a | n/a | yes | added by reader: the SAVE_SETTINGS binding to automation 6afa18a6e8190f4d6232ac95; no binding names Save Profile |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | added by reader: the requester view header shows the company |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Settings modal lists four tabs in this order, General, Connectors, Skills and Get App & Extension, and opens on General. | screen.settings | fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app'] as const" · fe:clavia/settings/settingsStore.ts "open: (tab = 'general') => set({ tab })" | yes |
| t.02 | There is no Usage tab: the tab list has no usage key, and a search of the settings screen files for Usage finds nothing. | screen.settings.usage-summary | fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app'] as const" | yes |
| t.03 | There is no Memory tab and none of its controls: the tab list has no memory key, and a search of the settings screen files for Memory finds nothing. | screen.settings.memory-generate | fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app'] as const" · fe:clavia/settings/SettingsModal.tsx "{SETTINGS_TABS.map((key) => (" | yes |
| t.04 | General has no App language row and no Preferences section: its only sections are Profile and Workspace, and a search of the settings files for App language and Preferences finds nothing. | screen.settings.general-language | fe:clavia/settings/SettingsTabs.tsx "<h2 className=\"sm-sec-t\">Profile</h2>" · fe:clavia/settings/SettingsTabs.tsx "<h2 className=\"sm-sec-t is-strong\">Workspace</h2>" | yes |
| t.05 | General has no Workspace name box: the Workspace section holds one row, Company name, and a search for Workspace name finds nothing. | screen.settings.general-workspace-name | fe:clavia/settings/SettingsTabs.tsx "<Row label=\"Company name\" htmlFor=\"sm-company\">" | yes |
| t.06 | Get App & Extension shows one card, Add-In, with an Install button that does nothing. | screen.settings.get-app-add-in | fe:clavia/settings/SettingsTabs.tsx "name: 'Add-In'," · fe:clavia/settings/SettingsTabs.tsx "{APPS.map((a) => (" | yes |
| t.07 | The Chrome Extension and Desktop App cards are gone: the card list holds the Add-In alone. | screen.settings.get-app-chrome | fe:clavia/settings/SettingsTabs.tsx "const APPS: { name: string; says: string; action: string; art: string }[] = [" · fe:clavia/settings/SettingsTabs.tsx "// only the Office add-in: the Chrome extension and the desktop app were dropped (LB-629)" | yes |
| t.08 | The Full Name box shows the saved full name, trimmed, or the person's user name when none is saved, and saves when it is left with a change. | screen.settings.general-full-name | fe:clavia/settings/SettingsTabs.tsx "const fullName = useSavedBox('fullName', profile.fullName, save)" · fe:data/userProfile.ts "fullName: text(row?.fullName).trim() \|\| platformName," | yes |
| t.09 | The What should Clavia call you? box shows the saved alias, trimmed, or the person's user name when none is saved, and saves when it is left with a change. | screen.settings.general-call-me | fe:clavia/settings/SettingsTabs.tsx "const callMe = useSavedBox('alias', profile.alias, save)" · fe:data/userProfile.ts "alias: text(row?.alias).trim() \|\| platformName," | yes |
| t.10 | The Instructions box shows the saved instructions as stored, says Clavia will keep these instructions in mind across all chats, and saves when it is left with a change. | screen.settings.general-instructions | fe:clavia/settings/SettingsTabs.tsx "const notes = useSavedBox('instructions', profile.instructions, save)" · fe:clavia/settings/SettingsTabs.tsx "Clavia will keep these instructions in mind across all chats" | yes |
| t.11 | The avatar shows the first letter of what the Full Name box holds, or of the session's name when that is empty, and nothing while no name is known. | screen.settings.general-avatar | fe:clavia/settings/SettingsTabs.tsx "{initial(fullName.value \|\| known)}" · fe:clavia/settings/SettingsTabs.tsx "const known = name === SIGNED_IN_UNKNOWN ? '' : name" | yes |
| t.12 | Each box saves on its own blur: leaving it unchanged sends nothing; leaving it changed sends that one field. | ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving | fe:clavia/settings/SettingsTabs.tsx "if (draft === null \|\| draft === stored) return setDraft(null)" · fe:clavia/settings/SettingsTabs.tsx "save(field, draft).then(" | yes |
| t.13 | The browser does not write the profile row: it calls Legal Intake \| Save Settings through the SAVE_SETTINGS data source with the field and the value. | ai-agent-user-setting.save-profile-field | fe:data/saveSettings.ts "parameters: { __internals__: internals(), field, value }" · fe:data/callables.ts "export const SAVE_SETTINGS = {" · fe:data/userProfile.ts "await mutateAsync({ data: saveSettingsRequest(field, value) })," | yes |
| t.14 | Save Settings answers Not signed in. Nothing was saved. and writes nothing when the run is anonymous or has no real user id (missing, 0 or -1). | ai-agent-user-setting.save-profile-field.r.only-your-own-row | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Not signed in. Nothing was saved." · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Refuse a guest or a run with no real signed-in user" | yes |
| t.15 | A profile save upserts the ai_agent_user_setting row whose id is the run's user id, setting only the one field and userId, so the first save makes the row, other fields stay, and the later of two saves stands. It writes no history row. | ai-agent-user-setting.r.one-row-per-person | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row" · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "properties.{{ n_6ft0x.outputs.field }}" · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "\"id\": \"{{ n_k8m0k.outputs.result.userId }}\"" | yes |
| t.16 | A full name or alias is trimmed and instructions are kept as typed; over 120 (names) or 8000 (instructions) characters the save answers That is too long... and writes nothing. | ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "int limit = field == 'instructions' ? 8000 : 120" · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "String v = field == 'instructions' ? raw : raw.trim()" | yes |
| t.17 | A call with any field other than company, fullName, alias or instructions is answered That setting cannot be saved here. Nothing was saved. and nothing is written. | ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "That setting cannot be saved here. Nothing was saved." · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Refuse a field this automation does not save" | yes |
| t.18 | A failed profile save keeps what was typed and shows the refusal's sentence, or Your change was not saved. Try again., in a red alert line under the profile boxes. | ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so | fe:clavia/settings/SettingsTabs.tsx "(e: unknown) => setFailed(e instanceof Error && e.message ? e.message : 'Your change was not saved. Try again.')," · fe:clavia/settings/SettingsTabs.tsx "{failed && (" · fe:clavia/settings/settings.css ".sm-error { font-size: 12px;" | yes |
| t.19 | After a profile save the page reads the profile row again, and the rail's name shows the saved full name first, then the session's name. | screen.rail.account | fe:data/userProfile.ts "await queryClient.invalidateQueries({ predicate: (q) => isProfileRead(q.queryKey) })" · fe:clavia/Shell.tsx "const signedInName = profile.fullName \|\| me.name?.trim() \|\| 'Signed in'" | yes |
| t.20 | A blank value is stored blank (the upsert does not skip blanks), and a blank or missing name is then shown as the person's user name, in the box and on the rail. | ai-agent-user-setting.r.a-blank-name-shows-the-platform-name | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "\"skipIfBlank\": false" · fe:data/userProfile.ts "fullName: text(row?.fullName).trim() \|\| platformName," | yes |
| t.21 | The Company name box shows the stored company and is disabled, greyed with a not-allowed pointer, for anyone the screen does not count as a legal admin. | screen.settings.general-company-name | fe:clavia/settings/SettingsTabs.tsx "disabled={!admin} {...companyBox}" · fe:clavia/settings/SettingsTabs.tsx "const admin = isLegalAdmin(useSignedInUser())" · fe:clavia/settings/settings.css ".sm-in input:disabled, .sm-area textarea:disabled { color: var(--sm-text-3); cursor: not-allowed;" | yes |
| t.22 | On the server a company save from someone not on the Legal team with the Admin role is answered Only a legal admin can change the company name. Nothing was saved.; a failed roles read counts as not an admin. The screen's test is the same pair. | legal-intake-settings.save-company.r.only-a-legal-admin | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Only a legal admin can change the company name. Nothing was saved." · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "\"fallbackMode\": \"CONTINUE\"" · fe:data/members.ts "return onLegalTeam(me) && (me.roleIds ?? []).includes(TEAM_ADMIN_ROLE_ID)" | yes |
| t.23 | The company name is trimmed, and over 120 characters the save answers The company name can be at most 120 characters. Nothing was saved. | legal-intake-settings.save-company.r.trimmed-and-at-most-120 | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "tooLong: v.length() > 120 ? 'yes' : 'no'" · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "The company name can be at most 120 characters. Nothing was saved." | yes |
| t.24 | With no settings row keyed default the company save answers This environment has no settings row yet. Nothing was saved. and makes no row. | legal-intake-settings.save-company.r.no-settings-row-refuses | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "This environment has no settings row yet. Nothing was saved." · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Read the settings row" | yes |
| t.25 | A legal admin's company save sets only the company column of the settings row (the later of two saves stands, nothing else is written), and the page then reads the settings row again. | legal-intake-settings.save-company.r.a-legal-admin-saves-the-company | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Set the company name" · fe:data/saveSettings.ts "await queryClient.invalidateQueries({ predicate: (q) => isSettingsRead(q.queryKey) })" | yes |
| t.26 | An emptied company name is stored blank, and every reader then sees no name. | legal-intake-settings.save-company.r.a-blank-name-is-saved-blank | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "\"skipIfBlank\": false" · fe:data/intakeRecords.ts "return typeof row?.company === 'string' ? row.company.trim() : ''" | yes |
| t.27 | A failed company save keeps what was typed and shows the refusal's sentence, or The setting was not saved., in a red alert line under the box. | legal-intake-settings.save-company.r.a-failed-save-says-so | fe:data/saveSettings.ts "'The setting was not saved.'" · fe:clavia/settings/SettingsTabs.tsx "{companyBox.failed && (" | yes |
| t.28 | The requester view header shows the stored company beside the quill, and nothing when it is blank. | legal-request.r.the-requester-view-names-the-company | fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}" · fe:clavia/intake/RequesterPortal.tsx "const company = useCompanyName()" | yes |
| t.29 | Nothing in Legal Brain's chat reads the alias or the instructions: the chat's turn-start action reads the case, the request, messages, documents, activity, comments and the settings row, and only the two saves and the screen name ai_agent_user_setting in backend/entities and app/src. | ai-agent-user-setting.r.the-chat-reads-the-profile | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json "\"object_type\": \"service_hub_case\"" · fe:data/userProfile.ts "export const USER_SETTING_OBJECT = 'ai_agent_user_setting'" | yes |
| t.30 | Clavia \| Read playbooks reads the settings row's company and returns it as ourCompany only on the Word add-in's list read (shape word), so the add-in sees a renamed company on its next list read; its one-playbook read and other callers get no ourCompany. | legal-intake-settings.f.company | be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json "ourCompany: str(binding.hasVariable('company') ? company : null)" · be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json "{{ n_ourCo.outputs.objects[0].properties.company }}" | not-in-book |
| t.31 | Clicking a tab or Close while a General box holds a typed change moves the focus off the box first, which runs its blur save, so the change is sent, not dropped; the tab then unmounts and the save still runs. | screen.settings.tab | fe:clavia/settings/SettingsModal.tsx "onClick={() => open(key)}" · fe:clavia/settings/SettingsTabs.tsx "onChange={(e) => onChange(e.target.value)} onBlur={onBlur}" · fe:clavia/settings/SettingsModal.tsx "if (!tab) return null" | no |
| t.32 | Legal Intake \| Save Profile (6afab75de73a62468def1807) is saved and deployed, but nothing calls it: no data source binding in fe:data/callables.ts names it, and a search of app/src for its id finds nothing. | none | be:entities/WORKFLOW_DEFINITION/6afab75de73a62468def1807_0.json "Make or update the person's own record: its id is their user id" · fe:data/callables.ts "export const SAVE_SETTINGS = {" | not-in-book |
| t.33 | The profile save writes userId as text, the run user id, with schema validation skipped; this repo holds no schema of ai_agent_user_setting. | ai-agent-user-setting.f.user-id | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "userId: value('userId') == null ? '' : value('userId').toString()" · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "\"skipSchemaValidation\": true" | yes |
| t.34 | The three profile boxes are off while the profile row or the session is being read; the company box fills when the settings row answers. | screen.settings.k.loads-in-pieces | fe:data/userProfile.ts "return { profile, exists: !!row, loading: loading \|\| me.loading, error }" · fe:clavia/settings/SettingsTabs.tsx "disabled={loading} {...fullName}" | yes |
| t.37 | Legal Intake \| DocuSign actions reads the settings row's company on every run and names our side by it. | legal-intake-settings.f.company | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" | yes |
| t.38 | Save Settings tests a legal admin with the Legal team id, the Admin role id and the app id held in its code, and never reads legal_intake_settings.legalAccess, which Legal Intake \| Update Field reads first for who counts as legal on the tenant. | legal-intake-settings.save-company.r.only-a-legal-admin | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "boolean admin = asList(value('teams')).contains('6ae6e719bb03e47586493e1c')" · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "\"applicationId\": \"app-7d0745e1e831\"" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "who counts as legal on this tenant: legal_intake_settings.legalAccess, else Orbit's ids" | no |
| t.39 | Nothing in Legal Brain deletes a profile row: the only writers of ai_agent_user_setting are the two upserts, and a search of backend/entities and app/src finds no delete of it. | ai-agent-user-setting.keep.until-the-pm-says | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row" · fe:data/userProfile.ts "export function useSaveProfileField() {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the 5 json paths touched.json lists on legal-intake-settings (legalAccess.adminRoleIds[], legalAccess.applicationId, legalAccess.legalRoleIds[], legalAccess.legalTeamId, legalAccess.teamAdminRoleId); grep of Save Settings and fe:data/members.ts for legalAccess; grep of every automation for legalAccess | 1 |
| used-by | grep of backend/entities and app/src for ai_agent_user_setting, useCompanyName and properties.company of the settings row; the touched automations scanned for a read of company | 2 |
| history | Save Settings nodes listed: no activity, audit or log write; ai_agent_user_setting has no object export in backend/entities | 0 |
| timer | grep of the touched automations for a scheduled trigger that reads ai_agent_user_setting or the settings row's company: none; every reader is callable or a screen | 0 |
| shared-code | Save Settings read whole: one automation saves two records under two who-may tests; useSavedBox serves the profile and the company box | 1 |
| copy | grep for anything that copies the company or a profile onto another record: DocuSign actions puts the company into an envelope at send | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-intake-settings | legal-intake-settings.save-company | `legalAccess.legalTeamId`, `legalAccess.teamAdminRoleId`, `legalAccess.adminRoleIds[]`, `legalAccess.legalRoleIds[]`, `legalAccess.applicationId` | on a tenant whose settings row overrides who counts as legal, Update Field honours the override but Save Settings and the screen's isLegalAdmin do not, so a real legal admin there finds the box disabled and the save refused | legal-intake-settings.save-company.r.only-a-legal-admin | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "who counts as legal on this tenant: legal_intake_settings.legalAccess, else Orbit's ids" · fe:data/members.ts "The app's helpers hold these ids in code; none reads Settings `legalAccess` overrides." |
| h.02 | used-by | Clavia \| Read playbooks | legal-intake-settings | `properties.company` of the settings row | the book lists the requester view and DocuSign actions as the company's readers; the Word add-in, through Read playbooks, is a third, so a rename also changes how the add-in tells our side from theirs | legal-intake-settings.f.company | be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json "ourCompany: str(binding.hasVariable('company') ? company : null)" |
| h.03 | used-by | the enterprise chat app | ai-agent-user-setting | the whole `ai_agent_user_setting` row, id the user id | the row is shared with another app this repo does not hold; a save here changes what that app shows, and that app's own writes and the type it gives userId cannot be read from this repo | ai-agent-user-setting | fe:data/userProfile.ts "id is the platform user id. The enterprise chat reads it the same way (its `fetchProfile`)" |
| h.04 | shared-code | Legal Intake \| Save Settings | ai-agent-user-setting and legal-intake-settings | one automation, branch on `field` | a change or redeploy for one record's save ships the other's too; a field routing slip would write a profile value under the admin test or the other way round | ai-agent-user-setting.save-profile-field | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "A profile field: the signed-in person's own ai_agent_user_setting row" |
| h.05 | copy | legal-intake-settings | a DocuSign envelope | the envelope's signature block, at send | a rename reaches only envelopes sent afterwards; one already sent keeps the old name, as the book's part-way section says | legal-intake-settings.save-company | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.30 | legal-intake-settings.f.company | the requester view and DocuSign actions read the company; the save's ripple says they read it fresh and nothing else is named | Clavia \| Read playbooks also reads it and hands it to the Word add-in as ourCompany | missing-in-book |
| d.02 | t.32 | none | the book names one save, Save Settings | a second automation, Save Profile, is saved and deployed, and nothing calls it | missing-in-book |
| d.03 | t.31 | screen.settings.tab | a General box typed into and not left is not saved when another tab is shown | clicking a tab (or Close) blurs the box first, so its change is sent | wrong-fact |
| d.04 | t.38 | legal-intake-settings.save-company.r.only-a-legal-admin | the server's test is the one Update Field and playbook archive use | Update Field reads legal_intake_settings.legalAccess first; Save Settings holds the ids in code and never reads it | wrong-fact |

## 7. Already true?
Answer: part
- Built on this branch: Usage and Memory are gone (t.02, t.03); the app language row and the workspace name are gone (t.04, t.05); only the Add-In card is left (t.06, t.07); the full name box falls back to the user name, as the enterprise chat app does (t.08, t.20); the company box is disabled for non-admins and the server refuses them (t.21, t.22); the profile is written into the enterprise chat app's record (t.13, t.15).
- Not true: the last sentence's "so the backend agent can pick from there" is not done. Nothing in Legal Brain's chat reads the alias or the instructions (t.29), so the Instructions box promises more than happens (t.10). That rule waits on an open PM question.
- Also not yet as the book says: a tab click saves a typed box (t.31), and the admin test skips the tenant's legalAccess override (t.38).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Should Clavia's chat read the alias and instructions at the start of a chat, and may the instructions bend a playbook or reach a shared chat? Waits on q.ai-agent-user-setting-the-chat-reads-the-profile. Until then the Instructions box line is not true. | yes | t.29, t.10 |
| o.02 | What happens to a person's profile row (names and free-text instructions) when they leave or ask to be erased? Nothing in Legal Brain deletes it today. Waits on q.ai-agent-user-setting-keep-and-erase. | yes | t.39 |
| o.03 | The 120 and 8000 character limits were set by the developer; nobody has decided them. Waits on q.settings-app-length-limits. | yes | t.16, t.23 |
| o.04 | The row is shared with the enterprise chat app. Save Settings writes userId as text with schema validation skipped. Whether that matches the type and fields the enterprise chat app writes cannot be read from this repo; a stored-data-shape check against that app is owed. | yes | t.33 |
| o.05 | Confirm in a browser what a typed, not-left General box does on a tab click, on Close, and on Escape (Escape closes the modal without a click, so the blur may not run). Then the book or the code follows. | no | t.31 |
| o.06 | Legal Intake \| Save Profile is unused. Keep it, or have a person delete it. | no | t.32 |

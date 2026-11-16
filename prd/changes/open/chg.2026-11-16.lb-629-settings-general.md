---
id: chg.2026-11-16.lb-629-settings-general
kind: change
title: Settings › General saves each person's profile, and a legal admin names the company (LB-629)
status: open
---

# Settings › General saves each person's profile, and a legal admin names the company (LB-629)

## 1. Why
Harshal Kotti, on the PM team, went through the Settings modal on 2026-11-16 for the Atlas LB-629
follow-up (prd-work/pm/request-2026-11-16-settings-general.md). Settings drew boxes that saved
nothing. He asked for the app language row, the Usage and Memory tabs, the workspace name and the
Chrome extension and desktop app cards to go; for the profile to be written into the enterprise chat
app's settings record; and for the company name box to be disabled for anyone who is not a legal admin.
That a legal admin edits the company name is the PM's answer of 2026-11-03. The save is
`Legal Intake | Save Settings` (be:docs/automations/legal-intake-save-settings.md). The build is
slice.lb-629-settings-general.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| ai-agent-user-setting | added | part-9-settings/ai-agent-user-setting/00-about.md | the enterprise chat app's per-person profile record, with its five fields, three rules, history and keep rows; why: request |
| ai-agent-user-setting.save-profile-field | added | part-9-settings/ai-agent-user-setting/save-profile-field.md | a changed profile box saves one field on leaving it; why: request |
| legal-intake-settings.save-company | added | part-9-settings/legal-intake-settings/save-company.md | a legal admin saves the company name; everyone else sees the box disabled; why: request |
| dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record | added | decisions/ | the person's decision on where the profile is kept; why: request |
| dec.2026-11-16.who-may-change-settings-general | added | decisions/ | the person's decision on who changes each box; it replaces dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it; why: request |
| q.settings-app-who-may-change-general | added | part-9-settings/feature-settings-app.md | answered by Harshal Kotti; why: request |
| q.settings-app-what-is-ours-to-change | added | part-9-settings/feature-settings-app.md | answered by Harshal Kotti; why: request |
| q.settings-app-length-limits | added | part-9-settings/ai-agent-user-setting/save-profile-field.md | open: the 120 and 8000 character limits; why: the build added them |
| q.ai-agent-user-setting-the-chat-reads-the-profile | added | part-9-settings/ai-agent-user-setting/00-about.md | open: whether Clavia's chat reads the alias and the instructions; why: request |
| q.ai-agent-user-setting-keep-and-erase | added | part-9-settings/ai-agent-user-setting/00-about.md | open: how long the profile is kept and what erases it; why: privacy |
| q.settings-app-what-the-third-tab-is | changed | part-9-settings/feature-settings-app.md | answered: Usage, taken out; why: request |
| q.settings-app-who-may-change-each-tab | changed | part-9-settings/feature-settings-app.md | narrowed to Connectors, Skills and Get App & Extension; why: request |
| feat.settings-app.scope.one-page-of-tabs | changed | part-9-settings/feature-settings-app.md | four tabs; why: request |
| feat.settings-app.scope.general | changed | part-9-settings/feature-settings-app.md | the profile saves, the language and workspace rows are gone; why: request |
| feat.settings-app.scope.the-company-name-lands-here | changed | part-9-settings/feature-settings-app.md | a legal admin edits it here; why: request |
| feat.settings-app.scope.memory | changed | part-9-settings/feature-settings-app.md | out; why: request |
| feat.settings-app.scope.the-third-tab | changed | part-9-settings/feature-settings-app.md | Usage is out; why: request |
| feat.settings-app.scope.get-the-app | changed | part-9-settings/feature-settings-app.md | only the Add-In card; why: request |
| feat.settings-app.scope.who-may | changed | part-9-settings/feature-settings-app.md | narrowed to the other tabs; why: request |
| feat.settings-app.scope.what-is-ours-to-change | changed | part-9-settings/feature-settings-app.md | in; why: request |
| feat.settings-app.step.save-my-profile | added | part-9-settings/feature-settings-app.md | the step that saves a profile box; why: request |
| feat.settings-app.step.change-the-company-name | added | part-9-settings/feature-settings-app.md | the step that saves the company name; why: request |
| legal-intake-settings.f.company | changed | part-9-settings/legal-intake-settings/00-about.md | a legal admin edits it on Settings › General; why: request |
| legal-request.r.the-requester-view-names-the-company | changed | part-4-requests/legal-request/00-about.md | Settings › General is where a legal admin changes the name; why: request |
| feat.intake-requester-view.scope.branding | changed | part-4-requests/feature-intake-requester-view.md | the name is set on Settings › General; why: request |
| feat.settings-intake.scope.workspace-and-members | changed | part-9-settings/feature-settings-intake.md | General shows the company name, and no workspace name; why: request |
| screen.settings | changed | screens/part-9-settings.md | four tabs, General saves; why: request |
| screen.settings.tab | changed | screens/part-9-settings.md | General, Connectors, Skills, Get App & Extension; why: request |
| screen.settings.general-avatar | changed | screens/part-9-settings.md | the first letter of the saved full name; why: request |
| screen.settings.general-full-name | changed | screens/part-9-settings.md | saves through ai-agent-user-setting.save-profile-field; why: request |
| screen.settings.general-call-me | changed | screens/part-9-settings.md | saves through ai-agent-user-setting.save-profile-field; why: request |
| screen.settings.general-instructions | changed | screens/part-9-settings.md | saves through ai-agent-user-setting.save-profile-field; why: request |
| screen.settings.general-company-name | changed | screens/part-9-settings.md | saves through legal-intake-settings.save-company, disabled for non-admins; why: request |
| screen.settings.general-language | changed | screens/part-9-settings.md | gone; why: request |
| screen.settings.general-workspace-name | changed | screens/part-9-settings.md | gone; why: request |
| screen.settings.usage-summary | changed | screens/part-9-settings.md | gone; why: request |
| screen.settings.get-app-chrome | changed | screens/part-9-settings.md | gone; why: request |
| screen.settings.get-app-desktop | changed | screens/part-9-settings.md | gone; why: request |
| screen.settings.get-app-add-in | changed | screens/part-9-settings.md | the only card; why: request |
| screen.settings.memory-generate | changed | screens/part-9-settings.md | gone with the Memory tab; why: request |
| screen.settings.memory-start-import | changed | screens/part-9-settings.md | gone with the Memory tab; why: request |
| screen.settings.memory-list | changed | screens/part-9-settings.md | gone with the Memory tab; why: request |
| screen.settings.memory-ask | changed | screens/part-9-settings.md | gone with the Memory tab; why: request |
| screen.settings.memory-ask-go | changed | screens/part-9-settings.md | gone with the Memory tab; why: request |
| screen.settings.k.direct-link | added | screens/part-9-settings.md | screen case; why: the check |
| screen.settings.k.filter-cleared | added | screens/part-9-settings.md | screen case; why: the check |
| screen.settings.k.partly-loaded | added | screens/part-9-settings.md | screen case; why: the check |
| screen.settings.k.piece-fails | added | screens/part-9-settings.md | screen case; why: the check |
| screen.settings.k.loads-in-pieces | changed | screens/part-9-settings.md | General reads two rows; why: request |
| screen.rail.account | changed | screens/part-1-chat.md | the saved full name first; why: request |
| q.settings-app-depth | added | part-0-front/features.md | open: how deep the Settings modal is built, with the feature's row on the features page and two not-written rows for the two Settings automations; why: plan-tasks found no depth |
| journey.lena-sets-up-settings-general | added | journeys.md | the two new actions in a story; why: the check |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-629-settings-general
why: LB-629 follow-up, Settings › General saves a profile and a legal admin names the company
decisions: [dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record, dec.2026-11-16.who-may-change-settings-general]
added: [q.settings-app-depth, ai-agent-user-setting, ai-agent-user-setting.save-profile-field, legal-intake-settings.save-company, q.settings-app-who-may-change-general, q.settings-app-what-is-ours-to-change, q.settings-app-length-limits, q.ai-agent-user-setting-the-chat-reads-the-profile, q.ai-agent-user-setting-keep-and-erase, feat.settings-app.step.save-my-profile, feat.settings-app.step.change-the-company-name, screen.settings.k.direct-link, screen.settings.k.filter-cleared, screen.settings.k.partly-loaded, screen.settings.k.piece-fails]
changed: [q.settings-app-what-the-third-tab-is, q.settings-app-who-may-change-each-tab, feat.settings-app.scope.one-page-of-tabs, feat.settings-app.scope.general, feat.settings-app.scope.the-company-name-lands-here, feat.settings-app.scope.memory, feat.settings-app.scope.the-third-tab, feat.settings-app.scope.get-the-app, feat.settings-app.scope.who-may, feat.settings-app.scope.what-is-ours-to-change, legal-intake-settings.f.company, legal-request.r.the-requester-view-names-the-company, feat.intake-requester-view.scope.branding, feat.settings-intake.scope.workspace-and-members, screen.settings, screen.settings.tab, screen.settings.general-avatar, screen.settings.general-full-name, screen.settings.general-call-me, screen.settings.general-instructions, screen.settings.general-company-name, screen.settings.general-language, screen.settings.general-workspace-name, screen.settings.usage-summary, screen.settings.get-app-chrome, screen.settings.get-app-desktop, screen.settings.get-app-add-in, screen.settings.k.loads-in-pieces, screen.rail.account, screen.settings.memory-generate, screen.settings.memory-start-import, screen.settings.memory-list, screen.settings.memory-ask, screen.settings.memory-ask-go]
removed: []
```

The rows are written in full on their pages.

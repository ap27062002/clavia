---
id: chg.2026-11-16.lb-629-settings-general-today
kind: change
title: Settings › General saves each person's profile, and a legal admin names the company (what the code must follow)
slice: slice.lb-629-settings-general
status: open
skill_version: git:c887d863 files:882d9a07
---

# Settings › General saves each person's profile, and a legal admin names the company (what the code must follow)

## 1. Why
Harshal Kotti, on the PM team, asked on 2026-11-16 for Settings › General to drop the app language row, the Usage and Memory tabs, the workspace name and the Chrome extension and desktop app cards, to keep the profile on the enterprise chat app's settings record, and to disable the company name box for anyone who is not a legal admin (prd-work/pm/request-2026-11-16-settings-general.md). The feature's rows are in the book through chg.2026-11-16.lb-629-settings-general; this note lists the rows this slice builds, keeps their target text, and fixes the four places where the book and the code disagree (d.01 to d.04).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| ai-agent-user-setting | changed | part-9-settings/ai-agent-user-setting/00-about.md | target text kept; the code must follow it; why: request, t.15, t.29 |
| ai-agent-user-setting.save-profile-field | changed | part-9-settings/ai-agent-user-setting/save-profile-field.md | target text kept; the code must follow it; What it does also names Legal Intake \| Save Profile (6afab75de73a62468def1807) as saved and never called; keep or delete is o.06, decided in decide-cases; why: request, d.02 |
| legal-intake-settings.save-company | changed | part-9-settings/legal-intake-settings/save-company.md | target text kept; the code must follow it; why: request, t.25 |
| legal-intake-settings.f.company | changed | part-9-settings/legal-intake-settings/00-about.md | the meaning also names Clavia \| Read playbooks, which hands the company to the Word add-in as ourCompany; the rest kept; why: request, d.01 |
| legal-intake-settings.save-company.r.only-a-legal-admin | changed | part-9-settings/legal-intake-settings/save-company.md | the note under the rule is corrected to what the code does: the server test holds the Legal team and Admin role ids in code and does not read legalAccess; whether it should is finding F-2026-11-16-104861, for the PM; the rule's sentence is kept; why: d.04, h.01 |
| legal-request.r.the-requester-view-names-the-company | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it; why: request, t.28 |
| screen.settings | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.01 |
| screen.settings.general-full-name | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.08 |
| screen.settings.general-call-me | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.09 |
| screen.settings.general-instructions | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.10 |
| screen.settings.general-company-name | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.21 |
| screen.settings.general-avatar | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.11 |
| screen.settings.general-language | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.04 |
| screen.settings.general-workspace-name | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.05 |
| screen.settings.usage-summary | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.02 |
| screen.settings.memory-generate | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.03 |
| screen.settings.memory-start-import | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.03 |
| screen.settings.memory-list | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.03 |
| screen.settings.memory-ask | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.03 |
| screen.settings.memory-ask-go | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.03 |
| screen.settings.get-app-chrome | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.07 |
| screen.settings.get-app-desktop | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.07 |
| screen.settings.get-app-add-in | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.06 |
| screen.settings.tab | changed | screens/part-9-settings.md | corrected to what the code does: a click on a tab takes the focus off a General box first, so a box left with a change saves; o.05 asks a browser check of it; why: request, d.03 |
| screen.settings.k.loads-in-pieces | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: request, t.34 |
| screen.rail.account | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: request, t.19 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-629-settings-general-today
why: LB-629 follow-up, the rows Settings › General builds, with the four book fixes the code read found
decisions: []
added: []
changed: [ai-agent-user-setting, ai-agent-user-setting.save-profile-field, legal-intake-settings.save-company, legal-intake-settings.f.company, legal-intake-settings.save-company.r.only-a-legal-admin, legal-request.r.the-requester-view-names-the-company, screen.settings, screen.settings.general-full-name, screen.settings.general-call-me, screen.settings.general-instructions, screen.settings.general-company-name, screen.settings.general-avatar, screen.settings.general-language, screen.settings.general-workspace-name, screen.settings.usage-summary, screen.settings.memory-generate, screen.settings.memory-start-import, screen.settings.memory-list, screen.settings.memory-ask, screen.settings.memory-ask-go, screen.settings.get-app-chrome, screen.settings.get-app-desktop, screen.settings.get-app-add-in, screen.settings.tab, screen.settings.k.loads-in-pieces, screen.rail.account]
removed: []
```

The thing and action pages ai-agent-user-setting, ai-agent-user-setting.save-profile-field and legal-intake-settings.save-company, and the screen screen.settings, keep their target text; their rows below are the ones whose text is written in full.

### part-9-settings/ai-agent-user-setting/save-profile-field.md, 1. What it does

Added at the end of the section (d.02): `Legal Intake | Save Profile` (6afab75de73a62468def1807) did the profile half on its own before the profile fields moved into Save Settings. It is saved and deployed, and nothing calls it; whether it is kept or deleted is decided in decide-cases (o.06).

### part-9-settings/legal-intake-settings/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.f.company | company name | `company` | text | no | no | n/a: not an id | the workspace's own company name, and the one home of it in the app. A legal admin changes it in Settings › General, trimmed and at most 120 characters (legal-intake-settings.save-company, under dec.2026-11-16.who-may-change-settings-general); everyone else sees it there disabled. Until that editor (the Atlas LB-629 follow-up of 2026-11-16) each environment set it by hand on its own row (q.intake-requester-view-company-name). The requester view shows it at its top left (feat.intake-requester-view.scope.branding), and `Legal Intake \| DocuSign actions` names our side by it. `Clavia \| Read playbooks` reads it too and hands it to the Word add-in as ourCompany, so the add-in can tell our side in a document from theirs. Until Atlas LB-629 the requester view showed "Lumen Legal" written into the screen instead. Since then every requester's and stakeholder's browser receives this whole row on each open (dec.2026-11-14.the-requester-view-reads-the-whole-settings-row), so a column added to the row is checked against the requester view before it ships, and moves to a narrow read if a requester must not see it | be:entities/ENTITY_TYPE/legal_intake_settings_2.json "company" · fe:data/intakeRecords.ts "export function useCompanyName(): string {" · be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" · be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json "ourCompany: str(binding.hasVariable('company') ? company : null)" |

### part-9-settings/legal-intake-settings/save-company.md, 2. Rules

#### legal-intake-settings.save-company.r.only-a-legal-admin · Only a legal admin may change the company name; everyone else sees the box disabled
**When** someone opens Settings › General, **the system shall** let only a legal admin, a person on the Legal team who also holds its Admin role, change the company name; for everyone else it **shall** show the Company name box with the stored name, greyed and disabled, and **if** a save still arrives from someone who is not a legal admin, **then the system shall** refuse it on the server with "Only a legal admin can change the company name. Nothing was saved." and write nothing.

The note under the rule is corrected (d.04): `Legal Intake | Save Settings` holds the Legal team (`6ae6e719bb03e47586493e1c`) and Admin role (`6ae6e7c19bb47a32e2e9219a`) ids in code and does not read `legal_intake_settings.legalAccess`, which `Legal Intake | Update Field` reads first. Whether it should is finding F-2026-11-16-104861 (h.01).

### part-4-requests/legal-request/00-about.md, 9. Always-true rules

#### legal-request.r.the-requester-view-names-the-company · The requester view names the company stored for its environment, and no other
**Where** the intake settings row holds a company name, **the system shall** show it at the top left of the requester view beside the quill; **if** that row holds no name, or its read has not answered or has failed, **then the system shall** show the quill alone, with no name written into the screen; a name too long for the bar ends in an ellipsis on one line, and Exit requester view stays whole and in view, as does the signed-in person where the bar shows it (wider than 640 pixels). No other screen shows a company name of its own; Settings › General is where a legal admin changes this one, and it has no Workspace name (legal-intake-settings.save-company, dec.2026-11-16.who-may-change-settings-general).

### screens/part-9-settings.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.general-full-name | Full Name, a box holding the saved full name, or the platform username when none is saved; Enter  full name when empty | General, under Profile; it saves when left with a change, and is off while the profile row is read | ai-agent-user-setting.save-profile-field | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "const fullName = useSavedBox('fullName', profile.fullName, save)" · fe:clavia/settings/SettingsTabs.tsx "Enter  full name" |
| screen.settings.general-call-me | What should Clavia call you?, a box holding the saved name, or the platform username when none is saved; Enter preferred name when empty | General, under Profile, below Full Name; it saves when left with a change, and is off while the profile row is read | ai-agent-user-setting.save-profile-field | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "const callMe = useSavedBox('alias', profile.alias, save)" |
| screen.settings.general-instructions | Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and a box holding the saved instructions | General, at the foot of Profile; it saves when left with a change, and is off while the profile row is read. No chat reads the instructions yet, so the line under the label promises more than happens (ai-agent-user-setting.save-profile-field.t.instructions-promise) | ai-agent-user-setting.save-profile-field | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "const notes = useSavedBox('instructions', profile.instructions, save)" · fe:clavia/settings/SettingsTabs.tsx "Clavia will keep these instructions in mind across all chats" |
| screen.settings.general-company-name | Company name, a box holding the company name the environment's settings row holds; Enter company name when empty. Greyed and disabled, with a not-allowed pointer, for anyone who is not a legal admin | General, under Workspace, the one row there; it saves when a legal admin leaves it with a change | legal-intake-settings.save-company | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "disabled={!admin} {...companyBox}" · fe:clavia/settings/settings.css ".sm-in input:disabled, .sm-area textarea:disabled { color: var(--sm-text-3); cursor: not-allowed;" |
| screen.settings.general-avatar | Avatar, and the first letter of the full name in the Full Name box, or of the session's name while that box is empty, in a circle | General, under Profile | no action: a picture only. It shows no letter until a name is known | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "{initial(fullName.value" |
| screen.settings.general-language | App language, a list showing English | General, under Preferences | no action: gone: Harshal Kotti took the row out on 2026-11-16 (Atlas LB-629), with the Preferences section | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-16-settings-general.md "remove the preference that app language field also from the settings" |
| screen.settings.general-workspace-name | Workspace name, an empty box | General, under Workspace | no action: gone: Harshal Kotti took the box out on 2026-11-16 (Atlas LB-629); nothing used the name | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-16-settings-general.md "If this is true, then remove the workspace name" |
| screen.settings.usage-summary | Your usage, and No usage yet under it | Usage, the whole tab | no action: gone: Harshal Kotti took the Usage tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
| screen.settings.memory-generate | Generate memory from chats, a switch that starts on | Memory, the first row | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
| screen.settings.memory-start-import | Start Import | Memory, beside Import memory from other AI providers | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
| screen.settings.memory-list | No memories yet | Memory, below Start Import | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
| screen.settings.memory-ask | Tell Clavia what to change or remove, an empty box | Memory, at the foot of the tab | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
| screen.settings.memory-ask-go | Send message (the aria-label), an arrow that points up | the right end of screen.settings.memory-ask | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
| screen.settings.get-app-chrome | Install, on the Chrome Extension card | Get App & Extension, the first card | no action: gone: Harshal Kotti took the card out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "// only the Office add-in: the Chrome extension and the desktop app were dropped (LB-629)" |
| screen.settings.get-app-desktop | Download for MacOS, on the Desktop App card | Get App & Extension, the second card | no action: gone: Harshal Kotti took the card out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "// only the Office add-in: the Chrome extension and the desktop app were dropped (LB-629)" |
| screen.settings.get-app-add-in | Install, on the Add-In card | Get App & Extension, the only card since Atlas LB-629 | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "name: 'Add-In'," |
| screen.settings.tab | General, Connectors, Skills, Get App & Extension, each with its icon | the side list on the left of screen.settings; the open tab is marked | no action: shows that tab beside the list. A click on it takes the focus off a General box first, so a box left with a change saves as it would on any other click | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsModal.tsx "onClick={() => open(key)}" · fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app'] as const" |

### screens/part-9-settings.md, Screen cases

| id | case | rule, example or reason |
|---|---|---|
| screen.settings.k.loads-in-pieces | loads-in-pieces | n/a: General reads two things, the person's profile row and the settings row the app has usually read already; each box fills in when its own read answers, and the profile boxes stay off until theirs does |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.account | the signed-in person's face and name (the full name they saved on Settings › General, else their platform name, ai-agent-user-setting.r.a-blank-name-shows-the-platform-name), then a chevron that points down, and up while the menu is open; the face alone, with no chevron, when the rail is folded | the very foot of the rail | no action: opens a small menu just above the row, in the rail's own dark green, with the person's name on its first line and then screen.rail.account-settings and screen.rail.sign-out (Atlas LB-652, q.rail-account-menu-look). The prototype's account card (proto:src/app.js "function accountCard(anchor) {") also has a usage meter and a Connectors row, which this menu leaves out. Until LB-652 the menu was white, with no name on top and no chevron on the row. Until Atlas LB-573 the row went straight to Settings. It is off while a sign-out is running | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "onClick={menu.toggle}" · fe:clavia/RailUser.tsx "head={name}" · fe:clavia/RailUser.tsx "rail-user-chev" · fe:clavia/Shell.tsx "The full name the person set on Settings › General comes first (LB-629)" |

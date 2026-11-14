---
id: chg.2026-11-14.lb-780-settings-modal-build
kind: change
title: Settings is one modal of six tabs, the screens only
slice: slice.lb-780-settings-modal
status: open
---

# Settings is one modal of six tabs, the screens only

## 1. Why
LB-780. The rows are in the book (chg.2026-11-14.lb-780-settings-modal); the code follows them on this branch. Every control is drawn and does nothing yet, and nothing is kept; the three open questions of feat.settings-app stay open.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.rail.account-settings | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: rule-differs:screen.rail.account-settings.navigates-to-a-page, t.02 |
| screen.settings | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.01, t.03, t.04, t.20 |
| screen.settings.tab | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.05 |
| screen.settings.close | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.06 |
| screen.settings.general-avatar | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.07 |
| screen.settings.general-full-name | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.08 |
| screen.settings.general-call-me | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.08 |
| screen.settings.general-instructions | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.09 |
| screen.settings.general-language | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.10 |
| screen.settings.general-workspace-name | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.11 |
| screen.settings.general-company-name | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.12 |
| screen.settings.usage-summary | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.13 |
| screen.settings.memory-generate | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.14 |
| screen.settings.memory-start-import | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.15 |
| screen.settings.memory-list | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.15 |
| screen.settings.memory-ask | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.16 |
| screen.settings.memory-ask-go | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.16 |
| screen.settings.connectors-connected | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.17 |
| screen.settings.connectors-connect | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.17 |
| screen.settings.skills-search | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.18 |
| screen.settings.skills-add | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.18 |
| screen.settings.skills-list | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.18 |
| screen.settings.get-app-chrome | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.19 |
| screen.settings.get-app-desktop | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.19 |
| screen.settings.get-app-add-in | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.a-page-not-a-modal, t.19 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-780-settings-modal-build
why: LB-780, Settings drawn as one modal of six tabs, the screens only
decisions: []
added: []
changed: [screen.rail.account-settings, screen.settings, screen.settings.tab, screen.settings.close, screen.settings.general-avatar, screen.settings.general-full-name, screen.settings.general-call-me, screen.settings.general-instructions, screen.settings.general-language, screen.settings.general-workspace-name, screen.settings.general-company-name, screen.settings.usage-summary, screen.settings.memory-generate, screen.settings.memory-start-import, screen.settings.memory-list, screen.settings.memory-ask, screen.settings.memory-ask-go, screen.settings.connectors-connected, screen.settings.connectors-connect, screen.settings.skills-search, screen.settings.skills-add, screen.settings.skills-list, screen.settings.get-app-chrome, screen.settings.get-app-desktop, screen.settings.get-app-add-in]
removed: []
```

The rows are as written in the book by chg.2026-11-14.lb-780-settings-modal, unchanged.

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.account-settings | Settings, with a cog | the first row of the menu screen.rail.account opens, under the person's name | no action: opens screen.settings, the Settings modal, over the page the person is on, on its General tab (Atlas LB-780). Until LB-780 it navigated to /settings. Until Atlas LB-652 its icon was sliders | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Settings'" · fe:clavia/RailUser.tsx "key === 'settings' ? openSettings() : askSignOut()" · fe:clavia/icons.tsx "a cog, for Settings in the account menu (LB-652)" |

### screens/part-9-settings.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.settings | Settings | a modal over the page the person was on, opened by screen.rail.account-settings or by an old `/settings` address, which opens it over Home. On the left a side list titled Settings with six tabs, General, Usage, Memory, Connectors, Skills and Get App & Extension, each with its icon; beside it the open tab, with a close button at its top right. It opens on General. Until Atlas LB-780 Settings was its own page at `/settings` | fe:clavia/settings/SettingsModal.tsx "export default function SettingsModal({ name }: { name: string }) {" · fe:clavia/settings/settingsStore.ts "open: (tab = 'general') => set({ tab })" · fe:App.tsx "element={<OpenSettings />}" |

### screens/part-9-settings.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.tab | General, Usage, Memory, Connectors, Skills, Get App & Extension, each with its icon | the side list on the left of screen.settings; the open tab is marked | no action: shows that tab beside the list, and saves nothing. What was typed on a tab is not kept when another tab is shown | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsModal.tsx "onClick={() => open(key)}" · fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'usage', 'memory', 'connectors', 'skills', 'get-app'] as const" |
| screen.settings.close | Close (the aria-label), a cross | the top right of the open tab | no action: closes the modal and leaves the page behind it as it was. Escape and a click outside the modal close it too | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsModal.tsx "onClick={fade}" · fe:clavia/shared/ClaviaDialog.tsx "on Escape or a click outside, and fades out as it goes." |
| screen.settings.general-avatar | Avatar, and the first letter of the signed-in person's name in a circle | General, under Profile | no action: a picture only. It shows no letter until the session's name is known | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "{initial(known)}" |
| screen.settings.general-full-name | Full Name, a box that starts with the signed-in person's name | General, under Profile | no action: holds what is typed, and saves nothing (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={fullName ?? known}" |
| screen.settings.general-call-me | What should Clavia call you?, a box that starts with the signed-in person's name | General, under Profile, below Full Name | no action: holds what is typed, and saves nothing (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={callMe ?? known}" |
| screen.settings.general-instructions | Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and an empty box | General, at the foot of Profile | no action: holds what is typed, saves nothing, and no chat reads it (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Clavia will keep these instructions in mind across all chats" |
| screen.settings.general-language | App language, a list showing English | General, under Preferences | no action: English is the only choice, and the app's words do not change (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx ">English</option>" |
| screen.settings.general-workspace-name | Workspace name, an empty box | General, under Workspace | no action: holds what is typed, and saves nothing (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={workspace}" |
| screen.settings.general-company-name | Company name, a box that starts with the company name the environment's intake settings row holds | General, under Workspace, below Workspace name | no action: holds what is typed, and saves nothing; the requester view still shows the stored name (legal-request.r.the-requester-view-names-the-company, q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={companyDraft ?? company}" |
| screen.settings.usage-summary | Your usage, and No usage yet under it | Usage, the whole tab | no action: words only. It is drawn as a screen only while the PM has not said what the third tab holds (q.settings-app-what-the-third-tab-is) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "No usage yet" |
| screen.settings.memory-generate | Generate memory from chats, a switch that starts on | Memory, the first row | no action: the switch flips on the screen and back, and saves nothing; nothing reads it (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "onClick={() => setRemember((on) => !on)}" |
| screen.settings.memory-start-import | Start Import | Memory, beside Import memory from other AI providers | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Start Import" |
| screen.settings.memory-list | No memories yet | Memory, below Start Import | no action: words only; the list is always empty | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "No memories yet" |
| screen.settings.memory-ask | Tell Clavia what to change or remove, an empty box | Memory, at the foot of the tab | no action: holds what is typed, and nothing reads it (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Tell Clavia what to change or remove" |
| screen.settings.memory-ask-go | Send message (the aria-label), an arrow that points up | the right end of screen.settings.memory-ask | no action: the button is always off | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Send message" |
| screen.settings.connectors-connected | Microsoft SharePoint Graph, with Access SharePoint data via Microsoft Graph. under it and a tick, Connected (the aria-label) | Connectors, the first row under Connect with apps | no action: a mark only. It is drawn as connected whatever the workspace holds (q.settings-app-the-other-eight-connectors) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Access SharePoint data via Microsoft Graph." |
| screen.settings.connectors-connect | Connect | Connectors, on the rows Outlook, SharePoint and DocuSign | no action: the button does nothing yet. Which of the twelve the PM named are kept is q.settings-app-the-other-eight-connectors | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "{ name: 'DocuSign', icon: 'docusign' }," |
| screen.settings.skills-search | Search skills (the aria-label), a magnifier | Skills, at the top right | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Search skills" |
| screen.settings.skills-add | + Add Skill | Skills, at the top right, beside the search | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Add Skill" |
| screen.settings.skills-list | Skills with a count of 0; a table with Skill, Last Updated and Author, and No skills yet in it | Skills, the whole tab under its title | no action: words only; the table is always empty | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "No skills yet" |
| screen.settings.get-app-chrome | Install, on the Chrome Extension card | Get App & Extension, the first card | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "name: 'Chrome Extension'," |
| screen.settings.get-app-desktop | Download for MacOS, on the Desktop App card | Get App & Extension, the second card | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "action: 'Download for MacOS'," |
| screen.settings.get-app-add-in | Install, on the Add-In card | Get App & Extension, the third card | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "name: 'Add-In'," |

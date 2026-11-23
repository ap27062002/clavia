---
id: chg.2026-11-14.lb-780-settings-modal
kind: change
title: Settings is one modal of six tabs, the screens only (LB-780)
status: done
---

# Settings is one modal of six tabs, the screens only (LB-780)

## 1. Why
Atlas LB-780, "Settings Page Discussion". Its comment asks to "build the clavia settings page similar to the current ES settings page", ES being the enterprise chat app. The PM, Apoorva Ankit, gave what Settings holds in phase 1 (pm:request-2026-11-14-settings-phase-1.md), and it became feat.settings-app, with three questions still open. The developer, Harshal Baban Kotti, chose in chat on 2026-11-14 to build the screens now: the modal and the layout of each tab copied from the enterprise chat app, every control drawn and none doing anything, nothing saved; Usage, the tab the PM did not describe, drawn as a screen only; and the old Settings pages (General, Members, Channels, Request details, Routing rules, and the Connectors list and connector pages) out of Settings. Those are screen choices, not rules, so this note adds screen rows and marks the old pages gone, and decides nothing: q.settings-app-what-the-third-tab-is, q.settings-app-the-other-eight-connectors and q.settings-app-who-may-change-each-tab stay open. The build is slice.lb-780-settings-modal. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.settings | added | screens/part-9-settings.md | the Settings modal, phase 1, as built on LB-780; why: request |
| screen.settings.tab | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.close | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.general-avatar | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.general-full-name | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.general-call-me | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.general-instructions | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.general-language | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.general-workspace-name | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.general-company-name | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.usage-summary | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.memory-generate | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.memory-start-import | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.memory-list | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.memory-ask | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.memory-ask-go | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.connectors-connected | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.connectors-connect | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.skills-search | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.skills-add | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.skills-list | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.get-app-chrome | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.get-app-desktop | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.get-app-add-in | added | screens/part-9-settings.md | the control; no action yet; why: request |
| screen.settings.k.figures | added | screens/part-9-settings.md | the screen case; why: request |
| screen.settings.k.before-first-answer | added | screens/part-9-settings.md | the screen case; why: request |
| screen.settings.k.loads-in-pieces | added | screens/part-9-settings.md | the screen case; why: request |
| screen.settings.k.speed | added | screens/part-9-settings.md | the screen case; why: request |
| screen.settings.k.how-records-open | added | screens/part-9-settings.md | the screen case; why: request |
| screen.settings.k.keyboard | added | screens/part-9-settings.md | the screen case; why: request |
| screen.settings.k.where-items-show | added | screens/part-9-settings.md | the screen case; why: request |
| screen.settings.k.dialogs | added | screens/part-9-settings.md | the screen case; why: request |
| screen.rail.account-settings | changed | screens/part-1-chat.md | opens screen.settings over the page instead of navigating to /settings; why: request |
| feat.settings-app | changed | part-9-settings/feature-settings-app.md | load and cost say n/a while phase 1 is the screens only, and section 3 points at the new screens page; the three questions stay open; why: request |
| feat.settings-app.step.open-settings-and-set-the-app-up | changed | part-9-settings/feature-settings-app.md | the screen-control cell names screen.rail.account-settings; why: request |
| feat.settings-intake.scope.channels-is-read-only | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| feat.settings-intake.scope.request-details-is-read-only | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| feat.settings-intake.scope.routing-rules-toggle | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| feat.settings-intake.scope.workspace-and-members | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| feat.settings-intake.scope.connectors | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| feat.settings-intake.scope.settings-screens | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| feat.settings-intake.step.read-what-intake-asks-for | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| feat.settings-intake.step.turn-a-routing-rule-on-or-off | changed | part-9-settings/feature-settings-intake.md | the screen it described is gone from the code (LB-780); its in or out is kept; why: request |
| legal-intake-settings.f.ack | changed | part-9-settings/legal-intake-settings/00-about.md | the meaning no longer says the Channels screen shows it, and no longer quotes the removed ChannelsPage.tsx; why: request |
| legal-intake-settings.conflict.switches-reach-nothing | changed | part-9-settings/legal-intake-settings/00-about.md | says the Channels screen that drew the five is gone (LB-780); its outcome is unchanged; why: request |
| legal-request.r.the-requester-view-names-the-company | changed | part-4-requests/legal-request/00-about.md | drops its source on the removed GeneralPage.tsx; the rule text is unchanged, see f.2026-11-14-lb-780-general-tab-draws-a-company-name-box; why: request |
| dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it | changed | decisions/dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it.md | section 4 names GeneralPage.tsx as it was that day instead of quoting the removed file; the pick is unchanged; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-780-settings-modal
why: LB-780, Settings drawn as the enterprise chat app's modal of tabs, the screens only
decisions: []
added: [screen.settings, screen.settings.tab, screen.settings.close, screen.settings.general-avatar, screen.settings.general-full-name, screen.settings.general-call-me, screen.settings.general-instructions, screen.settings.general-language, screen.settings.general-workspace-name, screen.settings.general-company-name, screen.settings.usage-summary, screen.settings.memory-generate, screen.settings.memory-start-import, screen.settings.memory-list, screen.settings.memory-ask, screen.settings.memory-ask-go, screen.settings.connectors-connected, screen.settings.connectors-connect, screen.settings.skills-search, screen.settings.skills-add, screen.settings.skills-list, screen.settings.get-app-chrome, screen.settings.get-app-desktop, screen.settings.get-app-add-in, screen.settings.k.figures, screen.settings.k.before-first-answer, screen.settings.k.loads-in-pieces, screen.settings.k.speed, screen.settings.k.how-records-open, screen.settings.k.keyboard, screen.settings.k.where-items-show, screen.settings.k.dialogs]
changed: [screen.rail.account-settings, feat.settings-app, feat.settings-app.step.open-settings-and-set-the-app-up, feat.settings-intake.scope.channels-is-read-only, feat.settings-intake.scope.request-details-is-read-only, feat.settings-intake.scope.routing-rules-toggle, feat.settings-intake.scope.workspace-and-members, feat.settings-intake.scope.connectors, feat.settings-intake.scope.settings-screens, feat.settings-intake.step.read-what-intake-asks-for, feat.settings-intake.step.turn-a-routing-rule-on-or-off, legal-intake-settings.f.ack, legal-intake-settings.conflict.switches-reach-nothing, legal-request.r.the-requester-view-names-the-company, dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it]
removed: []
```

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

### screens/part-9-settings.md, Screen cases

| id | case | rule, example or reason |
|---|---|---|
| screen.settings.k.figures | figures | n/a: the one number it shows, the 0 beside Skills, is written into the screen and counts nothing |
| screen.settings.k.before-first-answer | before-first-answer | n/a: the modal and every tab draw at once; the avatar letter and the two name boxes fill in when the session's name is known, and the Company name box when the intake settings row answers |
| screen.settings.k.loads-in-pieces | loads-in-pieces | n/a: the modal makes no read of its own; it shows the session's name and the company name, which the app has already read |
| screen.settings.k.speed | speed | n/a: no load target is set for Settings; opening it makes no call |
| screen.settings.k.how-records-open | how-records-open | n/a: the modal names no record that opens; the connectors, memories and skills it lists are words only |
| screen.settings.k.keyboard | keyboard | n/a: the modal has buttons, boxes, one switch and one list of languages, and no menu, popover or grid; Tab moves through them, and Escape closes the modal |
| screen.settings.k.where-items-show | where-items-show | n/a: the six tabs sit in the side list in the order General, Usage, Memory, Connectors, Skills, Get App & Extension; the connectors in the order Microsoft SharePoint Graph, Outlook, SharePoint, DocuSign; and the three install cards in the order Chrome Extension, Desktop App, Add-In |
| screen.settings.k.dialogs | dialogs | n/a: the modal is itself a dialog and opens none over it; it makes no call, so it has no running or refused state, and when it closes the page behind it is as it was |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.account-settings | Settings, with a cog | the first row of the menu screen.rail.account opens, under the person's name | no action: opens screen.settings, the Settings modal, over the page the person is on, on its General tab (Atlas LB-780). Until LB-780 it navigated to /settings. Until Atlas LB-652 its icon was sliders | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Settings'" · fe:clavia/RailUser.tsx "key === 'settings' ? openSettings() : askSignOut()" · fe:clavia/icons.tsx "a cog, for Settings in the account menu (LB-652)" |

### part-9-settings/feature-settings-app.md, How a user does it

| id | step | screen control | action |
|---|---|---|---|
| feat.settings-app.step.open-settings-and-set-the-app-up | open Settings and work through the tabs: who you are and what the app should call you, the standing instruction every chat carries, the workspace and company name, what the app remembers, what it is connected to, the skills it may draw on, and where to install it | screen.rail.account-settings | n/a: no action page is written yet; it opens screen.settings, whose controls all say no action until the three questions below are answered |

### part-9-settings/feature-settings-intake.md, In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.settings-intake.scope.channels-is-read-only | in, as a record: **the screen is gone from the code (LB-780)** | that the Channels screen showed the acknowledgement, its words and the three update switches as the five steps every ask goes through, and offered no way to change any of them. Since Atlas LB-780 Settings is one modal of six tabs (screen.settings) and no screen shows these columns | the screen said in its own first lines that it was read-only and why: a save through the one save that exists would look saved and change nothing Intake reads. legal-intake-settings.conflict.switches-reach-nothing is the row, and q.legal-intake-settings-unread-columns is where the handover to the developers is recorded | fe:App.tsx "Settings is a modal since LB-780: an old /settings link opens it over Home" |
| feat.settings-intake.scope.request-details-is-read-only | in, as a record: **the screen is gone from the code (LB-780)** | that the Request details screen showed what each kind of request must carry, read from the live row, and offered no Edit. Since Atlas LB-780 no screen shows them | the same reason as Channels, and it matters more here, because these labels are the exact strings the create run matches on and keeps as what a request is missing | fe:App.tsx "Settings is a modal since LB-780: an old /settings link opens it over Home" |
| feat.settings-intake.scope.routing-rules-toggle | in, as a record: **the screen is gone from the code (LB-780)** | the one control Settings had that wrote: the switch that turned a routing rule on or off, which sent the whole rule back with its conditions untouched. Since Atlas LB-780 the Routing rules screen is gone with the rest of the old Settings pages, so no screen turns a rule on or off | it was the only thing a legal admin could change in Settings, and it wrote a different record from this one, which is the conflict named in the row below. Part 1 ships with routing switched off (pm:answers.md "remove the settings icon, as there is no use of that without routing rules") | fe:App.tsx "Settings is a modal since LB-780: an old /settings link opens it over Home" |
| feat.settings-intake.scope.workspace-and-members | out | the General and Members screens: the workspace's email domain, mailbox, timezone and working days, and the people in legal with their roles. **Both screens are gone from the code (LB-780)**; the General tab of the Settings modal is feat.settings-app's | out of scope this run: both read a seed compiled into the browser rather than any stored record, so there is no stored thing behind either, and obj-lb-workspace and obj-lb-member are both not-written rows. Since Atlas LB-629 General shows no workspace name and no company: the company name lives on legal-intake-settings.f.company, set per environment, and no screen edits it (q.intake-requester-view-company-name). Since Atlas LB-780 the modal's General tab draws a Company name box again, which saves nothing (screen.settings.general-company-name) | fe:App.tsx "Settings is a modal since LB-780: an old /settings link opens it over Home" |
| feat.settings-intake.scope.connectors | out | the Connectors screens: which channels are connected, what each can see and do, and what is waiting on IT. **They are gone from the code (LB-780)**; the Connectors tab of the Settings modal is feat.settings-app's | out of scope this run: obj-lb-connector is a not-written row on [features.md](../part-0-front/features.md), and the five steps that happen to every ask belong with it | fe:App.tsx "Settings is a modal since LB-780: an old /settings link opens it over Home" |
| feat.settings-intake.scope.settings-screens | out | the Settings screens as a screens index: every control on them and the one action each calls | out of scope this run, and not honestly writable: the inventory held no screen control for any Settings screen, and five of the eight pages had no handler at all because they were read-only. **Those pages are gone from the code (LB-780)**; the Settings modal that replaced them is indexed in [screens/part-9-settings.md](../screens/part-9-settings.md), under feat.settings-app | fe:App.tsx "element={<OpenSettings />}" |

### part-9-settings/feature-settings-intake.md, How a user does it

| id | step | screen control | action |
|---|---|---|---|
| feat.settings-intake.step.read-what-intake-asks-for | gone from the code (LB-780): no screen shows these settings now. Until then: open Settings › Intake and read what each kind of request must carry, what happens to an ask when it arrives, and which rules are tried in what order | n/a: no Settings control is in the inventory, so no control id exists to name here, and five of the eight Settings pages have no handler at all because they are read-only; feat.settings-intake.scope.settings-screens leaves the index out for that reason | n/a: reading starts nothing. The screens read the live row, and the two that would let a person change it say in their own words that they offer no save |
| feat.settings-intake.step.turn-a-routing-rule-on-or-off | gone from the code (LB-780): no screen turns a rule on or off now. Until then: switch a routing rule on or off, which sends the whole rule back with its conditions and their stored codes untouched | n/a: the switch is not in the inventory either, so it has no control id in this book; it is the only Settings control that writes anything | n/a: it writes the routing rule record directly, with no automation behind it, so there is no action id; obj-lb-routing-rule is a not-written row on [features.md](../part-0-front/features.md). Which store the rules really live in was settled on 2026-10-30 by dec.2026-10-30.the-routing-rule-record-is-the-rules, and this switch writes the winning store, so the one Settings control that writes anything is already on the right side of that decision; it is the create run's read that is on the wrong one |

### part-9-settings/legal-intake-settings/00-about.md, Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.f.ack | acknowledge | `ack` | bool | no | no | n/a: not an id | true means Clavia answers an ask in the thread or the email it arrived in, to say it has been seen. No screen shows it since Atlas LB-780 took the Channels screen out, which showed it until then; no automation reads it, so switching it has no effect on anything that runs. legal-intake-settings.conflict.switches-reach-nothing names that | be:entities/ENTITY_TYPE/legal_intake_settings_24.json "ack" |

### part-9-settings/legal-intake-settings/00-about.md, Conflicts

| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-intake-settings.conflict.switches-reach-nothing | until Atlas LB-780 took it out with the old Settings pages, the Channels screen showed an acknowledgement switch, the words it sends, and three switches for which status changes the requester hears about, laid out as the five steps every ask goes through, so a reader takes them for what governs Clavia's behaviour | no automation reads any of the five. The create run acknowledges, works out what is missing and routes without ever opening them, and the row also carries three more switches and a who-may-ask column that nothing reads at all. The screen itself says it is read-only and why, so nobody can even change them to find out | handed to the developers on 2026-10-30, with this gap in front of them: q.legal-intake-settings-unread-columns records the handover and what was put first, pm:answers.md "no automation reads any of them, so an admin can set them, believe them, and be wrong about what the product does". The book asserts no outcome, so this row stands as read and the choice — build each one or take it off the screen — is theirs. Since LB-780 no screen shows the five, so nobody is misled by them now, and nothing reads them still | fe:App.tsx "Settings is a modal since LB-780: an old /settings link opens it over Home" · be:entities/ENTITY_TYPE/legal_intake_settings_24.json "ack" |

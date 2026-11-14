---
slice: slice.lb-780-settings-modal
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-780
made_at: 2026-11-14T13:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-14.lb-780-settings-modal
---

# Today: Settings is one modal of six tabs, the screens only

Read on branch lb-780-settings-modal. On main, Settings is its own page at /settings: a side list of General and
Members under Workspace, Channels, Request details and Routing rules under Intake, and Connectors under Connections,
with a page per connector; the account menu's Settings navigates there. On this branch Settings is one modal over
the page the person is on, laid out as the enterprise chat app lays out its Settings, with six tabs: General, Usage,
Memory, Connectors, Skills and Get App & Extension. Every control is drawn and none does anything yet, nothing is
saved, and the old pages and their files are gone. An old /settings address opens the modal over Home.

## 1. The ask
> Need to build the clavia settings page similar to the current ES settings page

(Atlas LB-780, "Settings Page Discussion"; ES is the enterprise chat app. What Settings holds is the PM's phase-1
request, pm:request-2026-11-14-settings-phase-1.md, written down as feat.settings-app with three open questions. The
developer, Harshal Baban Kotti, chose on 2026-11-14 to build the screens only, to draw Usage as a screen only, and to
take the old Settings pages out.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.settings.a-page-not-a-modal | rule-differs | screen.settings | Settings is its own page at /settings, with a side list of General and Members, Channels, Request details and Routing rules, and Connectors with a page per connector |
| rule-differs:screen.rail.account-settings.navigates-to-a-page | rule-differs | screen.rail.account-settings | Settings in the account menu navigates to /settings |

Seeds given to find_touched.py: every screen and control row the book change adds (screen.settings and its 23
controls) and screen.rail.account-settings; the gap rows' own book ids are among them.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.rail.account-settings | screens/part-1-chat.md | changes | seed | t.02 |
| screen.settings | screens/part-9-settings.md | changes | seed | t.01, t.03, t.04 |
| screen.settings.tab | screens/part-9-settings.md | changes | seed | t.05 |
| screen.settings.close | screens/part-9-settings.md | changes | seed | t.06 |
| screen.settings.general-avatar | screens/part-9-settings.md | changes | seed | t.07 |
| screen.settings.general-full-name | screens/part-9-settings.md | changes | seed | t.08 |
| screen.settings.general-call-me | screens/part-9-settings.md | changes | seed | t.08 |
| screen.settings.general-instructions | screens/part-9-settings.md | changes | seed | t.09 |
| screen.settings.general-language | screens/part-9-settings.md | changes | seed | t.10 |
| screen.settings.general-workspace-name | screens/part-9-settings.md | changes | seed | t.11 |
| screen.settings.general-company-name | screens/part-9-settings.md | changes | seed | t.12 |
| screen.settings.usage-summary | screens/part-9-settings.md | changes | seed | t.13 |
| screen.settings.memory-generate | screens/part-9-settings.md | changes | seed | t.14 |
| screen.settings.memory-start-import | screens/part-9-settings.md | changes | seed | t.15 |
| screen.settings.memory-list | screens/part-9-settings.md | changes | seed | t.15 |
| screen.settings.memory-ask | screens/part-9-settings.md | changes | seed | t.16 |
| screen.settings.memory-ask-go | screens/part-9-settings.md | changes | seed | t.16 |
| screen.settings.connectors-connected | screens/part-9-settings.md | changes | seed | t.17 |
| screen.settings.connectors-connect | screens/part-9-settings.md | changes | seed | t.17 |
| screen.settings.skills-search | screens/part-9-settings.md | changes | seed | t.18 |
| screen.settings.skills-add | screens/part-9-settings.md | changes | seed | t.18 |
| screen.settings.skills-list | screens/part-9-settings.md | changes | seed | t.18 |
| screen.settings.get-app-chrome | screens/part-9-settings.md | changes | seed | t.19 |
| screen.settings.get-app-desktop | screens/part-9-settings.md | changes | seed | t.19 |
| screen.settings.get-app-add-in | screens/part-9-settings.md | changes | seed | t.19 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SettingsModal.tsx | n/a | n/a | yes | added by reader: the modal frame, the side list of six tabs and the close button |
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | added by reader: the words and controls of each tab; nothing saved, no button wired |
| fe:clavia/settings/settingsStore.ts | n/a | n/a | yes | added by reader: whether the modal is open and on which tab |
| fe:clavia/settings/OpenSettings.tsx | n/a | n/a | yes | added by reader: an old /settings address opens the modal over Home |
| fe:clavia/RailUser.tsx | n/a | n/a | yes | added by reader: the account menu's Settings opens the modal, and the modal is drawn here |
| fe:App.tsx | n/a | n/a | yes | added by reader: the /settings/* route now draws OpenSettings |
| fe:clavia/shared/ClaviaDialog.tsx | n/a | n/a | yes | added by reader: the dialog the modal sits in; Escape and a click outside close it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Settings is a modal drawn by the account row of the rail, open on one tab or closed. | screen.settings | fe:clavia/settings/settingsStore.ts "/** Whether Settings is open, and on which tab. Null is closed. */" | yes |
| t.02 | The account menu's Settings opens the modal instead of navigating to /settings. | screen.rail.account-settings | fe:clavia/RailUser.tsx "key === 'settings' ? openSettings() : askSignOut()" | yes |
| t.03 | It opens on General. | screen.settings | fe:clavia/settings/settingsStore.ts "open: (tab = 'general') => set({ tab })" | yes |
| t.04 | Any /settings address opens the modal over Home. | screen.settings | fe:App.tsx "element={<OpenSettings />}" | yes |
| t.05 | The side list shows the six tabs in the order General, Usage, Memory, Connectors, Skills, Get App & Extension, and a tab button shows that tab. | screen.settings.tab | fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'usage', 'memory', 'connectors', 'skills', 'get-app'] as const" | yes |
| t.06 | The close button fades the modal out; Escape and a click outside close it too. | screen.settings.close | fe:clavia/shared/ClaviaDialog.tsx "on Escape or a click outside, and fades out as it goes." | yes |
| t.07 | The avatar is the first letter of the session's name, and empty while the name is not known. | screen.settings.general-avatar | fe:clavia/settings/SettingsTabs.tsx "const initial = (name: string) => name.trim().charAt(0).toUpperCase()" | yes |
| t.08 | Full Name and What should Clavia call you? start with the session's name and keep what is typed in the tab's own state only. | screen.settings.general-full-name | fe:clavia/settings/SettingsTabs.tsx "value={fullName ?? known}" | yes |
| t.09 | Instructions for Clavia is an empty box that keeps what is typed in the tab's state only. | screen.settings.general-instructions | fe:clavia/settings/SettingsTabs.tsx "onChange={(e) => setNotes(e.target.value)}" | yes |
| t.10 | App language is a list with English as its one choice. | screen.settings.general-language | fe:clavia/settings/SettingsTabs.tsx "<option value=" | yes |
| t.11 | Workspace name is an empty box that keeps what is typed in the tab's state only. | screen.settings.general-workspace-name | fe:clavia/settings/SettingsTabs.tsx "const [workspace, setWorkspace] = useState('')" | yes |
| t.12 | Company name starts from the company name the intake settings row holds, and keeps what is typed in the tab's state only. | screen.settings.general-company-name | fe:clavia/settings/SettingsTabs.tsx "value={companyDraft ?? company}" | yes |
| t.13 | Usage shows Your usage and No usage yet, and nothing else. | screen.settings.usage-summary | fe:clavia/settings/SettingsTabs.tsx "No usage yet" | yes |
| t.14 | Generate memory from chats is a switch that starts on and flips on the screen only. | screen.settings.memory-generate | fe:clavia/settings/SettingsTabs.tsx "const [remember, setRemember] = useState(true)" | yes |
| t.15 | Start Import has no click handler, and the memory list always says No memories yet. | screen.settings.memory-start-import | fe:clavia/settings/SettingsTabs.tsx "No memories yet" | yes |
| t.16 | The Tell Clavia what to change or remove box keeps nothing, and its send button is always off. | screen.settings.memory-ask-go | fe:clavia/settings/SettingsTabs.tsx "Tell Clavia what to change or remove" | yes |
| t.17 | Connectors lists the four connectors the PM named; Microsoft SharePoint Graph is drawn connected, and Outlook, SharePoint and DocuSign each have a Connect button with no click handler. | screen.settings.connectors-connect | fe:clavia/settings/SettingsTabs.tsx "{ name: 'Microsoft SharePoint Graph', icon: 'microsoft-sharepoint', says: 'Access SharePoint data via Microsoft Graph.', on: true }," | yes |
| t.18 | Skills shows a count of 0, a search button and Add Skill with no click handlers, and a table that says No skills yet. | screen.settings.skills-add | fe:clavia/settings/SettingsTabs.tsx "No skills yet" | yes |
| t.19 | Get App & Extension shows three cards, Chrome Extension, Desktop App and Add-In, whose Install and Download for MacOS buttons have no click handler. | screen.settings.get-app-desktop | fe:clavia/settings/SettingsTabs.tsx "action: 'Download for MacOS'," | yes |
| t.20 | The file says itself that phase 1 is the screens only and nothing is saved. | screen.settings | fe:clavia/settings/SettingsTabs.tsx "Phase 1 is the screens only: nothing here is saved yet" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the modal stores nothing | 0 |
| used-by | grep for useSettingsModal, SettingsModal and OpenSettings in app/src: RailUser, OpenSettings and SettingsModal only. grep for the deleted files' exports (ST_NAV, connectorStore, the old page components): no file imports them. The data hooks only the old pages used (useUpdateRoutingRule, readChannels, readRequestDetails) are still in data/intakeRecords.ts, unused by any screen | 0 |
| history | the modal writes no history row | 0 |
| timer | none | 0 |
| shared-code | ClaviaDialog, useCompanyName and SIGNED_IN_UNKNOWN are read as they are and not changed | 0 |
| copy | grep for /settings in app/src: only the route in App.tsx and the rail's route test; no screen links to a /settings sub-page | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main Settings is a page at /settings and the account menu navigates there; t.01 to t.20 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The Company name box is drawn and can be typed into, while the decided rule legal-request.r.the-requester-view-names-the-company says Settings › General has no Company field. Nothing is saved, so what is stored does not change; which one stands is the PM's (f.2026-11-14-lb-780-general-tab-draws-a-company-name-box) | no | t.12 |
| o.02 | What each control does, and who may change each tab, waits on the three open questions of feat.settings-app; this slice decides none of them | no | t.08, t.14, t.17 |

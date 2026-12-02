---
id: feat.settings-app
kind: feature
title: The app's settings
part: part-9-settings
depth: unknown
status: draft
actors: [actor.lawyer, actor.legal-admin]
load: n/a: opening Settings reads one profile row and the settings row the app has already read, and a save runs once when a person leaves a changed box on General (Atlas LB-629); nobody saves often, so no load target is set
cost: n/a: no tab calls a model or a paid service; a save is one automation run that writes one field
---

# The app's settings

## 1. Job
When somebody wants the app to work the way they work — to call them by the right name, to hold a
standing instruction, to remember what it has learned, to reach the tools their work already lives
in, to draw on the skills their workspace keeps, and to be installed where they need it — I want one
page that holds all of it, so none of it is hunted for in six places.

## 2. In and out
Opened on 2026-11-14, when the PM walked the Settings page and said what it holds: "this is the prd
for settings for phase 1" (pm:request-2026-11-14-settings-phase-1.md). It is the app's own
settings, and not Intake's: how the front door behaves is feat.settings-intake, on a record of its
own. **She gave five of the six tabs.** The third she did not give, and since Harshal Kotti took Usage
out on 2026-11-16 there is none to write — see q.settings-app-what-the-third-tab-is. Since Atlas
LB-629 General saves: the profile on each person's own row, and the company name for legal admins.

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.settings-app.scope.one-page-of-tabs | in | that the app's settings are one page of tabs, and that phase 1 is what those tabs hold. Since Atlas LB-629 there are four: General, Connectors, Skills and Get App & Extension. Since 2026-12-02 they are items of the full-page Settings menu, unchanged inside (feat.settings-app.scope.settings-shell) | the PM walked the page and named it the phase-1 PRD; Harshal Kotti took Usage and Memory out on 2026-11-16 (feat.settings-app.scope.what-is-ours-to-change) | pm:request-2026-11-14-settings-phase-1.md "The Settings page in your Unify app has 6 tabs" · pm:request-2026-11-16-settings-general.md "remove the usage and memory tab" · pm:request-2026-12-02-settings-plugins.md "New shell, old tabs inside (Recommended)" |
| feat.settings-app.scope.general | in | General: the person's avatar, their full name and the name the app should call them, and standing instructions for every chat, each saved per person on their own profile row when the box is left (ai-agent-user-setting.save-profile-field); and the company name (feat.settings-app.scope.the-company-name-lands-here). The app's language and the workspace name were taken out on 2026-11-16. That the chat reads the name and the instructions is not built yet (ai-agent-user-setting.r.the-chat-reads-the-profile) | the first tab, as she gave it, less what Harshal Kotti took out; the profile is kept as the enterprise chat app keeps it (dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record) | pm:request-2026-11-14-settings-phase-1.md "Profile: your avatar, full name, and the name you want Unify to call you" · pm:request-2026-11-16-settings-general.md "Check from the enterprise search app" |
| feat.settings-app.scope.the-company-name-lands-here | in | that General is where the company name of her answer of 2026-11-03 lives, the one S-05 put in Settings › General for an admin to edit: a legal admin changes it there, and everyone else sees it disabled (legal-intake-settings.save-company) | it closes something already owed rather than opening it: legal-request.r.the-company-name-comes-from-settings-general was withdrawn with the DocuSign handoff, and the editor is now built (dec.2026-11-16.who-may-change-settings-general) | pm:request-2026-11-14-settings-phase-1.md "a form to input workspace name and company name" · pm:answers.md "the company name comes from Settings › General, editable by legal admins" |
| feat.settings-app.scope.memory | out | Memory: a switch, on, that lets the app remember what is useful from chats and projects; a Start Import button that brings memory over from another assistant; the list of what is remembered; and a box to say what to change or remove | the second tab, as she gave it. Harshal Kotti took it out of Clavia on 2026-11-16; it never saved anything, so nothing is lost | pm:request-2026-11-16-settings-general.md "remove the usage and memory tab" |
| feat.settings-app.scope.connectors | in | Connectors: six rows, Outlook, SharePoint, Google Drive, OneDrive, Dropbox and DocuSign, each showing its real state. SharePoint, Google Drive, OneDrive, Dropbox and DocuSign are the organization's connections, one each, set up by an admin on the platform and named on the settings row: Connected when it exists and is active, or Not connected with Ask your admin to set this up. under it, the same for a legal admin, and no button; nothing in the app opens a connect page for them, and every Connect SharePoint, Connect Google Drive, Connect OneDrive or Connect Dropbox elsewhere opens this tab on that drive's row. Outlook is the signed-in person's own: Connected, or a Connect button that opens the platform's connect page for Outlook. Microsoft SharePoint Graph, which the PM's walk drew as connected, and the eight entries never named are dropped | the fourth tab. The PM's walk named twelve entries and four of them; Harshal Kotti kept the three Clavia's own work uses on 2026-11-16, and later that day turned the levels round: SharePoint and DocuSign the organization's, Outlook each person's (dec.2026-11-16.connector-levels). On 2026-12-01 he added the three drives New Chat's + menu offers, as the organization's for now (dec.2026-12-01.the-drives-are-the-organizations-connections) | pm:request-2026-11-14-settings-phase-1.md "There are 12 entries, and only Microsoft SharePoint Graph is connected" · pm:request-2026-11-16-settings-connectors.md "remove the Microsoft SharePoint graph I think only SharePoint is required" · pm:request-2026-11-16-connector-levels.md "the SharePoint and DocuSign connector will be orged over" · pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own" · pm:answers.md "all of this will be org level connections for now" |
| feat.settings-app.scope.skills | in | Skills: the skills people add for Clavia, kept on the enterprise chat's skill object scoped to Clavia (skill), with a search, Add Skill (Upload Skill takes a .md file; Create Skill Manually), the skill editor with SKILL.md, and Delete. Anyone signed in adds a skill; only its author changes or deletes it (skill.create-skill, skill.edit-skill, skill.delete-skill). Each skill says who wrote it and when it last changed. Clavia's own skills are never listed. A skill one person adds is offered in every Clavia chat, as in the enterprise chat (skill.r.whose-chats-use-a-skill); the skills the workspace shares with Clavia are listed with Author Admin, read-only (skill.r.workspace-skills-are-listed-read-only) | the fifth tab, as she gave it; Harshal Kotti asked on 2026-11-16 for it to work as the enterprise chat's Skills tab, on the same object (dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object) | pm:request-2026-11-14-settings-phase-1.md "Reusable instructions, either ones you add or ones your workspace shares" · pm:request-2026-11-16-settings-skills.md "UI should be completely similar" |
| feat.settings-app.scope.skill-files | out | a skill's extra files: adding a file to the assets, references or scripts folder, and uploading a .zip or .skill folder. The editor shows the folders, empty, and the + beside Files is off; a .zip or .skill upload says it is not available yet (q.skill-zip-upload) | phase 1 keeps a skill to its SKILL.md; the enterprise chat's zip import does not check who calls it or force Clavia's scope | pm:request-2026-11-16-settings-skills.md "UI should be completely similar" |
| feat.settings-app.scope.get-the-app | in | Get App & Extension: the Office add-in card, whose Download saves the Word add-in's file, clavia-word-add-in.xml, made for this app's own address; anyone signed in may press it, and off https it is turned off with a line saying why (office-add-in.download-file). The Chrome extension and the desktop app were taken out on 2026-11-16. Since 2026-12-02 the page lists the Slack app, the Teams app and the Word add-in for every signed-in person, each with Install, which gives the app file, and Remove (ai-agent-user-setting.install-app) | the sixth tab, as she gave it, less the two cards Harshal Kotti took out; he asked on 2026-11-16 that Install become Download and get the add-in's XML file (dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin) | pm:request-2026-11-14-settings-phase-1.md "Chrome Extension: opens beside any web page so you can ask about what's on it" · pm:request-2026-11-16-settings-general.md "only add-in should be shown" · pm:request-2026-11-16-addin-download.md "Instead of install button, make it download button" · pm:request-2026-12-02-settings-plugins.md "keep word add-in for both non admin and admin" |
| feat.settings-app.scope.settings-shell | in | that Settings is a full page in place of the app rail, with its own menu: ‹ Back to app, Search settings, Notifications, Connections › Plugins with its live count, Apps › Get App & Extension, General, Connectors and Skills unchanged inside, and the person's name at its foot; routes #settings/notifications, #settings/plugins, #settings/plugins/<id> and #settings/apps; the account menu's Settings opens Plugins for a legal admin and Notifications for everyone else | Nishtha Sharma's Settings PRD of 2026-12-02, and her card that day (dec.2026-12-02.settings-is-a-full-page-menu) | pm:request-2026-12-02-settings-plugins.md "Settings opens in place of the green app rail, with its own menu on the left and the page centred on the right." · pm:request-2026-12-02-settings-plugins.md "New shell, old tabs inside (Recommended)" |
| feat.settings-app.scope.notifications | in | that every signed-in person has Settings › Notifications, its rules on ai-agent-user-setting.set-digest-time and feat.intake-channels.scope.digest-time | her Settings PRD (dec.2026-12-02.one-notification-switch-per-plugin-kind) | pm:request-2026-12-02-settings-plugins.md "Each user chooses, per plugin, whether they get two notifications, and when the daily digest arrives." |
| feat.settings-app.scope.the-third-tab | out | whatever the third tab holds. Her own narration names Usage, which was drawn as a screen only; Harshal Kotti took Usage out on 2026-11-16, so Clavia has no third tab of hers | answered (q.settings-app-what-the-third-tab-is) | pm:request-2026-11-14-settings-phase-1.md "recheck Usage, which looked empty the first time" · pm:request-2026-11-16-settings-general.md "remove the usage and memory tab" |
| feat.settings-app.scope.who-may | out | who may see or change Connectors, Skills and Get App & Extension. Who changes General is settled (dec.2026-11-16.who-may-change-settings-general), who adds, changes and deletes a skill too (dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it), and that anyone signed in may press Download on the Add-In card (dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin) | no other tab was given an actor; it is left for q.settings-app-who-may-change-each-tab rather than written as a rule | n/a: not said |
| feat.settings-app.scope.intake-settings | out | how the front door behaves: what each kind of request must carry, the working days, the due days, the routing rules | they are Intake's, on a record of their own, and already written: feat.settings-intake | n/a: a part of the book, not a source |
| feat.settings-app.scope.what-is-ours-to-change | in | that Clavia drops from the page as the PM gave it: the app's language row, the Usage and Memory tabs, the workspace name, and the Chrome extension and desktop app cards. None of them saved anything, so nothing is lost | Harshal Kotti chose on 2026-11-16 (q.settings-app-what-is-ours-to-change); the workspace name is used nowhere and the book holds nothing about it | pm:request-2026-11-16-settings-general.md "remove the preference that app language field also from the settings" · pm:request-2026-11-16-settings-general.md "If this is true, then remove the workspace name" · pm:request-2026-11-16-settings-general.md "remove the Chrome extension and desktop app" |

## 3. How a user does it
The tabs were drawn as the Settings modal screen.settings, which the account menu's Settings opened (Atlas LB-780); since 2026-12-02 Settings is a full page whose menu holds them (feat.settings-app.scope.settings-shell); every control on them is in [screens/part-9-settings.md](../screens/part-9-settings.md). Since Atlas LB-629 the boxes on General save. Since 2026-11-16 Connectors shows each connection's real state, with Connect for the person's own Outlook only (dec.2026-11-16.connector-levels), and since 2026-12-01 it lists Google Drive, OneDrive and Dropbox as the organization's too (dec.2026-12-01.the-drives-are-the-organizations-connections), and a person adds skills on Skills and changes or deletes the ones they added. And since 2026-11-16 the Add-In card's Download hands the person the Word add-in's file, made for the address they are on.

| id | step | screen control | action |
|---|---|---|---|
| feat.settings-app.step.open-settings-and-set-the-app-up | open Settings and work through the tabs: what it is connected to, the skills it may draw on, and where to install the add-in | screen.rail.account-settings | n/a: it opens screen.settings; Connectors, Skills and Get App & Extension have their own steps below |
| feat.settings-app.step.connect-my-sharepoint | gone since 2026-11-16: nobody connects SharePoint from the app; a Connect SharePoint elsewhere opens Connectors on the SharePoint row, which asks the person to have their admin set it up (dec.2026-11-16.connector-levels) | screen.settings.connectors-not-connected | n/a: nothing is connected or written; Settings only shows the organization's state |
| feat.settings-app.step.connect-my-outlook | on Connectors, see whether Outlook, SharePoint, Google Drive, OneDrive, Dropbox and DocuSign are connected; with no Outlook connection of your own, press Connect on the Outlook row and connect it on the platform's connect page; the row then reads Connected, and Email with Outlook turns on | screen.settings.connectors-connect | n/a: the connect page makes the connection on the platform and writes nothing of this app's (the connect page Atlas LB-478 built, now for Outlook) |
| feat.settings-app.step.download-the-add-in | on Get App & Extension, press Download on the Add-In card; the browser saves clavia-word-add-in.xml, which installs the add-in in Word | screen.settings.get-app-add-in | office-add-in.download-file |
| feat.settings-app.step.save-my-profile | on General, type your full name, what Clavia should call you, or your instructions, and leave the box; it saves on your own profile row | screen.settings.general-full-name | ai-agent-user-setting.save-profile-field |
| feat.settings-app.step.add-a-skill | on Skills, click Add Skill, then Create Skill Manually, name the skill and say when to use it, and click Create skill; or Upload Skill and pick a .md file. The skill opens in the editor | screen.settings.skills-add-create | skill.create-skill |
| feat.settings-app.step.change-a-skill | on Skills, click a skill you added, change its SKILL.md in the code view and click Save | screen.settings.skills-editor-save | skill.edit-skill |
| feat.settings-app.step.delete-a-skill | on Skills, open the ⋮ menu of a skill you added, click Delete, then Delete | screen.settings.skills-delete-confirm | skill.delete-skill |
| feat.settings-app.step.change-the-company-name | as a legal admin, type the company name on General and leave the box; the requester view shows it at once | screen.settings.general-company-name | legal-intake-settings.save-company |
| feat.settings-app.step.open-settings-on-its-own-page | open Settings from the account menu, move between its pages from its menu, and go back with ‹ Back to app | screen.settings.menu-item | ai-agent-user-setting.open-settings |
| feat.settings-app.step.install-an-app | on Get App & Extension, press Install on the Slack app, the Teams app or the Word add-in, or Remove | screen.settings.get-app-install | ai-agent-user-setting.install-app |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.settings-app.work.none-yet | none: nothing here runs without somebody opening the page. What General saves is read later by the requester view and `Legal Intake \| DocuSign actions` (the company name) and by the rail (the full name); that the chat reads the name and the instructions is ai-agent-user-setting.r.the-chat-reads-the-profile, not built | n/a: nobody runs it, so no actor holds it | n/a: nothing runs on its own |

## 5. Targets
None: no target on [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) names the app's settings, and this page opens none.

## 6. Slices
None: no slice is written yet. The page is the shape of phase 1, not a plan to build it.

## 7. Questions about scope
Depth: unknown. One of the first three questions is still open, who may see and change each tab; the third tab is answered, since Usage was taken out, and which connectors stay was answered on 2026-11-16. Who changes General and what Clavia drops were settled on 2026-11-16.

```question
id: q.settings-app-what-the-third-tab-is
blocks: [feat.settings-app]
ask: Settings has six tabs and five were given, numbered 1, 2, 4, 5, 6. What is the third, and what does it hold? Your own walk names Usage — "recheck Usage, which looked empty the first time" — but it was not given as the third tab and nothing was said about what is on it.
options: [Usage, and what it holds is still to be given; a tab that is not Usage, still to be named; there is no third tab and the page has five]
recommended: Usage, and what it holds is still to be given
default_if_no_answer: Usage, and what it holds is still to be given
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "the third tab was Usage, and it is taken out"
```

```question
id: q.settings-app-the-other-eight-connectors
blocks: [feat.settings-app]
ask: Connectors holds twelve entries, of which four are known: Microsoft SharePoint Graph (the one connected), and Outlook, SharePoint and DocuSign (not connected). What are the other eight, and does Clavia keep all twelve or only some?
options: [all twelve, still to be named; only the ones Clavia's own work needs — SharePoint, Outlook and DocuSign — and the rest are dropped; all twelve, with the ones Clavia does not use shown but marked as not for this workspace]
recommended: only the ones Clavia's own work needs — SharePoint, Outlook and DocuSign — and the rest are dropped
default_if_no_answer: only the ones Clavia's own work needs — SharePoint, Outlook and DocuSign — and the rest are dropped
door: two-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "only the ones Clavia's own work needs, SharePoint, Outlook and DocuSign, and the rest are dropped"
```

```question
id: q.settings-app-connectors-what-each-row-shows
blocks: [feat.settings-app.scope.connectors]
ask: What does each row of Connectors show? Outlook and DocuSign are connected once for the organization (the settings row names each connection); SharePoint is each person's own. Today every row but Microsoft SharePoint Graph shows a Connect button that does nothing.
options: [Outlook and DocuSign show Connected, or Not connected with a line asking the person to have their admin set it up and no button; SharePoint shows Connected, or a Connect button that opens the platform's connect page | every row shows a Connect button for whoever opens it]
recommended: Outlook and DocuSign show Connected, or Not connected with a line asking the person to have their admin set it up and no button; SharePoint shows Connected, or a Connect button that opens the platform's connect page
default_if_no_answer: Outlook and DocuSign show Connected, or Not connected with a line asking the person to have their admin set it up and no button; SharePoint shows Connected, or a Connect button that opens the platform's connect page
door: two-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "Outlook and DocuSign are the organization's connections: connected shows Connected, not connected shows Not connected". What each row shows still holds; which rows are the organization's was turned round later the same day by q.settings-app-connector-levels
```

```question
id: q.settings-app-who-may-connect
blocks: [feat.settings-app.scope.connectors]
ask: Who may connect what from Connectors? q.settings-app-who-may-change-each-tab asks who may see and change the tab as a whole; this asks only who may press Connect.
options: [each signed-in person connects only their own SharePoint, and nobody connects Outlook or DocuSign here | only a legal admin connects anything here]
recommended: each signed-in person connects only their own SharePoint, and nobody connects Outlook or DocuSign here
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "each signed-in person connects only their own SharePoint from Connectors". Replaced later the same day by q.settings-app-connector-levels: each person connects only their own Outlook, and nobody connects SharePoint or DocuSign from the app
```

```question
id: q.settings-app-connector-levels
blocks: [feat.settings-app.scope.connectors]
ask: Which connectors are the organization's, and which each person's own? Earlier on 2026-11-16 Outlook and DocuSign were the organization's and SharePoint each person's, with Connect on SharePoint.
options: [SharePoint and DocuSign are the organization's, with no Connect in the app and every Connect SharePoint opening Settings › Connectors; Outlook is each person's own, with Connect on Settings › Connectors | keep Outlook and DocuSign the organization's and SharePoint each person's]
recommended: SharePoint and DocuSign are the organization's, with no Connect in the app and every Connect SharePoint opening Settings › Connectors; Outlook is each person's own, with Connect on Settings › Connectors
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own". Carried by dec.2026-11-16.connector-levels
```

```question
id: q.settings-app-cloud-drives-are-the-organizations
blocks: [feat.settings-app.scope.connectors, chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections]
ask: New Chat's Add files (+) menu offers Google Drive, OneDrive and Dropbox, each read through the signed-in person's own connection, and Settings › Connectors does not list them. Should Connectors list them, and whose connection do the + menu's recent files, Browse and the copy of a picked file go through?
options: [list them in Connectors as the organization's connections for now, one each, exactly as SharePoint is: an admin sets each on the platform, the settings row names it, nobody connects them from the app, and the + menu reads and copies through it | list them as each person's own, with Connect in Connectors, as Outlook is]
recommended: list them in Connectors as the organization's connections for now, one each, exactly as SharePoint is: an admin sets each on the platform, the settings row names it, nobody connects them from the app, and the + menu reads and copies through it
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "all of this will be org level connections for now". Harshal Kotti on 2026-12-01 (Atlas LB-1562). Carried by dec.2026-12-01.the-drives-are-the-organizations-connections
```

```question
id: q.settings-app-sharepoint-whose-connection
blocks: [feat.settings-app.scope.connectors]
ask: With SharePoint the organization's, whose connection do the chat's Add from SharePoint and the Repository's Upload › SharePoint pick through?
options: [one org connection, set by an admin, for everyone | each person's own, as before]
recommended: one org connection, set by an admin, for everyone
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "One org connection: everyone browses and imports from SharePoint". Carried by dec.2026-11-16.connector-levels
```

```question
id: q.settings-app-which-sharepoint-is-the-organizations
blocks: [feat.settings-app.scope.connectors]
ask: The organization's SharePoint connection is the one the settings row names (`repository.connections.sharepoint`). Which connection is it on each environment? On UAT the candidate is the connection named sharepoint_INT. Whatever that account can open, every Legal user can pick from.
options: [the candidate on UAT, and the platform team names one for QA and production | another connection, to be named by the platform team]
recommended: the candidate on UAT, and the platform team names one for QA and production
default_if_no_answer: wait
door: one-way
level: edge
who: the PM team, Harshal Kotti
status: answered
answer: none for now. No environment names an organization SharePoint connection yet, so SharePoint shows Not connected and Ask your admin to set this up. until an admin sets one on the settings row.
decided_by: Harshal Kotti
source: pm:answers.md "I am fine currently if the SharePoint connection doesn't show"
```

```question
id: q.settings-app-connectors-what-an-admin-sees
blocks: [feat.settings-app.scope.connectors]
ask: When the organization's Outlook or DocuSign is not connected, a legal admin also reads Ask your admin to set this up., as everyone does. Should a legal admin see other words, or a way to set the connection up from Connectors? Today the connection is made on the platform, outside the app.
options: [the same words for everyone; a legal admin reads Set this up on the platform's Connections page. instead | a legal admin gets a Connect button that makes the organization's connection]
recommended: the same words for everyone
default_if_no_answer: the same words for everyone
door: two-way
level: edge
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "Same for everyone: an organization row shows the same Not connected and Ask your admin to set this up. to a legal admin as to everyone". Since dec.2026-11-16.connector-levels the organization's rows are SharePoint and DocuSign
```

```question
id: q.settings-app-who-may-change-each-tab
blocks: [feat.settings-app]
ask: Who may see and change Connectors, Skills and Get App & Extension? None was given an actor. Who changes General was settled on 2026-11-16 (q.settings-app-who-may-change-general): each person their own profile, and a legal admin the company name. That anyone signed in may press Download on the Add-In card was settled on 2026-11-16 (q.office-add-in-who-may-download); whether the tab itself is shown to everyone stays open here. Connectors and Skills read as the workspace's, so a legal admin's, in keeping with your answers of 2026-11-03 that put Settings › Signing and the company name with admins.
options: [Connectors and Skills are legal admins', and Get App & Extension is open to anyone signed in; every one of the three is a legal admin's; every one of the three is open to anyone signed in]
recommended: Connectors and Skills are legal admins', and Get App & Extension is open to anyone signed in
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option, not the recommended one - pm:answers.md "Connectors, Skills and Get App & Extension are each open to anyone signed in". Asked on 2026-11-18 who may change the Settings tabs, she said every tab is open to anyone signed in. So no gate is written on any of the three: anyone signed in connects a connector for the whole workspace, adds or deletes a skill, and installs the app. **Her answer was given to a looser question than this one.** It was put to her as all six tabs, the profile, Memory and the company name among them, and two of those were already settled the other way on 2026-11-16: each person changes their own profile, and the company name is a legal admin's (q.settings-app-who-may-change-general). Those stay as they were decided; nothing here reopens them, and whether she meant to turn the company name over too is asked as q.settings-app-whether-anyone-signed-in-changes-the-company-name
```

```question
id: q.settings-app-whether-anyone-signed-in-changes-the-company-name
blocks: [feat.settings-app]
ask: On 2026-11-18 you said every Settings tab is open to anyone signed in. That question listed all six tabs, and two of them were already settled the other way on 2026-11-16: each person changes their own profile, and the company name in General is a legal admin's. Did you mean to turn the company name over as well, so anyone signed in may change what the whole workspace is called?
options: [no: the company name stays a legal admin's, and the 18 Nov answer reaches only Connectors, Skills and Get App & Extension; yes: anyone signed in may change the company name too, and the 2026-11-16 answer is turned over; no, and tighter: the company name stays a legal admin's and Connectors goes back to them as well, because connecting a connector is a workspace act]
recommended: no: the company name stays a legal admin's, and the 18 Nov answer reaches only Connectors, Skills and Get App & Extension
default_if_no_answer: no: the company name stays a legal admin's, and the 18 Nov answer reaches only Connectors, Skills and Get App & Extension
door: two-way
level: main
who: the PM, Apoorva Ankit
status: open
```

The rules of General live on the action pages that save it, legal-intake-settings.save-company and
ai-agent-user-setting.save-profile-field, and on the profile's own page, ai-agent-user-setting. The
rules of Skills live on the skill's page, skill, and its actions. The rules of Get App & Extension's
Download live on office-add-in.download-file. What each Connectors row shows is in feat.settings-app.scope.connectors and on its screen rows.

```question
id: q.office-add-in-who-may-download
blocks: [office-add-in.download-file.r.anyone-signed-in-downloads, office-add-in.download-file.r.the-file-points-at-this-app]
ask: What does the button on the Add-In card of Get App & Extension do, and who may press it? Today it reads Install and does nothing. q.settings-app-who-may-change-each-tab asks who may see and change the tab as a whole; this asks only about this button.
options: [it reads Download and saves the add-in's Office manifest for this app; anyone signed in may press it | it reads Download and only a legal admin may press it | it stays Install and does nothing]
recommended: it reads Download and saves the add-in's Office manifest for this app; anyone signed in may press it
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "anyone signed in may download the add-in file from the Add-In card"
```

```question
id: q.settings-app-who-may-change-general
blocks: [legal-intake-settings.save-company.r.a-legal-admin-saves-the-company, legal-intake-settings.save-company.r.only-a-legal-admin, ai-agent-user-setting.save-profile-field.r.only-your-own-row]
ask: Who may change each box on Settings › General? The PM said on 2026-11-03 that the company name comes from Settings › General, editable by legal admins. The profile boxes (full name, what Clavia calls you, instructions) read as each person's own, as in the enterprise chat app. What does everyone else see in the Company name box?
options: [each person changes only their own profile; only a legal admin changes the company name, and for everyone else the box shows the name greyed and disabled | each person changes only their own profile; only a legal admin changes the company name, and everyone else does not see the box | anyone signed in changes the company name]
recommended: each person changes only their own profile; only a legal admin changes the company name, and for everyone else the box shows the name greyed and disabled
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "each person changes only their own profile; only a legal admin changes the company name, and for everyone else the box shows the name greyed and disabled"
```

```question
id: q.settings-app-what-is-ours-to-change
blocks: [feat.settings-app.scope.what-is-ours-to-change]
ask: The PM gave the Settings page as the platform has it. Which of it does Clavia drop? Today the app language row, the Usage and Memory tabs, the workspace name and the Chrome extension and desktop app cards are drawn and save nothing.
options: [drop the app language row, the Usage and Memory tabs, the workspace name, and the Chrome extension and desktop app cards; keep every tab and row as the platform has it]
recommended: drop the app language row, the Usage and Memory tabs, the workspace name, and the Chrome extension and desktop app cards
default_if_no_answer: keep every tab and row as the platform has it
door: two-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "drop the app language row, the Usage and Memory tabs, the workspace name, and the Chrome extension and desktop app cards"
```

```question
id: q.skill-who-may-add-change-delete
blocks: [skill.create-skill.r.anyone-signed-in-adds, skill.edit-skill.r.only-the-author-changes-it, skill.delete-skill.r.only-the-author-deletes-it]
ask: Who may add a skill on Settings › Skills, and who may change or delete one? This asks for Skills only; Connectors and Get App & Extension stay with q.settings-app-who-may-change-each-tab.
options: [anyone signed in adds a skill; each person changes and deletes only the skills they added; only a legal admin adds, changes and deletes skills; anyone signed in adds, changes and deletes any skill]
recommended: anyone signed in adds a skill; each person changes and deletes only the skills they added
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "anyone signed in adds a skill; each person changes and deletes only the skills they added"
```

```question
id: q.skill-the-screen-copies-the-enterprise-chat
blocks: [skill.create-skill.r.a-name-and-a-description, skill.create-skill.r.created-opens-the-editor, skill.create-skill.r.upload-a-md-file, skill.delete-skill.r.asks-first]
ask: What does Settings › Skills show and offer? The phase-1 walk named a list with a search and Add Skill, and nothing of what they do.
options: [the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm; a simpler list with a name and a text box per skill]
recommended: the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm
default_if_no_answer: the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm
door: two-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "the Skills tab copies the enterprise chat's Skills tab"
```

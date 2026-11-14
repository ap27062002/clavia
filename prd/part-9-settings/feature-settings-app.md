---
id: feat.settings-app
kind: feature
title: The app's settings
part: part-9-settings
depth: unknown
status: draft
actors: [actor.lawyer, actor.legal-admin]
load: n/a: phase 1 is the screens only (Atlas LB-780): opening Settings makes no call of its own and saves nothing, so it adds no load until the three questions below are answered and a tab does something
cost: n/a: no tab calls a model or a paid service yet; nothing on the page runs until the three questions below are answered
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
own. **She gave five of the six tabs.** The third she did not give, and nothing is written for it
here — see q.settings-app-what-the-third-tab-is.

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.settings-app.scope.one-page-of-tabs | in | that the app's settings are one page of six tabs, and that phase 1 is what those tabs hold | the PM walked the page and named it the phase-1 PRD | pm:request-2026-11-14-settings-phase-1.md "The Settings page in your Unify app has 6 tabs" |
| feat.settings-app.scope.general | in | General: the person's avatar, their full name and the name the app should call them; standing instructions that apply to every chat; the app's language; and a form for the workspace name and the company name | the first tab, as she gave it | pm:request-2026-11-14-settings-phase-1.md "Profile: your avatar, full name, and the name you want Unify to call you" |
| feat.settings-app.scope.the-company-name-lands-here | in | that General's form is where the company name of her answer of 2026-11-03 lives, the one S-05 put in Settings › General for an admin to edit | it closes something already owed rather than opening it: legal-request.r.the-company-name-comes-from-settings-general was withdrawn with the DocuSign handoff, and the editor itself was always hers to place | pm:request-2026-11-14-settings-phase-1.md "a form to input workspace name and company name" |
| feat.settings-app.scope.memory | in | Memory: a switch, on, that lets the app remember what is useful from chats and projects; a Start Import button that brings memory over from another assistant; the list of what is remembered, empty until something is; and a box to say what to change or remove | the second tab, as she gave it | pm:request-2026-11-14-settings-phase-1.md "Generate memory from chats: a switch, currently on" |
| feat.settings-app.scope.connectors | in | Connectors: the apps the workspace can connect to, twelve of them, each either connected or not; Microsoft SharePoint Graph is the one connected, and Outlook, SharePoint and DocuSign are three of the unconnected | the fourth tab. **Four of the twelve are named; the other eight she did not give**, so this row is what is known and not the whole list | pm:request-2026-11-14-settings-phase-1.md "There are 12 entries, and only Microsoft SharePoint Graph is connected" |
| feat.settings-app.scope.skills | in | Skills: reusable instructions, a person's own or the ones their workspace shares, with a search and an Add Skill button; each skill says who wrote it and when it last changed | the fifth tab, as she gave it | pm:request-2026-11-14-settings-phase-1.md "Reusable instructions, either ones you add or ones your workspace shares" |
| feat.settings-app.scope.get-the-app | in | Get App & Extension: the Chrome extension that opens beside a web page, the desktop app that runs outside the browser, and the Office add-in — each with the control that installs or downloads it | the sixth tab, as she gave it | pm:request-2026-11-14-settings-phase-1.md "Chrome Extension: opens beside any web page so you can ask about what's on it" |
| feat.settings-app.scope.the-third-tab | out, until she says what it is | whatever the third tab holds. She says the page has six and gives five, numbered 1, 2, 4, 5, 6; her own narration names Usage, but she did not say that it is the third tab or what it holds | a tab nobody can describe cannot be written down, and guessing it would put words in her mouth | pm:request-2026-11-14-settings-phase-1.md "recheck Usage, which looked empty the first time" |
| feat.settings-app.scope.who-may | out | who may see or change each tab | no tab was given an actor. The plain reading — the personal tabs are the person's own, the workspace ones an admin's — is a reading and not her word, so it is left for q.settings-app-who-may-change-each-tab rather than written as a rule | n/a: not said |
| feat.settings-app.scope.intake-settings | out | how the front door behaves: what each kind of request must carry, the working days, the due days, the routing rules | they are Intake's, on a record of their own, and already written: feat.settings-intake | n/a: a part of the book, not a source |
| feat.settings-app.scope.what-is-ours-to-change | out | whether Clavia keeps each tab as the platform has it, drops one, or words it its own way | she gave the page as it stands and called it the phase-1 PRD; which of it is Clavia's own to change she did not open | n/a: not said |

## 3. How a user does it
One step for now: the tabs are what phase 1 holds. Since Atlas LB-780 they are drawn, as the Settings modal screen.settings, which the account menu's Settings opens; every control on them is in [screens/part-9-settings.md](../screens/part-9-settings.md) and says no action, because what each one does waits on the three questions below.

| id | step | screen control | action |
|---|---|---|---|
| feat.settings-app.step.open-settings-and-set-the-app-up | open Settings and work through the tabs: who you are and what the app should call you, the standing instruction every chat carries, the workspace and company name, what the app remembers, what it is connected to, the skills it may draw on, and where to install it | screen.rail.account-settings | n/a: no action page is written yet; it opens screen.settings, whose controls all say no action until the three questions below are answered |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.settings-app.work.none-yet | none: nothing here runs without somebody opening the page. What each tab writes, and what reads it afterwards, is not written until the three questions below are answered | n/a: nobody runs it, so no actor holds it | n/a: not written yet |

## 5. Targets
None: no target on [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) names the app's settings, and this page opens none.

## 6. Slices
None: no slice is written yet. The page is the shape of phase 1, not a plan to build it.

## 7. Questions about scope
Depth: unknown. Three questions are open, and the first of them blocks the page itself — a sixth tab nobody can describe cannot be written down.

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
status: open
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
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.settings-app-who-may-change-each-tab
blocks: [feat.settings-app]
ask: Who may see and change each tab? None was given an actor. The personal ones (the profile, the standing instructions, Memory) read as the signed-in person's own, and the workspace ones (the workspace and company name, Connectors, Skills) as a legal admin's, in keeping with your answers of 2026-11-03 that put Settings › Signing and the company name with admins.
options: [the personal tabs are each person's own and the workspace tabs are legal admins'; every tab is a legal admin's; every tab is open to anyone signed in]
recommended: the personal tabs are each person's own and the workspace tabs are legal admins'
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
```

Nothing here is a rule. The page records what the tabs hold, as the PM gave them, so the work has a
shape to be planned against; the rules, the screens and the store come once the questions above are
answered — above all the third tab, which cannot be written at all until she says what it is.

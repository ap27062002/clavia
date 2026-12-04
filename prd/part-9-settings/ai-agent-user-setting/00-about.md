---
id: ai-agent-user-setting
kind: thing
title: A person's profile (the enterprise chat app's user setting)
part: part-9-settings
features: [feat.settings-app, feat.intake-channels]
stored_as: ai_agent_user_setting
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# A person's profile (the enterprise chat app's user setting)

## 1. What it is
One person's profile: their full name, the name Clavia should call them, and the standing
instructions they want Clavia to keep in mind. There is one row per person, and its id is the
person's platform user id. Settings › General shows it and saves it (Atlas LB-629).

**It is not Legal Brain's own record.** It is the enterprise chat app's record, which that app's
own Settings reads and saves the same way, so a name set in either app shows in both
(fe:data/userProfile.ts "It is the enterprise chat app's own record, `ai_agent_user_setting`, one row per person whose"). Harshal Kotti chose
that store on 2026-11-16 (dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record). This
page lists only the four fields Legal Brain reads and writes; whatever else that app keeps on the
row is that app's and is not read here.

**A digest time may join it (not built).** Nishtha Sharma asked on 2026-11-27 that each person pick
when their daily digest arrives, any time of the day, on Clavia's Settings (ai-agent-user-setting.set-digest-time). Its row below,
ai-agent-user-setting.f.digest-time, is where the book recommends keeping it; whether it is kept on
this row at all is the one-way q.ai-agent-user-setting-where-the-digest-time-is-kept. Since
2026-12-02 a person's notification switches join it, one row per plugin kind with a switch for each
of the two messages (dec.2026-12-02.one-notification-switch-per-plugin-kind), and the apps they
installed from Get App & Extension (ai-agent-user-setting.install-app). They are kept wherever the
digest time is. The 1 December pair of switches, chat and email, is retired.

**Nothing in Legal Brain's chat reads the name or the instructions yet.** They are stored so the chat
agent can read them later. Whether and how it does is open with the PM
(ai-agent-user-setting.r.the-chat-reads-the-profile, q.ai-agent-user-setting-the-chat-reads-the-profile).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| ai-agent-user-setting.f.id | row id | `id` | text | yes | no | n/a: it is the person's platform user id, and people are platform users, not a thing of this book (dec.2026-10-31.intake-people-are-platform-users) | the row's own id, which is the person's platform user id. The save sets it on the server from the signed-in caller, so one person has one row and no caller can name another person's row | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "Make or update the person's own profile row" · fe:data/userProfile.ts "/** The person's own row: its id is their platform user id. */" |
| ai-agent-user-setting.f.full-name | full name | `fullName` | text | no | yes | n/a: words, not an id | the person's full name as they set it on Settings › General, spaces at the ends taken off, at most 120 characters. Blank or missing means the screens show the person's platform username instead. The rail's name shows it | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "String v = field == 'instructions' ? raw : raw.trim()" · fe:data/userProfile.ts "fullName: text(row?.fullName).trim()" |
| ai-agent-user-setting.f.alias | what Clavia calls them | `alias` | text | no | yes | n/a: words, not an id | the name the person wants Clavia to call them, as set on Settings › General, spaces at the ends taken off, at most 120 characters. Blank or missing means the screen shows the platform username. Nothing in Legal Brain's chat reads it yet (ai-agent-user-setting.r.the-chat-reads-the-profile) | fe:data/userProfile.ts "what Clavia calls the person — the enterprise chat's" · fe:data/userProfile.ts "alias: text(row?.alias).trim()" |
| ai-agent-user-setting.f.instructions | instructions for Clavia | `instructions` | text | no | yes | n/a: words, not an id | standing instructions the person wants Clavia to keep in mind in every chat, kept exactly as typed, at most 8000 characters. Marked personal on the cautious side: a person may write anything about themselves here. Nothing in Legal Brain's chat reads it yet (ai-agent-user-setting.r.the-chat-reads-the-profile) | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "int limit = field == 'instructions' ? 8000 : 120" · fe:data/userProfile.ts "instructions: text(row?.instructions)," |
| ai-agent-user-setting.f.user-id | user id | `userId` | text | yes | no | n/a: it is the person's platform user id, not a thing of this book (dec.2026-10-31.intake-people-are-platform-users) | the person's platform user id again, written with every save beside the field saved, the same value as the row id | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "properties.userId" |
| ai-agent-user-setting.f.digest-time | daily digest time | `digestTime` | text | no | no | n/a: words, not an id | not built yet (`ours: no-code-yet`). The time of day the person's daily digest arrives, any time of the day, to the minute, as the person picks it on Clavia's Settings, read in the person's own time zone; empty means the default time (ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick). Set only by ai-agent-user-setting.set-digest-time. Whether it is kept on this row at all is q.ai-agent-user-setting-where-the-digest-time-is-kept | pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time" · pm:answers.md "lets keep it any time they can pick throughout the day" |
| ai-agent-user-setting.f.digest-in-slack-and-teams | daily digest in Slack and Teams | none: removed before it was built | bool | no | no | n/a: a yes or no, not an id | removed on 2026-12-02, never built: the 2026-12-01 switch is replaced by the four switch rows of ai-agent-user-setting.ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail and ai-agent-user-setting.f.notify-outlook (dec.2026-12-02.one-notification-switch-per-plugin-kind) | pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)" |
| ai-agent-user-setting.f.digest-by-email | daily digest by email | none: removed before it was built | bool | no | no | n/a: a yes or no, not an id | removed on 2026-12-02, never built: the 2026-12-01 switch is replaced by the four switch rows of ai-agent-user-setting.ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail and ai-agent-user-setting.f.notify-outlook (dec.2026-12-02.one-notification-switch-per-plugin-kind) | pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)" |
| ai-agent-user-setting.f.assignment-in-slack-and-teams | assignment message in Slack and Teams | none: removed before it was built | bool | no | no | n/a: a yes or no, not an id | removed on 2026-12-02, never built: the 2026-12-01 switch is replaced by the four switch rows of ai-agent-user-setting.ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail and ai-agent-user-setting.f.notify-outlook (dec.2026-12-02.one-notification-switch-per-plugin-kind) | pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)" |
| ai-agent-user-setting.f.assignment-by-email | assignment message by email | none: removed before it was built | bool | no | no | n/a: a yes or no, not an id | removed on 2026-12-02, never built: the 2026-12-01 switch is replaced by the four switch rows of ai-agent-user-setting.ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail and ai-agent-user-setting.f.notify-outlook (dec.2026-12-02.one-notification-switch-per-plugin-kind) | pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)" |
| ai-agent-user-setting.f.notify-slack | Slack notifications | planned `notifySlack` | json | no | no | n/a: keys are assigned and digest, none an id | not built yet (`ours: no-code-yet`). The person's two switches for the Slack row on Settings › Notifications: Requests assigned to me (assigned) and Daily digest (digest), each kept as they last set it, on for a new user. Kept while no Slack plugin is Live, and back when one is (ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind). Whether it is kept on this row goes with q.ai-agent-user-setting-where-the-digest-time-is-kept | pm:request-2026-12-02-settings-plugins.md "Requests assigned to me and Daily digest: on for messaging apps (Slack, Microsoft Teams), off for email (Gmail, Outlook)." |
| ai-agent-user-setting.f.notify-teams | Microsoft Teams notifications | planned `notifyTeams` | json | no | no | n/a: keys are assigned and digest, none an id | not built yet (`ours: no-code-yet`). The person's two switches for the Microsoft Teams row on Settings › Notifications: Requests assigned to me (assigned) and Daily digest (digest), each kept as they last set it, on for a new user. Kept while no Microsoft Teams plugin is Live, and back when one is (ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind). Whether it is kept on this row goes with q.ai-agent-user-setting-where-the-digest-time-is-kept | pm:request-2026-12-02-settings-plugins.md "Requests assigned to me and Daily digest: on for messaging apps (Slack, Microsoft Teams), off for email (Gmail, Outlook)." |
| ai-agent-user-setting.f.notify-gmail | Gmail notifications | planned `notifyGmail` | json | no | no | n/a: keys are assigned and digest, none an id | not built yet (`ours: no-code-yet`). The person's two switches for the Gmail row on Settings › Notifications: Requests assigned to me (assigned) and Daily digest (digest), each kept as they last set it, off for a new user. Kept while no Gmail plugin is Live, and back when one is (ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind). Whether it is kept on this row goes with q.ai-agent-user-setting-where-the-digest-time-is-kept | pm:request-2026-12-02-settings-plugins.md "Requests assigned to me and Daily digest: on for messaging apps (Slack, Microsoft Teams), off for email (Gmail, Outlook)." |
| ai-agent-user-setting.f.notify-outlook | Outlook notifications | planned `notifyOutlook` | json | no | no | n/a: keys are assigned and digest, none an id | not built yet (`ours: no-code-yet`). The person's two switches for the Outlook row on Settings › Notifications: Requests assigned to me (assigned) and Daily digest (digest), each kept as they last set it, off for a new user. Kept while no Outlook plugin is Live, and back when one is (ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind). Whether it is kept on this row goes with q.ai-agent-user-setting-where-the-digest-time-is-kept | pm:request-2026-12-02-settings-plugins.md "Requests assigned to me and Daily digest: on for messaging apps (Slack, Microsoft Teams), off for email (Gmail, Outlook)." |
| ai-agent-user-setting.f.installed-apps | installed apps | planned `installedApps` | list | no | no | n/a: values are slack-app, teams-app and word-add-in, none an id | not built yet (`ours: no-code-yet`). Which Clavia apps the person has installed from Get App & Extension; Install adds one and Remove takes it off (ai-agent-user-setting.install-app). Setup skips its download step when the matching app is in it. Whether it is kept on this row goes with q.ai-agent-user-setting-where-the-digest-time-is-kept | pm:request-2026-12-02-settings-plugins.md "Install state is what setup checks to skip the download step (Slack, Teams, Word)." |

## 3. States
None: a profile row has no status. It exists from the person's first save.

## 4. Part-way states
None: nobody moves through a profile over time, and nothing about it runs on a clock.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
None: the two ids it holds are the person's platform user id, and people are platform users, not a
thing of this book (dec.2026-10-31.intake-people-are-platform-users).

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Install or remove a Clavia app from Get App & Extension](../../answers/ai-agent-user-setting-install-app.md), [Open Settings and move between its pages](../../answers/ai-agent-user-setting-open-settings.md), [Save my full name, what Clavia calls me, or my instructions](../../answers/ai-agent-user-setting-save-profile-field.md), [Set my notifications on Settings › Notifications, where each message comes and when the digest arrives](../../answers/ai-agent-user-setting-set-digest-time.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Channel (outside) (`actor.channel`) | ai-agent-user-setting.set-digest-time | [open](../../answers/ai-agent-user-setting-set-digest-time.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: the one test its save needs, that the caller is signed in, is the save's own rule
(ai-agent-user-setting.save-profile-field.r.only-your-own-row).

## 9. Always-true rules

#### ai-agent-user-setting.r.one-row-per-person · Each person has at most one profile row, its id their user id
**The system shall** keep at most one profile row per person, whose id is that person's platform user id, made by their first save and changed only by their own saves.

```rule
id: ai-agent-user-setting.r.one-row-per-person
ears: ubiquitous
uses: [ai-agent-user-setting.f.id, ai-agent-user-setting.f.user-id]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record
questions: [q.ai-agent-user-setting-where-the-profile-is-kept]
examples: [ai-agent-user-setting.x.ana-has-one-row]
proofs: []
sources:
  - pm:answers.md "the enterprise chat app's own record ai_agent_user_setting, one row per person"
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "the signed-in person's own ai_agent_user_setting row"
  - fe:data/userProfile.ts "/** The person's own row: its id is their platform user id. */"
```

```example
id: ai-agent-user-setting.x.ana-has-one-row
rules: [ai-agent-user-setting.r.one-row-per-person]
case: who-may
states: []
given:
  - Ana, a lawyer, has never saved her profile, so she has no row
when: Ana types "Ana Ruiz" as her full name on Settings › General and leaves the box, then types "Ana" as what Clavia calls her and leaves that box
then:
  - one row is made by the first save, its id Ana's platform user id, holding full name "Ana Ruiz"
  - the second save writes alias "Ana" into the same row, and the full name stays
  - read back: Ana closes Settings and opens it again, and both boxes show what she saved
proof: none
```

#### ai-agent-user-setting.r.a-blank-name-shows-the-platform-name · A blank or missing name shows the person's platform username
**Where** a person's profile row is missing, or its full name or what Clavia calls them is blank, **the system shall** show the person's platform username in that place instead: in the box on Settings › General, and, for the full name, on the rail.

```rule
id: ai-agent-user-setting.r.a-blank-name-shows-the-platform-name
ears: optional
uses: [ai-agent-user-setting.f.full-name, ai-agent-user-setting.f.alias]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record
questions: [q.ai-agent-user-setting-where-the-profile-is-kept]
examples: [ai-agent-user-setting.x.a-blank-name]
proofs: []
sources:
  - pm:request-2026-11-16-settings-general.md "I guess full name used here is same as the username that user has ... Check from the enterprise search app"
  - fe:data/userProfile.ts "a blank name, or no row at"
  - fe:clavia/Shell.tsx "The full name the person set on Settings › General comes first (LB-629)"
```

```example
id: ai-agent-user-setting.x.a-blank-name
rules: [ai-agent-user-setting.r.a-blank-name-shows-the-platform-name]
case: empty-input
states: []
given:
  - Ben's platform username is benokafor, and his saved full name is "Ben Okafor"
when: Ben empties the Full Name box on Settings › General and leaves it
then:
  - the full name is stored blank
  - read back: the box, after Settings is opened again, and the rail both show benokafor
proof: none
```

#### ai-agent-user-setting.r.the-chat-reads-the-profile · The chat reads what Clavia should call a person and their instructions
**When** a person starts a chat with Clavia, **the system shall** read their profile row and use what Clavia should call them and their standing instructions in its answers. Not built: nothing in Legal Brain's chat reads the row yet, and how the instructions sit beside a playbook and a shared chat is open with the PM.

```rule
id: ai-agent-user-setting.r.the-chat-reads-the-profile
ears: event
feature: feat.settings-app.scope.general
uses: [ai-agent-user-setting.f.alias, ai-agent-user-setting.f.instructions]
cases: []
states: []
level: main
status: unknown
decision: none
questions: [q.ai-agent-user-setting-the-chat-reads-the-profile]
examples: [ai-agent-user-setting.x.the-chat-does-not-read-it-yet]
proofs: []
sources:
  - pm:request-2026-11-14-settings-phase-1.md "standing instructions that apply to every chat"
  - pm:request-2026-11-16-settings-general.md "So the backend agent can pick from there."
  - fe:clavia/settings/SettingsTabs.tsx "Clavia will keep these instructions in mind across all chats"
```

Not built (`ours: no-code-yet` for the chat side). On UAT on 2026-11-16, with what Clavia calls
the person set to "Captain Zebra" and the instructions "End every reply with the word PINEAPPLE.",
Clavia answered `I should call you "you."`
(be:docs/automations/legal-intake-save-settings.md "Nothing reads `alias` or `instructions` in Legal Brain's chat yet."). The values are written so
the chat agent can read the row, whose id is the signed-in user id, when a chat starts. The
Instructions box still says Clavia keeps them in mind across all chats, which is not true today
(ai-agent-user-setting.save-profile-field.t.instructions-promise).

```example
id: ai-agent-user-setting.x.the-chat-does-not-read-it-yet
rules: [ai-agent-user-setting.r.the-chat-reads-the-profile]
case: outside
states: []
given:
  - Ana saved "Captain Zebra" as what Clavia calls her, and "End every reply with the word PINEAPPLE." as her instructions
when: Ana starts a new chat and asks Clavia what it should call her
then:
  - once the rule is built, Clavia calls her Captain Zebra and ends its reply with PINEAPPLE
  - today Clavia answers that it should call her "you", and the reply does not end with PINEAPPLE
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: the row is made by the person's first save, which is ai-agent-user-setting.save-profile-field, an update | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "Make or update the person's own profile row" |
| update | ai-agent-user-setting.save-profile-field | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "Make or update the person's own profile row" |
| update | ai-agent-user-setting.set-digest-time | pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time" |
| update | ai-agent-user-setting.install-app | pm:request-2026-12-02-settings-plugins.md "This page lists the Clavia apps a user can install, each with an install state." |
| read | ai-agent-user-setting.open-settings | pm:request-2026-12-02-settings-plugins.md "Settings opens in place of the green app rail, with its own menu on the left and the page centred on the right." |
| delete | n/a: nothing in Legal Brain deletes a profile row; what happens to it when a person leaves is q.ai-agent-user-setting-keep-and-erase | fe:data/userProfile.ts "export function useSaveProfileField() {" |
| archive | n/a: a profile row has no archived state | fe:data/userProfile.ts "export function useSaveProfileField() {" |
| restore | n/a: nothing takes a row away, so nothing puts it back | fe:data/userProfile.ts "export function useSaveProfileField() {" |
| move | n/a: a row belongs to one person and cannot move to another | fe:data/userProfile.ts "/** The person's own row: its id is their platform user id. */" |
| copy | n/a: a profile is never copied | fe:data/userProfile.ts "export function useSaveProfileField() {" |
| merge | n/a: one person has one row, so there is nothing to merge | fe:data/userProfile.ts "/** The person's own row: its id is their platform user id. */" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| ai-agent-user-setting.history.none | ai-agent-user-setting.save-profile-field | none: the save writes the profile row and nothing beside it, no activity, audit or log row of Legal Brain's own | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "Make or update the person's own profile row" |
| ai-agent-user-setting.history.digest-time | ai-agent-user-setting.set-digest-time | none: picking a digest time writes no activity, audit or log row | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| ai-agent-user-setting.keep.until-the-pm-says | A profile row is kept for as long as the enterprise chat app keeps it. Legal Brain never deletes one, and a blank save leaves the row with a blank value rather than taking it away. What happens to a person's full name, the name Clavia calls them and their instructions when they leave the company, or ask for them to be erased, is not decided: q.ai-agent-user-setting-keep-and-erase, for the PM. | n/a: no duty in goals-duties-cost.md names a person's profile | fe:data/userProfile.ts "export function useSaveProfileField() {" · be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "skipIfBlank" |

## 13. Conflicts
None: the code, the PM request and Harshal Kotti's words agree on where the profile is kept and
who saves it. What the chat does with it is open, not in conflict (q.ai-agent-user-setting-the-chat-reads-the-profile).

## 14. Open questions

```question
id: q.ai-agent-user-setting-where-the-profile-is-kept
blocks: [ai-agent-user-setting.r.one-row-per-person, ai-agent-user-setting.r.a-blank-name-shows-the-platform-name]
ask: Where are a person's full name, the name Clavia calls them and their instructions kept? The enterprise chat app keeps them on its own record, ai_agent_user_setting, one row per person whose id is their user id, and its Settings saves one field each time a box loses focus. Clavia's Settings › General can save into the same row, so a name set in either app shows in both, or into a record of Legal Brain's own.
options: [the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save; a new record of Legal Brain's own, one row per person; nowhere: the boxes stay unsaved]
recommended: the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save"
```

```question
id: q.ai-agent-user-setting-the-chat-reads-the-profile
blocks: [ai-agent-user-setting.r.the-chat-reads-the-profile]
ask: Settings › General now saves what Clavia should call a person and their standing instructions, but Legal Brain's chat reads neither (on UAT, with the name "Captain Zebra" saved, Clavia said it should call the person "you"). Should the chat read them at the start of every chat? If it does, may a person's instructions change how Clavia applies a playbook (for example "always accept a 30-day payment term"), and do they apply in a chat shared with other people or opened from a request, or only in the person's own chats?
options: [the chat reads both at the start of every chat, a shared chat and one opened from a request too; the instructions shape tone and form only and never override a playbook or a legal rule | the chat reads both at the start of every chat the person starts; the instructions shape tone and form only and never override a playbook or a legal rule; they apply only in the person's own chats, not in a shared chat or one opened from a request | the chat reads both everywhere, and the instructions may change how a playbook is applied | the chat reads only the name, and the instructions are dropped from Settings | the chat reads neither for now, and the Instructions box says so]
recommended: the chat reads both at the start of every chat, a shared chat and one opened from a request too; the instructions shape tone and form only and never override a playbook or a legal rule
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.ai-agent-user-setting-keep-and-erase
blocks: [ai-agent-user-setting.keep.until-the-pm-says]
ask: A person's full name, the name Clavia calls them and their instructions are kept on the enterprise chat app's record, and Legal Brain never deletes them. When a person leaves the company, or asks for their data to be erased, what happens to their profile row?
options: [it is erased with the person's platform account, by the platform, and Legal Brain does nothing of its own; Legal Brain erases the row when the person is removed from the app; it is kept, as the enterprise chat app keeps it today]
recommended: it is erased with the person's platform account, by the platform, and Legal Brain does nothing of its own
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

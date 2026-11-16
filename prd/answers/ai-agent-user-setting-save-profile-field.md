---
id: book.answer-ai-agent-user-setting-save-profile-field
kind: generated
title: What happens when someone does this: Save my full name, what Clavia calls me, or my instructions
status: generated
---

# What happens when: Save my full name, what Clavia calls me, or my instructions

Action `ai-agent-user-setting.save-profile-field`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/ai-agent-user-setting/save-profile-field.md](../part-9-settings/ai-agent-user-setting/save-profile-field.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "What should Clavia call you?, a box holding the saved name, or the platform username when none is saved; Enter preferred name when empty" on Settings (General, under Profile, below Full Name; it saves when left with a change, and is off while the profile row is read); "Full Name, a box holding the saved full name, or the platform username when none is saved; Enter  full name when empty" on Settings (General, under Profile; it saves when left with a change, and is off while the profile row is read); "Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and a box holding the saved instructions" on Settings (General, at the foot of Profile; it saves when left with a change, and is off while the profile row is read. No chat reads the instructions yet, so the line under the label promises more than happens (ai-agent-user-setting.save-profile-field.t.instructions-promise)).
- **Where the code starts it:** `screen.settings.general-full-name`, `screen.settings.general-call-me`, `screen.settings.general-instructions`.
- **Its own rules:** 5 (2 decided, 2 today, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Anyone signed in saves their own profile on Settings › General, one box at a time: Full Name, What
should Clavia call you?, or Instructions for Clavia. A box saves when the person leaves it with a
changed value, as the enterprise chat app's Settings does. The save goes through
`Legal Intake | Save Settings` (6afa18a6e8190f4d6232ac95), with `field` set to `fullName`, `alias` or
`instructions`. It writes that one field, and the user id, into the person's own row of
`ai_agent_user_setting`, making the row on the first save (fe:data/userProfile.ts "Saves one field of the person's own row through `Legal Intake | Save Settings`, which makes"). The rail
then shows the saved full name.

(from [part-9-settings/ai-agent-user-setting/save-profile-field.md](../part-9-settings/ai-agent-user-setting/save-profile-field.md))

## 2. Rules it follows

#### ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving · Leaving a changed profile box saves that one field into the person's own row
**When** a signed-in person leaves the Full Name, What should Clavia call you? or Instructions for Clavia box with a value that differs from the one stored, **the system shall** save that one field, with their user id, into their own profile row, making the row if it is their first save, and leave the other fields of the row as they are; **when** the value is unchanged, **the system shall** save nothing.
- Status: decided; answered: q.ai-agent-user-setting-where-the-profile-is-kept.
- Example ai-agent-user-setting.save-profile-field.x.ana-sets-her-name: Given Ana, a lawyer whose platform username is anaruiz, has no profile row. When Ana opens Settings › General, types "  Ana Ruiz  " in Full Name and clicks into What should Clavia call you?. Then a row is made with id Ana's platform user id, full name "Ana Ruiz" and her user id; the rail's name changes from anaruiz to Ana Ruiz; read back: Ana reloads the app and opens Settings, and Full Name shows "Ana Ruiz".
- Example ai-agent-user-setting.save-profile-field.x.nothing-changed: Given Ana's saved full name is "Ana Ruiz". When Ana clicks into Full Name and out again without typing. Then no save is sent, and nothing is written.
- Example ai-agent-user-setting.save-profile-field.x.two-tabs: Given Ana has Settings open in two browser tabs, and her saved full name is "Ana Ruiz". When she sets Full Name to "Ana R." in the first tab, then to "A. Ruiz" in the second. Then each save writes only the full name, so the later one stands: "A. Ruiz"; the first tab still shows "Ana R." until it reads the row again; read back: Ana reloads either tab, and Full Name shows "A. Ruiz".

#### ai-agent-user-setting.save-profile-field.r.only-your-own-row · Anyone signed in saves only their own row, checked on the server
**When** anyone signed in saves a profile field, **the system shall** save it on their own row only: the row id is the caller's platform user id, set on the server from the signed-in session, never from what the caller sends; **if** the caller is not signed in, **then the system shall** refuse with "Not signed in. Nothing was saved." and write nothing.
- Status: decided; answered: q.settings-app-who-may-change-general.
- Example ai-agent-user-setting.save-profile-field.x.a-guest-is-refused: Given a call to `Legal Intake | Save Settings` arrives with no signed-in user, field fullName and value "Mallory". When the save runs. Then it answers "Not signed in. Nothing was saved."; no profile row is made or changed.
- Example ai-agent-user-setting.save-profile-field.x.ana-sets-her-name: Given Ana, a lawyer whose platform username is anaruiz, has no profile row. When Ana opens Settings › General, types "  Ana Ruiz  " in Full Name and clicks into What should Clavia call you?. Then a row is made with id Ana's platform user id, full name "Ana Ruiz" and her user id; the rail's name changes from anaruiz to Ana Ruiz; read back: Ana reloads the app and opens Settings, and Full Name shows "Ana Ruiz".

#### ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed · Names are trimmed and capped at 120 characters; instructions are kept as typed, up to 8000
**If** a full name or what Clavia calls the person is longer than 120 characters once spaces at its ends are taken off, or the instructions are longer than 8000 characters, **then the system shall** refuse with "That is too long: a name can be at most 120 characters, the instructions at most 8000. Nothing was saved." and write nothing; a name within the limit is stored with the spaces at its ends taken off, and instructions are stored exactly as typed.
- Status: unknown; open: q.settings-app-length-limits.
- Example ai-agent-user-setting.save-profile-field.x.a-name-too-long: Given Ben's saved full name is "Ben Okafor". When Ben pastes a 130-character name into Full Name and leaves the box. Then the screen says "That is too long: a name can be at most 120 characters, the instructions at most 8000. Nothing was saved." under the boxes; the box keeps the 130 characters he pasted; read back: Ben opens Settings again, and Full Name shows "Ben Okafor".
- Example ai-agent-user-setting.save-profile-field.x.ana-sets-her-name: Given Ana, a lawyer whose platform username is anaruiz, has no profile row. When Ana opens Settings › General, types "  Ana Ruiz  " in Full Name and clicks into What should Clavia call you?. Then a row is made with id Ana's platform user id, full name "Ana Ruiz" and her user id; the rail's name changes from anaruiz to Ana Ruiz; read back: Ana reloads the app and opens Settings, and Full Name shows "Ana Ruiz".

#### ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused · A save of any other field is refused
**If** a call asks to save a field other than the company name, the full name, what Clavia calls the person or the instructions, **then the system shall** refuse with "That setting cannot be saved here. Nothing was saved." and write nothing.
- Status: today.
- Example ai-agent-user-setting.save-profile-field.x.an-email-field: Given Ana is signed in. When a call to `Legal Intake | Save Settings` arrives from her session with field email and value "x@y.com". Then it answers "That setting cannot be saved here. Nothing was saved."; her profile row and the settings row are unchanged.
- Example ai-agent-user-setting.save-profile-field.x.ana-sets-her-name: Given Ana, a lawyer whose platform username is anaruiz, has no profile row. When Ana opens Settings › General, types "  Ana Ruiz  " in Full Name and clicks into What should Clavia call you?. Then a row is made with id Ana's platform user id, full name "Ana Ruiz" and her user id; the rail's name changes from anaruiz to Ana Ruiz; read back: Ana reloads the app and opens Settings, and Full Name shows "Ana Ruiz".

#### ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so · A save that fails keeps what was typed and says why under the box
**If** a profile save is refused or fails, **then the system shall** keep what the person typed in the box, and show the refusal's own sentence, or "Your change was not saved. Try again." when there is none, in red under the profile boxes, read out as an alert; the stored value stays as it was.
- Status: today.
- Example ai-agent-user-setting.save-profile-field.x.the-network-drops: Given Ana's saved instructions are empty, and her network drops. When Ana types "Keep answers short." in Instructions for Clavia and leaves the box. Then "Your change was not saved. Try again." shows in red under the profile boxes, and the box keeps "Keep answers short."; read back: Ana reloads and opens Settings, and the box is empty again.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [ai-agent-user-setting.history.none](../part-9-settings/ai-agent-user-setting/00-about.md): none: the save writes the profile row and nothing beside it, no activity, audit or log row of Legal Brain's own. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so](../part-9-settings/ai-agent-user-setting/save-profile-field.md) · A save that fails keeps what was typed and says why under the box (today).
- **changed-while-open**: [ai-agent-user-setting.save-profile-field.x.two-tabs](../part-9-settings/ai-agent-user-setting/save-profile-field.md). Given Ana has Settings open in two browser tabs, and her saved full name is "Ana Ruiz". When she sets Full Name to "Ana R." in the first tab, then to "A. Ruiz" in the second. Then each save writes only the full name, so the later one stands: "A. Ruiz"; the first tab still shows "Ana R." until it reads the row again; read back: Ana reloads either tab, and Full Name shows "A. Ruiz".
- **copy**: n/a, a profile is never copied.
- **deleted-link**: n/a, the save links to nothing; a missing row is made by the save itself.
- **empty-input**: [ai-agent-user-setting.r.a-blank-name-shows-the-platform-name](../part-9-settings/ai-agent-user-setting/00-about.md) · A blank or missing name shows the person's platform username (decided; answered: q.ai-agent-user-setting-where-the-profile-is-kept).
- **input-while-busy**: n/a, each box saves on its own when it is left; typing in another box while a save runs is saved when that box is left.
- **outside**: n/a, nothing leaves the platform; the enterprise chat app reads the same row on the same platform, and no message is sent.
- **same-time**: [ai-agent-user-setting.save-profile-field.x.two-tabs](../part-9-settings/ai-agent-user-setting/save-profile-field.md). Given Ana has Settings open in two browser tabs, and her saved full name is "Ana Ruiz". When she sets Full Name to "Ana R." in the first tab, then to "A. Ruiz" in the second. Then each save writes only the full name, so the later one stands: "A. Ruiz"; the first tab still shows "Ana R." until it reads the row again; read back: Ana reloads either tab, and Full Name shows "A. Ruiz".
- **server-check**: [ai-agent-user-setting.save-profile-field.r.only-your-own-row](../part-9-settings/ai-agent-user-setting/save-profile-field.md) · Anyone signed in saves only their own row, checked on the server (decided; answered: q.settings-app-who-may-change-general).
- **time**: n/a, the save writes at once when the box is left; nothing runs on a clock.
- **who-may**: [ai-agent-user-setting.save-profile-field.r.only-your-own-row](../part-9-settings/ai-agent-user-setting/save-profile-field.md) · Anyone signed in saves only their own row, checked on the server (decided; answered: q.settings-app-who-may-change-general).

## 8. Where the screen says something else

- screen.settings.general-instructions shows: Clavia will keep these instructions in mind across all chats. What really happens: the instructions are saved, but no chat reads them yet (rule [ai-agent-user-setting.r.the-chat-reads-the-profile](../part-9-settings/ai-agent-user-setting/00-about.md)).

## 9. Rules on other pages that decide part of this

- [ai-agent-user-setting.r.a-blank-name-shows-the-platform-name](../part-9-settings/ai-agent-user-setting/00-about.md) · A blank or missing name shows the person's platform username (decided; answered: q.ai-agent-user-setting-where-the-profile-is-kept).
- [ai-agent-user-setting.r.the-chat-reads-the-profile](../part-9-settings/ai-agent-user-setting/00-about.md) · The chat reads what Clavia should call a person and their instructions (unknown; open: q.ai-agent-user-setting-the-chat-reads-the-profile).

## 10. Open questions on the way

- [q.ai-agent-user-setting-the-chat-reads-the-profile](../part-9-settings/ai-agent-user-setting/00-about.md) (one-way door, open): Settings › General now saves what Clavia should call a person and their standing instructions, but Legal Brain's chat reads neither (on UAT, with the name "Captain Zebra" saved, Clavia said it should call the person "you"). Should the chat read them at the start of every chat? If it does, may a person's instructions change how Clavia applies a playbook (for example "always accept a 30-day payment term"), and do they apply in a chat shared with other people or opened from a request, or only in the person's own chats? If no answer: wait.
- [q.ai-agent-user-setting-where-the-profile-is-kept](../part-9-settings/ai-agent-user-setting/00-about.md) (one-way door, answered): Where are a person's full name, the name Clavia calls them and their instructions kept? The enterprise chat app keeps them on its own record, ai_agent_user_setting, one row per person whose id is their user id, and its Settings saves one field each time a box loses focus. Clavia's Settings › General can save into the same row, so a name set in either app shows in both, or into a record of Legal Brain's own. If no answer: wait.
- [q.settings-app-length-limits](../part-9-settings/ai-agent-user-setting/save-profile-field.md) (one-way door, open): Settings › General refuses a full name, a name for Clavia to call you or a company name longer than 120 characters, and instructions longer than 8000 characters. The developer set these limits; nobody decided them. Do they stand? If no answer: wait.
- [q.settings-app-who-may-change-general](../part-9-settings/feature-settings-app.md) (one-way door, answered): Who may change each box on Settings › General? The PM said on 2026-11-03 that the company name comes from Settings › General, editable by legal admins. The profile boxes (full name, what Clavia calls you, instructions) read as each person's own, as in the enterprise chat app. What does everyone else see in the Company name box? If no answer: wait.

See also: [the ai-agent-user-setting page](../part-9-settings/ai-agent-user-setting/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

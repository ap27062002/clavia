---
id: ai-agent-user-setting.save-profile-field
kind: action
thing: ai-agent-user-setting
verb: update
title: Save my full name, what Clavia calls me, or my instructions
feature: feat.settings-app.scope.general
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.general-full-name, screen.settings.general-call-me, screen.settings.general-instructions]
started_by: []
touches: []
writes_fields: [ai-agent-user-setting.f.id, ai-agent-user-setting.f.full-name, ai-agent-user-setting.f.alias, ai-agent-user-setting.f.instructions, ai-agent-user-setting.f.user-id]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Save my full name, what Clavia calls me, or my instructions

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/ai-agent-user-setting-save-profile-field.md](../../answers/ai-agent-user-setting-save-profile-field.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Anyone signed in saves their own profile on Settings › General, one box at a time: Full Name, What
should Clavia call you?, or Instructions for Clavia. A box saves when the person leaves it with a
changed value, as the enterprise chat app's Settings does. The save goes through
`Legal Intake | Save Settings` (6afa18a6e8190f4d6232ac95), with `field` set to `fullName`, `alias` or
`instructions`. It writes that one field, and the user id, into the person's own row of
`ai_agent_user_setting`, making the row on the first save (fe:data/userProfile.ts "Saves one field of the person's own row through `Legal Intake | Save Settings`, which makes"). The rail
then shows the saved full name.

## 2. Rules

#### ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving · Leaving a changed profile box saves that one field into the person's own row
**When** a signed-in person leaves the Full Name, What should Clavia call you? or Instructions for Clavia box with a value that differs from the one stored, **the system shall** save that one field, with their user id, into their own profile row, making the row if it is their first save, and leave the other fields of the row as they are; **when** the value is unchanged, **the system shall** save nothing.

```rule
id: ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving
ears: event
uses: [ai-agent-user-setting.f.full-name, ai-agent-user-setting.f.alias, ai-agent-user-setting.f.instructions, ai-agent-user-setting.f.user-id]
cases: []
states: []
status: decided
decision: dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record
questions: [q.ai-agent-user-setting-where-the-profile-is-kept]
examples: [ai-agent-user-setting.save-profile-field.x.ana-sets-her-name, ai-agent-user-setting.save-profile-field.x.nothing-changed, ai-agent-user-setting.save-profile-field.x.two-tabs]
proofs: []
sources:
  - pm:answers.md "the enterprise chat app's own record ai_agent_user_setting, one row per person"
  - fe:clavia/settings/SettingsTabs.tsx "if (draft === null || draft === stored) return setDraft(null)"
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "properties.{{ n_6ft0x.outputs.field }}"
```

The rail's name reads the saved full name first
(fe:clavia/Shell.tsx "The full name the person set on Settings › General comes first (LB-629)").
The enterprise chat app reads the same row, so its own Settings shows the change too.

#### ai-agent-user-setting.save-profile-field.r.only-your-own-row · Anyone signed in saves only their own row, checked on the server
**When** anyone signed in saves a profile field, **the system shall** save it on their own row only: the row id is the caller's platform user id, set on the server from the signed-in session, never from what the caller sends; **if** the caller is not signed in, **then the system shall** refuse with "Not signed in. Nothing was saved." and write nothing.

```rule
id: ai-agent-user-setting.save-profile-field.r.only-your-own-row
ears: complex
uses: [ai-agent-user-setting.f.id, ai-agent-user-setting.f.user-id]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-16.who-may-change-settings-general
questions: [q.settings-app-who-may-change-general]
examples: [ai-agent-user-setting.save-profile-field.x.a-guest-is-refused, ai-agent-user-setting.save-profile-field.x.ana-sets-her-name]
proofs: []
sources:
  - pm:answers.md "each person changes only their own profile"
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "Not signed in. Nothing was saved."
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "Refuse a guest or a run with no real signed-in user"
```

#### ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed · Names are trimmed and capped at 120 characters; instructions are kept as typed, up to 8000
**If** a full name or what Clavia calls the person is longer than 120 characters once spaces at its ends are taken off, or the instructions are longer than 8000 characters, **then the system shall** refuse with "That is too long: a name can be at most 120 characters, the instructions at most 8000. Nothing was saved." and write nothing; a name within the limit is stored with the spaces at its ends taken off, and instructions are stored exactly as typed.

```rule
id: ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed
ears: unwanted
uses: [ai-agent-user-setting.f.full-name, ai-agent-user-setting.f.alias, ai-agent-user-setting.f.instructions]
cases: [bad-input]
states: []
status: unknown
decision: none
questions: [q.settings-app-length-limits]
examples: [ai-agent-user-setting.save-profile-field.x.a-name-too-long, ai-agent-user-setting.save-profile-field.x.ana-sets-her-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "int limit = field == 'instructions' ? 8000 : 120"
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "That is too long: a name can be at most 120 characters, the instructions at most 8000. Nothing was saved."
```

The trim matches the enterprise chat app's reading of a name. The two limits were set by the
developer and no person has decided them; a limit is a permission door, so it waits on
q.settings-app-length-limits.

#### ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused · A save of any other field is refused
**If** a call asks to save a field other than the company name, the full name, what Clavia calls the person or the instructions, **then the system shall** refuse with "That setting cannot be saved here. Nothing was saved." and write nothing.

```rule
id: ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: today
decision: none
questions: []
examples: [ai-agent-user-setting.save-profile-field.x.an-email-field, ai-agent-user-setting.save-profile-field.x.ana-sets-her-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "That setting cannot be saved here. Nothing was saved."
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "Refuse a field this automation does not save"
```

#### ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so · A save that fails keeps what was typed and says why under the box
**If** a profile save is refused or fails, **then the system shall** keep what the person typed in the box, and show the refusal's own sentence, or "Your change was not saved. Try again." when there is none, in red under the profile boxes, read out as an alert; the stored value stays as it was.

```rule
id: ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so
ears: unwanted
uses: []
cases: [call-fails]
states: []
status: today
decision: none
questions: []
examples: [ai-agent-user-setting.save-profile-field.x.the-network-drops]
proofs: []
sources:
  - fe:clavia/settings/SettingsTabs.tsx "(e: unknown) => setFailed(e instanceof Error && e.message ? e.message : 'Your change was not saved. Try again.'),"
  - fe:clavia/settings/SettingsTabs.tsx "role="
  - fe:clavia/settings/settings.css ".sm-error { font-size: 12px;"
```

## 3. Examples

```example
id: ai-agent-user-setting.save-profile-field.x.ana-sets-her-name
rules: [ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving, ai-agent-user-setting.save-profile-field.r.only-your-own-row, ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed, ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused]
case: happy
states: []
given:
  - Ana, a lawyer whose platform username is anaruiz, has no profile row
when: Ana opens Settings › General, types "  Ana Ruiz  " in Full Name and clicks into What should Clavia call you?
then:
  - a row is made with id Ana's platform user id, full name "Ana Ruiz" and her user id
  - the rail's name changes from anaruiz to Ana Ruiz
  - read back: Ana reloads the app and opens Settings, and Full Name shows "Ana Ruiz"
proof: none
```

```example
id: ai-agent-user-setting.save-profile-field.x.nothing-changed
rules: [ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving]
case: empty-input
states: []
given:
  - Ana's saved full name is "Ana Ruiz"
when: Ana clicks into Full Name and out again without typing
then:
  - no save is sent, and nothing is written
proof: none
```

```example
id: ai-agent-user-setting.save-profile-field.x.a-guest-is-refused
rules: [ai-agent-user-setting.save-profile-field.r.only-your-own-row]
case: who-may
states: []
given:
  - a call to `Legal Intake | Save Settings` arrives with no signed-in user, field fullName and value "Mallory"
when: the save runs
then:
  - it answers "Not signed in. Nothing was saved."
  - no profile row is made or changed
proof: none
```

```example
id: ai-agent-user-setting.save-profile-field.x.a-name-too-long
rules: [ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed]
case: bad-input
states: []
given:
  - Ben's saved full name is "Ben Okafor"
when: Ben pastes a 130-character name into Full Name and leaves the box
then:
  - the screen says "That is too long: a name can be at most 120 characters, the instructions at most 8000. Nothing was saved." under the boxes
  - the box keeps the 130 characters he pasted
  - read back: Ben opens Settings again, and Full Name shows "Ben Okafor"
proof: none
```

```example
id: ai-agent-user-setting.save-profile-field.x.an-email-field
rules: [ai-agent-user-setting.save-profile-field.r.an-unknown-field-is-refused]
case: bad-input
states: []
given:
  - Ana is signed in
when: a call to `Legal Intake | Save Settings` arrives from her session with field email and value "x@y.com"
then:
  - it answers "That setting cannot be saved here. Nothing was saved."
  - her profile row and the settings row are unchanged
proof: none
```

```example
id: ai-agent-user-setting.save-profile-field.x.the-network-drops
rules: [ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so]
case: call-fails
states: []
given:
  - Ana's saved instructions are empty, and her network drops
when: Ana types "Keep answers short." in Instructions for Clavia and leaves the box
then:
  - "Your change was not saved. Try again." shows in red under the profile boxes, and the box keeps "Keep answers short."
  - read back: Ana reloads and opens Settings, and the box is empty again
proof: none
```

```example
id: ai-agent-user-setting.save-profile-field.x.two-tabs
rules: [ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving]
case: same-time
states: []
given:
  - Ana has Settings open in two browser tabs, and her saved full name is "Ana Ruiz"
when: she sets Full Name to "Ana R." in the first tab, then to "A. Ruiz" in the second
then:
  - each save writes only the full name, so the later one stands: "A. Ruiz"
  - the first tab still shows "Ana R." until it reads the row again
  - read back: Ana reloads either tab, and Full Name shows "A. Ruiz"
proof: none
```

## 4. Ripple
None: the profile row stores no link to any thing of this book.

## 5. People part way through
None: a profile has no part-way state, and nothing waits on it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| ai-agent-user-setting.save-profile-field.k.same-time | same-time | ai-agent-user-setting.save-profile-field.x.two-tabs |
| ai-agent-user-setting.save-profile-field.k.copy | copy | n/a: a profile is never copied |
| ai-agent-user-setting.save-profile-field.k.outside | outside | n/a: nothing leaves the platform; the enterprise chat app reads the same row on the same platform, and no message is sent |
| ai-agent-user-setting.save-profile-field.k.who-may | who-may | ai-agent-user-setting.save-profile-field.r.only-your-own-row |
| ai-agent-user-setting.save-profile-field.k.time | time | n/a: the save writes at once when the box is left; nothing runs on a clock |
| ai-agent-user-setting.save-profile-field.k.changed-while-open | changed-while-open | ai-agent-user-setting.save-profile-field.x.two-tabs |
| ai-agent-user-setting.save-profile-field.k.empty-input | empty-input | ai-agent-user-setting.r.a-blank-name-shows-the-platform-name |
| ai-agent-user-setting.save-profile-field.k.deleted-link | deleted-link | n/a: the save links to nothing; a missing row is made by the save itself |
| ai-agent-user-setting.save-profile-field.k.server-check | server-check | ai-agent-user-setting.save-profile-field.r.only-your-own-row |
| ai-agent-user-setting.save-profile-field.k.call-fails | call-fails | ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so |
| ai-agent-user-setting.save-profile-field.k.input-while-busy | input-while-busy | n/a: each box saves on its own when it is left; typing in another box while a save runs is saved when that box is left |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| ai-agent-user-setting.save-profile-field.t.instructions-promise | screen.settings.general-instructions | Clavia will keep these instructions in mind across all chats | the instructions are saved, but no chat reads them yet | ai-agent-user-setting.r.the-chat-reads-the-profile | no |
| ai-agent-user-setting.save-profile-field.t.failed | screen.settings.general-full-name | the refusal's sentence, or Your change was not saved. Try again., in red under the boxes | the stored value is unchanged, and the box keeps what was typed | ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so | yes |

## 8. Open questions

```question
id: q.settings-app-length-limits
blocks: [ai-agent-user-setting.save-profile-field.r.names-trimmed-instructions-as-typed, legal-intake-settings.save-company.r.trimmed-and-at-most-120]
ask: Settings › General refuses a full name, a name for Clavia to call you or a company name longer than 120 characters, and instructions longer than 8000 characters. The developer set these limits; nobody decided them. Do they stand?
options: [yes: 120 characters for each name and the company name, 8000 for the instructions; other limits, to be named; no limit beyond what the store takes]
recommended: yes: 120 characters for each name and the company name, 8000 for the instructions
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

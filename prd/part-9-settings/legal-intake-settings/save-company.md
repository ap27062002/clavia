---
id: legal-intake-settings.save-company
kind: action
thing: legal-intake-settings
verb: update
title: Change the company name in Settings › General
feature: feat.settings-app.scope.the-company-name-lands-here
who_may: [actor.legal-admin]
started_from: [screen.settings.general-company-name]
started_by: []
touches: []
writes_fields: [legal-intake-settings.f.company]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Change the company name in Settings › General

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-save-company.md](../../answers/legal-intake-settings-save-company.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A legal admin types the company name in Settings › General and leaves the box. The save goes
through `Legal Intake | Save Settings` (6afa18a6e8190f4d6232ac95) with `field` set to `company`. It
writes the `company` column of the one settings row, keyed `default`, and the app reads the
settings row again, so the requester view's header shows the new name at once. For everyone who is
not a legal admin the box is shown greyed and disabled, and the server refuses their save too.
`Legal Intake | DocuSign actions` reads the name on every run, so its next run uses the new one.

## 2. Rules

#### legal-intake-settings.save-company.r.a-legal-admin-saves-the-company · A legal admin's changed company name is saved on the settings row, and every screen shows it
**When** a legal admin leaves the Company name box with a value that differs from the one stored, **the system shall** write it, with the spaces at its ends taken off, to the `company` column of the settings row keyed `default`, and read the settings row again so the requester view's header shows the new name; **when** the value is unchanged, **the system shall** save nothing.

```rule
id: legal-intake-settings.save-company.r.a-legal-admin-saves-the-company
ears: event
uses: [legal-intake-settings.f.company, legal-intake-settings.f.key]
cases: []
states: []
status: decided
decision: dec.2026-11-16.who-may-change-settings-general
questions: [q.settings-app-who-may-change-general]
examples: [legal-intake-settings.save-company.x.ana-renames-the-company, legal-intake-settings.save-company.x.nothing-changed, legal-intake-settings.save-company.x.two-admins]
proofs: []
sources:
  - pm:answers.md "the company name comes from Settings › General, editable by legal admins"
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "properties.company"
  - fe:data/saveSettings.ts "/** Saves the field, then reads the settings row again so every screen shows the new value. */"
```

#### legal-intake-settings.save-company.r.only-a-legal-admin · Only a legal admin may change the company name; everyone else sees the box disabled
**When** someone opens Settings › General, **the system shall** let only a legal admin (legal-request.r.a-person-is-one-team-and-one-role) change the company name; for everyone else it **shall** show the Company name box with the stored name, greyed and disabled, and **if** a save still arrives from someone who is not a legal admin, **then the system shall** refuse it on the server with "Only a legal admin can change the company name. Nothing was saved." and write nothing. A failed read of the person's roles, or an empty or unreadable `legalAccess`, counts as not a legal admin.

```rule
id: legal-intake-settings.save-company.r.only-a-legal-admin
ears: complex
uses: [legal-intake-settings.f.company]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-16.who-may-change-settings-general
questions: [q.settings-app-who-may-change-general]
examples: [legal-intake-settings.save-company.x.a-lawyer-sees-it-disabled, legal-intake-settings.save-company.x.ana-renames-the-company]
proofs: []
sources:
  - pm:answers.md "the company name comes from Settings › General, editable by legal admins"
  - pm:request-2026-11-16-settings-general.md "For non-admin role, the company name field should not be even editable. It should be disabled."
  - fe:clavia/settings/SettingsTabs.tsx "disabled={!admin}"
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "Only a legal admin can change the company name. Nothing was saved."
```

**Today the server's test is the old one, and that is a gap.** It is fixed in the automation: on the
old Legal team (`6ae6e719bb03e47586493e1c`) and holding the Admin role (`6ae6e7c19bb47a32e2e9219a`),
and a failed read of the roles counts as not an admin
(be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "boolean admin = asList(value('teams')).contains('6ae6e719bb03e47586493e1c') && asList(value('roles')).contains('6ae6e7c19bb47a32e2e9219a')").
It does not read the settings row's `legalAccess`. The screen uses the app's own test, which also
reads the old team and ids written into the code
(fe:data/members.ts "export function isLegalAdmin(").
Under dec.2026-11-19.side-and-level-roles-given-by-six-teams both move to the Legal access and Admin
roles read from `legalAccess` (legal-intake-settings.f.legal-access), with no fallback id. That also
answers what finding F-2026-11-16-104861 asked: the save reads `legalAccess`.

#### legal-intake-settings.save-company.r.trimmed-and-at-most-120 · A company name longer than 120 characters is refused
**If** the company name is longer than 120 characters once the spaces at its ends are taken off, **then the system shall** refuse with "The company name can be at most 120 characters. Nothing was saved." and write nothing.

```rule
id: legal-intake-settings.save-company.r.trimmed-and-at-most-120
ears: unwanted
uses: [legal-intake-settings.f.company]
cases: [bad-input]
states: []
status: unknown
decision: none
questions: [q.settings-app-length-limits]
examples: [legal-intake-settings.save-company.x.a-name-too-long, legal-intake-settings.save-company.x.ana-renames-the-company]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "The company name can be at most 120 characters. Nothing was saved."
```

#### legal-intake-settings.save-company.r.a-blank-name-is-saved-blank · An emptied company name is saved blank, and the requester view shows the quill alone
**Where** a legal admin empties the Company name box and leaves it, **the system shall** save the company name blank, and the requester view then shows the quill alone, as legal-request.r.the-requester-view-names-the-company says.

```rule
id: legal-intake-settings.save-company.r.a-blank-name-is-saved-blank
ears: optional
uses: [legal-intake-settings.f.company]
cases: [empty-input]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.save-company.x.emptied]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "skipIfBlank"
  - fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}"
```

#### legal-intake-settings.save-company.r.no-settings-row-refuses · With no settings row, the save is refused
**If** the environment has no settings row keyed `default`, **then the system shall** refuse the save with "This environment has no settings row yet. Nothing was saved." and make no row.

```rule
id: legal-intake-settings.save-company.r.no-settings-row-refuses
ears: unwanted
uses: [legal-intake-settings.f.key]
cases: [deleted-link]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.save-company.x.no-row]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "This environment has no settings row yet. Nothing was saved."
```

This is the same as legal-intake-settings.r.one-row-keyed-default: a run with no row refuses.

#### legal-intake-settings.save-company.r.a-failed-save-says-so · A company save that fails keeps what was typed and says why under the box
**If** the company save is refused or fails, **then the system shall** keep what the legal admin typed in the box and show the refusal's own sentence, or "The setting was not saved." when there is none, in red under the box, read out as an alert; the stored name stays as it was.

```rule
id: legal-intake-settings.save-company.r.a-failed-save-says-so
ears: unwanted
uses: []
cases: [call-fails]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.save-company.x.the-network-drops]
proofs: []
sources:
  - fe:data/saveSettings.ts "'The setting was not saved.'"
  - fe:clavia/settings/SettingsTabs.tsx "{companyBox.failed && ("
```

## 3. Examples

```example
id: legal-intake-settings.save-company.x.ana-renames-the-company
rules: [legal-intake-settings.save-company.r.a-legal-admin-saves-the-company, legal-intake-settings.save-company.r.only-a-legal-admin, legal-intake-settings.save-company.r.trimmed-and-at-most-120]
case: happy
states: []
given:
  - the settings row keyed default holds the company "Lumen Analytics Ltd"
  - Ana is in the Legal Admins team, so she holds the Legal access side role and the Admin level role
when: Ana opens Settings › General, types "  Northwind Ltd  " in Company name and clicks out of the box
then:
  - the settings row's company is "Northwind Ltd"
  - read back: Roger opens the requester view of his request RQ-1052, and its header shows the quill and Northwind Ltd
proof: none
```

```example
id: legal-intake-settings.save-company.x.nothing-changed
rules: [legal-intake-settings.save-company.r.a-legal-admin-saves-the-company]
case: empty-input
states: []
given:
  - the settings row holds the company "Northwind Ltd", and Ana is a legal admin
when: Ana clicks into Company name and out again without typing
then:
  - no save is sent, and nothing is written
proof: none
```

```example
id: legal-intake-settings.save-company.x.a-lawyer-sees-it-disabled
rules: [legal-intake-settings.save-company.r.only-a-legal-admin]
case: who-may
states: []
given:
  - the settings row holds the company "Northwind Ltd"
  - Ben is in the Legal Seniors team, so he holds Legal access and the Senior level, not the Admin level
when: Ben opens Settings › General, and then sends a save of company "Ben Co" by hand
then:
  - the Company name box shows "Northwind Ltd", greyed, and cannot be typed into
  - the hand-sent save answers "Only a legal admin can change the company name. Nothing was saved."
  - read back: the requester view still shows Northwind Ltd
proof: none
```

```example
id: legal-intake-settings.save-company.x.a-name-too-long
rules: [legal-intake-settings.save-company.r.trimmed-and-at-most-120]
case: bad-input
states: []
given:
  - the settings row holds the company "Northwind Ltd", and Ana is a legal admin
when: Ana pastes a 130-character name into Company name and leaves the box
then:
  - "The company name can be at most 120 characters. Nothing was saved." shows in red under the box
  - read back: Ana opens Settings again, and the box shows "Northwind Ltd"
proof: none
```

```example
id: legal-intake-settings.save-company.x.emptied
rules: [legal-intake-settings.save-company.r.a-blank-name-is-saved-blank]
case: empty-input
states: []
given:
  - the settings row holds the company "Northwind Ltd", and Ana is a legal admin
when: Ana empties Company name and leaves the box
then:
  - the company is stored blank
  - read back: the requester view of RQ-1052 shows the quill alone, with no name
proof: none
```

```example
id: legal-intake-settings.save-company.x.no-row
rules: [legal-intake-settings.save-company.r.no-settings-row-refuses]
case: deleted-link
states: []
given:
  - a new environment has no settings row keyed default, and Ana is a legal admin there
when: Ana types "Northwind Ltd" in Company name and leaves the box
then:
  - "This environment has no settings row yet. Nothing was saved." shows under the box
  - no settings row is made
proof: none
```

```example
id: legal-intake-settings.save-company.x.the-network-drops
rules: [legal-intake-settings.save-company.r.a-failed-save-says-so]
case: call-fails
states: []
given:
  - the settings row holds the company "Northwind Ltd", Ana is a legal admin, and her network drops
when: Ana types "Northwind Group" and leaves the box
then:
  - "The setting was not saved." shows in red under the box, which keeps "Northwind Group"
  - read back: Ana reloads and opens Settings, and the box shows "Northwind Ltd"
proof: none
```

```example
id: legal-intake-settings.save-company.x.two-admins
rules: [legal-intake-settings.save-company.r.a-legal-admin-saves-the-company]
case: same-time
states: []
given:
  - the settings row holds "Northwind Ltd", and Ana and Carl are both legal admins with Settings open
when: Ana saves "Northwind Group", and a moment later Carl saves "Northwind plc"
then:
  - the later save stands: the company is "Northwind plc"
  - Ana's box still shows "Northwind Group" until her screen reads the row again
  - read back: Ana reloads and opens Settings, and the box shows "Northwind plc"
proof: none
```

## 4. Ripple
None: the company name is words, not a link. The requester view and `Legal Intake | DocuSign actions`
read it fresh each time; nothing stores a copy of it.

## 5. People part way through
None: the settings row has no part-way state. An envelope already sent keeps the name it was sent
with, because `Legal Intake | DocuSign actions` reads the name when it runs, not afterwards
(be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json "String usOrg = str(st.company)").

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.save-company.k.same-time | same-time | legal-intake-settings.save-company.x.two-admins |
| legal-intake-settings.save-company.k.copy | copy | n/a: there is one settings row, never copied |
| legal-intake-settings.save-company.k.outside | outside | n/a: the save sends nothing out; `Legal Intake \| DocuSign actions` reads the name on its own later runs |
| legal-intake-settings.save-company.k.who-may | who-may | legal-intake-settings.save-company.r.only-a-legal-admin |
| legal-intake-settings.save-company.k.time | time | n/a: the save writes at once when the box is left; nothing runs on a clock |
| legal-intake-settings.save-company.k.changed-while-open | changed-while-open | legal-intake-settings.save-company.x.two-admins |
| legal-intake-settings.save-company.k.empty-input | empty-input | legal-intake-settings.save-company.r.a-blank-name-is-saved-blank |
| legal-intake-settings.save-company.k.deleted-link | deleted-link | legal-intake-settings.save-company.r.no-settings-row-refuses |
| legal-intake-settings.save-company.k.server-check | server-check | legal-intake-settings.save-company.r.only-a-legal-admin |
| legal-intake-settings.save-company.k.call-fails | call-fails | legal-intake-settings.save-company.r.a-failed-save-says-so |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-intake-settings.save-company.t.refused | screen.settings.general-company-name | Only a legal admin can change the company name. Nothing was saved. | nothing is written; the screen never shows it, because the box is disabled for anyone else | legal-intake-settings.save-company.r.only-a-legal-admin, dec.2026-11-16.who-may-change-settings-general | yes |
| legal-intake-settings.save-company.t.too-long | screen.settings.general-company-name | The company name can be at most 120 characters. Nothing was saved. | nothing is written | legal-intake-settings.save-company.r.trimmed-and-at-most-120 | yes |

## 8. Open questions
None: who may change the company name is q.settings-app-who-may-change-general, on the feature page,
and its length limit is q.settings-app-length-limits, on ai-agent-user-setting.save-profile-field.

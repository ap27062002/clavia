---
id: book.answer-legal-intake-settings-save-company
kind: generated
title: What happens when someone does this: Change the company name in Settings › General
status: generated
---

# What happens when: Change the company name in Settings › General

Action `legal-intake-settings.save-company`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/save-company.md](../part-9-settings/legal-intake-settings/save-company.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Company name, a box holding the company name the environment's settings row holds; Enter company name when empty. Greyed and disabled, with a not-allowed pointer, for anyone who is not a legal admin" on Settings (General, under Workspace, the one row there; it saves when a legal admin leaves it with a change).
- **Where the code starts it:** `screen.settings.general-company-name`.
- **Its own rules:** 6 (2 decided, 3 today, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A legal admin types the company name in Settings › General and leaves the box. The save goes
through `Legal Intake | Save Settings` (6afa18a6e8190f4d6232ac95) with `field` set to `company`. It
writes the `company` column of the one settings row, keyed `default`, and the app reads the
settings row again, so the requester view's header shows the new name at once. For everyone who is
not a legal admin the box is shown greyed and disabled, and the server refuses their save too.
`Legal Intake | DocuSign actions` reads the name on every run, so its next run uses the new one.

(from [part-9-settings/legal-intake-settings/save-company.md](../part-9-settings/legal-intake-settings/save-company.md))

## 2. Rules it follows

#### legal-intake-settings.save-company.r.a-legal-admin-saves-the-company · A legal admin's changed company name is saved on the settings row, and every screen shows it
**When** a legal admin leaves the Company name box with a value that differs from the one stored, **the system shall** write it, with the spaces at its ends taken off, to the `company` column of the settings row keyed `default`, and read the settings row again so the requester view's header shows the new name; **when** the value is unchanged, **the system shall** save nothing.
- Status: decided; answered: q.settings-app-who-may-change-general.
- Example legal-intake-settings.save-company.x.ana-renames-the-company: Given the settings row keyed default holds the company "Lumen Analytics Ltd"; Ana is in the Legal Admins team, so she holds the Legal access side role and the Admin level role. When Ana opens Settings › General, types "  Northwind Ltd  " in Company name and clicks out of the box. Then the settings row's company is "Northwind Ltd"; read back: Roger opens the requester view of his request RQ-1052, and its header shows the quill and Northwind Ltd.
- Example legal-intake-settings.save-company.x.nothing-changed: Given the settings row holds the company "Northwind Ltd", and Ana is a legal admin. When Ana clicks into Company name and out again without typing. Then no save is sent, and nothing is written.
- Example legal-intake-settings.save-company.x.two-admins: Given the settings row holds "Northwind Ltd", and Ana and Carl are both legal admins with Settings open. When Ana saves "Northwind Group", and a moment later Carl saves "Northwind plc". Then the later save stands: the company is "Northwind plc"; Ana's box still shows "Northwind Group" until her screen reads the row again; read back: Ana reloads and opens Settings, and the box shows "Northwind plc".

#### legal-intake-settings.save-company.r.only-a-legal-admin · Only a legal admin may change the company name; everyone else sees the box disabled
**When** someone opens Settings › General, **the system shall** let only a legal admin (legal-request.r.a-person-is-one-team-and-one-role) change the company name; for everyone else it **shall** show the Company name box with the stored name, greyed and disabled, and **if** a save still arrives from someone who is not a legal admin, **then the system shall** refuse it on the server with "Only a legal admin can change the company name. Nothing was saved." and write nothing. A failed read of the person's roles, or an empty or unreadable `legalAccess`, counts as not a legal admin.
- Status: decided; answered: q.settings-app-who-may-change-general.
- Example legal-intake-settings.save-company.x.a-lawyer-sees-it-disabled: Given the settings row holds the company "Northwind Ltd"; Ben is in the Legal Seniors team, so he holds Legal access and the Senior level, not the Admin level. When Ben opens Settings › General, and then sends a save of company "Ben Co" by hand. Then the Company name box shows "Northwind Ltd", greyed, and cannot be typed into; the hand-sent save answers "Only a legal admin can change the company name. Nothing was saved."; read back: the requester view still shows Northwind Ltd.
- Example legal-intake-settings.save-company.x.ana-renames-the-company: Given the settings row keyed default holds the company "Lumen Analytics Ltd"; Ana is in the Legal Admins team, so she holds the Legal access side role and the Admin level role. When Ana opens Settings › General, types "  Northwind Ltd  " in Company name and clicks out of the box. Then the settings row's company is "Northwind Ltd"; read back: Roger opens the requester view of his request RQ-1052, and its header shows the quill and Northwind Ltd.

#### legal-intake-settings.save-company.r.trimmed-and-at-most-120 · A company name longer than 120 characters is refused
**If** the company name is longer than 120 characters once the spaces at its ends are taken off, **then the system shall** refuse with "The company name can be at most 120 characters. Nothing was saved." and write nothing.
- Status: unknown; open: q.settings-app-length-limits.
- Example legal-intake-settings.save-company.x.a-name-too-long: Given the settings row holds the company "Northwind Ltd", and Ana is a legal admin. When Ana pastes a 130-character name into Company name and leaves the box. Then "The company name can be at most 120 characters. Nothing was saved." shows in red under the box; read back: Ana opens Settings again, and the box shows "Northwind Ltd".
- Example legal-intake-settings.save-company.x.ana-renames-the-company: Given the settings row keyed default holds the company "Lumen Analytics Ltd"; Ana is in the Legal Admins team, so she holds the Legal access side role and the Admin level role. When Ana opens Settings › General, types "  Northwind Ltd  " in Company name and clicks out of the box. Then the settings row's company is "Northwind Ltd"; read back: Roger opens the requester view of his request RQ-1052, and its header shows the quill and Northwind Ltd.

#### legal-intake-settings.save-company.r.a-blank-name-is-saved-blank · An emptied company name is saved blank, and the requester view shows the quill alone
**Where** a legal admin empties the Company name box and leaves it, **the system shall** save the company name blank, and the requester view then shows the quill alone, as legal-request.r.the-requester-view-names-the-company says.
- Status: today.
- Example legal-intake-settings.save-company.x.emptied: Given the settings row holds the company "Northwind Ltd", and Ana is a legal admin. When Ana empties Company name and leaves the box. Then the company is stored blank; read back: the requester view of RQ-1052 shows the quill alone, with no name.

#### legal-intake-settings.save-company.r.no-settings-row-refuses · With no settings row, the save is refused
**If** the environment has no settings row keyed `default`, **then the system shall** refuse the save with "This environment has no settings row yet. Nothing was saved." and make no row.
- Status: today.
- Example legal-intake-settings.save-company.x.no-row: Given a new environment has no settings row keyed default, and Ana is a legal admin there. When Ana types "Northwind Ltd" in Company name and leaves the box. Then "This environment has no settings row yet. Nothing was saved." shows under the box; no settings row is made.

#### legal-intake-settings.save-company.r.a-failed-save-says-so · A company save that fails keeps what was typed and says why under the box
**If** the company save is refused or fails, **then the system shall** keep what the legal admin typed in the box and show the refusal's own sentence, or "The setting was not saved." when there is none, in red under the box, read out as an alert; the stored name stays as it was.
- Status: today.
- Example legal-intake-settings.save-company.x.the-network-drops: Given the settings row holds the company "Northwind Ltd", Ana is a legal admin, and her network drops. When Ana types "Northwind Group" and leaves the box. Then "The setting was not saved." shows in red under the box, which keeps "Northwind Group"; read back: Ana reloads and opens Settings, and the box shows "Northwind Ltd".

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-intake-settings.save-company.r.a-failed-save-says-so](../part-9-settings/legal-intake-settings/save-company.md) · A company save that fails keeps what was typed and says why under the box (today).
- **changed-while-open**: [legal-intake-settings.save-company.x.two-admins](../part-9-settings/legal-intake-settings/save-company.md). Given the settings row holds "Northwind Ltd", and Ana and Carl are both legal admins with Settings open. When Ana saves "Northwind Group", and a moment later Carl saves "Northwind plc". Then the later save stands: the company is "Northwind plc"; Ana's box still shows "Northwind Group" until her screen reads the row again; read back: Ana reloads and opens Settings, and the box shows "Northwind plc".
- **copy**: n/a, there is one settings row, never copied.
- **deleted-link**: [legal-intake-settings.save-company.r.no-settings-row-refuses](../part-9-settings/legal-intake-settings/save-company.md) · With no settings row, the save is refused (today).
- **empty-input**: [legal-intake-settings.save-company.r.a-blank-name-is-saved-blank](../part-9-settings/legal-intake-settings/save-company.md) · An emptied company name is saved blank, and the requester view shows the quill alone (today).
- **outside**: n/a, the save sends nothing out; `Legal Intake | DocuSign actions` reads the name on its own later runs.
- **same-time**: [legal-intake-settings.save-company.x.two-admins](../part-9-settings/legal-intake-settings/save-company.md). Given the settings row holds "Northwind Ltd", and Ana and Carl are both legal admins with Settings open. When Ana saves "Northwind Group", and a moment later Carl saves "Northwind plc". Then the later save stands: the company is "Northwind plc"; Ana's box still shows "Northwind Group" until her screen reads the row again; read back: Ana reloads and opens Settings, and the box shows "Northwind plc".
- **server-check**: [legal-intake-settings.save-company.r.only-a-legal-admin](../part-9-settings/legal-intake-settings/save-company.md) · Only a legal admin may change the company name; everyone else sees the box disabled (decided; answered: q.settings-app-who-may-change-general).
- **time**: n/a, the save writes at once when the box is left; nothing runs on a clock.
- **who-may**: [legal-intake-settings.save-company.r.only-a-legal-admin](../part-9-settings/legal-intake-settings/save-company.md) · Only a legal admin may change the company name; everyone else sees the box disabled (decided; answered: q.settings-app-who-may-change-general).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.settings-app-length-limits](../part-9-settings/ai-agent-user-setting/save-profile-field.md) (one-way door, open): Settings › General refuses a full name, a name for Clavia to call you or a company name longer than 120 characters, and instructions longer than 8000 characters. The developer set these limits; nobody decided them. Do they stand? If no answer: wait.
- [q.settings-app-who-may-change-general](../part-9-settings/feature-settings-app.md) (one-way door, answered): Who may change each box on Settings › General? The PM said on 2026-11-03 that the company name comes from Settings › General, editable by legal admins. The profile boxes (full name, what Clavia calls you, instructions) read as each person's own, as in the enterprise chat app. What does everyone else see in the Company name box? If no answer: wait.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

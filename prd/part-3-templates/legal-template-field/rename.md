---
id: legal-template-field.rename
kind: action
thing: legal-template-field
verb: update
title: Rename a field everywhere it is used
feature: feat.template-page.scope.fields
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.field-rename, screen.template-page.field-menu-rename, screen.template-page.placeholder-rename]
started_by: [legal-template.start-editing-with-chat]
touches: [legal-template-suggestion.l.field]
writes_fields: [legal-template-field.f.name, legal-template.f.field-list, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.field-renamed]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template-field.rename.r.an-editors-rename-is-a-suggestion -> legal-template-field.rename.r.an-editors-rename-goes-into-the-draft, legal-template-field.rename.x.matt-suggests-client -> legal-template-field.rename.x.matt-renames-customer-to-client]
---

# Rename a field everywhere it is used

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-field-rename.md](../../answers/legal-template-field-rename.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A field is renamed in the Fields tab, from the pencil or ⋯ → Rename on its row, or from the small box
that opens when a placeholder is clicked in the wording. The rename is inline: Enter keeps the new name,
Escape puts the old one back. It renames every placeholder of the field at once; the field keeps its key
and its example (legal-template-field.f.key). The owner, Legal Admins and Editors rename straight in
the draft, an Editor as the owner does (dec.2026-11-27.editors-edit-the-draft-directly). Asked in the
template's conversation, Clavia renames one as well (legal-template.start-editing-with-chat). Nothing of it is
built (`ours: no-code-yet`).

Word mode is gone (dec.2026-12-03.templates-have-no-open-in-word), and with it the rule that took the rename away there
(legal-template-field.rename.r.in-word-mode-no-rename-in-clavia) is removed.

## 2. Rules

#### legal-template-field.rename.r.who-may · Who renames a field
**The system shall** offer the pencil and ⋯ → Rename on a field's row, and the name in a placeholder's box, to the owner, Legal Admins and Editors, each of whose renames goes straight into the draft, and show the name read only to everyone else.

```rule
id: legal-template-field.rename.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.rename.x.lena-has-no-pencil, legal-template-field.rename.x.roger-renames-customer]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Change the wording, fields and details directly · The owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Hovering a row shows **pencil** (Rename) and **⋯** (Rename · Delete)."
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
```

The server refuses a rename from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template-field.rename.r.renames-every-placeholder · A rename renames every placeholder of the field
**When** the owner, a Legal Admin or an Editor renames a field, **the system shall** change its name in the Fields list and in every placeholder of it in the wording, at once, keep its key and its example, write the Activity line "renamed a field", and move Last updated.

```rule
id: legal-template-field.rename.r.renames-every-placeholder
ears: event
uses: [legal-template-field.f.name, legal-template-field.f.key, legal-template-field.f.example, legal-template.f.last-updated]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.rename.x.roger-renames-customer]
sources:
  - pm:request-2026-11-26-templates.md "Renames every placeholder."
  - pm:request-2026-11-26-templates.md "Clicking a placeholder opens a small box with its name (renaming it renames the field everywhere)"
  - pm:request-2026-11-26-templates.md "added, renamed or deleted a field"
```

#### legal-template-field.rename.r.enter-keeps-escape-puts-back · Enter keeps the new name; Escape puts the old one back
**When** a person renaming a field inline presses Enter, **the system shall** keep the new name, and on Escape put the old name back and change nothing.

```rule
id: legal-template-field.rename.r.enter-keeps-escape-puts-back
ears: event
uses: [legal-template-field.f.name]
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.rename.x.roger-changes-his-mind]
sources:
  - pm:request-2026-11-26-templates.md "**Rename** — inline; Enter keeps, Escape puts the old name back. Renames every placeholder."
```

#### legal-template-field.rename.r.an-editors-rename-goes-into-the-draft · An Editor renames a field as the owner does
**When** an Editor renames a field, **the system shall** rename it straight in the draft, every placeholder of it at once, as the owner's rename does (legal-template-field.rename.r.renames-every-placeholder), with the same name checks (legal-template-field.rename.r.a-taken-or-empty-name), and make no suggestion of it.

```rule
id: legal-template-field.rename.r.an-editors-rename-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template-field.f.name, legal-template-field.rename.r.renames-every-placeholder, legal-template-suggestion.r.only-wording-is-suggested]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.rename.x.matt-renames-customer-to-client]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

Under the request's section 9.9 an Editor's rename waited as a suggestion, shown as Matt Rivera
suggests: rename [Customer] to [Client]. Hitansh Chandra ended that on 27 Nov
(dec.2026-11-27.editors-edit-the-draft-directly), and the line is no longer shown.

#### legal-template-field.rename.r.in-word-mode-no-rename-in-clavia · (removed) In Word mode a field is renamed in Word or by asking Clavia
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; a field is renamed in Clavia (legal-template-field.rename.r.who-may). As it was: **While** Word is the company's edit mode (legal-template.c.wording-is-edited-in-word), **the system shall** offer no pencil and no ⋯ → Rename on a field's row and show the name in a placeholder's box read only, for everyone, the owner and Legal Admins too, and refuse on the server a rename sent from the page; a field is renamed by changing its placeholders in Word, which come into the draft when the change syncs (legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word), or by asking Clavia in the chat, whose rename syncs into an open Word file live (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).

```rule
id: legal-template-field.rename.r.in-word-mode-no-rename-in-clavia
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template-field.f.name, legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word]
cases: [locked, server-check]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template-field.rename.x.roger-asks-clavia-to-rename-in-word-mode]
sources:
  - pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only"
  - pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat."
  - pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine"
```

It was the rename's part of legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, removed with it.

#### legal-template-field.rename.r.a-taken-or-empty-name · A name another field has, or no name
**If** a field is renamed to a name another field of the template already has, compared as legal-template-field.r.how-field-names-are-compared says, or to an empty name, **then the system shall** refuse the rename and put the old name back, so two fields never share a name.

```rule
id: legal-template-field.rename.r.a-taken-or-empty-name
ears: unwanted
uses: [legal-template-field.f.name, legal-template-field.r.one-field-per-name, legal-template-field.r.how-field-names-are-compared]
cases: [bad-input, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.rename.x.customer-to-counterparty, legal-template-field.rename.x.roger-renames-customer]
sources:
  - pm:request-2026-11-26-templates.md "Two placeholders never share a name in one template"
  - pm:answers.md "the rename is refused and the old name comes back, so two fields never share a name"
```

#### legal-template-field.rename.r.read-only-names-stay · A read-only template's field names stay
**If** the template is Archived, or an older version is on show, **then the system shall** offer no Rename and refuse one that arrives anyway.

```rule
id: legal-template-field.rename.r.read-only-names-stay
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.rename.x.old-msa-fields-are-read-only, legal-template-field.rename.x.roger-renames-customer]
sources:
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
```

## 3. Examples

```example
id: legal-template-field.rename.x.lena-has-no-pencil
rules: [legal-template-field.rename.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on "DPA (EU)"
when: Lena hovers a row in Fields and clicks a placeholder
then:
  - no pencil or ⋯ shows, and the placeholder's box shows its name with no way to change it
  - a rename Lena sends straight to the server is refused
proof: none
```

```example
id: legal-template-field.rename.x.roger-renames-customer
rules: [legal-template-field.rename.r.who-may, legal-template-field.rename.r.renames-every-placeholder, legal-template-field.rename.r.a-taken-or-empty-name, legal-template-field.rename.r.read-only-names-stay]
case: happy path
states: [legal-template.s.draft]
given:
  - "Vendor MSA" has [Customer] in 4 places, its stored example "Northwind Ltd" (shown as the hint "e.g. Northwind Ltd": the "e.g." is drawn, not stored)
when: Roger Bennett presses the pencil on Customer, types "Client" and presses Enter
then:
  - all 4 places read [Client] at once; Activity's top line reads "You renamed a field" Customer to Client
  - read back: Roger reloads the page; Fields lists Client "Used in 4 places", and the template's stored field list holds Client with the example "Northwind Ltd" it had as Customer
proof: none
```

```example
id: legal-template-field.rename.x.roger-changes-his-mind
rules: [legal-template-field.rename.r.enter-keeps-escape-puts-back]
case: keyboard
states: [legal-template.s.draft]
given:
  - Roger is renaming Fee inline and has typed "Fees"
when: he presses Escape
then:
  - the row reads Fee again and nothing changes
  - read back: Roger reloads Fields; it lists Fee, and Activity has no rename line
proof: none
```

```example
id: legal-template-field.rename.x.matt-renames-customer-to-client
rules: [legal-template-field.rename.r.an-editors-rename-goes-into-the-draft]
case: happy path
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of "Vendor MSA", which has [Customer] in 4 places
when: Matt presses the pencil on Customer, types "Client" and presses Enter
then:
  - all 4 places read [Client] at once, with no suggestion mark; Matt's Activity's top line reads "You renamed a field" Customer to Client
  - read back: Roger reopens Fields; Client is listed, "Used in 4 places", there is no Customer, and no suggestion waits
proof: none
```

```example
id: legal-template-field.rename.x.roger-asks-clavia-to-rename-in-word-mode
rules: [legal-template-field.rename.r.in-word-mode-no-rename-in-clavia]
case: locked
states: [legal-template.s.draft]
given:
  - the company edits templates in Word; "Vendor MSA" has [Customer] in 4 places; Matt Rivera has it open in Word; Roger Bennett is a Legal Admin
when: Roger hovers Customer in Fields and clicks [Customer] in clause 2, then asks Clavia in the chat "rename Customer to Client"
then:
  - no pencil or ⋯ shows, the placeholder's box shows Customer with no way to change it, and a rename Roger sends straight to the server is refused
  - Clavia renames the field in the draft, and Matt's open Word file reads [Client] in all 4 places at once
  - read back: Roger reloads the page; Fields lists Client, "Used in 4 places"
proof: none
```

```example
id: legal-template-field.rename.x.customer-to-counterparty
rules: [legal-template-field.rename.r.a-taken-or-empty-name]
case: bad-input
states: []
given:
  - "Vendor MSA" has the fields Customer and Counterparty
when: Roger renames Customer to "counterparty", then clears the name of Fee and presses Enter
then:
  - both renames are refused, and the rows read Customer and Fee as before
proof: none
```

```example
id: legal-template-field.rename.x.old-msa-fields-are-read-only
rules: [legal-template-field.rename.r.read-only-names-stay]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived
when: Roger hovers a row in its Fields
then:
  - no pencil or ⋯ shows, and a rename sent straight to the server is refused
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-field.rename~legal-template-suggestion.l.field | legal-template-suggestion.l.field | keep | a waiting wording suggestion whose words hold a placeholder of the field names the field by its key, so it stays on the renamed field and still applies | legal-template-field.rename.r.renames-every-placeholder | decided | see legal-template-field.rename.r.renames-every-placeholder |

## 5. People part way through
None: a rename reaches no wait state, and nobody has a template open in Word (dec.2026-12-03.templates-have-no-open-in-word).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-field.rename.k.same-time | same-time | legal-template.update.r.two-people-in-one-paragraph |
| legal-template-field.rename.k.copy | copy | n/a: a rename copies nothing |
| legal-template-field.rename.k.outside | outside | n/a: a rename saves inside the app and is sent nowhere |
| legal-template-field.rename.k.who-may | who-may | legal-template-field.rename.r.who-may |
| legal-template-field.rename.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template-field.rename.k.time | time | n/a: the rename takes effect on Enter |
| legal-template-field.rename.k.changed-while-open | changed-while-open | legal-template.update.r.two-people-in-one-paragraph |
| legal-template-field.rename.k.empty-input | empty-input | legal-template-field.rename.r.a-taken-or-empty-name |
| legal-template-field.rename.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template-field.rename.k.locked | locked | legal-template-field.rename.r.read-only-names-stay |
| legal-template-field.rename.k.part-done | part-done | n/a: a field is an item of its template's field list (legal-template.f.field-list), so the field, its placeholders and Last updated are in the one template row and change in one save |
| legal-template-field.rename.k.call-fails | call-fails | n/a: the field and its placeholders change in one save of the one row, so a failed save leaves no field renamed |

## 7. Screen text that must match
None: a rename shows no message of its own. The request's line "Matt Rivera suggests: rename [Customer]
to [Client]" is no longer shown, since an Editor's rename goes into the draft
(legal-template-field.rename.r.an-editors-rename-goes-into-the-draft).

## 8. Open questions

```question
id: q.legal-template-field-rename-to-a-taken-name
blocks: [legal-template-field.rename.r.a-taken-or-empty-name]
ask: A field is renamed to a name another field of the template already has, or to nothing. What happens?
options: [the rename is refused and the old name comes back, so two fields never share a name (recommended) | the two fields are merged into one, every placeholder of both kept | an empty name deletes the field]
recommended: the rename is refused and the old name comes back, so two fields never share a name
default_if_no_answer: the rename is refused and the old name comes back, so two fields never share a name
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the rename is refused and the old name comes back, so two fields never share a name"
```

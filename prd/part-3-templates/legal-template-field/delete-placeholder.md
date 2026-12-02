---
id: legal-template-field.delete-placeholder
kind: action
thing: legal-template-field
verb: domain
title: Delete one placeholder, and its field when it was the last
feature: feat.template-page.scope.placeholders
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.placeholder-delete]
started_by: []
touches: [legal-template-suggestion.l.field]
writes_fields: [legal-template.f.blocks, legal-template.f.field-list, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.field-deleted]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template-field.delete-placeholder.r.an-editors-is-a-suggestion -> legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft, legal-template-field.delete-placeholder.x.matt-suggests-removing-a-place -> legal-template-field.delete-placeholder.x.matt-removes-a-place]
---

# Delete one placeholder, and its field when it was the last

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-field-delete-placeholder.md](../../answers/legal-template-field-delete-placeholder.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clicking a placeholder in the wording opens a small box with its name (renaming it renames the field
everywhere, legal-template-field.rename) and **Delete Placeholder**. Delete Placeholder removes that one
place from the wording; when it was the field's last place, the field goes too. The message says
"Placeholder deleted", or "Placeholder and its field deleted" when the field went, with Undo for 10
seconds (legal-template.r.undo-messages-stay-ten-seconds). An Editor deletes a placeholder as the owner
does (dec.2026-11-27.editors-edit-the-draft-directly).
To keep a field's words and drop the field everywhere, Delete in the Fields tab turns every placeholder
back into words (legal-template-field.delete). Nothing of it is built (`ours: no-code-yet`).


Placeholders are taken out in Clavia alone (dec.2026-12-03.templates-have-no-open-in-word); the Word-mode rule
(legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia) is removed.
## 2. Rules

#### legal-template-field.delete-placeholder.r.who-may · Who deletes a placeholder
**The system shall** offer Delete Placeholder in a placeholder's box to the owner, Legal Admins and Editors, each deleting straight in the draft, and offer it to no one else.

```rule
id: legal-template-field.delete-placeholder.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.delete-placeholder.x.lena-sees-only-the-name, legal-template-field.delete-placeholder.x.roger-deletes-one-of-three]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Change the wording, fields and details directly · The owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
```

The server refuses a delete from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template-field.delete-placeholder.r.removes-that-one-place · Delete Placeholder removes that one place
**When** the owner, a Legal Admin or an Editor presses Delete Placeholder, **the system shall** remove that one placeholder from the wording, keep the field and its other places, show "Placeholder deleted" with Undo for 10 seconds, and move Last updated.

```rule
id: legal-template-field.delete-placeholder.r.removes-that-one-place
ears: event
uses: [legal-template.f.blocks, legal-template.f.last-updated, legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back]
cases: [confirm-first]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.delete-placeholder.x.roger-deletes-one-of-three]
sources:
  - pm:request-2026-11-26-templates.md "**Delete Placeholder** (removes that one place; when it was the last place, the field goes too). Message: "
  - pm:request-2026-11-26-templates.md "14. Messages: Placeholder deleted · "
```

#### legal-template-field.delete-placeholder.r.the-last-place-takes-the-field · Deleting the last place deletes the field too
**When** the placeholder deleted was the field's last place in the wording, **the system shall** delete the field too, show "Placeholder and its field deleted" with Undo for 10 seconds, and write the Activity line "deleted a field".

```rule
id: legal-template-field.delete-placeholder.r.the-last-place-takes-the-field
ears: event
uses: [legal-template.f.field-list, legal-template-field.r.how-many-places-a-field-is-used]
cases: [link]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.delete-placeholder.x.roger-deletes-the-last-cure-period]
sources:
  - pm:request-2026-11-26-templates.md "**Delete Placeholder** (removes that one place; when it was the last place, the field goes too). Message: "
  - pm:request-2026-11-26-templates.md "Placeholder and its field deleted"
  - pm:request-2026-11-26-templates.md "added, renamed or deleted a field"
```

A field Clavia made that is used nowhere yet ("Not in the document yet") has no placeholder to click, so
it goes only by Delete in the Fields tab.

#### legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft · An Editor's Delete Placeholder goes into the draft
**When** an Editor presses Delete Placeholder, **the system shall** remove the place, and the field with its last place, in the draft as the owner's press does, with the same message and Undo, and make no suggestion of it.

```rule
id: legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template-suggestion.r.only-wording-is-suggested]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.delete-placeholder.x.matt-removes-a-place]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

The request made an Editor's Delete Placeholder a suggestion (pm:request-2026-11-26-templates.md "Suggestions to fields and details are suggestions too"); that ended on 27 Nov.

#### legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia · (removed) In Word mode a placeholder is taken out in Word or by asking Clavia
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; a placeholder is taken out in Clavia (legal-template-field.delete-placeholder.r.who-may). As it was: **While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** show a clicked placeholder's name read only with no Delete Placeholder, for everyone, the owner and Legal Admins too, and refuse on the server a delete sent from the page; a place is taken out in Word, coming into the draft when the change syncs, or by asking Clavia in the chat, which syncs into an open Word file live (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).

```rule
id: legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.f.blocks, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word]
cases: [locked, server-check]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template-field.delete-placeholder.x.word-mode-shows-the-name-only]
sources:
  - pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine"
  - pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only"
```

#### legal-template-field.delete-placeholder.r.read-only-placeholders-stay · A read-only template's placeholders stay
**If** the template is Archived, or an older version is on show, **then the system shall** show a clicked placeholder's name with no Delete Placeholder and no rename, and refuse a delete that arrives anyway.

```rule
id: legal-template-field.delete-placeholder.r.read-only-placeholders-stay
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.delete-placeholder.x.old-msa-placeholders-stay, legal-template-field.delete-placeholder.x.roger-deletes-one-of-three]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:request-2026-11-26-templates.md "Picking an older version shows it **read only**, with a band:"
```

## 3. Examples

```example
id: legal-template-field.delete-placeholder.x.lena-sees-only-the-name
rules: [legal-template-field.delete-placeholder.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on "Vendor MSA"
when: Lena clicks [Customer] in clause 2
then:
  - the box shows Customer, with no Delete Placeholder and no way to rename
  - a delete Lena sends straight to the server is refused
proof: none
```

```example
id: legal-template-field.delete-placeholder.x.roger-deletes-one-of-three
rules: [legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete-placeholder.r.removes-that-one-place, legal-template-field.delete-placeholder.r.read-only-placeholders-stay]
case: happy path
states: [legal-template.s.draft]
given:
  - "Vendor MSA" has [Customer] in 3 places
when: Roger Bennett clicks [Customer] in clause 9 and presses Delete Placeholder
then:
  - that place is gone from clause 9 and the message says "Placeholder deleted" with Undo
  - read back: Roger reloads the page; Fields lists Customer "Used in 2 places", and clause 9 has no placeholder
proof: none
```

```example
id: legal-template-field.delete-placeholder.x.roger-deletes-the-last-cure-period
rules: [legal-template-field.delete-placeholder.r.the-last-place-takes-the-field]
case: link
states: [legal-template.s.draft]
given:
  - "Vendor MSA" has the field Cure period used once, in clause 12
when: Roger clicks {Cure period} in clause 12 and presses Delete Placeholder
then:
  - the message says "Placeholder and its field deleted" with Undo; Activity's top line reads "You deleted a field" Cure period
  - read back: Roger reloads Fields; there is no Cure period
proof: none
```

```example
id: legal-template-field.delete-placeholder.x.matt-removes-a-place
rules: [legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft]
case: happy path
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of "Vendor MSA", which has [Customer] in 3 places
when: Matt clicks [Customer] in clause 9 and presses Delete Placeholder
then:
  - the place is gone from clause 9 at once, "Placeholder deleted" shows with Undo, and no suggestion waits
  - read back: Roger reopens the page; Customer reads "Used in 2 places"
proof: none
```

```example
id: legal-template-field.delete-placeholder.x.word-mode-shows-the-name-only
rules: [legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia]
case: locked
states: [legal-template.s.draft]
given:
  - the company edits templates in Word; Roger Bennett owns "Vendor MSA", which has [Customer] in 3 places
when: Roger clicks [Customer] in clause 9 in Clavia, then sends a Delete Placeholder for it straight to the server
then:
  - the box shows "Customer" read only, with no Delete Placeholder, and the call is refused
  - read back: Roger reloads the page; Customer still reads "Used in 3 places"
proof: none
```

```example
id: legal-template-field.delete-placeholder.x.old-msa-placeholders-stay
rules: [legal-template-field.delete-placeholder.r.read-only-placeholders-stay]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived
when: Roger clicks a placeholder in it
then:
  - its name shows with no Delete Placeholder, and a delete sent straight to the server is refused
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-field.delete-placeholder~legal-template-suggestion.l.field | legal-template-suggestion.l.field | keep | when the last place takes the field with it, a waiting suggestion whose tracked words hold that field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | decided | see legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |

## 5. People part way through
None: deleting a placeholder reaches no wait state, and nobody has a template open in Word (dec.2026-12-03.templates-have-no-open-in-word).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-field.delete-placeholder.k.same-time | same-time | legal-template.update.r.two-people-in-one-paragraph |
| legal-template-field.delete-placeholder.k.copy | copy | n/a: it copies nothing |
| legal-template-field.delete-placeholder.k.outside | outside | n/a: it saves inside the app and is sent nowhere |
| legal-template-field.delete-placeholder.k.who-may | who-may | legal-template-field.delete-placeholder.r.who-may |
| legal-template-field.delete-placeholder.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template-field.delete-placeholder.k.time | time | legal-template.r.undo-messages-stay-ten-seconds |
| legal-template-field.delete-placeholder.k.part-done | part-done | n/a: the place and, when it was the last, the field are in the one template row and change in one save |
| legal-template-field.delete-placeholder.k.call-fails | call-fails | n/a: one save of the one row; a failed save changes neither the place nor the field |
| legal-template-field.delete-placeholder.k.changed-while-open | changed-while-open | legal-template.update.r.two-people-in-one-paragraph |
| legal-template-field.delete-placeholder.k.empty-input | empty-input | n/a: Delete Placeholder takes no input; it acts on the one placeholder whose box is open |
| legal-template-field.delete-placeholder.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template-field.delete-placeholder.k.confirm-first | confirm-first | legal-template-field.delete-placeholder.r.removes-that-one-place |
| legal-template-field.delete-placeholder.k.locked | locked | legal-template-field.delete-placeholder.r.read-only-placeholders-stay |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-field.delete-placeholder.t.placeholder-deleted | screen.template-page.placeholder-delete | Placeholder deleted · Undo | that one place is gone; the field keeps its other places; Undo (screen.template-toast.undo) for 10 seconds puts it back | legal-template-field.delete-placeholder.r.removes-that-one-place | n/a: no code yet |
| legal-template-field.delete-placeholder.t.placeholder-and-its-field-deleted | screen.template-page.placeholder-delete | Placeholder and its field deleted · Undo | that was the field's last place, so the field is gone from Fields too; Undo puts back both | legal-template-field.delete-placeholder.r.the-last-place-takes-the-field | n/a: no code yet |

## 8. Open questions
None of its own. Two open points it meets have their homes on the thing pages: a suggestion left on a
field that went with its last place (q.legal-template-suggestion-whose-text-or-field-is-gone), and Undo,
whose second call puts back what the change took (legal-template.r.what-undo-takes-back).

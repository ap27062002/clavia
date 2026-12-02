---
id: legal-template-field.delete
kind: action
thing: legal-template-field
verb: delete
title: Delete a field, turning its placeholders back into words
feature: feat.template-page.scope.fields
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.field-menu-delete]
started_by: [legal-template.start-editing-with-chat]
touches: [legal-template-suggestion.l.field]
writes_fields: [legal-template.f.field-list, legal-template.f.blocks, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.field-deleted]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template-field.delete.r.an-editors-delete-is-a-suggestion -> legal-template-field.delete.r.an-editors-delete-goes-into-the-draft, legal-template-field.delete.x.matt-suggests-deleting-region -> legal-template-field.delete.x.matt-deletes-region]
---

# Delete a field, turning its placeholders back into words

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-field-delete.md](../../answers/legal-template-field-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Fields tab, ⋯ → Delete on a field's row removes the field; each of its placeholders turns back
into the field's name as plain words. There is no dialog: the message "Field deleted" offers Undo for 10
seconds (legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back). The
owner, Legal Admins and Editors delete straight in the draft, an Editor as the owner does
(dec.2026-11-27.editors-edit-the-draft-directly). Deleting one place only is Delete Placeholder
(legal-template-field.delete-placeholder); Clavia's "remove a field" in the template's conversation asks
first what should stand instead (legal-template.start-editing-with-chat). A published version keeps its own copy
of the field (legal-template-version.f.fields). Nothing of it is built (`ours: no-code-yet`).


Since dec.2026-12-03.templates-have-no-open-in-word a field is deleted only in Clavia; the Word-mode rule
(legal-template-field.delete.r.in-word-mode-no-delete-in-clavia) is removed.
## 2. Rules

#### legal-template-field.delete.r.who-may · Who deletes a field
**The system shall** show ⋯ → Delete on each row of Fields to whoever may change the draft, the owner, a Legal Admin or an Editor, whose delete lands in the draft at once, and hide it from all others.

```rule
id: legal-template-field.delete.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.delete.x.lena-has-no-delete, legal-template-field.delete.x.roger-deletes-region]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Change the wording, fields and details directly · The owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
```

The server refuses a delete from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template-field.delete.r.placeholders-turn-back-into-words · Delete removes the field and turns its placeholders back into words
**When** the owner, a Legal Admin or an Editor deletes a field, **the system shall** remove it from the Fields list, turn each of its placeholders into the field's name as plain words, with no dialog, show "Field deleted" with Undo for 10 seconds, write the Activity line "deleted a field", and move Last updated.

```rule
id: legal-template-field.delete.r.placeholders-turn-back-into-words
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks, legal-template.f.last-updated, legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back]
cases: [confirm-first, time]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.delete.x.roger-deletes-region, legal-template-field.delete.x.roger-undoes-the-delete]
sources:
  - pm:request-2026-11-26-templates.md "**Delete** — removes the field; each of its placeholders turns back into the field's name as plain words. Message "
  - pm:request-2026-11-26-templates.md "14. Messages: Field deleted · "
  - pm:request-2026-11-26-templates.md "added, renamed or deleted a field"
```

#### legal-template-field.delete.r.an-editors-delete-goes-into-the-draft · An Editor deletes a field as the owner does
**When** an Editor deletes a field, **the system shall** delete it in the draft as legal-template-field.delete.r.placeholders-turn-back-into-words says, with "Field deleted" and Undo, and make no suggestion of it.

```rule
id: legal-template-field.delete.r.an-editors-delete-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.field-list, legal-template-suggestion.r.only-wording-is-suggested]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.delete.x.matt-deletes-region]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

The request made an Editor's delete a suggestion (pm:request-2026-11-26-templates.md "For Editors, renames and deletes are suggestions (9.9)."); that ended on 27 Nov.

#### legal-template-field.delete.r.in-word-mode-no-delete-in-clavia · (removed) In Word mode a field is deleted in Word or by asking Clavia
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; a field is deleted in Clavia (legal-template-field.delete.r.who-may). As it was: **While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** offer no ⋯ → Delete on a field's row, for everyone, the owner and Legal Admins too, and refuse on the server a delete sent from the page; a field goes when its last placeholder is taken out in Word and the change syncs, or when Clavia removes it on an ask in the chat, which syncs into an open Word file live (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).

```rule
id: legal-template-field.delete.r.in-word-mode-no-delete-in-clavia
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.f.field-list, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word]
cases: [locked, server-check]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template-field.delete.x.word-mode-has-no-delete]
sources:
  - pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only"
  - pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat."
```

#### legal-template-field.delete.r.read-only-fields-stay · A read-only template's fields stay
**If** a template is read only, Archived or showing an older version, **then the system shall** hide ⋯ → Delete on every field row and refuse a field delete sent anyway.

```rule
id: legal-template-field.delete.r.read-only-fields-stay
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.delete.x.old-msa-fields-stay, legal-template-field.delete.x.roger-deletes-region]
sources:
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
```

## 3. Examples

```example
id: legal-template-field.delete.x.lena-has-no-delete
rules: [legal-template-field.delete.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on "DPA (EU)"
when: Lena hovers the Region row in Fields
then:
  - no ⋯ shows, and a delete Lena sends straight to the server is refused
proof: none
```

```example
id: legal-template-field.delete.x.roger-deletes-region
rules: [legal-template-field.delete.r.who-may, legal-template-field.delete.r.placeholders-turn-back-into-words, legal-template-field.delete.r.read-only-fields-stay]
case: confirm-first
states: [legal-template.s.draft]
given:
  - "DPA (EU)" has the field Region in 2 places
when: Roger Bennett picks ⋯ → Delete on Region and lets "Field deleted" go
then:
  - no dialog shows; both places read "Region" as plain words
  - Activity's top line reads "You deleted a field" Region
  - read back: Roger reloads the page; Fields has no Region, and clause 4 reads "Region" with no placeholder
proof: none
```

```example
id: legal-template-field.delete.x.roger-undoes-the-delete
rules: [legal-template-field.delete.r.placeholders-turn-back-into-words]
case: time
states: [legal-template.s.draft]
given:
  - "DPA (EU)" has the field Region in 2 places
when: Roger deletes Region and presses Undo 5 seconds into "Field deleted"
then:
  - Region is back in Fields, used in 2 places
  - read back: Roger reloads the page; [Region] is a placeholder in both places
proof: none
```

```example
id: legal-template-field.delete.x.matt-deletes-region
rules: [legal-template-field.delete.r.an-editors-delete-goes-into-the-draft]
case: happy path
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of "DPA (EU)", which has the field Region in 2 places
when: Matt picks ⋯ → Delete on Region and lets "Field deleted" go
then:
  - Region is gone from Fields, both places read "Region" as plain words, and no suggestion waits
  - read back: Roger reopens Fields; there is no Region, and Activity reads "Matt Rivera deleted a field"
proof: none
```

```example
id: legal-template-field.delete.x.word-mode-has-no-delete
rules: [legal-template-field.delete.r.in-word-mode-no-delete-in-clavia]
case: locked
states: [legal-template.s.draft]
given:
  - the company edits templates in Word; Roger Bennett owns "DPA (EU)", which has the field Region
when: Roger hovers the Region row in Fields, sends a delete for it straight to the server, then asks Clavia in the chat "remove the Region field"
then:
  - no ⋯ shows and the call is refused
  - Clavia asks what should stand instead, then removes the field in the draft and saves the next version
  - read back: Roger reloads the page; Fields has no Region
proof: none
```

```example
id: legal-template-field.delete.x.old-msa-fields-stay
rules: [legal-template-field.delete.r.read-only-fields-stay]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived
when: Roger hovers a row in its Fields
then:
  - no ⋯ shows, and a delete sent straight to the server is refused
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-field.delete~legal-template-suggestion.l.field | legal-template-suggestion.l.field | keep | a waiting suggestion whose tracked words hold a placeholder of the deleted field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | decided | see legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |

## 5. People part way through
None: a delete reaches no wait state, and nobody has a template open in Word (dec.2026-12-03.templates-have-no-open-in-word).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-field.delete.k.same-time | same-time | legal-template.update.r.two-people-in-one-paragraph |
| legal-template-field.delete.k.copy | copy | n/a: a delete copies nothing |
| legal-template-field.delete.k.outside | outside | n/a: a delete saves inside the app and is sent nowhere |
| legal-template-field.delete.k.who-may | who-may | legal-template-field.delete.r.who-may |
| legal-template-field.delete.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template-field.delete.k.time | time | legal-template-field.delete.x.roger-undoes-the-delete |
| legal-template-field.delete.k.part-done | part-done | n/a: the field and its placeholders are in the one template row and change in one save |
| legal-template-field.delete.k.call-fails | call-fails | n/a: the field and its placeholders change in one save of the one row, so a failed save changes neither |
| legal-template-field.delete.k.changed-while-open | changed-while-open | legal-template.update.r.two-people-in-one-paragraph |
| legal-template-field.delete.k.empty-input | empty-input | n/a: Delete takes no input; it acts on the one field whose row it is on |
| legal-template-field.delete.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template-field.delete.k.confirm-first | confirm-first | legal-template-field.delete.r.placeholders-turn-back-into-words |
| legal-template-field.delete.k.locked | locked | legal-template-field.delete.r.read-only-fields-stay |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-field.delete.t.field-deleted | screen.template-page.field-menu-delete | Field deleted · Undo | the field is gone and each of its placeholders reads as the field's name in plain words; Undo (screen.template-toast.undo) for 10 seconds puts it back | legal-template-field.delete.r.placeholders-turn-back-into-words | n/a: no code yet |

## 8. Open questions
None: what a waiting suggestion on a deleted field does is
q.legal-template-suggestion-whose-text-or-field-is-gone, on legal-template-suggestion; the delete is made at
once and Undo's second call puts the field back (legal-template.r.what-undo-takes-back).

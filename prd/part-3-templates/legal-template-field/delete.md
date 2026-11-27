---
id: legal-template-field.delete
kind: action
thing: legal-template-field
verb: delete
title: Delete a field, turning its placeholders back into words
feature: feat.template-page.scope.fields
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.field-menu-delete]
started_by: [legal-template.edit-with-chat]
touches: [legal-template-suggestion.l.field]
writes_fields: [legal-template.f.field-list, legal-template.f.blocks, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.field-deleted]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Delete a field, turning its placeholders back into words

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-field-delete.md](../../answers/legal-template-field-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Fields tab, ⋯ → Delete on a field's row removes the field; each of its placeholders turns back
into the field's name as plain words. There is no dialog: the message "Field deleted" offers Undo for 10
seconds (legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back). An
Editor's delete is a suggestion. Deleting one place only is Delete Placeholder
(legal-template-field.delete-placeholder); Clavia's "remove a field" in the template's conversation asks
first what should stand instead (legal-template.edit-with-chat). A published version keeps its own copy
of the field (legal-template-version.f.fields). Nothing of it is built (`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).
## 2. Rules

#### legal-template-field.delete.r.who-may · Who deletes a field
**The system shall** offer ⋯ → Delete on a field's row to the owner, Legal Admins and Editors, take an Editor's delete as a suggestion, and offer it to no one else.

```rule
id: legal-template-field.delete.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.may-suggest, legal-template.c.is-read-only-for-the-person]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.delete.x.lena-has-no-delete, legal-template-field.delete.x.roger-deletes-region]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Change the wording, fields and details directly · The owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "For Editors, renames and deletes are suggestions (9.9)."
```

The server refuses a delete from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template-field.delete.r.placeholders-turn-back-into-words · Delete removes the field and turns its placeholders back into words
**When** the owner or a Legal Admin deletes a field, **the system shall** remove it from the Fields list, turn each of its placeholders into the field's name as plain words, with no dialog, show "Field deleted" with Undo for 10 seconds, write the Activity line "deleted a field", and move Last updated.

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

#### legal-template-field.delete.r.an-editors-delete-is-a-suggestion · An Editor's delete is a suggestion
**When** an Editor deletes a field, **the system shall** make it a suggested change of theirs, keep the field and its placeholders until the owner or a Legal Admin accepts it, and show no "Field deleted" message.

```rule
id: legal-template-field.delete.r.an-editors-delete-is-a-suggestion
ears: event
uses: [legal-template.c.may-suggest, legal-template-suggestion.create, legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too, legal-template-suggestion.create.r.every-editor-change-is-a-suggestion]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.delete.x.matt-suggests-deleting-region]
sources:
  - pm:request-2026-11-26-templates.md "For Editors, renames and deletes are suggestions (9.9)."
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
id: legal-template-field.delete.x.matt-suggests-deleting-region
rules: [legal-template-field.delete.r.an-editors-delete-is-a-suggestion]
case: happy path
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of "DPA (EU)", which has the field Region
when: Matt picks ⋯ → Delete on Region
then:
  - Region stays in Fields and in the wording; Matt's suggestion to delete it waits for Roger
  - read back: Roger reopens Fields; Region is there with Matt's suggestion beside it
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
| legal-template-field.delete~legal-template-suggestion.l.field | legal-template-suggestion.l.field | keep | a waiting suggestion on the deleted field, such as a rename of it, keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | decided | see legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |

## 5. People part way through
None: a delete reaches no wait state; a person in Word sees the plain words in the file the next time it
is opened (legal-template.open-in-editor).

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

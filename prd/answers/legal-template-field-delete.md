---
id: book.answer-legal-template-field-delete
kind: generated
title: What happens when someone does this: Delete a field, turning its placeholders back into words
status: generated
---

# What happens when: Delete a field, turning its placeholders back into words

Action `legal-template-field.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-field/delete.md](../part-3-templates/legal-template-field/delete.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Delete" on One template's page (ours: a field row's ⋯, second); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)); the deleted a field (also when Delete Placeholder took the last place) kind on Template activity events; the action Change a template by asking Clavia in its conversation.
- **Where the code starts it:** `screen.template-page.field-menu-delete`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.field → keep; legal-template-suggestion.l.field → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In the Fields tab, ⋯ → Delete on a field's row removes the field; each of its placeholders turns back
into the field's name as plain words. There is no dialog: the message "Field deleted" offers Undo for 10
seconds (legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back). An
Editor's delete is a suggestion. Deleting one place only is Delete Placeholder
(legal-template-field.delete-placeholder); Clavia's "remove a field" in the template's conversation asks
first what should stand instead (legal-template.edit-with-chat). A published version keeps its own copy
of the field (legal-template-version.f.fields). Nothing of it is built (`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).

(from [part-3-templates/legal-template-field/delete.md](../part-3-templates/legal-template-field/delete.md))

## 2. Rules it follows

#### legal-template-field.delete.r.who-may · Who deletes a field
**The system shall** offer ⋯ → Delete on a field's row to the owner, Legal Admins and Editors, take an Editor's delete as a suggestion, and offer it to no one else.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): neither legal-template.c.may-change nor legal-template.c.may-suggest holds for the person: a Commenter, and everyone else who may see the template. They read the wording and change nothing
- Example legal-template-field.delete.x.lena-has-no-delete: Given Lena is a Commenter on "DPA (EU)". When Lena hovers the Region row in Fields. Then no ⋯ shows, and a delete Lena sends straight to the server is refused.
- Example legal-template-field.delete.x.roger-deletes-region: Given "DPA (EU)" has the field Region in 2 places. When Roger Bennett picks ⋯ → Delete on Region and lets "Field deleted" go. Then no dialog shows; both places read "Region" as plain words; Activity's top line reads "You deleted a field" Region; read back: Roger reloads the page; Fields has no Region, and clause 4 reads "Region" with no placeholder.

#### legal-template-field.delete.r.placeholders-turn-back-into-words · Delete removes the field and turns its placeholders back into words
**When** the owner or a Legal Admin deletes a field, **the system shall** remove it from the Fields list, turn each of its placeholders into the field's name as plain words, with no dialog, show "Field deleted" with Undo for 10 seconds, write the Activity line "deleted a field", and move Last updated.
- Status: decided.
- Example legal-template-field.delete.x.roger-deletes-region: Given "DPA (EU)" has the field Region in 2 places. When Roger Bennett picks ⋯ → Delete on Region and lets "Field deleted" go. Then no dialog shows; both places read "Region" as plain words; Activity's top line reads "You deleted a field" Region; read back: Roger reloads the page; Fields has no Region, and clause 4 reads "Region" with no placeholder.
- Example legal-template-field.delete.x.roger-undoes-the-delete: Given "DPA (EU)" has the field Region in 2 places. When Roger deletes Region and presses Undo 5 seconds into "Field deleted". Then Region is back in Fields, used in 2 places; read back: Roger reloads the page; [Region] is a placeholder in both places.

#### legal-template-field.delete.r.an-editors-delete-is-a-suggestion · An Editor's delete is a suggestion
**When** an Editor deletes a field, **the system shall** make it a suggested change of theirs, keep the field and its placeholders until the owner or a Legal Admin accepts it, and show no "Field deleted" message.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-field.delete.x.matt-suggests-deleting-region: Given Matt Rivera is an Editor of "DPA (EU)", which has the field Region. When Matt picks ⋯ → Delete on Region. Then Region stays in Fields and in the wording; Matt's suggestion to delete it waits for Roger; read back: Roger reopens Fields; Region is there with Matt's suggestion beside it.

#### legal-template-field.delete.r.read-only-fields-stay · A read-only template's fields stay
**If** a template is read only, Archived or showing an older version, **then the system shall** hide ⋯ → Delete on every field row and refuse a field delete sent anyway.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template-field.delete.x.old-msa-fields-stay: Given "Old MSA" is Archived. When Roger hovers a row in its Fields. Then no ⋯ shows, and a delete sent straight to the server is refused.
- Example legal-template-field.delete.x.roger-deletes-region: Given "DPA (EU)" has the field Region in 2 places. When Roger Bennett picks ⋯ → Delete on Region and lets "Field deleted" go. Then no dialog shows; both places read "Region" as plain words; Activity's top line reads "You deleted a field" Region; read back: Roger reloads the page; Fields has no Region, and clause 4 reads "Region" with no placeholder.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. A waiting suggestion on the deleted field, such as a rename of it, keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected.
  - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **If** the words a waiting suggestion is on are deleted from the draft, or the field it renames or deletes is deleted, **the system shall** keep it waiting and mark it "This suggestion is no longer valid."; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected.

### Things that point at this legal-template-field, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-template-suggestion.l.field** (legal-template-suggestion stores it at planned `change.fieldKey`, when legal-template-suggestion.f.kind = field): **keep**. Home: [legal-template-suggestion.l.field](../part-3-templates/legal-template-suggestion/00-about.md).
  - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- deleted a field (also when Delete Placeholder took the last place) (kind.legal-template-activity.field-deleted): the deleted a field (also when Delete Placeholder took the last place) kind on Template activity events. Home: [kind.legal-template-activity.field-deleted](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- deleted a field (also when Delete Placeholder took the last place) (kind.legal-template-activity.field-deleted). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.field-deleted](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.field-deleted: who, when, and the field's name. Copies: legal-template-field.f.name. Name readable after the target is deleted: yes: the row keeps the name it copied. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type deleted a field (also when Delete Placeholder took the last place) (kind.legal-template-activity.field-deleted); see [kind.legal-template-activity.field-deleted](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **call-fails**: n/a, the field and its placeholders change in one save of the one row, so a failed save changes neither.
- **changed-while-open**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **confirm-first**: [legal-template-field.delete.r.placeholders-turn-back-into-words](../part-3-templates/legal-template-field/delete.md) · Delete removes the field and turns its placeholders back into words (decided).
- **copy**: n/a, a delete copies nothing.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Delete takes no input; it acts on the one field whose row it is on.
- **locked**: [legal-template-field.delete.r.read-only-fields-stay](../part-3-templates/legal-template-field/delete.md) · A read-only template's fields stay (decided).
- **outside**: n/a, a delete saves inside the app and is sent nowhere.
- **part-done**: n/a, the field and its placeholders are in the one template row and change in one save.
- **same-time**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: [legal-template-field.delete.x.roger-undoes-the-delete](../part-3-templates/legal-template-field/delete.md). Given "DPA (EU)" has the field Region in 2 places. When Roger deletes Region and presses Undo 5 seconds into "Field deleted". Then Region is back in Fields, used in 2 places; read back: Roger reloads the page; [Region] is a placeholder in both places.
- **who-may**: [legal-template-field.delete.r.who-may](../part-3-templates/legal-template-field/delete.md) · Who deletes a field (decided).

## 8. Where the screen says something else

- screen.template-page.field-menu-delete shows: Field deleted · Undo. What really happens: the field is gone and each of its placeholders reads as the field's name in plain words; Undo (screen.template-toast.undo) for 10 seconds puts it back (rule [legal-template-field.delete.r.placeholders-turn-back-into-words](../part-3-templates/legal-template-field/delete.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template-field page](../part-3-templates/legal-template-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

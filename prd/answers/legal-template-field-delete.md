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
- **Started from:** "Delete" on One template's page (ours: a field row's ⋯, second); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)); the deleted a field (also when Delete Placeholder took the last place) kind on Template activity events; the action Send a change to a template in its conversation.
- **Where the code starts it:** `screen.template-page.field-menu-delete`.
- **Its own rules:** 5 (4 decided, 1 removed).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.field → keep; legal-template-suggestion.l.field → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-3-templates/legal-template-field/delete.md](../part-3-templates/legal-template-field/delete.md))

## 2. Rules it follows

#### legal-template-field.delete.r.who-may · Who deletes a field
**The system shall** show ⋯ → Delete on each row of Fields to whoever may change the draft, the owner, a Legal Admin or an Editor, whose delete lands in the draft at once, and hide it from all others.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Example legal-template-field.delete.x.lena-has-no-delete: Given Lena is a Commenter on "DPA (EU)". When Lena hovers the Region row in Fields. Then no ⋯ shows, and a delete Lena sends straight to the server is refused.
- Example legal-template-field.delete.x.roger-deletes-region: Given "DPA (EU)" has the field Region in 2 places. When Roger Bennett picks ⋯ → Delete on Region and lets "Field deleted" go. Then no dialog shows; both places read "Region" as plain words; Activity's top line reads "You deleted a field" Region; read back: Roger reloads the page; Fields has no Region, and clause 4 reads "Region" with no placeholder.

#### legal-template-field.delete.r.placeholders-turn-back-into-words · Delete removes the field and turns its placeholders back into words
**When** the owner, a Legal Admin or an Editor deletes a field, **the system shall** remove it from the Fields list, turn each of its placeholders into the field's name as plain words, with no dialog, show "Field deleted" with Undo for 10 seconds, write the Activity line "deleted a field", and move Last updated.
- Status: decided.
- Example legal-template-field.delete.x.roger-deletes-region: Given "DPA (EU)" has the field Region in 2 places. When Roger Bennett picks ⋯ → Delete on Region and lets "Field deleted" go. Then no dialog shows; both places read "Region" as plain words; Activity's top line reads "You deleted a field" Region; read back: Roger reloads the page; Fields has no Region, and clause 4 reads "Region" with no placeholder.
- Example legal-template-field.delete.x.roger-undoes-the-delete: Given "DPA (EU)" has the field Region in 2 places. When Roger deletes Region and presses Undo 5 seconds into "Field deleted". Then Region is back in Fields, used in 2 places; read back: Roger reloads the page; [Region] is a placeholder in both places.

#### legal-template-field.delete.r.an-editors-delete-goes-into-the-draft · An Editor deletes a field as the owner does
**When** an Editor deletes a field, **the system shall** delete it in the draft as legal-template-field.delete.r.placeholders-turn-back-into-words says, with "Field deleted" and Undo, and make no suggestion of it.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template-field.delete.x.matt-deletes-region: Given Matt Rivera is an Editor of "DPA (EU)", which has the field Region in 2 places. When Matt picks ⋯ → Delete on Region and lets "Field deleted" go. Then Region is gone from Fields, both places read "Region" as plain words, and no suggestion waits; read back: Roger reopens Fields; there is no Region, and Activity reads "Matt Rivera deleted a field".

#### legal-template-field.delete.r.in-word-mode-no-delete-in-clavia · (removed) In Word mode a field is deleted in Word or by asking Clavia
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; a field is deleted in Clavia (legal-template-field.delete.r.who-may). As it was: **While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** offer no ⋯ → Delete on a field's row, for everyone, the owner and Legal Admins too, and refuse on the server a delete sent from the page; a field goes when its last placeholder is taken out in Word and the change syncs, or when Clavia removes it on an ask in the chat, which syncs into an open Word file live (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template-field.delete.x.word-mode-has-no-delete: Given the company edits templates in Word; Roger Bennett owns "DPA (EU)", which has the field Region. When Roger hovers the Region row in Fields, sends a delete for it straight to the server, then asks Clavia in the chat "remove the Region field". Then no ⋯ shows and the call is refused; Clavia asks what should stand instead, then removes the field in the draft and saves the next version; read back: Roger reloads the page; Fields has no Region.

#### legal-template-field.delete.r.read-only-fields-stay · A read-only template's fields stay
**If** a template is read only, Archived or showing an older version, **then the system shall** hide ⋯ → Delete on every field row and refuse a field delete sent anyway.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template-field.delete.x.old-msa-fields-stay: Given "Old MSA" is Archived. When Roger hovers a row in its Fields. Then no ⋯ shows, and a delete sent straight to the server is refused.
- Example legal-template-field.delete.x.roger-deletes-region: Given "DPA (EU)" has the field Region in 2 places. When Roger Bennett picks ⋯ → Delete on Region and lets "Field deleted" go. Then no dialog shows; both places read "Region" as plain words; Activity's top line reads "You deleted a field" Region; read back: Roger reloads the page; Fields has no Region, and clause 4 reads "Region" with no placeholder.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. A waiting suggestion whose tracked words hold a placeholder of the deleted field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected.
  - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **If** the words a waiting suggestion is on are deleted from the draft, or the field it renames or deletes is deleted, **the system shall** keep it waiting and mark it "This suggestion is no longer valid."; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected.

### Things that point at this legal-template-field, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-template-suggestion.l.field** (legal-template-suggestion stores it at planned `change.fieldKey`, when the tracked words hold a placeholder): **keep**. Home: [legal-template-suggestion.l.field](../part-3-templates/legal-template-suggestion/00-about.md).
  - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- deleted a field (also when Delete Placeholder took the last place) (kind.legal-template-activity.field-deleted): the deleted a field (also when Delete Placeholder took the last place) kind on Template activity events. Home: [kind.legal-template-activity.field-deleted](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- deleted a field (also when Delete Placeholder took the last place) (kind.legal-template-activity.field-deleted). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.field-deleted](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.field-deleted: who, when, and the field's name. Copies: legal-template-field.f.name. Name readable after the target is deleted: yes: the row keeps the name it copied. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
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

- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template-field page](../part-3-templates/legal-template-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

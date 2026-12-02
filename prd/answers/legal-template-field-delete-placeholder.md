---
id: book.answer-legal-template-field-delete-placeholder
kind: generated
title: What happens when someone does this: Delete one placeholder, and its field when it was the last
status: generated
---

# What happens when: Delete one placeholder, and its field when it was the last

Action `legal-template-field.delete-placeholder`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-field/delete-placeholder.md](../part-3-templates/legal-template-field/delete-placeholder.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Delete Placeholder" on One template's page (ours: the placeholder's small box); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)); the deleted a field (also when Delete Placeholder took the last place) kind on Template activity events.
- **Where the code starts it:** `screen.template-page.placeholder-delete`.
- **Its own rules:** 6 (5 decided, 1 removed).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.field → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-3-templates/legal-template-field/delete-placeholder.md](../part-3-templates/legal-template-field/delete-placeholder.md))

## 2. Rules it follows

#### legal-template-field.delete-placeholder.r.who-may · Who deletes a placeholder
**The system shall** offer Delete Placeholder in a placeholder's box to the owner, Legal Admins and Editors, each deleting straight in the draft, and offer it to no one else.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Example legal-template-field.delete-placeholder.x.lena-sees-only-the-name: Given Lena is a Commenter on "Vendor MSA". When Lena clicks [Customer] in clause 2. Then the box shows Customer, with no Delete Placeholder and no way to rename; a delete Lena sends straight to the server is refused.
- Example legal-template-field.delete-placeholder.x.roger-deletes-one-of-three: Given "Vendor MSA" has [Customer] in 3 places. When Roger Bennett clicks [Customer] in clause 9 and presses Delete Placeholder. Then that place is gone from clause 9 and the message says "Placeholder deleted" with Undo; read back: Roger reloads the page; Fields lists Customer "Used in 2 places", and clause 9 has no placeholder.

#### legal-template-field.delete-placeholder.r.removes-that-one-place · Delete Placeholder removes that one place
**When** the owner, a Legal Admin or an Editor presses Delete Placeholder, **the system shall** remove that one placeholder from the wording, keep the field and its other places, show "Placeholder deleted" with Undo for 10 seconds, and move Last updated.
- Status: decided.
- Example legal-template-field.delete-placeholder.x.roger-deletes-one-of-three: Given "Vendor MSA" has [Customer] in 3 places. When Roger Bennett clicks [Customer] in clause 9 and presses Delete Placeholder. Then that place is gone from clause 9 and the message says "Placeholder deleted" with Undo; read back: Roger reloads the page; Fields lists Customer "Used in 2 places", and clause 9 has no placeholder.

#### legal-template-field.delete-placeholder.r.the-last-place-takes-the-field · Deleting the last place deletes the field too
**When** the placeholder deleted was the field's last place in the wording, **the system shall** delete the field too, show "Placeholder and its field deleted" with Undo for 10 seconds, and write the Activity line "deleted a field".
- Status: decided.
- Example legal-template-field.delete-placeholder.x.roger-deletes-the-last-cure-period: Given "Vendor MSA" has the field Cure period used once, in clause 12. When Roger clicks {Cure period} in clause 12 and presses Delete Placeholder. Then the message says "Placeholder and its field deleted" with Undo; Activity's top line reads "You deleted a field" Cure period; read back: Roger reloads Fields; there is no Cure period.

#### legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft · An Editor's Delete Placeholder goes into the draft
**When** an Editor presses Delete Placeholder, **the system shall** remove the place, and the field with its last place, in the draft as the owner's press does, with the same message and Undo, and make no suggestion of it.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template-field.delete-placeholder.x.matt-removes-a-place: Given Matt Rivera is an Editor of "Vendor MSA", which has [Customer] in 3 places. When Matt clicks [Customer] in clause 9 and presses Delete Placeholder. Then the place is gone from clause 9 at once, "Placeholder deleted" shows with Undo, and no suggestion waits; read back: Roger reopens the page; Customer reads "Used in 2 places".

#### legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia · (removed) In Word mode a placeholder is taken out in Word or by asking Clavia
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; a placeholder is taken out in Clavia (legal-template-field.delete-placeholder.r.who-may). As it was: **While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** show a clicked placeholder's name read only with no Delete Placeholder, for everyone, the owner and Legal Admins too, and refuse on the server a delete sent from the page; a place is taken out in Word, coming into the draft when the change syncs, or by asking Clavia in the chat, which syncs into an open Word file live (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template-field.delete-placeholder.x.word-mode-shows-the-name-only: Given the company edits templates in Word; Roger Bennett owns "Vendor MSA", which has [Customer] in 3 places. When Roger clicks [Customer] in clause 9 in Clavia, then sends a Delete Placeholder for it straight to the server. Then the box shows "Customer" read only, with no Delete Placeholder, and the call is refused; read back: Roger reloads the page; Customer still reads "Used in 3 places".

#### legal-template-field.delete-placeholder.r.read-only-placeholders-stay · A read-only template's placeholders stay
**If** the template is Archived, or an older version is on show, **then the system shall** show a clicked placeholder's name with no Delete Placeholder and no rename, and refuse a delete that arrives anyway.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template-field.delete-placeholder.x.old-msa-placeholders-stay: Given "Old MSA" is Archived. When Roger clicks a placeholder in it. Then its name shows with no Delete Placeholder, and a delete sent straight to the server is refused.
- Example legal-template-field.delete-placeholder.x.roger-deletes-one-of-three: Given "Vendor MSA" has [Customer] in 3 places. When Roger Bennett clicks [Customer] in clause 9 and presses Delete Placeholder. Then that place is gone from clause 9 and the message says "Placeholder deleted" with Undo; read back: Roger reloads the page; Fields lists Customer "Used in 2 places", and clause 9 has no placeholder.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. When the last place takes the field with it, a waiting suggestion whose tracked words hold that field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected.
  - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **If** the words a waiting suggestion is on are deleted from the draft, or the field it renames or deletes is deleted, **the system shall** keep it waiting and mark it "This suggestion is no longer valid."; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected.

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

- **call-fails**: n/a, one save of the one row; a failed save changes neither the place nor the field.
- **changed-while-open**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **confirm-first**: [legal-template-field.delete-placeholder.r.removes-that-one-place](../part-3-templates/legal-template-field/delete-placeholder.md) · Delete Placeholder removes that one place (decided).
- **copy**: n/a, it copies nothing.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Delete Placeholder takes no input; it acts on the one placeholder whose box is open.
- **locked**: [legal-template-field.delete-placeholder.r.read-only-placeholders-stay](../part-3-templates/legal-template-field/delete-placeholder.md) · A read-only template's placeholders stay (decided).
- **outside**: n/a, it saves inside the app and is sent nowhere.
- **part-done**: n/a, the place and, when it was the last, the field are in the one template row and change in one save.
- **same-time**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: [legal-template.r.undo-messages-stay-ten-seconds](../part-3-templates/legal-template/00-about.md) · Messages with Undo stay 10 seconds (decided).
- **who-may**: [legal-template-field.delete-placeholder.r.who-may](../part-3-templates/legal-template-field/delete-placeholder.md) · Who deletes a placeholder (decided).

## 8. Where the screen says something else

- screen.template-page.placeholder-delete shows: Placeholder deleted · Undo. What really happens: that one place is gone; the field keeps its other places; Undo (screen.template-toast.undo) for 10 seconds puts it back (rule [legal-template-field.delete-placeholder.r.removes-that-one-place](../part-3-templates/legal-template-field/delete-placeholder.md)).
- screen.template-page.placeholder-delete shows: Placeholder and its field deleted · Undo. What really happens: that was the field's last place, so the field is gone from Fields too; Undo puts back both (rule [legal-template-field.delete-placeholder.r.the-last-place-takes-the-field](../part-3-templates/legal-template-field/delete-placeholder.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- [legal-template.r.undo-messages-stay-ten-seconds](../part-3-templates/legal-template/00-about.md) · Messages with Undo stay 10 seconds (decided).

## 10. Open questions on the way

- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template-field page](../part-3-templates/legal-template-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

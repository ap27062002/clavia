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
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.field → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Clicking a placeholder in the wording opens a small box with its name (renaming it renames the field
everywhere, legal-template-field.rename) and **Delete Placeholder**. Delete Placeholder removes that one
place from the wording; when it was the field's last place, the field goes too. The message says
"Placeholder deleted", or "Placeholder and its field deleted" when the field went, with Undo for 10
seconds (legal-template.r.undo-messages-stay-ten-seconds). An Editor's Delete Placeholder is a suggestion.
To keep a field's words and drop the field everywhere, Delete in the Fields tab turns every placeholder
back into words (legal-template-field.delete). Nothing of it is built (`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).

(from [part-3-templates/legal-template-field/delete-placeholder.md](../part-3-templates/legal-template-field/delete-placeholder.md))

## 2. Rules it follows

#### legal-template-field.delete-placeholder.r.who-may · Who deletes a placeholder
**The system shall** offer Delete Placeholder in a placeholder's box to the owner, Legal Admins and Editors, take an Editor's as a suggestion, and offer it to no one else.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): neither legal-template.c.may-change nor legal-template.c.may-suggest holds for the person: a Commenter, and everyone else who may see the template. They read the wording and change nothing
- Example legal-template-field.delete-placeholder.x.lena-sees-only-the-name: Given Lena is a Commenter on "Vendor MSA". When Lena clicks [Customer] in clause 2. Then the box shows Customer, with no Delete Placeholder and no way to rename; a delete Lena sends straight to the server is refused.
- Example legal-template-field.delete-placeholder.x.roger-deletes-one-of-three: Given "Vendor MSA" has [Customer] in 3 places. When Roger Bennett clicks [Customer] in clause 9 and presses Delete Placeholder. Then that place is gone from clause 9 and the message says "Placeholder deleted" with Undo; read back: Roger reloads the page; Fields lists Customer "Used in 2 places", and clause 9 has no placeholder.

#### legal-template-field.delete-placeholder.r.removes-that-one-place · Delete Placeholder removes that one place
**When** the owner or a Legal Admin presses Delete Placeholder, **the system shall** remove that one placeholder from the wording, keep the field and its other places, show "Placeholder deleted" with Undo for 10 seconds, and move Last updated.
- Status: decided.
- Example legal-template-field.delete-placeholder.x.roger-deletes-one-of-three: Given "Vendor MSA" has [Customer] in 3 places. When Roger Bennett clicks [Customer] in clause 9 and presses Delete Placeholder. Then that place is gone from clause 9 and the message says "Placeholder deleted" with Undo; read back: Roger reloads the page; Fields lists Customer "Used in 2 places", and clause 9 has no placeholder.

#### legal-template-field.delete-placeholder.r.the-last-place-takes-the-field · Deleting the last place deletes the field too
**When** the placeholder deleted was the field's last place in the wording, **the system shall** delete the field too, show "Placeholder and its field deleted" with Undo for 10 seconds, and write the Activity line "deleted a field".
- Status: decided.
- Example legal-template-field.delete-placeholder.x.roger-deletes-the-last-cure-period: Given "Vendor MSA" has the field Cure period used once, in clause 12. When Roger clicks {Cure period} in clause 12 and presses Delete Placeholder. Then the message says "Placeholder and its field deleted" with Undo; Activity's top line reads "You deleted a field" Cure period; read back: Roger reloads Fields; there is no Cure period.

#### legal-template-field.delete-placeholder.r.an-editors-is-a-suggestion · An Editor's Delete Placeholder is a suggestion
**When** an Editor presses Delete Placeholder, **the system shall** make the removal a suggested change of theirs and keep the placeholder, and its field, until the owner or a Legal Admin accepts it.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-field.delete-placeholder.x.matt-suggests-removing-a-place: Given Matt Rivera is an Editor of "Vendor MSA", which has [Customer] in 3 places. When Matt clicks [Customer] in clause 9 and presses Delete Placeholder. Then the place stays, marked struck through as Matt's suggestion; read back: Roger reopens the page; Customer still reads "Used in 3 places", with Matt's suggested removal in clause 9.

#### legal-template-field.delete-placeholder.r.read-only-placeholders-stay · A read-only template's placeholders stay
**If** the template is Archived, or an older version is on show, **then the system shall** show a clicked placeholder's name with no Delete Placeholder and no rename, and refuse a delete that arrives anyway.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template-field.delete-placeholder.x.old-msa-placeholders-stay: Given "Old MSA" is Archived. When Roger clicks a placeholder in it. Then its name shows with no Delete Placeholder, and a delete sent straight to the server is refused.
- Example legal-template-field.delete-placeholder.x.roger-deletes-one-of-three: Given "Vendor MSA" has [Customer] in 3 places. When Roger Bennett clicks [Customer] in clause 9 and presses Delete Placeholder. Then that place is gone from clause 9 and the message says "Placeholder deleted" with Undo; read back: Roger reloads the page; Fields lists Customer "Used in 2 places", and clause 9 has no placeholder.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. When the last place takes the field with it, a waiting suggestion on that field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected.
  - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **If** the words a waiting suggestion is on are deleted from the draft, or the field it renames or deletes is deleted, **the system shall** keep it waiting and mark it "This suggestion is no longer valid."; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected.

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

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template-field page](../part-3-templates/legal-template-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

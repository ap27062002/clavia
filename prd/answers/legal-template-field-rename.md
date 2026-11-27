---
id: book.answer-legal-template-field-rename
kind: generated
title: What happens when someone does this: Rename a field everywhere it is used
status: generated
---

# What happens when: Rename a field everywhere it is used

Action `legal-template-field.rename`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-field/rename.md](../part-3-templates/legal-template-field/rename.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Rename" on One template's page (ours: a field row's ⋯, first; inline, Enter keeps, Escape puts the old name back (legal-template-field.rename.r.enter-keeps-escape-puts-back)); "a pencil (Rename)" on One template's page (ours: a field row, on hover); "the field's name, in a box" on One template's page (ours: the placeholder's small box); the renamed a field kind on Template activity events; the action Change a template by asking Clavia in its conversation.
- **Where the code starts it:** `screen.template-page.field-rename`, `screen.template-page.field-menu-rename`, `screen.template-page.placeholder-rename`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.field → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A field is renamed in the Fields tab, from the pencil or ⋯ → Rename on its row, or from the small box
that opens when a placeholder is clicked in the wording. The rename is inline: Enter keeps the new name,
Escape puts the old one back. It renames every placeholder of the field at once; the field keeps its key
and its example (legal-template-field.f.key). An Editor's rename is a suggestion. Clavia renames a field
on an ask in the template's conversation too (legal-template.edit-with-chat). Nothing of it is built
(`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).

(from [part-3-templates/legal-template-field/rename.md](../part-3-templates/legal-template-field/rename.md))

## 2. Rules it follows

#### legal-template-field.rename.r.who-may · Who renames a field
**The system shall** offer the pencil and ⋯ → Rename on a field's row, and the name in a placeholder's box, to the owner, Legal Admins and Editors, take an Editor's rename as a suggestion, and show the name read only to everyone else.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): neither legal-template.c.may-change nor legal-template.c.may-suggest holds for the person: a Commenter, and everyone else who may see the template. They read the wording and change nothing
- Example legal-template-field.rename.x.lena-has-no-pencil: Given Lena is a Commenter on "DPA (EU)". When Lena hovers a row in Fields and clicks a placeholder. Then no pencil or ⋯ shows, and the placeholder's box shows its name with no way to change it; a rename Lena sends straight to the server is refused.
- Example legal-template-field.rename.x.roger-renames-customer: Given "Vendor MSA" has [Customer] in 4 places, its stored example "Northwind Ltd" (shown as the hint "e.g. Northwind Ltd": the "e.g." is drawn, not stored). When Roger Bennett presses the pencil on Customer, types "Client" and presses Enter. Then all 4 places read [Client] at once; Activity's top line reads "You renamed a field" Customer to Client; read back: Roger reloads the page; Fields lists Client "Used in 4 places", and the template's stored field list holds Client with the example "Northwind Ltd" it had as Customer.

#### legal-template-field.rename.r.renames-every-placeholder · A rename renames every placeholder of the field
**When** the owner or a Legal Admin renames a field, **the system shall** change its name in the Fields list and in every placeholder of it in the wording, at once, keep its key and its example, write the Activity line "renamed a field", and move Last updated.
- Status: decided.
- Example legal-template-field.rename.x.roger-renames-customer: Given "Vendor MSA" has [Customer] in 4 places, its stored example "Northwind Ltd" (shown as the hint "e.g. Northwind Ltd": the "e.g." is drawn, not stored). When Roger Bennett presses the pencil on Customer, types "Client" and presses Enter. Then all 4 places read [Client] at once; Activity's top line reads "You renamed a field" Customer to Client; read back: Roger reloads the page; Fields lists Client "Used in 4 places", and the template's stored field list holds Client with the example "Northwind Ltd" it had as Customer.

#### legal-template-field.rename.r.enter-keeps-escape-puts-back · Enter keeps the new name; Escape puts the old one back
**When** a person renaming a field inline presses Enter, **the system shall** keep the new name, and on Escape put the old name back and change nothing.
- Status: decided.
- Example legal-template-field.rename.x.roger-changes-his-mind: Given Roger is renaming Fee inline and has typed "Fees". When he presses Escape. Then the row reads Fee again and nothing changes; read back: Roger reloads Fields; it lists Fee, and Activity has no rename line.

#### legal-template-field.rename.r.an-editors-rename-is-a-suggestion · An Editor's rename is a suggestion
**When** an Editor renames a field, **the system shall** make it a suggested change of theirs, shown as "<Editor> suggests: rename [<old>] to [<new>]", and keep the field's name until the owner or a Legal Admin accepts it.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-field.rename.x.matt-suggests-client: Given Matt Rivera is an Editor of "Vendor MSA", which has [Customer]. When Matt renames Customer to Client in Fields. Then the field stays Customer; the suggestion reads "Matt Rivera suggests: rename [Customer] to [Client]"; read back: Roger reopens Fields; Customer is listed, with Matt's suggestion beside it.

#### legal-template-field.rename.r.a-taken-or-empty-name · A name another field has, or no name
**If** a field is renamed to a name another field of the template already has, compared as legal-template-field.r.how-field-names-are-compared says, or to an empty name, **then the system shall** refuse the rename and put the old name back, so two fields never share a name.
- Status: decided.
- Example legal-template-field.rename.x.customer-to-counterparty: Given "Vendor MSA" has the fields Customer and Counterparty. When Roger renames Customer to "counterparty", then clears the name of Fee and presses Enter. Then both renames are refused, and the rows read Customer and Fee as before.
- Example legal-template-field.rename.x.roger-renames-customer: Given "Vendor MSA" has [Customer] in 4 places, its stored example "Northwind Ltd" (shown as the hint "e.g. Northwind Ltd": the "e.g." is drawn, not stored). When Roger Bennett presses the pencil on Customer, types "Client" and presses Enter. Then all 4 places read [Client] at once; Activity's top line reads "You renamed a field" Customer to Client; read back: Roger reloads the page; Fields lists Client "Used in 4 places", and the template's stored field list holds Client with the example "Northwind Ltd" it had as Customer.

#### legal-template-field.rename.r.read-only-names-stay · A read-only template's field names stay
**If** the template is Archived, or an older version is on show, **then the system shall** offer no Rename and refuse one that arrives anyway.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template-field.rename.x.old-msa-fields-are-read-only: Given "Old MSA" is Archived. When Roger hovers a row in its Fields. Then no pencil or ⋯ shows, and a rename sent straight to the server is refused.
- Example legal-template-field.rename.x.roger-renames-customer: Given "Vendor MSA" has [Customer] in 4 places, its stored example "Northwind Ltd" (shown as the hint "e.g. Northwind Ltd": the "e.g." is drawn, not stored). When Roger Bennett presses the pencil on Customer, types "Client" and presses Enter. Then all 4 places read [Client] at once; Activity's top line reads "You renamed a field" Customer to Client; read back: Roger reloads the page; Fields lists Client "Used in 4 places", and the template's stored field list holds Client with the example "Northwind Ltd" it had as Customer.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. A waiting suggestion on the field names it by its key, so it stays on the renamed field and still applies.
  - Rule [legal-template-field.rename.r.renames-every-placeholder](../part-3-templates/legal-template-field/rename.md) · A rename renames every placeholder of the field (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- renamed a field (kind.legal-template-activity.field-renamed): the renamed a field kind on Template activity events. Home: [kind.legal-template-activity.field-renamed](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- renamed a field (kind.legal-template-activity.field-renamed). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.field-renamed](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.field-renamed: who, when, the old and the new name. Copies: legal-template-field.f.name. Name readable after the target is deleted: yes: the row keeps the names it copied. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type renamed a field (kind.legal-template-activity.field-renamed); see [kind.legal-template-activity.field-renamed](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **call-fails**: n/a, the field and its placeholders change in one save of the one row, so a failed save leaves no field renamed.
- **changed-while-open**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **copy**: n/a, a rename copies nothing.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: [legal-template-field.rename.r.a-taken-or-empty-name](../part-3-templates/legal-template-field/rename.md) · A name another field has, or no name (decided).
- **locked**: [legal-template-field.rename.r.read-only-names-stay](../part-3-templates/legal-template-field/rename.md) · A read-only template's field names stay (decided).
- **outside**: n/a, a rename saves inside the app and is sent nowhere.
- **part-done**: n/a, a field is an item of its template's field list (legal-template.f.field-list), so the field, its placeholders and Last updated are in the one template row and change in one save.
- **same-time**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the rename takes effect on Enter.
- **who-may**: [legal-template-field.rename.r.who-may](../part-3-templates/legal-template-field/rename.md) · Who renames a field (decided).

## 8. Where the screen says something else

- screen.template-page.field-rename shows: Matt Rivera suggests: rename [Customer] to [Client]. What really happens: the field keeps its name until the owner or a Legal Admin accepts the suggestion (rule [legal-template-field.rename.r.an-editors-rename-is-a-suggestion](../part-3-templates/legal-template-field/rename.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-field-rename-to-a-taken-name](../part-3-templates/legal-template-field/rename.md) (two-way door, answered): A field is renamed to a name another field of the template already has, or to nothing. What happens? If no answer: the rename is refused and the old name comes back, so two fields never share a name.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template-field page](../part-3-templates/legal-template-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

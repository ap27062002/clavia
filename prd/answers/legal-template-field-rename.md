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
- **Started from:** "Rename" on One template's page (ours: a field row's ⋯, first; inline, Enter keeps, Escape puts the old name back (legal-template-field.rename.r.enter-keeps-escape-puts-back)); "a pencil (Rename)" on One template's page (ours: a field row, on hover); "the field's name, in a box" on One template's page (ours: the placeholder's small box); the renamed a field kind on Template activity events; the action Send a change to a template in its conversation.
- **Where the code starts it:** `screen.template-page.field-rename`, `screen.template-page.field-menu-rename`, `screen.template-page.placeholder-rename`.
- **Its own rules:** 7 (6 decided, 1 removed).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.field → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-3-templates/legal-template-field/rename.md](../part-3-templates/legal-template-field/rename.md))

## 2. Rules it follows

#### legal-template-field.rename.r.who-may · Who renames a field
**The system shall** offer the pencil and ⋯ → Rename on a field's row, and the name in a placeholder's box, to the owner, Legal Admins and Editors, each of whose renames goes straight into the draft, and show the name read only to everyone else.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Example legal-template-field.rename.x.lena-has-no-pencil: Given Lena is a Commenter on "DPA (EU)". When Lena hovers a row in Fields and clicks a placeholder. Then no pencil or ⋯ shows, and the placeholder's box shows its name with no way to change it; a rename Lena sends straight to the server is refused.
- Example legal-template-field.rename.x.roger-renames-customer: Given "Vendor MSA" has [Customer] in 4 places, its stored example "Northwind Ltd" (shown as the hint "e.g. Northwind Ltd": the "e.g." is drawn, not stored). When Roger Bennett presses the pencil on Customer, types "Client" and presses Enter. Then all 4 places read [Client] at once; Activity's top line reads "You renamed a field" Customer to Client; read back: Roger reloads the page; Fields lists Client "Used in 4 places", and the template's stored field list holds Client with the example "Northwind Ltd" it had as Customer.

#### legal-template-field.rename.r.renames-every-placeholder · A rename renames every placeholder of the field
**When** the owner, a Legal Admin or an Editor renames a field, **the system shall** change its name in the Fields list and in every placeholder of it in the wording, at once, keep its key and its example, write the Activity line "renamed a field", and move Last updated.
- Status: decided.
- Example legal-template-field.rename.x.roger-renames-customer: Given "Vendor MSA" has [Customer] in 4 places, its stored example "Northwind Ltd" (shown as the hint "e.g. Northwind Ltd": the "e.g." is drawn, not stored). When Roger Bennett presses the pencil on Customer, types "Client" and presses Enter. Then all 4 places read [Client] at once; Activity's top line reads "You renamed a field" Customer to Client; read back: Roger reloads the page; Fields lists Client "Used in 4 places", and the template's stored field list holds Client with the example "Northwind Ltd" it had as Customer.

#### legal-template-field.rename.r.enter-keeps-escape-puts-back · Enter keeps the new name; Escape puts the old one back
**When** a person renaming a field inline presses Enter, **the system shall** keep the new name, and on Escape put the old name back and change nothing.
- Status: decided.
- Example legal-template-field.rename.x.roger-changes-his-mind: Given Roger is renaming Fee inline and has typed "Fees". When he presses Escape. Then the row reads Fee again and nothing changes; read back: Roger reloads Fields; it lists Fee, and Activity has no rename line.

#### legal-template-field.rename.r.an-editors-rename-goes-into-the-draft · An Editor renames a field as the owner does
**When** an Editor renames a field, **the system shall** rename it straight in the draft, every placeholder of it at once, as the owner's rename does (legal-template-field.rename.r.renames-every-placeholder), with the same name checks (legal-template-field.rename.r.a-taken-or-empty-name), and make no suggestion of it.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template-field.rename.x.matt-renames-customer-to-client: Given Matt Rivera is an Editor of "Vendor MSA", which has [Customer] in 4 places. When Matt presses the pencil on Customer, types "Client" and presses Enter. Then all 4 places read [Client] at once, with no suggestion mark; Matt's Activity's top line reads "You renamed a field" Customer to Client; read back: Roger reopens Fields; Client is listed, "Used in 4 places", there is no Customer, and no suggestion waits.

#### legal-template-field.rename.r.in-word-mode-no-rename-in-clavia · (removed) In Word mode a field is renamed in Word or by asking Clavia
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; a field is renamed in Clavia (legal-template-field.rename.r.who-may). As it was: **While** Word is the company's edit mode (legal-template.c.wording-is-edited-in-word), **the system shall** offer no pencil and no ⋯ → Rename on a field's row and show the name in a placeholder's box read only, for everyone, the owner and Legal Admins too, and refuse on the server a rename sent from the page; a field is renamed by changing its placeholders in Word, which come into the draft when the change syncs (legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word), or by asking Clavia in the chat, whose rename syncs into an open Word file live (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template-field.rename.x.roger-asks-clavia-to-rename-in-word-mode: Given the company edits templates in Word; "Vendor MSA" has [Customer] in 4 places; Matt Rivera has it open in Word; Roger Bennett is a Legal Admin. When Roger hovers Customer in Fields and clicks [Customer] in clause 2, then asks Clavia in the chat "rename Customer to Client". Then no pencil or ⋯ shows, the placeholder's box shows Customer with no way to change it, and a rename Roger sends straight to the server is refused; Clavia renames the field in the draft, and Matt's open Word file reads [Client] in all 4 places at once; read back: Roger reloads the page; Fields lists Client, "Used in 4 places".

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

- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. A waiting wording suggestion whose words hold a placeholder of the field names the field by its key, so it stays on the renamed field and still applies.
  - Rule [legal-template-field.rename.r.renames-every-placeholder](../part-3-templates/legal-template-field/rename.md) · A rename renames every placeholder of the field (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- renamed a field (kind.legal-template-activity.field-renamed): the renamed a field kind on Template activity events. Home: [kind.legal-template-activity.field-renamed](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- renamed a field (kind.legal-template-activity.field-renamed). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.field-renamed](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.field-renamed: who, when, the old and the new name. Copies: legal-template-field.f.name. Name readable after the target is deleted: yes: the row keeps the names it copied. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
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

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-field-rename-to-a-taken-name](../part-3-templates/legal-template-field/rename.md) (two-way door, answered): A field is renamed to a name another field of the template already has, or to nothing. What happens? If no answer: the rename is refused and the old name comes back, so two fields never share a name.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template-field page](../part-3-templates/legal-template-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

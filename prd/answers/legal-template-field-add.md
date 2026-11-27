---
id: book.answer-legal-template-field-add
kind: generated
title: What happens when someone does this: Add a field by typing a placeholder
status: generated
---

# What happens when: Add a field by typing a placeholder

Action `legal-template-field.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-field/add.md](../part-3-templates/legal-template-field/add.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Create “<words>”" on One template's page (ours: the field list, last row); the added a field kind on Template activity events; the action Type into a template's wording, or rename it; the action Change a template by asking Clavia in its conversation.
- **Where the code starts it:** `screen.template-page.field-list-create`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A field is added where it is used: by typing its name in brackets in the wording ([Notice address]), or
by picking "Create “<words>”" in the field list that opens when `[`, `{`, `{{` or `«` is typed. As the
closing bracket is typed the name becomes a placeholder, shown in the template's style, and the field
is made if it does not exist and appears in the Fields list; a name a field already has places that
field again (legal-template-field.r.one-field-per-name). Every bracket style of the design works,
square brackets, parentheses, curly braces, double braces and merge-field marks, whatever the template's own
style (legal-template-field.r.every-bracket-style-makes-a-field).
Clavia and the blanks card add fields too. A field made by typing has a name and no example
(legal-template-field.r.a-field-is-a-name-and-an-example-only). The owner and Legal Admins add fields
directly; an Editor's is a suggestion. Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template-field/add.md](../part-3-templates/legal-template-field/add.md))

## 2. Rules it follows

#### legal-template-field.add.r.who-may · Who adds a field, and how
**The system shall** let the owner and Legal Admins add a field straight to the draft, take a field an Editor types as a suggestion of theirs, and add none for a Commenter or anyone else who reads only.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): neither legal-template.c.may-change nor legal-template.c.may-suggest holds for the person: a Commenter, and everyone else who may see the template. They read the wording and change nothing
- Example legal-template-field.add.x.matt-types-a-field: Given Matt Rivera is an Editor of "DPA (EU)", which has no field Hosting region; Lena is its Commenter. When Matt types "[Hosting region]" in clause 7, and Lena types "[Region]" in clause 2. Then Matt's placeholder shows marked as his suggestion, and Fields does not list Hosting region yet; Lena's typing goes nowhere; read back: Roger reopens "DPA (EU)" and sees Matt's suggested field; Fields lists neither Hosting region nor Region.
- Example legal-template-field.add.x.roger-types-notice-address: Given "Vendor MSA" uses Curly braces and has no field Notice address; Roger Bennett is a Legal Admin. When Roger types "[Notice address]" in clause 14. Then as he types the closing bracket the words become a placeholder shown as {Notice address}; Activity's top line reads "You added a field" Notice address; read back: Roger reloads the page; Fields lists Notice address, "Used once", with no example, and the list reads Last updated "Today".

#### legal-template-field.add.r.a-closing-bracket-makes-the-placeholder · The closing bracket makes the placeholder, and the field when it is new
**When** the owner or a Legal Admin types a name between brackets in the wording, in any of the design's bracket styles, **the system shall** turn it into a placeholder as the closing bracket is typed, shown in the template's style, make the field of that name when the template has none, list it in Fields, write the Activity line "added a field" for a new one, and move Last updated.
- Status: decided.
- Example legal-template-field.add.x.roger-types-notice-address: Given "Vendor MSA" uses Curly braces and has no field Notice address; Roger Bennett is a Legal Admin. When Roger types "[Notice address]" in clause 14. Then as he types the closing bracket the words become a placeholder shown as {Notice address}; Activity's top line reads "You added a field" Notice address; read back: Roger reloads the page; Fields lists Notice address, "Used once", with no example, and the list reads Last updated "Today".

#### legal-template-field.add.r.the-field-list-opens-on-a-bracket · The field list opens on a bracket
**When** the owner, a Legal Admin or an Editor types `[`, `{`, `{{` or `«` in the wording, **the system shall** open the field list at the cursor with the template's fields that match what is typed after it and, as the last row, "Create “<words>”"; ↑ and ↓ move, Enter or Tab inserts the row picked, and Escape closes the list; what Escape does to the characters typed is legal-template-field.add.r.escape-keeps-what-was-typed.
- Status: decided.
- Example legal-template-field.add.x.roger-picks-counterparty-from-the-list: Given "Mutual NDA" has the fields Counterparty and Effective date. When Roger types "[", then "co", presses ↓ to Counterparty and presses Tab. Then the list opened at the cursor showing Counterparty and "Create “co”"; Tab placed [Counterparty]; no field is made; read back: Roger opens Fields; Counterparty reads one place more than before, and there is no field "co".
- Example legal-template-field.add.x.roger-creates-cure-period: Given "Vendor MSA" has no field Cure period. When Roger types "«Cure period", picks "Create “Cure period”" with Enter, then types "{" and presses Escape. Then Cure period is made and placed; the second list closes and the "{" stays as typed; read back: Fields lists Cure period, "Used once".

#### legal-template-field.add.r.escape-keeps-what-was-typed · Escape in the field list keeps what was typed
**When** the person presses Escape while the field list is open, **the system shall** close the list and leave the bracket and the words typed after it in the wording as plain words, making no field and placing none, until a closing bracket is typed.
- Status: decided.
- Example legal-template-field.add.x.roger-escapes-the-list: Given "Mutual NDA" has the fields Counterparty and Effective date. When Roger types "[co" in clause 2, the field list opens, and he presses Escape. Then the list closes, and clause 2 reads "[co" as plain words; read back: Roger reloads the page; clause 2 still reads "[co", and Fields lists only Counterparty and Effective date.

#### legal-template-field.add.r.clavia-and-the-blanks-card-add-fields · Clavia and the blanks card add fields too
**When** Clavia adds a field, on an ask in the template's conversation or from the blanks card of a flow that starts from a document, **the system shall** make it as an ordinary field, named by Clavia's naming rules and given an example value, placed where it belongs in the wording.
- Status: decided.
- Example legal-template-field.add.x.clavia-adds-notice-address: Given Roger asks Clavia in the template's conversation "add a field for the notice address". When Clavia's reply ends. Then Notice address is a field with an example of its own kind, placed in the notices clause; read back: Roger opens Fields; Notice address is listed, "Used once", and the template's stored field list holds Notice address with an example.

#### legal-template-field.add.r.an-editors-field-is-a-suggestion · A field an Editor types is a suggestion
**When** an Editor types a name in brackets, or picks Create in the field list, **the system shall** make the new placeholder, and the field when it is new, a suggested change of theirs, of the field kind, and leave the draft's fields as they were until it is accepted.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-field.add.x.matt-types-a-field: Given Matt Rivera is an Editor of "DPA (EU)", which has no field Hosting region; Lena is its Commenter. When Matt types "[Hosting region]" in clause 7, and Lena types "[Region]" in clause 2. Then Matt's placeholder shows marked as his suggestion, and Fields does not list Hosting region yet; Lena's typing goes nowhere; read back: Roger reopens "DPA (EU)" and sees Matt's suggested field; Fields lists neither Hosting region nor Region.

#### legal-template-field.add.r.empty-brackets-and-two-at-once · Empty brackets, and one name typed by two people at once
**When** brackets are closed with nothing or only spaces between them, **the system shall** leave them as typed and make no field; when two people make a field of the same name at once, the template gets one field of that name.
- Status: decided.
- Example legal-template-field.add.x.empty-brackets: Given Roger is typing in "Vendor MSA". When he types "[ ]". Then "[ ]" stays as typed and no field is made.
- Example legal-template-field.add.x.grace-and-roger-make-fee: Given "SoW (US)" has no field Fee; Grace and Roger both have it open. When Grace types "[Fee]" in clause 3 and Roger types "[Fee]" in clause 5 in the same second. Then one field Fee is made, used in 2 places; read back: Grace reloads Fields; Fee reads "Used in 2 places", listed once.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- added a field (kind.legal-template-activity.field-added): the added a field kind on Template activity events. Home: [kind.legal-template-activity.field-added](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- added a field (kind.legal-template-activity.field-added). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.field-added](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.field-added: who, when, and the field's name. Copies: legal-template-field.f.name. Name readable after the target is deleted: yes: the row keeps the name it copied. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type added a field (kind.legal-template-activity.field-added); see [kind.legal-template-activity.field-added](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **bad-input**: [legal-template-field.r.every-bracket-style-makes-a-field](../part-3-templates/legal-template-field/00-about.md) · Every bracket style of the design makes a field (decided).
- **call-fails**: n/a, the field and its placeholders change in one save of the one row, so a failed save leaves no field added.
- **changed-while-open**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **copy**: n/a, a field is added, not copied; a clone copies the fields with the template (legal-template.clone).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: [legal-template-field.add.r.empty-brackets-and-two-at-once](../part-3-templates/legal-template-field/add.md) · Empty brackets, and one name typed by two people at once (decided).
- **lands-where**: [legal-template-field.r.fields-list-in-the-order-they-first-appear](../part-3-templates/legal-template-field/00-about.md) · Fields are listed in the order they first appear (decided).
- **locked**: [legal-template.update.r.read-only-takes-no-typing](../part-3-templates/legal-template/update.md) · A read-only template takes no typing (decided).
- **lost-answer**: n/a, the field is made with the save of its paragraph; a save whose answer is lost is sent again with the next save, and one field per name (legal-template-field.r.one-field-per-name) means the retry never makes a second field.
- **outside**: n/a, a field is added inside the app and sent nowhere.
- **part-done**: n/a, a field is an item of its template's field list (legal-template.f.field-list), so the field, its placeholders and Last updated are in the one template row and change in one save.
- **same-time**: [legal-template-field.add.r.empty-brackets-and-two-at-once](../part-3-templates/legal-template-field/add.md) · Empty brackets, and one name typed by two people at once (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the field is saved with the paragraph's save (legal-template.update.r.typing-saves-a-moment-after-it-stops).
- **who-may**: [legal-template-field.add.r.who-may](../part-3-templates/legal-template-field/add.md) · Who adds a field, and how (decided).

## 8. Where the screen says something else

- screen.template-page.field-list-create shows: Create “<words>”. What really happens: makes a field of those words and its placeholder at the cursor, or a suggestion of it for an Editor (rule [legal-template-field.add.r.the-field-list-opens-on-a-bracket](../part-3-templates/legal-template-field/add.md)).
- screen.template-page.hint shows: Type [Field name] anywhere to add a placeholder.. What really happens: typing a name in any of the design's bracket styles makes the placeholder and the field (rule [legal-template-field.add.r.a-closing-bracket-makes-the-placeholder](../part-3-templates/legal-template-field/add.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-field.r.every-bracket-style-makes-a-field](../part-3-templates/legal-template-field/00-about.md) · Every bracket style of the design makes a field (decided).
- [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template-field.r.fields-list-in-the-order-they-first-appear](../part-3-templates/legal-template-field/00-about.md) · Fields are listed in the order they first appear (decided).
- [legal-template.update.r.read-only-takes-no-typing](../part-3-templates/legal-template/update.md) · A read-only template takes no typing (decided).
- [legal-template-field.r.one-field-per-name](../part-3-templates/legal-template-field/00-about.md) · A template's fields never share a name (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- [legal-template.update.r.typing-saves-a-moment-after-it-stops](../part-3-templates/legal-template/update.md) · Typing saves a moment after it stops (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-field-add-open-points](../part-3-templates/legal-template-field/add.md) (two-way door, answered): Brackets closed with nothing between them, and the same new field name typed by two people at once. What happens? If no answer: empty brackets stay as typed and make no field; the same name typed twice at once makes one field.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template-field page](../part-3-templates/legal-template-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

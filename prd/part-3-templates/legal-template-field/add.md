---
id: legal-template-field.add
kind: action
thing: legal-template-field
verb: create
title: Add a field by typing a placeholder
feature: feat.template-page.scope.placeholders
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.field-list-create]
started_by: [legal-template.update, legal-template.start-editing-with-chat]
touches: []
writes_fields: [legal-template-field.f.key, legal-template-field.f.name, legal-template.f.field-list, legal-template.f.blocks, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.field-added]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template-field.add.r.an-editors-field-is-a-suggestion -> legal-template-field.add.r.an-editors-field-goes-into-the-draft]
---

# Add a field by typing a placeholder

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-field-add.md](../../answers/legal-template-field-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A field is added where it is used: by typing its name in brackets in the wording ([Notice address]), or
by picking "Create “<words>”" in the field list that opens when `[`, `{`, `{{` or `«` is typed. As the
closing bracket is typed the name becomes a placeholder, shown in the template's style, and the field
is made if it does not exist and appears in the Fields list; a name a field already has places that
field again (legal-template-field.r.one-field-per-name). Every bracket style of the design works,
square brackets, parentheses, curly braces, double braces and merge-field marks, whatever the template's own
style (legal-template-field.r.every-bracket-style-makes-a-field).
Clavia and the blanks card add fields too. A field made by typing has a name and no example
(legal-template-field.r.a-field-is-a-name-and-an-example-only). The owner, Legal Admins and Editors add
fields straight into the draft, an Editor as the owner does (dec.2026-11-27.editors-edit-the-draft-directly).
In Word mode the wording in Clavia is read only, so nobody types a field there: a name typed in brackets
in Word makes the field when it syncs, or Clavia adds one on an ask in the chat
(legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-template-field.add.r.who-may · Who adds a field, and how
**The system shall** let the owner, Legal Admins and Editors add a field straight to the draft, and add none for a Commenter or anyone else who reads only.

```rule
id: legal-template-field.add.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.add.x.matt-types-a-field, legal-template-field.add.x.roger-types-notice-address]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Change the wording, fields and details directly · The owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

The server refuses an add from anyone else (legal-template.r.the-server-checks-every-action). The
request had an Editor's field kept as a suggestion (pm:request-2026-11-26-templates.md "Suggestions to fields and details are suggestions too");
that ended on 27 Nov (dec.2026-11-27.editors-edit-the-draft-directly). Where the field can be typed at
all is the edit mode's: in Word mode, only in Word (legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat).

#### legal-template-field.add.r.a-closing-bracket-makes-the-placeholder · The closing bracket makes the placeholder, and the field when it is new
**When** the owner, a Legal Admin or an Editor types a name between brackets in the wording, in any of the design's bracket styles, **the system shall** turn it into a placeholder as the closing bracket is typed, shown in the template's style, make the field of that name when the template has none, list it in Fields, write the Activity line "added a field" for a new one, and move Last updated.

```rule
id: legal-template-field.add.r.a-closing-bracket-makes-the-placeholder
ears: event
uses: [legal-template-field.f.name, legal-template.f.field-list, legal-template.f.placeholder-style, legal-template-field.r.one-field-per-name, legal-template-field.r.every-bracket-style-makes-a-field]
cases: [bad-input]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.add.x.roger-types-notice-address]
sources:
  - pm:request-2026-11-26-templates.md "Typing a name in brackets turns it into a placeholder as the closing bracket is typed; the field is made if it does not exist, and appears in the Fields list."
  - pm:request-2026-11-26-templates.md "added, renamed or deleted a field"
```

#### legal-template-field.add.r.the-field-list-opens-on-a-bracket · The field list opens on a bracket
**When** the owner, a Legal Admin or an Editor types `[`, `{`, `{{` or `«` in the wording, **the system shall** open the field list at the cursor with the template's fields that match what is typed after it and, as the last row, "Create “<words>”"; ↑ and ↓ move, Enter or Tab inserts the row picked, and Escape closes the list; what Escape does to the characters typed is legal-template-field.add.r.escape-keeps-what-was-typed.

```rule
id: legal-template-field.add.r.the-field-list-opens-on-a-bracket
ears: event
uses: [legal-template-field.f.name, legal-template.f.field-list]
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.add.x.roger-picks-counterparty-from-the-list, legal-template-field.add.x.roger-creates-cure-period]
sources:
  - pm:request-2026-11-26-templates.md "opens the field list at the cursor: ↑ ↓ to move, Enter or Tab to insert, Escape to close; the last row is "
  - pm:request-2026-11-26-templates.md "the field list that opens when typing"
  - pm:request-2026-11-26-templates.md "(pick an existing field, or "
```

Picking a field the template has places it again and makes no field; picking "Create “<words>”" makes
the field of those words and its placeholder, as the closing bracket would.

#### legal-template-field.add.r.escape-keeps-what-was-typed · Escape in the field list keeps what was typed
**When** the person presses Escape while the field list is open, **the system shall** close the list and leave the bracket and the words typed after it in the wording as plain words, making no field and placing none, until a closing bracket is typed.

```rule
id: legal-template-field.add.r.escape-keeps-what-was-typed
ears: event
uses: [legal-template-field.add.r.the-field-list-opens-on-a-bracket, legal-template-field.r.every-bracket-style-makes-a-field]
cases: [keyboard]
states: []
level: edge
ours: yes
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.add.x.roger-escapes-the-list]
sources:
  - pm:request-2026-11-26-templates.md "opens the field list at the cursor: ↑ ↓ to move, Enter or Tab to insert, Escape to close; the last row is "
```

The request says only "Escape to close". Keeping what was typed is the book's own default (`ours: yes`):
Escape takes nothing away elsewhere on the page, and a person who wanted the words in brackets typed
them on purpose.

```example
id: legal-template-field.add.x.roger-escapes-the-list
rules: [legal-template-field.add.r.escape-keeps-what-was-typed]
case: keyboard
states: [legal-template.s.draft]
given:
  - "Mutual NDA" has the fields Counterparty and Effective date
when: Roger types "[co" in clause 2, the field list opens, and he presses Escape
then:
  - the list closes, and clause 2 reads "[co" as plain words
  - read back: Roger reloads the page; clause 2 still reads "[co", and Fields lists only Counterparty and Effective date
proof: none
```

#### legal-template-field.add.r.clavia-and-the-blanks-card-add-fields · Clavia and the blanks card add fields too
**When** Clavia adds a field, on an ask in the template's conversation or from the blanks card of a flow that starts from a document, **the system shall** make it as an ordinary field, named by Clavia's naming rules and given an example value, placed where it belongs in the wording.

```rule
id: legal-template-field.add.r.clavia-and-the-blanks-card-add-fields
ears: event
uses: [legal-template-field.f.name, legal-template-field.f.example, conv.template-drafting.r.placeholder-names, conv.template-drafting.r.a-ticked-row-is-an-ordinary-field, legal-template-field.r.an-example-is-never-a-deal-value]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.add.x.clavia-adds-notice-address]
sources:
  - pm:request-2026-11-26-templates.md "Clavia (Part B) and the blanks card."
  - pm:request-2026-11-26-templates.md "an **example value** shown as a hint when someone fills the template in"
```

What Clavia replies when it adds one is legal-template.start-editing-with-chat's; what the blanks card offers is
conv.template-drafting.r.a-blanks-card-row. An Editor's ask adds the field to the draft and saves a
version, as anyone's ask does (legal-template-version.r.each-clavia-change-saves-a-version), in either
edit mode (legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes).

#### legal-template-field.add.r.an-editors-field-goes-into-the-draft · A field an Editor types goes into the draft
**When** an Editor types a name in brackets, or picks Create in the field list, **the system shall** make the placeholder, and the field when it is new, straight in the draft, as the owner's typing does (legal-template-field.add.r.a-closing-bracket-makes-the-placeholder), list it in Fields at once, write the Activity line "added a field" for a new one, and make no suggestion of it.

```rule
id: legal-template-field.add.r.an-editors-field-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template-field.f.name, legal-template.f.field-list, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-suggestion.r.only-wording-is-suggested]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-field.add.x.matt-types-a-field]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

The request made a field an Editor types a suggestion (pm:request-2026-11-26-templates.md "Suggestions to fields and details are suggestions too");
that ended on 27 Nov (dec.2026-11-27.editors-edit-the-draft-directly). A placeholder typed in Word
while Word's own tracked changes are on comes back inside a tracked change, which waits as a wording
suggestion (legal-template-suggestion.r.only-wording-is-suggested).

#### legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat · In Word mode a field is made in Word or by asking Clavia, never from Clavia's wording or field list
**While** the edit mode is Word (legal-template.c.wording-is-edited-in-word), **the system shall** take no typing in the wording in Clavia, open no field list and offer no "Create “<words>”", for everyone, the owner and Legal Admins too, and refuse on the server a field add sent from the page; in Word itself the owner, a Legal Admin or an Editor adds a field by bracketing its name, which becomes the placeholder, and the field when it is new, once the change reaches the draft (legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word), and a field asked of Clavia in the chat is added to the draft and reaches a file open in Word at once (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).

```rule
id: legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.c.may-change, legal-template.f.field-list, legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word]
cases: [locked, server-check]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia
questions: []
examples: [legal-template-field.add.x.matt-types-a-field-in-word]
sources:
  - pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine"
  - pm:request-2026-11-26-templates.md "a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls."
  - pm:request-2026-11-26-templates.md "Brackets in Word, plus Clavia (Recommended)"
```

This is the field's part of legal-template.r.in-word-mode-the-content-is-read-only-in-clavia. In
Clavia mode everything above works in Clavia's own editor (legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features).

#### legal-template-field.add.r.empty-brackets-and-two-at-once · Empty brackets, and one name typed by two people at once
**When** brackets are closed with nothing or only spaces between them, **the system shall** leave them as typed and make no field; when two people make a field of the same name at once, the template gets one field of that name.

```rule
id: legal-template-field.add.r.empty-brackets-and-two-at-once
ears: event
uses: [legal-template-field.f.name, legal-template-field.r.how-field-names-are-compared]
cases: [empty-input, same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.add.x.empty-brackets, legal-template-field.add.x.grace-and-roger-make-fee]
sources:
  - pm:request-2026-11-26-templates.md "the field is made if it does not exist, and appears in the Fields list."
  - pm:answers.md "empty brackets stay as typed and make no field; the same name typed twice at once makes one field"
```

## 3. Examples

```example
id: legal-template-field.add.x.roger-types-notice-address
rules: [legal-template-field.add.r.who-may, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder]
case: happy path
states: [legal-template.s.draft]
given:
  - "Vendor MSA" uses Curly braces and has no field Notice address; Roger Bennett is a Legal Admin
when: Roger types "[Notice address]" in clause 14
then:
  - as he types the closing bracket the words become a placeholder shown as {Notice address}
  - Activity's top line reads "You added a field" Notice address
  - read back: Roger reloads the page; Fields lists Notice address, "Used once", with no example, and the list reads Last updated "Today"
proof: none
```

```example
id: legal-template-field.add.x.roger-picks-counterparty-from-the-list
rules: [legal-template-field.add.r.the-field-list-opens-on-a-bracket]
case: keyboard
states: [legal-template.s.draft]
given:
  - "Mutual NDA" has the fields Counterparty and Effective date
when: Roger types "[", then "co", presses ↓ to Counterparty and presses Tab
then:
  - the list opened at the cursor showing Counterparty and "Create “co”"; Tab placed [Counterparty]
  - no field is made
  - read back: Roger opens Fields; Counterparty reads one place more than before, and there is no field "co"
proof: none
```

```example
id: legal-template-field.add.x.roger-creates-cure-period
rules: [legal-template-field.add.r.the-field-list-opens-on-a-bracket]
case: keyboard
states: [legal-template.s.draft]
given:
  - "Vendor MSA" has no field Cure period
when: Roger types "«Cure period", picks "Create “Cure period”" with Enter, then types "{" and presses Escape
then:
  - Cure period is made and placed; the second list closes and the "{" stays as typed
  - read back: Fields lists Cure period, "Used once"
proof: none
```

```example
id: legal-template-field.add.x.clavia-adds-notice-address
rules: [legal-template-field.add.r.clavia-and-the-blanks-card-add-fields]
case: happy path
states: [legal-template.s.draft]
given:
  - Roger asks Clavia in the template's conversation "add a field for the notice address"
when: Clavia's reply ends
then:
  - Notice address is a field with an example of its own kind, placed in the notices clause
  - read back: Roger opens Fields; Notice address is listed, "Used once", and the template's stored field list holds Notice address with an example
proof: none
```

```example
id: legal-template-field.add.x.matt-types-a-field
rules: [legal-template-field.add.r.an-editors-field-goes-into-the-draft, legal-template-field.add.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - the company edits templates in Clavia; Matt Rivera is an Editor of "DPA (EU)", which has no field Hosting region; Lena is its Commenter
when: Matt types "[Hosting region]" in clause 7, and Lena types "[Region]" in clause 2
then:
  - Matt's placeholder is made as he types the closing bracket, with no suggestion mark, and his Activity's top line reads "You added a field" Hosting region
  - Lena's typing goes nowhere
  - read back: Roger reopens "DPA (EU)"; Fields lists Hosting region, "Used once", there is no waiting suggestion, and Fields has no Region
proof: none
```

```example
id: legal-template-field.add.x.matt-types-a-field-in-word
rules: [legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat]
case: locked
states: [legal-template.s.draft]
given:
  - the company edits templates in Word; Matt Rivera is an Editor of "DPA (EU)", which has no field Hosting region or Sub-processor; Roger Bennett is a Legal Admin
when: Roger types "[" in clause 2 in Clavia; Matt types "[Hosting region]" in clause 7 in Word; then Roger asks Clavia in the chat "add a field for the sub-processor"
then:
  - Roger's typing goes nowhere in Clavia, no field list opens, and an add he sends straight to the server is refused
  - Matt's [Hosting region] becomes a placeholder and a field when his change syncs into the draft
  - Clavia adds Sub-processor to the draft, and Matt's open Word file shows its placeholder at once
  - read back: Roger reloads the page; Fields lists Hosting region and Sub-processor, each "Used once"
proof: none
```

```example
id: legal-template-field.add.x.empty-brackets
rules: [legal-template-field.add.r.empty-brackets-and-two-at-once]
case: empty-input
states: []
given:
  - Roger is typing in "Vendor MSA"
when: he types "[ ]"
then:
  - "[ ]" stays as typed and no field is made
proof: none
```

```example
id: legal-template-field.add.x.grace-and-roger-make-fee
rules: [legal-template-field.add.r.empty-brackets-and-two-at-once]
case: same-time
states: []
given:
  - "SoW (US)" has no field Fee; Grace and Roger both have it open
when: Grace types "[Fee]" in clause 3 and Roger types "[Fee]" in clause 5 in the same second
then:
  - one field Fee is made, used in 2 places
  - read back: Grace reloads Fields; Fee reads "Used in 2 places", listed once
proof: none
```

## 4. Ripple
None: a new field is an item of its template's own list and no other record holds a link to it yet.

## 5. People part way through
None: adding a field reaches no wait state. A person with the file open in Word gets the field from
their own typing or from Clavia's live sync (legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-field.add.k.same-time | same-time | legal-template-field.add.r.empty-brackets-and-two-at-once |
| legal-template-field.add.k.copy | copy | n/a: a field is added, not copied; a clone copies the fields with the template (legal-template.clone) |
| legal-template-field.add.k.outside | outside | n/a: a field is added inside the app and sent nowhere |
| legal-template-field.add.k.who-may | who-may | legal-template-field.add.r.who-may |
| legal-template-field.add.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template-field.add.k.time | time | n/a: the field is saved with the paragraph's save (legal-template.update.r.typing-saves-a-moment-after-it-stops) |
| legal-template-field.add.k.changed-while-open | changed-while-open | legal-template.update.r.two-people-in-one-paragraph |
| legal-template-field.add.k.empty-input | empty-input | legal-template-field.add.r.empty-brackets-and-two-at-once |
| legal-template-field.add.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template-field.add.k.lands-where | lands-where | legal-template-field.r.fields-list-in-the-order-they-first-appear |
| legal-template-field.add.k.lost-answer | lost-answer | n/a: the field is made with the save of its paragraph; a save whose answer is lost is sent again with the next save, and one field per name (legal-template-field.r.one-field-per-name) means the retry never makes a second field |
| legal-template-field.add.k.bad-input | bad-input | legal-template-field.r.every-bracket-style-makes-a-field |
| legal-template-field.add.k.locked | locked | legal-template.update.r.read-only-takes-no-typing |
| legal-template-field.add.k.part-done | part-done | n/a: a field is an item of its template's field list (legal-template.f.field-list), so the field, its placeholders and Last updated are in the one template row and change in one save |
| legal-template-field.add.k.call-fails | call-fails | n/a: the field and its placeholders change in one save of the one row, so a failed save leaves no field added |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-field.add.t.create-row | screen.template-page.field-list-create | Create “<words>” | makes a field of those words and its placeholder at the cursor, for the owner, a Legal Admin or an Editor alike; not offered in Word mode | legal-template-field.add.r.the-field-list-opens-on-a-bracket | n/a: no code yet |
| legal-template-field.add.t.hint | screen.template-page.hint | Type [Field name] anywhere to add a placeholder. | typing a name in any of the design's bracket styles makes the placeholder and the field | legal-template-field.add.r.a-closing-bracket-makes-the-placeholder | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-field-add-open-points
blocks: [legal-template-field.add.r.empty-brackets-and-two-at-once]
ask: Brackets closed with nothing between them, and the same new field name typed by two people at once. What happens?
options: [empty brackets stay as typed and make no field; the same name typed twice at once makes one field (recommended) | empty brackets make a field called Field | two fields are made and one is renamed with a number]
recommended: empty brackets stay as typed and make no field; the same name typed twice at once makes one field
default_if_no_answer: empty brackets stay as typed and make no field; the same name typed twice at once makes one field
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "empty brackets stay as typed and make no field; the same name typed twice at once makes one field"
```

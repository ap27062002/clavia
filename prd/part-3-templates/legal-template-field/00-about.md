---
id: legal-template-field
kind: thing
title: Template field
part: part-3-templates
features: [feat.template-page, feat.use-template]
stored_as: an item of its template's `fieldList` (dec.2026-11-29.template-fields-stay-in-the-row)
parent: legal-template
held_by: [legal-template, legal-template-version]
runs: no
status: draft
old_ids: [legal-template-field.r.square-brackets-always-work-and-parentheses-never -> legal-template-field.r.every-bracket-style-makes-a-field]
---

# Template field

## 1. What it is
One named blank of a template, such as [Counterparty] or [Effective date]: a detail that changes from
deal to deal. In the wording it shows as a placeholder, in the template's placeholder style, and one
field may be used in many places; filling it once fills every place
(legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style,
legal-template-field.r.filling-a-field-once-fills-every-place). A field is kept simple: a name and,
when Clavia made it, an example value; there is no field type, required flag or default
(legal-template-field.r.a-field-is-a-name-and-an-example-only).

A field is not a record of its own today: it is one item of its template's field list
(legal-template.f.field-list), and each published version keeps its own copy of the list
(legal-template-version.f.fields). People add, rename and delete one field by itself, which is why it
has a page. Since 27 Nov an Editor's field change lands in the draft just as the owner's does
(dec.2026-11-27.editors-edit-the-draft-directly); there is no Word mode since 2026-12-03 (dec.2026-12-03.templates-have-no-open-in-word), so the
field controls always work for who may change the draft. A placeholder, one place a field is used, is part of the wording and has no page.
Nothing of the new shape is built; the item today holds a key, a label and a `from`, which
Intake's drafting still reads (legal-template-field.f.from).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.f.key | key | `key`, in an item of `fieldList` (dec.2026-11-29.template-fields-stay-in-the-row) | text | yes | no | n/a: the field's own handle inside its template, not a pointer | the field's own handle, written once when the field is made (legal-template-field.add, or Clavia's flows) and never changed: a rename changes the name and keeps the key, so every placeholder still names the same field. Not shown | be:entities/ENTITY_TYPE/legal_template_12.json "fieldList" |
| legal-template-field.f.name | name | `name`, in an item of `fieldList` (dec.2026-11-29.template-fields-stay-in-the-row) | text | yes | no | n/a: words, not an id | the field's name, shown in every placeholder, in the Fields tab and as the box's label where someone fills the template in (that screen is the Intake part's, as it already stands: Use Template left this part on 2026-11-27). Set when the field is made: the words typed in brackets, the words after "Create" in the field list, or the name Clavia gives (conv.template-drafting.r.placeholder-names). Changed after by legal-template-field.rename, which renames every placeholder. A template's fields never share a name (legal-template-field.r.one-field-per-name). The old item's `label` | pm:request-2026-11-26-templates.md "A field is a named blank." · pm:request-2026-11-26-templates.md "Renames every placeholder." |
| legal-template-field.f.example | example | `example`, in an item of `fieldList` (dec.2026-11-29.template-fields-stay-in-the-row) | text | no | no | n/a: words, not an id | an example value, kept in the field's item and shown as a hint when someone fills the template in ("e.g. Northwind Ltd"), on the Intake part's screen as it already stands, since Use Template left this part on 2026-11-27; no screen of this part draws that box. Written only when Clavia makes the field; a field made by typing or from the field list has none. No screen changes it after: a rename keeps it, and the Fields tab offers only Rename and Delete. Clavia makes it up, of the same kind, and never takes it from a person's file, a signed contract or a description (legal-template-field.r.an-example-is-never-a-deal-value, dec.2026-11-27.a-field-example-is-made-up), so it is marked not personal | pm:request-2026-11-26-templates.md "an **example value** shown as a hint when someone fills the template in" · pm:request-2026-11-26-templates.md "and the example as a hint" · pm:answers.md "a made-up example of the same kind; never a value read from a person's file, a signed contract or a description" |
| legal-template-field.f.from | filled from | `from`, in an item of `fieldList` | text | no | no | n/a: it names a property of the request by name, not a record | the request property that fills this blank when Intake drafts a document from the template: Intake's drafting as it stands (legal-document.add, `Legal Document \| Add`) reads it, and falls back to the values it is given when it is empty. It stays, since section 12 of the request is the Intake part's (pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD"). No Templates screen and no Clavia flow writes it: a field made in this part has a name and an example (legal-template-field.r.a-field-is-a-name-and-an-example-only), so its `from` is empty. What Intake does with a field is legal-template-field.r.what-intake-does-with-a-field: Intake's document type has its own fields, and the compulsory ones the requester fills give the template's matching blanks their values; the filling is the Intake part's | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "value: str(at(r, str(f.from))) ?: str(given[k])" · pm:request-2026-11-26-templates.md "A drafted document's blanks are filled from the request's details where a field means the same thing" |

## 3. States
None: a field has no status. It exists while its template's list holds it, and goes when it is
deleted, or when its last placeholder is deleted with Delete Placeholder
(legal-template-field.delete-placeholder). How many places use it is worked out from the wording
(legal-template-field.r.how-many-places-a-field-is-used).

## 4. Part-way states
None: nobody moves through a field over time.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
A field stores no id: it is held inside its template's row, and a version holds its own copy. The row
below names that parent, so its template's delete, archive and copy say what happens to it.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-template-field.l.template | legal-template | the parent row: the item sits in its template's `fieldList` (dec.2026-11-29.template-fields-stay-in-the-row) | one | nothing | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged | n/a: a field is never copied by itself; a clone makes the same fields inside the copy (legal-template.clone) | pm:request-2026-11-26-templates.md "A field is a named blank." |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add a field by typing a placeholder](../../answers/legal-template-field-add.md), [Delete a field, turning its placeholders back into words](../../answers/legal-template-field-delete.md), [Delete one placeholder, and its field when it was the last](../../answers/legal-template-field-delete-placeholder.md), [Rename a field everywhere it is used](../../answers/legal-template-field-rename.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-template-suggestion.l.field | [legal-template-suggestion](../legal-template-suggestion/00-about.md) | id only | keep legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | n/a: a field has no archive | n/a: fields are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-template.archive (Archive a template, with Undo) | legal-template-field.l.template | keep | Archive keeps versions, comments, activity, fields and waiting suggestions | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-field.l.template | cascade | What a delete takes, and when it is final | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template-suggestion.accept (Accept a suggested change into the template's draft) | legal-template-suggestion.l.field | cascade | an accepted suggestion whose words hold a new placeholder adds its field, as legal-template-field.add does; one whose words took a field's last placeholder takes the field away | legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | [open](../../answers/legal-template-suggestion-accept.md) |
| legal-template-suggestion.create (Keep a tracked change to a template as a suggested change) | legal-template-suggestion.l.field | keep | a field a tracked placeholder names stays as it is, listed and used as before, until the suggestion is accepted | legal-template-suggestion.r.only-wording-is-suggested | [open](../../answers/legal-template-suggestion-create.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-field.l.template | keep | every field is kept with its name and example; Fields shows them read only | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.clone (Clone a template into a new draft) | legal-template-field.l.template | copy | the copy holds the same fields, with their names and examples, inside its own row; the original's fields are unchanged | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner | [open](../../answers/legal-template-clone.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-field.l.template | cascade | the fields go with the template's row | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the added a field kind on Template activity events (`kind.legal-template-activity.field-added`) | legal-template-field.add | [open](../../answers/legal-template-field-add.md) |
| the action Type into a template's wording, or rename it (`legal-template.update`) | legal-template-field.add | [open](../../answers/legal-template-field-add.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template-field.add | [open](../../answers/legal-template-field-add.md) |
| the deleted a field (also when Delete Placeholder took the last place) kind on Template activity events (`kind.legal-template-activity.field-deleted`) | legal-template-field.delete | [open](../../answers/legal-template-field-delete.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template-field.delete | [open](../../answers/legal-template-field-delete.md) |
| the deleted a field (also when Delete Placeholder took the last place) kind on Template activity events (`kind.legal-template-activity.field-deleted`) | legal-template-field.delete-placeholder | [open](../../answers/legal-template-field-delete-placeholder.md) |
| the renamed a field kind on Template activity events (`kind.legal-template-activity.field-renamed`) | legal-template-field.rename | [open](../../answers/legal-template-field-rename.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template-field.rename | [open](../../answers/legal-template-field-rename.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test on a field is shared by two or more rules.

## 9. Always-true rules

#### legal-template-field.r.a-field-is-a-name-and-an-example-only · A field this part makes is a name and an example, nothing more
**The system shall** give a field that this part makes (typed in brackets, made from the field list, or made by Clavia) a name and, only when Clavia makes it, an example value shown as a hint when someone fills the template in, and no field type, required flag or default; this part never writes the field's `from` (legal-template-field.f.from), which Intake's drafting as it stands still reads.

```rule
id: legal-template-field.r.a-field-is-a-name-and-an-example-only
ears: ubiquitous
uses: [legal-template-field.f.name, legal-template-field.f.example, legal-template-field.f.from]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-field-from-for-intake]
examples: [legal-template-field.x.counterparty-has-a-hint]
sources:
  - pm:request-2026-11-26-templates.md "Kept simple, as in the design: a field has a **name** and, when Clavia makes it, an **example value** shown as a hint when someone fills the template in"
  - pm:request-2026-11-26-templates.md "There is no field type, required flag or default."
```

```example
id: legal-template-field.x.counterparty-has-a-hint
rules: [legal-template-field.r.a-field-is-a-name-and-an-example-only]
case: n/a: an always-true rule, not a case
states: []
given:
  - Clavia made the field Counterparty with an example; Roger typed [Notice address] by hand
when: Priya reads the template's stored fields (the items of its field list)
then:
  - Counterparty holds an example; Notice address holds none
  - neither item holds a field type, a required flag or a default, and neither holds a `from`
  - read back: the template's stored field list, read again after a reload, holds exactly those two items as above
proof: none
```

#### legal-template-field.r.what-intake-does-with-a-field · What Intake does with a template's field: its document type's values fill the matching blanks
**When** Intake drafts a document from a template, **the system shall** fill the template's blanks from the fields of the request's document type: each document type in Intake has its own fields, some compulsory and some optional, the requester must fill the compulsory ones, and those values fill the template's matching blanks; a blank no value matches stays as its bracketed name (legal-template-field.r.an-empty-field-stays-as-its-bracketed-name). The filling is Intake's, not this part's: Templates adds no screen, setting or stored value for it, and a field made here stays a name and an example (legal-template-field.r.a-field-is-a-name-and-an-example-only).

```rule
id: legal-template-field.r.what-intake-does-with-a-field
feature: feat.use-template.scope.intake
ears: event
uses: [legal-template-field.f.name, legal-template-field.f.from, legal-template-field.r.an-empty-field-stays-as-its-bracketed-name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-field-from-for-intake]
examples: [legal-template-field.x.an-nda-request-fills-counterparty]
sources:
  - pm:answers.md "Intake's document type defines its fields, some compulsory and some optional; the requester must fill the compulsory ones, and those values fill the template's matching blanks when Intake drafts"
```

No rule of the Intake part holds a document type's fields yet (part-4 has none on document-type fields,
compulsory or optional); how a value is matched to a blank, and the form that asks for the compulsory
fields, are the Intake part's to write. This page says only what Intake does with a template's field.

```example
id: legal-template-field.x.an-nda-request-fills-counterparty
rules: [legal-template-field.r.what-intake-does-with-a-field]
case: n/a: a plain behaviour, not a case
states: []
given:
  - "Mutual NDA (UK)" is Published with the fields Counterparty and Notice address
  - in Intake, the NDA document type has Counterparty as a compulsory field and Notice address as an optional one
when: Priya raises an NDA request, fills Counterparty with Northwind Ltd and leaves Notice address empty, and Intake drafts the first document from the template
then:
  - Intake does not let her send the request until Counterparty is filled
  - the draft reads Northwind Ltd where the template has [Counterparty], and [Notice address] where she gave nothing
  - read back: the template's stored field list is unchanged, and no Templates screen shows the values Priya typed
proof: none
```

#### legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style · A field shows as a placeholder in the template's style
**The system shall** show each place a field is used as a placeholder in the template's placeholder style ([Counterparty], (Counterparty), {Counterparty}, {{Counterparty}} or «Counterparty»), in the wording, in its Word file, and in documents drafted from it.

```rule
id: legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style
ears: ubiquitous
uses: [legal-template-field.f.name, legal-template.f.placeholder-style]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.merge-fields]
sources:
  - pm:request-2026-11-26-templates.md "In the wording it shows as a **placeholder** in the template's placeholder style: [Counterparty]."
  - pm:request-2026-11-26-templates.md "Five styles, chosen under the Fields list; the choice restyles every placeholder in the template, in Word files and in documents drafted from it."
```

```example
id: legal-template-field.x.merge-fields
rules: [legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style]
case: n/a: an always-true rule, not a case
states: []
given:
  - "Order Form" uses Merge fields
when: Roger opens it, and Priya downloads it
then:
  - the wording reads «Customer» and «Start date», and so does the .docx
proof: none
```

#### legal-template-field.r.filling-a-field-once-fills-every-place · Filling a field once fills every place
**The system shall** let one field be used in many places in the wording, and fill every place when the field is filled once, when a document is drafted.

```rule
id: legal-template-field.r.filling-a-field-once-fills-every-place
ears: ubiquitous
uses: [legal-template-field.f.key]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.customer-four-times]
sources:
  - pm:request-2026-11-26-templates.md "One field can appear in many places; filling it once fills every place."
```

```example
id: legal-template-field.x.customer-four-times
rules: [legal-template-field.r.filling-a-field-once-fills-every-place]
case: n/a: an always-true rule, not a case
states: []
given:
  - [Customer] is used in four places of "Vendor MSA"
when: Priya fills Customer once and makes a draft
then:
  - all four places in the drafted document hold her value
proof: none
```

#### legal-template-field.r.every-bracket-style-makes-a-field · Every bracket style of the design makes a field
**When** the closing mark of any bracket style in the design is typed after a name, **the system shall** treat square brackets, parentheses, curly braces, double braces and merge-field marks alike, whatever style the template itself uses, so each makes a placeholder shown in the template's style; the field list still opens at the cursor on `[`, `{`, `{{` or `«`, and empty brackets make no field (legal-template-field.add.r.empty-brackets-and-two-at-once).

```rule
id: legal-template-field.r.every-bracket-style-makes-a-field
ears: event
uses: [legal-template.f.placeholder-style]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.thirty-days-in-parentheses]
sources:
  - pm:request-2026-11-26-templates.md "square brackets always work, plus the template's own style; parentheses never do, since legal wording is full of them;"
  - pm:request-2026-11-26-templates.md "the field list that opens when typing"
  - pm:answers.md "typing a name in any of the design's bracket styles - square brackets, parentheses, curly braces, double braces, merge-field marks - makes a field"
  - pm:answers.md "all bracket types in design should work"
```

```example
id: legal-template-field.x.thirty-days-in-parentheses
rules: [legal-template-field.r.every-bracket-style-makes-a-field]
case: bad-input
states: []
given:
  - "Vendor MSA" uses Curly braces
when: Roger types "(thirty days)", then "[Notice address]", then "{Cure period}"
then:
  - all three become placeholders, shown as {thirty days}, {Notice address} and {Cure period}, and all three are in the Fields list
proof: none
```

#### legal-template-field.r.parentheses-in-a-parentheses-template · Typed parentheses in a template whose style is Parentheses
**While** a template's Placeholder Style is Parentheses, **when** a person types a name in parentheses in its wording, **the system shall** make it a placeholder and a field, as every bracket style of the design does (legal-template-field.r.every-bracket-style-makes-a-field), and show it in parentheses.

```rule
id: legal-template-field.r.parentheses-in-a-parentheses-template
ears: complex
uses: [legal-template.f.placeholder-style, legal-template-field.r.every-bracket-style-makes-a-field]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.parentheses-style-and-a-typed-name]
sources:
  - pm:request-2026-11-26-templates.md "square brackets always work, plus the template's own style; parentheses never do, since legal wording is full of them;"
  - pm:request-2026-11-26-templates.md "2.6 Placeholder Style: Parentheses · (Counterparty)"
  - pm:answers.md "typing a name in any of the design's bracket styles - square brackets, parentheses, curly braces, double braces, merge-field marks - makes a field"
```

The request's typing rule said both "plus the template's own style" and "parentheses never do", and
Parentheses is one of the styles. Hitansh Chandra settled it on 2026-11-27: every bracket style of the
design makes a field, parentheses included, in every template.

```example
id: legal-template-field.x.parentheses-style-and-a-typed-name
rules: [legal-template-field.r.parentheses-in-a-parentheses-template]
case: bad-input
states: []
given:
  - "Supply Agreement" uses Parentheses, and its fields show as (Supplier) and (Effective date)
when: Roger types "(Delivery address)", then "[Delivery address]"
then:
  - "(Delivery address)" becomes a placeholder and Fields lists Delivery address
  - "[Delivery address]" places the same field again, shown as (Delivery address)
  - read back: Roger reloads the template page; Fields lists Delivery address once, used in 2 places
proof: none
```

#### legal-template-field.r.one-field-per-name · A template's fields never share a name
**The system shall** keep one field per name in a template: typing a name in brackets that a field already has places that field again, and a field is made only when no field has the name.

```rule
id: legal-template-field.r.one-field-per-name
ears: ubiquitous
uses: [legal-template-field.f.name]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.counterparty-again]
sources:
  - pm:request-2026-11-26-templates.md "the field is made if it does not exist, and appears in the Fields list."
  - pm:request-2026-11-26-templates.md "Two placeholders never share a name in one template"
```

```example
id: legal-template-field.x.counterparty-again
rules: [legal-template-field.r.one-field-per-name]
case: bad-input
states: []
given:
  - "Mutual NDA" has the field Counterparty, used twice
when: Roger types "[Counterparty]" in clause 9
then:
  - no new field is made; Counterparty reads "Used in 3 places"
proof: none
```

#### legal-template-field.r.how-field-names-are-compared · How two field names are compared
**When** a typed or renamed field name is compared with the template's other field names, **the system shall** treat names that differ only in upper and lower case or in spaces at the ends as the same name.

```rule
id: legal-template-field.r.how-field-names-are-compared
ears: event
uses: [legal-template-field.f.name]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.lower-case-counterparty]
sources:
  - pm:request-2026-11-26-templates.md "the field is made if it does not exist, and appears in the Fields list."
  - pm:answers.md "the same when they differ only in upper and lower case or spaces at the ends, as template names"
```

```example
id: legal-template-field.x.lower-case-counterparty
rules: [legal-template-field.r.how-field-names-are-compared]
case: bad-input
states: []
given:
  - "Mutual NDA" has the field Counterparty
when: Roger types "[counterparty ]"
then:
  - it places Counterparty and makes no second field
proof: none
```

#### legal-template-field.r.an-empty-field-stays-as-its-bracketed-name · An empty field stays as its name in brackets
**When** a document is drafted from a template with a field left empty, **the system shall** leave that field in the document as its name in brackets, for someone to fill by hand.

```rule
id: legal-template-field.r.an-empty-field-stays-as-its-bracketed-name
ears: event
uses: [legal-template-field.f.name]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.no-signatory-yet]
sources:
  - pm:request-2026-11-26-templates.md "An empty field stays in a drafted document as its name in brackets, for someone to fill by hand."
  - pm:request-2026-11-26-templates.md "Allowed with fields still empty; they stay as their bracketed names in the draft."
```

```example
id: legal-template-field.x.no-signatory-yet
rules: [legal-template-field.r.an-empty-field-stays-as-its-bracketed-name]
case: empty-input
states: []
given:
  - Priya fills every field of "Mutual NDA (UK)" but Our signatory
when: she presses Create Draft
then:
  - the drafted document reads "[Our signatory]" where the signatory goes
proof: none
```

#### legal-template-field.r.fields-list-in-the-order-they-first-appear · Fields are listed in the order they first appear
**The system shall** list a template's fields in the Fields tab one row per field, in the order each first appears in the wording, each with the bracket mark, its name, and how many places use it (legal-template-field.r.how-many-places-a-field-is-used); a field used nowhere comes after those that are used.

```rule
id: legal-template-field.r.fields-list-in-the-order-they-first-appear
ears: ubiquitous
uses: [legal-template-field.f.name, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.counterparty-first]
sources:
  - pm:request-2026-11-26-templates.md "One row per field, in the order they first appear: the bracket mark, the name, and how many places it is used ("
```

```example
id: legal-template-field.x.counterparty-first
rules: [legal-template-field.r.fields-list-in-the-order-they-first-appear]
case: n/a: an always-true rule, not a case
states: []
given:
  - the wording uses [Counterparty] in clause 1 and [Effective date] in clause 2, and Clavia made Notice address, used nowhere yet
when: Roger opens Fields
then:
  - the rows read Counterparty, Effective date, Notice address
proof: none
```

#### legal-template-field.r.how-many-places-a-field-is-used · How many places a field is used
**The system shall** count each field's placeholders in the wording when it is shown and read the count as "Not in the document yet" for none, "Used once" for one, and "Used in N places" for more.

```rule
id: legal-template-field.r.how-many-places-a-field-is-used
ears: ubiquitous
uses: [legal-template-field.f.key, legal-template.f.blocks]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.three-counts]
sources:
  - pm:request-2026-11-26-templates.md "One row per field, in the order they first appear: the bracket mark, the name, and how many places it is used ("
  - pm:request-2026-11-26-templates.md "Not in the document yet"
```

```example
id: legal-template-field.x.three-counts
rules: [legal-template-field.r.how-many-places-a-field-is-used]
case: figures
states: []
given:
  - Counterparty is used 4 times, Effective date once, and Notice address nowhere
when: Roger opens Fields
then:
  - they read "Used in 4 places", "Used once" and "Not in the document yet"
proof: none
```

#### legal-template-field.r.a-selected-field-lights-every-place · A selected field lights every place it is used
**When** a person clicks a field's row in the Fields tab, **the system shall** select the field, light every place it is used, show the strip above the wording, which is hidden while no field is selected (no typing hint since dec.2026-12-03.template-page-has-no-typing-hint), reading "[Name] is used in N places" with "k of N" and ↑ ↓ to step through the places, and unselect it on × "Done (Esc)" or Escape.

```rule
id: legal-template-field.r.a-selected-field-lights-every-place
ears: event
uses: [legal-template-field.f.name]
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-field.x.stepping-through-customer]
sources:
  - pm:request-2026-11-26-templates.md "lights every place it is used; the hint then reads"
  - pm:request-2026-11-26-templates.md "and ↑ ↓ to step through them, and ×"
  - pm:request-2026-11-26-templates.md "Clicking a row selects the field (9.4)."
```

```example
id: legal-template-field.x.stepping-through-customer
rules: [legal-template-field.r.a-selected-field-lights-every-place]
case: keyboard
states: []
given:
  - [Customer] is used in 4 places
when: Roger clicks Customer in Fields, presses ↓ twice, then Escape
then:
  - all four places light, the strip above the wording reads "[Customer] is used in 4 places" and "1 of 4", then "3 of 4"
  - Escape unselects it and the strip above the wording hides again
proof: none
```

#### legal-template-field.r.an-example-is-never-a-deal-value · An example is never a value from a deal
**When** Clavia gives a field an example, **the system shall** make up an example of the same kind ("e.g. Northwind Ltd" for a company), and never use a value read from a person's file, a signed contract or a description.

```rule
id: legal-template-field.r.an-example-is-never-a-deal-value
ears: event
uses: [legal-template-field.f.example]
cases: []
states: []
status: decided
decision: dec.2026-11-27.a-field-example-is-made-up
questions: []
examples: [legal-template-field.x.an-example-from-a-signed-nda]
sources:
  - pm:request-2026-11-26-templates.md "It never keeps a **deal's own values** (names, addresses, dates, amounts, signatures) in a template's wording."
  - pm:answers.md "a made-up example of the same kind; never a value read from a person's file, a signed contract or a description"
```

```example
id: legal-template-field.x.an-example-from-a-signed-nda
rules: [legal-template-field.r.an-example-is-never-a-deal-value]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace uploads "Acme NDA – signed.pdf", signed with Acme Robotics GmbH
when: Clavia makes the field Counterparty
then:
  - its example is a made-up company name, and "Acme Robotics GmbH" is in neither the wording nor the example
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-template-field.add | pm:request-2026-11-26-templates.md "the field is made if it does not exist, and appears in the Fields list." |
| update | legal-template-field.rename | pm:request-2026-11-26-templates.md "Renames every placeholder." |
| delete | legal-template-field.delete | pm:request-2026-11-26-templates.md "removes the field; each of its placeholders turns back into the field's name as plain words." |
| archive | n/a: a field has no archive; archiving its template keeps it, read only | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| restore | n/a: a deleted field comes back only by Undo while its message shows (legal-template.r.what-undo-takes-back), or with its template's older version (legal-template.restore-a-version) | pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing." |
| move | n/a: a field belongs to the one template that holds it | pm:request-2026-11-26-templates.md "A field is a named blank." |
| copy | n/a: a field is never copied by itself; a clone carries the template's fields (legal-template.clone) | pm:request-2026-11-26-templates.md "with the wording, fields, details and placeholder style." |
| merge | n/a: two fields are never merged; a template's fields never share a name (legal-template-field.r.one-field-per-name) | pm:request-2026-11-26-templates.md "Two placeholders never share a name in one template" |
| delete a placeholder | legal-template-field.delete-placeholder | pm:request-2026-11-26-templates.md "(removes that one place; when it was the last place, the field goes too)." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template-field.history.none | n/a: no history row is about a field alone; adding, renaming and deleting one write the template's Activity lines legal-template.history.field-added, legal-template.history.field-renamed and legal-template.history.field-deleted | n/a: those lines are the template's history rows, on its page | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: no history row exists | pm:request-2026-11-26-templates.md "added, renamed or deleted a field" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template-field.keep.with-its-template | A field is kept as long as its template holds it: until it is deleted, or its last placeholder is deleted with Delete Placeholder, or its template is deleted (legal-template.delete.r.what-a-delete-takes). A version keeps its own copy of the fields as they stood at Publish (legal-template-version.f.fields). A field holds no personal value, since its example is made up (dec.2026-11-27.a-field-example-is-made-up) | n/a: no duty on the goals page names a template | pm:request-2026-11-26-templates.md "removes the field; each of its placeholders turns back into the field's name as plain words." |

## 13. Conflicts
None: no two sources disagree about fields. The prototype's "suggested field" marks and Keep All are
not written: the request keeps no suggested mark and no Keep All.

## 14. Open questions

```question
id: q.legal-template-field-from-for-intake
blocks: [legal-template-field.f.from]
ask: For the Intake owners. A field's `from` names the request property that fills its blank when Intake drafts from the template, and Intake's drafting as it stands reads it. A field made in Templates has a name and an example only, so its `from` is empty. When Intake drafts from such a template, should it keep reading `from` for the blanks it can fill, and fill the rest from the values it is given?
options: [Intake keeps reading `from` for the blanks it can fill, and fills a blank with an empty `from` from the values it is given, as today | Intake matches a blank with an empty `from` to a request property of the same name | Templates lets the owner or a Legal Admin set a field's `from`]
recommended: Intake keeps reading `from` for the blanks it can fill, and fills a blank with an empty `from` from the values it is given, as today
default_if_no_answer: Intake keeps reading `from` for the blanks it can fill, and fills a blank with an empty `from` from the values it is given, as today
door: two-way
level: edge
who: [product]
status: answered
answer: not one of the options, in the PM's own words: Intake's document type has its fields, some compulsory and some optional; the requester must fill the compulsory ones, and those values fill the template's matching blanks when Intake drafts (legal-template-field.r.what-intake-does-with-a-field), Hitansh Chandra on 2026-11-28 - pm:answers.md "Intake's document type defines its fields, some compulsory and some optional; the requester must fill the compulsory ones, and those values fill the template's matching blanks when Intake drafts"
```

Recommended because it is Intake's drafting as it stands (section 12 is the Intake part's, Hitansh
Chandra, 2026-11-27), and it changes nothing a template made here stores.

```question
id: q.legal-template-field-stays-in-the-row
blocks: [legal-template-field.f.key, legal-template-field.f.name, legal-template-field.f.example, legal-template-field.l.template]
ask: Do a template's fields stay a list inside the template's row (`fieldList`), as today, or become rows of their own?
options: [they stay in the row: each item a name, an example and a key, and each version keeps its own copy | rows of their own, each naming its template, and a version names the field rows it used]
recommended: they stay in the row: each item a name, an example and a key, and each version keeps its own copy
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "they stay in the row: each item a name, an example and a key, and each version keeps its own copy". Carried by dec.2026-11-29.template-fields-stay-in-the-row
```

```question
id: q.legal-template-field-names-match-how
blocks: [legal-template-field.r.how-field-names-are-compared]
ask: When are two field names the same name: when typing [Name] in the wording, and when renaming a field to a name another field has?
options: [the same when they differ only in upper and lower case or spaces at the ends, as template names; a rename to a taken name is refused and the old name stays | only when they are exactly the same | the same as the first, and a rename to a taken name joins the two fields into one]
recommended: the same when they differ only in upper and lower case or spaces at the ends, as template names; a rename to a taken name is refused and the old name stays
default_if_no_answer: the same when they differ only in upper and lower case or spaces at the ends, as template names; a rename to a taken name is refused and the old name stays
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the same when they differ only in upper and lower case or spaces at the ends, as template names"
```

```question
id: q.legal-template-field-example-is-never-a-deal-value
blocks: [legal-template-field.r.an-example-is-never-a-deal-value, legal-template-field.f.example]
ask: A field Clavia makes has an example shown as a hint ("e.g. Northwind Ltd"). Where may Clavia take it from? A value read from an uploaded or signed contract is a real deal's value, kept in the template for everyone who uses it.
options: [a made-up example of the same kind; never a value read from a person's file, a signed contract or a description | the value read from the file the template was made from | no example for a field made from a file; a made-up one for a description]
recommended: a made-up example of the same kind; never a value read from a person's file, a signed contract or a description
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "a made-up example of the same kind; never a value read from a person's file, a signed contract or a description". Carried by dec.2026-11-27.a-field-example-is-made-up
```

```question
id: q.legal-template-field-parentheses-style-and-typed-parentheses
blocks: [legal-template-field.r.parentheses-in-a-parentheses-template]
ask: A typed name in brackets becomes a field when the brackets are square or in the template's own style, but "parentheses never do". In a template whose Placeholder Style is Parentheses, does typing "(Delivery address)" make a field?
options: [no: in that template only square brackets make a field, and fields show in parentheses (recommended) | yes: in that template parentheses make a field too, so every typed "(...)" with a name in it becomes one | Parentheses is offered as a style for showing fields only, and the person is told typed parentheses stay as words]
recommended: no: in that template only square brackets make a field, and fields show in parentheses
default_if_no_answer: no: in that template only square brackets make a field, and fields show in parentheses
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: every bracket style in the design makes a field, parentheses included, Hitansh Chandra on 2026-11-27 - pm:answers.md "typing a name in any of the design's bracket styles - square brackets, parentheses, curly braces, double braces, merge-field marks - makes a field"
```

Recommended because the request gives the reason for "parentheses never do": legal wording is full of
them, and that is as true in a template that shows its fields in parentheses.

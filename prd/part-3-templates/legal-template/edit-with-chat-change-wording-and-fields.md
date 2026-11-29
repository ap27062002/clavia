---
id: legal-template.edit-with-chat-change-wording-and-fields
kind: action
thing: legal-template
verb: domain
title: Change a template's wording, fields or name by asking Clavia
feature: feat.template-edit-with-chat.scope.asks
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.start-editing-with-chat]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.edit-with-chat.r.ask-reword-a-clause -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause, legal-template.edit-with-chat.r.ask-remove-a-section -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section, legal-template.edit-with-chat.r.ask-move-a-section -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section, legal-template.edit-with-chat.r.ask-add-a-field -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field, legal-template.edit-with-chat.r.ask-rename-a-field -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field, legal-template.edit-with-chat.r.ask-remove-a-field -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field, legal-template.edit-with-chat.r.ask-turn-text-into-a-field -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field, legal-template.edit-with-chat.r.ask-write-a-value-in -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in, legal-template.edit-with-chat.r.ask-change-a-written-value -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value, legal-template.edit-with-chat.r.ask-rename-the-template -> legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template, legal-template.edit-with-chat.x.remove-the-publicity-section -> legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-publicity-section, legal-template.edit-with-chat.x.fields-in-one-message -> legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message, legal-template.edit-with-chat.x.remove-the-region-field -> legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-region-field, legal-template.edit-with-chat.x.make-the-cap-24-months -> legal-template.edit-with-chat-change-wording-and-fields.x.make-the-cap-24-months, legal-template.edit-with-chat.x.rename-to-a-taken-name -> legal-template.edit-with-chat-change-wording-and-fields.x.rename-to-a-taken-name, legal-template.edit-with-chat.t.changed-a-section -> legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-section, legal-template.edit-with-chat.t.removed-a-section -> legal-template.edit-with-chat-change-wording-and-fields.t.removed-a-section, legal-template.edit-with-chat.t.moved-a-section -> legal-template.edit-with-chat-change-wording-and-fields.t.moved-a-section, legal-template.edit-with-chat.t.added-a-field -> legal-template.edit-with-chat-change-wording-and-fields.t.added-a-field, legal-template.edit-with-chat.t.renamed-a-field -> legal-template.edit-with-chat-change-wording-and-fields.t.renamed-a-field, legal-template.edit-with-chat.t.what-should-stand -> legal-template.edit-with-chat-change-wording-and-fields.t.what-should-stand, legal-template.edit-with-chat.t.turned-into-a-field -> legal-template.edit-with-chat-change-wording-and-fields.t.turned-into-a-field, legal-template.edit-with-chat.t.wrote-a-value-in -> legal-template.edit-with-chat-change-wording-and-fields.t.wrote-a-value-in, legal-template.edit-with-chat.t.changed-a-value -> legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-value, legal-template.edit-with-chat.t.renamed-template -> legal-template.edit-with-chat-change-wording-and-fields.t.renamed-template, legal-template.edit-with-chat.t.name-taken -> legal-template.edit-with-chat-change-wording-and-fields.t.name-taken]
---

# Change a template's wording, fields or name by asking Clavia

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-edit-with-chat-change-wording-and-fields.md](../../answers/legal-template-edit-with-chat-change-wording-and-fields.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-edit-with-chat, the asks that reword a clause, remove or move a section, add, rename, remove or make a field, write or change a value, or rename the template are an action of their own, run by legal-template.start-editing-with-chat.

## 2. Rules

### What Clavia does with each kind of ask

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause · Reword a clause
**When** the person asks to reword a clause ("make confidentiality mutual", "shorten the indemnity"), **the system shall** rewrite that clause only, in the template's language and jurisdiction, and reply "Changed **<section>**: <one-line summary of what changed>." (legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-section).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause
ears: event
uses: [legal-template.f.blocks, legal-template.f.language, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual, legal-template.edit-with-chat-land-the-change.x.matt-asks-to-shorten-the-indemnity]
sources:
  - pm:request-2026-11-26-templates.md "Rewrites that clause only, in the template's language and jurisdiction"
  - pm:request-2026-11-26-templates.md "<one-line summary of what changed>."
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section · Remove a section
**When** the person asks to remove a section, **the system shall** remove its heading and its paragraphs, remove too each field used only there (legal-template-field.delete), and reply "Removed **<heading>** and its N paragraphs. <Fields> were only used there and are removed too." (legal-template.edit-with-chat-change-wording-and-fields.t.removed-a-section).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-publicity-section]
sources:
  - pm:request-2026-11-26-templates.md "Removes the heading and its paragraphs; fields used only there are removed too"
  - pm:request-2026-11-26-templates.md "and its N paragraphs. <Fields> were only used there and are removed too."
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section · Move a section
**When** the person asks to move a section, **the system shall** move it, and reply "Moved **<heading>** after **<heading>**." (legal-template.edit-with-chat-change-wording-and-fields.t.moved-a-section).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-publicity-section]
sources:
  - pm:request-2026-11-26-templates.md "Moved **<heading>** after **<heading>**."
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field · Add a field
**When** the person asks to add a field ("add a field for the notice address"), **the system shall** start legal-template-field.add with the placeholder where it belongs, or, with no clear place, in the most relevant paragraph, saying which; and reply "Added **[Notice address]** in **<section>**." (legal-template.edit-with-chat-change-wording-and-fields.t.added-a-field).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Puts the placeholder where it belongs; if there is no clear place, adds it to the most relevant paragraph and says which"
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field · Rename a field
**When** the person asks to rename a field, **the system shall** start legal-template-field.rename, renaming it in every place, and reply "Renamed [Counterparty] to [Other party] in N places." (legal-template.edit-with-chat-change-wording-and-fields.t.renamed-a-field).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Renames it everywhere"
  - pm:request-2026-11-26-templates.md "Renamed [Counterparty] to [Other party] in N places."
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field · Remove a field: Clavia asks what stands instead
**When** the person asks to remove a field, **the system shall** first ask, on one needed question card (kind.template-card.replace-a-field), "What should stand where [<field>] was?" (legal-template.edit-with-chat-change-wording-and-fields.t.what-should-stand) with Its name as plain text · A value you type (Something else) · Remove the sentence it's in (B10.4's words, not B3.4's shorter Its name as text · A value you type · Remove the sentence), and then start legal-template-field.delete with that answer standing in each place.

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-card-words-differ]
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-region-field]
sources:
  - pm:request-2026-11-26-templates.md "Asks what should stand instead (question card, §B10.4)"
  - pm:request-2026-11-26-templates.md "What should stand where [<field>] was?"
  - pm:request-2026-11-26-templates.md "Its name as plain text · A value you type (Something else) · Remove the sentence it's in."
  - pm:answers.md "B10.4 for Replace a field and the Undo clash"
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field · Turn written text into a field
**When** the person asks to turn written text into a field ("make the 30 days to pay a field"), **the system shall** start legal-template-field.add with a new field standing in every place the matching value is written, and reply "**[Payment days]** now stands where 30 days was, in 2 places." (legal-template.edit-with-chat-change-wording-and-fields.t.turned-into-a-field).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Replaces every matching value with a new field"
  - pm:request-2026-11-26-templates.md "now stands where 30 days was, in 2 places."
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in · Write a value in
**When** the person asks to write a value in ("write England and Wales into governing law"), **the system shall** put the value in every place of the field and start legal-template-field.delete for the field, and reply "Governing law now reads England and Wales; the field is gone." (legal-template.edit-with-chat-change-wording-and-fields.t.wrote-a-value-in).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Replaces the field with the value everywhere"
  - pm:request-2026-11-26-templates.md "Governing law now reads England and Wales; the field is gone."
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value · Change a written value
**When** the person asks to change a value written in the wording ("make the cap 24 months"), **the system shall** change it, and reply "Liability cap is now 24 months of fees." (legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-value).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.make-the-cap-24-months]
sources:
  - pm:request-2026-11-26-templates.md "Liability cap is now 24 months of fees."
```

#### legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template · Rename the template; a published name is never taken twice
**When** the person asks to rename the template, **the system shall** rename it and reply "Renamed to **<name>**." (legal-template.edit-with-chat-change-wording-and-fields.t.renamed-template). A template that is not Published keeps the new name whatever other templates are called, and Publish checks it (legal-template.update.r.when-a-new-name-is-checked); **if** the template is Published and the new name is another Published template's name (legal-template.c.name-is-free, legal-template.update.r.renaming-a-published-template), **then the system shall** refuse the rename at once and reply "<name> is already a published template's name. Pick another." (legal-template.edit-with-chat-change-wording-and-fields.t.name-taken).

```rule
id: legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template
ears: complex
uses: [legal-template.f.title, legal-template.c.name-is-free]
cases: [bad-input]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-when-a-new-name-is-checked, q.legal-template-renaming-a-published-template]
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.rename-to-a-taken-name, legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Renames it (published names must be unique: a clash is refused)"
  - pm:request-2026-11-26-templates.md "is already a published template's name. Pick another."
  - pm:answers.md "the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name"
  - pm:answers.md "renaming a Published template to another Published template's name is refused at once"
```

## 3. Examples

```example
id: legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-publicity-section
rules: [legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section, legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section]
case: happy
states: [legal-template.s.draft]
given:
  - "Mutual NDA" has a Publicity section of 2 paragraphs, the only place [Press contact] is used
when: Grace types "remove publicity", then "move Non-solicitation after Confidentiality"
then:
  - the replies read "Removed Publicity and its 2 paragraphs. Press contact was only used there and is removed too." and "Moved Non-solicitation after Confidentiality."
  - read back: the template after a reload has no Publicity section and no Press contact field, and Non-solicitation follows Confidentiality
proof: none
```

```example
id: legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes, legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in]
case: part-done
states: [legal-template.s.draft]
given:
  - "Supply Agreement" holds [Counterparty] in 6 places, "30 days" to pay in 2, and a [Governing law] field
when: Grace types "add a field for the notice address, rename Counterparty to Other party, make the 30 days to pay a field, and write England and Wales into governing law"
then:
  - the reply has one line per change: "Added [Notice address] in Notices.", "Renamed [Counterparty] to [Other party] in 6 places.", "[Payment days] now stands where 30 days was, in 2 places.", "Governing law now reads England and Wales; the field is gone."
  - read back: the Fields tab after a reload lists Notice address, Other party and Payment days, and no Governing law
proof: none
```

```example
id: legal-template.edit-with-chat-change-wording-and-fields.x.remove-the-region-field
rules: [legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field]
case: happy
states: [legal-template.s.draft]
given:
  - "DPA (EU)" has a [Region] field in 2 places
when: Grace types "remove the Region field"
then:
  - the card asks "What should stand where [Region] was?" with Its name as plain text · A value you type · Remove the sentence it's in
  - she types "the European Economic Area"; both places now read it
  - read back: the Fields tab after a reload has no Region field
proof: none
```

```example
id: legal-template.edit-with-chat-change-wording-and-fields.x.make-the-cap-24-months
rules: [legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value]
case: happy
states: [legal-template.s.draft]
given:
  - "Customer MSA" caps liability at 12 months of fees
when: Grace types "make the cap 24 months"
then:
  - the reply reads "Liability cap is now 24 months of fees." then "Saved in the draft, not yet published."
  - read back: the liability clause after a reload reads 24 months of fees
proof: none
```

```example
id: legal-template.edit-with-chat-change-wording-and-fields.x.rename-to-a-taken-name
rules: [legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template]
case: bad-input
states: [legal-template.s.draft, legal-template.s.published]
given:
  - "Mutual NDA (UK)" and "Partner NDA" are published; Grace owns Partner NDA and a never-published draft "Mutual NDA (2)"
when: in Mutual NDA (2)'s conversation Grace types "rename it to Mutual NDA (UK)", and in Partner NDA's conversation she types "rename it to Mutual NDA (UK)"
then:
  - the draft is renamed: "Renamed to Mutual NDA (UK)."; its Publish will refuse the taken name until it is renamed
  - Partner NDA's rename is refused at once: "Mutual NDA (UK) is already a published template's name. Pick another."
  - read back: the Templates list after a reload shows the draft as "Mutual NDA (UK)", the published "Mutual NDA (UK)", and "Partner NDA" unchanged
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-editing-with-chat.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-editing-with-chat, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.edit-with-chat-change-wording-and-fields.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.edit-with-chat-change-wording-and-fields.k.copy | copy | n/a: an edit changes one template; copying is legal-template.clone, and a new template for another country or language is legal-template.start-reworking-with-chat |
| legal-template.edit-with-chat-change-wording-and-fields.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat-change-wording-and-fields.k.who-may | who-may | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.edit-with-chat-change-wording-and-fields.k.time | time | n/a: the change is made when Clavia's reply ends; nothing waits on a clock |
| legal-template.edit-with-chat-change-wording-and-fields.k.deleted-link | deleted-link | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.edit-with-chat-change-wording-and-fields.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask), so no edit starts with no words; words Clavia cannot read as a change are legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |
| legal-template.edit-with-chat-change-wording-and-fields.k.server-check | server-check | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.edit-with-chat-change-wording-and-fields.k.outside-value | outside-value | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat-change-wording-and-fields.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-section | screen.bot-turn | Changed <section>: <one-line summary of what changed>. | that clause only was rewritten, in the template's language and jurisdiction | legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.removed-a-section | screen.bot-turn | Removed <heading> and its N paragraphs. <Fields> were only used there and are removed too. | the heading, its paragraphs and the fields used only there are gone from the draft | legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.moved-a-section | screen.bot-turn | Moved <heading> after <heading>. | the section now sits after the named one | legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.added-a-field | screen.bot-turn | Added [Notice address] in <section>. | a new field stands in that section; with no clear place, the reply names the paragraph it chose | legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.renamed-a-field | screen.bot-turn | Renamed [Counterparty] to [Other party] in N places. | the field and every place of it carry the new name | legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.what-should-stand | screen.question-card | What should stand where [<field>] was? | asked before a field is removed; its options are its name as plain text, a value typed, or removing the sentence, in B10.4's words, not B3.4's (the title is the same in both) | legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.turned-into-a-field | screen.bot-turn | [Payment days] now stands where 30 days was, in 2 places. | every place the value was written now holds the new field | legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.wrote-a-value-in | screen.bot-turn | Governing law now reads England and Wales; the field is gone. | the value is written in every place and the field is deleted | legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.changed-a-value | screen.bot-turn | Liability cap is now 24 months of fees. | the written value is changed where it stands | legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.renamed-template | screen.bot-turn | Renamed to <name>. | the template's name is changed in the list, the header and the document | legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template | yes |
| legal-template.edit-with-chat-change-wording-and-fields.t.name-taken | screen.bot-turn | <name> is already a published template's name. Pick another. | a Published template's rename to another Published template's name is refused at once and the name stays; a template that is not Published keeps the new name, and Publish checks it | legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template | yes |

## 8. Open questions
None of its own.

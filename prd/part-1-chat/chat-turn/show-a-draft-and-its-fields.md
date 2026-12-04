---
id: chat-turn.show-a-draft-and-its-fields
kind: action
thing: chat-turn
verb: domain
title: Show a draft or a redline, with the panel of fields it was built from
feature: feat.chat-how-it-asks.scope.the-draft-and-its-fields
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Show a draft or a redline, with the panel of fields it was built from

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-show-a-draft-and-its-fields.md](../../answers/chat-turn-show-a-draft-and-its-fields.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia opens a draft or a redline as a page in a panel beside the chat, and, for a draft, a panel of
the fields it was built from to the left of it. Every filled value is underlined in the ink of where
it came from, so a value read out of their file never looks like one of ours and a gap nobody has
answered never looks filled. The field panel and the page are bound both ways: focusing a field
shows every place its value landed, and typing in a field rewrites the document.

A redline uses two muted inks instead, one for an insertion and one for a deletion, so two hands in
one document are still two hands.

**Nothing of this is built**, and the document names, values and counts in her PRD are sample data.
What is in the draft is the drafting flow's own (chat-thread.draft-from-a-template,
chat-thread.draft-from-a-file-of-values); where the panel sits beside the chat is
canvas.lay-out-the-chat-and-the-panel. This page is the page and its field panel.

**Measurements come from the reference design, not from the prototype.** Where her PRD and the
design artifact disagree on a measurement the artifact wins, and what the prototype does beyond the
artifact is marked as the prototype's: a green ink for a typed value, a live count of filled
fields, a 280px panel, groups, hiding the panel below 640px, and a source line under a focused row.

## 2. Rules

#### chat-turn.show-a-draft-and-its-fields.r.the-page-opens-in-a-panel-at-640px · The draft opens as a page in a panel, 640px wide with 16px corners
**When** a draft or a redline is opened from the chat, **the system shall** show it as a page 640px wide with 16px corners on a cool-grey surround, with a serif title.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.the-page-opens-in-a-panel-at-640px
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open]
sources:
  - pm:request-2026-12-02-chat-flows.md "a page 640px wide with 16px corners on a cool-grey surround, serif title"
  - pm:request-2026-12-02-chat-flows.md "Where this PRD and the artifact disagree on a measurement, the artifact wins and the PRD is corrected"
```

#### chat-turn.show-a-draft-and-its-fields.r.a-narrow-panel-gives-its-margins-back · In a narrow panel the page gives its margins back rather than squeezing the text
**While** the panel is too narrow for the page at its full width, **the system shall** take the width out of the page's margins and **shall not** squeeze the text.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.a-narrow-panel-gives-its-margins-back
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: [q.chat-asks-draft-panel-below-640px]
examples: [chat-turn.show-a-draft-and-its-fields.x.a-narrow-panel-keeps-the-text]
sources:
  - pm:request-2026-12-02-chat-flows.md "In a narrow panel the page gives its margins back instead of squeezing the text."
```

#### chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source · Each filled value is underlined in the ink of where it came from
**When** the page is drawn, **the system shall** underline each filled value in the ink of its source: their file in blue, our standard in grey, and a field nobody has answered in amber on a ground and in square brackets.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open]
sources:
  - pm:request-2026-12-02-chat-flows.md "Each filled value is underlined in the colour of its source (blue their file, grey our standard, amber on a ground in square brackets for a gap)."
  - pm:request-2026-12-02-chat-flows.md "Meaning has fixed colours."
  - pm:request-2026-12-02-chat-flows.md "The same meaning has the same colour on every surface."
```

**Why the ink is the point.** Her fifteenth principle is that every value says where it came from,
and her second is that a value nobody has answered stays a marked blank: the amber gap in square
brackets is what makes a gap impossible to read as a value
(pm:request-2026-12-02-chat-flows.md "Never invent a value.").

#### chat-turn.show-a-draft-and-its-fields.r.the-rule-is-drawn-under-the-type-and-never-as-a-link · The rule is drawn under the line of type, and never looks like a link
**The system shall** draw the ink as a rule under the line of type, and **shall not** draw it as a hyperlink.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.the-rule-is-drawn-under-the-type-and-never-as-a-link
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open]
sources:
  - pm:request-2026-12-02-chat-flows.md "The rule is drawn under the line of type, not as a hyperlink."
```

#### chat-turn.show-a-draft-and-its-fields.r.a-redline-uses-two-muted-inks · A redline uses two muted inks, and ours is darker than theirs
**When** the page is a redline, **the system shall** show an insertion in a muted green and a deletion in a muted brick, never in a blue of the word processor's own and never in a warning red, and **shall** draw our marks a shade darker than theirs.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.a-redline-uses-two-muted-inks
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.a-redline-shows-two-hands]
sources:
  - pm:request-2026-12-02-chat-flows.md "Redlines: insertion #2f6b47, deletion #a0503d, never Word's blue or a warning red."
  - pm:request-2026-12-02-chat-flows.md "Ours is a shade darker than theirs, so two hands in one document are still two hands."
```

The two inks are tokens of the design system and never typed-in colours
(pm:request-2026-12-02-chat-flows.md "No raw colours.").

#### chat-turn.show-a-draft-and-its-fields.r.the-field-panel-is-one-flat-list-to-the-left · The field panel is one flat list to the left, 264px by default and draggable
**When** the page is a draft, **the system shall** show a panel of its fields to the left, 264px wide by default and draggable, as one flat list with one row per field holding its label and its value as something that can be typed into.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.the-field-panel-is-one-flat-list-to-the-left
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open]
sources:
  - pm:request-2026-12-02-chat-flows.md "Field panel: to the left, 264px by default and draggable; one flat list, one row per field with its label and an editable value."
  - pm:request-2026-12-02-chat-flows.md "One flat list of fields, no groups, one row each: its label and the value as something you can type."
```

#### chat-turn.show-a-draft-and-its-fields.r.the-panel-and-the-page-are-bound-both-ways · The panel and the page are bound both ways
**When** a field is focused, **the system shall** highlight and scroll to every place that value landed in the page, and **when** a field is typed into, **shall** rewrite the document where it landed.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.the-panel-and-the-page-are-bound-both-ways
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.focusing-a-field-finds-its-value]
sources:
  - pm:request-2026-12-02-chat-flows.md "Bound both ways: focusing a field highlights and scrolls to every place its value landed; typing rewrites the document; emptying a field restores the amber gap."
  - pm:request-2026-12-02-chat-flows.md "Needs: fields[{key, label, value, source}], the document with each value wrapped in a span keyed to its field."
```

#### chat-turn.show-a-draft-and-its-fields.r.emptying-a-field-puts-the-amber-gap-back · Emptying a field puts the amber gap back, and typing the original value back restores its source
**If** a field is emptied, **then the system shall** put the amber gap back where its value stood, and **when** the original value is typed back in, **shall** restore that value's original source.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.emptying-a-field-puts-the-amber-gap-back
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.emptying-a-field-brings-the-gap-back, chat-turn.show-a-draft-and-its-fields.x.focusing-a-field-finds-its-value]
sources:
  - pm:request-2026-12-02-chat-flows.md "Emptying a field puts the amber gap back; typing the original value back restores its original source."
```

#### chat-turn.show-a-draft-and-its-fields.r.a-typed-value-keeps-the-ink-of-what-it-replaced · A typed value keeps the ink of the source it replaced
**When** a person types over a filled value, **the system shall** keep the ink of the source that value replaced and **shall not** give a typed value an ink of its own.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.a-typed-value-keeps-the-ink-of-what-it-replaced
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: [q.chat-asks-draft-a-typed-value-is-marked]
examples: [chat-turn.show-a-draft-and-its-fields.x.a-typed-value-keeps-the-ink]
sources:
  - pm:request-2026-12-02-chat-flows.md "The artifact shows no colour for a typed value: it keeps the rule of the source it replaced."
  - pm:request-2026-12-02-chat-flows.md "A green rule for typed values and a live"
```

**The green ink is the prototype's own.** She marks it, with the live count, as what the prototype
does beyond the artifact, and the artifact wins. Whether a typed value should be marked at all is
q.chat-asks-draft-a-typed-value-is-marked, because a value the lawyer typed is a third kind of
source and her panel has a word for it.

#### chat-turn.show-a-draft-and-its-fields.r.a-row-says-where-its-value-came-from · A field row says where its value came from
**While** a field row has focus, **the system shall** say under it where that value came from.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.a-row-says-where-its-value-came-from
ears: state
uses: []
cases: []
states: []
status: unknown
decision: none
level: edge
questions: [q.chat-asks-draft-the-source-line-on-a-row]
examples: [chat-turn.show-a-draft-and-its-fields.x.a-focused-row-says-where-its-value-came-from]
sources:
  - pm:request-2026-12-02-chat-flows.md "The artifact shows no source line on a row; the prototype adds one under the row while it has focus"
```

**The prototype goes beyond the artifact here.** The artifact shows no source line at all, so this
is the prototype's way and the question carries it, with the prototype's way recommended.

#### chat-turn.show-a-draft-and-its-fields.r.the-count-of-what-was-filled-is-in-the-reply · How many fields were filled is said in the reply, not counted live in the panel
**The system shall** say how many of the draft's fields were filled in the chat reply, and **shall not** keep a live count in the field panel.

```rule
id: chat-turn.show-a-draft-and-its-fields.r.the-count-of-what-was-filled-is-in-the-reply
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.show-a-draft-and-its-fields.x.a-typed-value-keeps-the-ink]
sources:
  - pm:request-2026-12-02-chat-flows.md "whose count is fixed in the chat reply"
  - pm:request-2026-12-02-chat-flows.md "Prototype only: groups, the source line, the green rule for typed values, the live count, 280px, hiding below 640px."
```

## 3. Examples

```example
id: chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open
rules: [chat-turn.show-a-draft-and-its-fields.r.the-page-opens-in-a-panel-at-640px, chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source, chat-turn.show-a-draft-and-its-fields.r.the-rule-is-drawn-under-the-type-and-never-as-a-link, chat-turn.show-a-draft-and-its-fields.r.the-field-panel-is-one-flat-list-to-the-left]
case: time
states: []
given:
  - a draft built from a sheet of values and our own standard wording, with one field nobody has answered
when: the person opens it from the chat
then:
  - the page opens in the panel at 640px with 16px corners on a cool-grey surround
  - the values read out of their sheet are underlined in blue, ours in grey, and the unanswered field stands in square brackets with an amber rule on a ground
  - each rule sits under the line of type and none of them looks like a link
  - the fields are one flat list to the left, 264px wide, one row each, with the values typeable
proof: none
```

```example
id: chat-turn.show-a-draft-and-its-fields.x.a-narrow-panel-keeps-the-text
rules: [chat-turn.show-a-draft-and-its-fields.r.a-narrow-panel-gives-its-margins-back]
case: time
states: []
given:
  - a draft open in a panel the person has dragged narrower than the page's full width
when: the page is redrawn
then:
  - the page's margins shrink and the measure of the text is unchanged
  - no line of type is squeezed or re-sized
proof: none
```

```example
id: chat-turn.show-a-draft-and-its-fields.x.a-redline-shows-two-hands
rules: [chat-turn.show-a-draft-and-its-fields.r.a-redline-uses-two-muted-inks]
case: copy
states: []
given:
  - a redline of a document the counterparty had already marked up
when: the person opens it from the chat
then:
  - insertions are a muted green and deletions a muted brick, in neither the word processor's blue nor a warning red
  - our marks are a shade darker than theirs, so the two hands can be told apart
proof: none
```

```example
id: chat-turn.show-a-draft-and-its-fields.x.focusing-a-field-finds-its-value
rules: [chat-turn.show-a-draft-and-its-fields.r.the-panel-and-the-page-are-bound-both-ways, chat-turn.show-a-draft-and-its-fields.r.emptying-a-field-puts-the-amber-gap-back]
case: keyboard
states: []
given:
  - a draft whose counterparty name landed in three places
when: the person focuses that field and then types a different name
then:
  - all three places are highlighted and the page scrolls to them
  - typing rewrites all three
  - emptying the field puts the amber gap back in all three
proof: none
```

```example
id: chat-turn.show-a-draft-and-its-fields.x.emptying-a-field-brings-the-gap-back
rules: [chat-turn.show-a-draft-and-its-fields.r.emptying-a-field-puts-the-amber-gap-back]
case: empty-input
states: []
given:
  - a draft with a term filled from their sheet
when: the person clears that field and then types the original value back
then:
  - clearing it puts the amber gap back, in square brackets
  - typing the original value back restores the blue of their sheet, not the ink of a typed value
proof: none
```

```example
id: chat-turn.show-a-draft-and-its-fields.x.a-typed-value-keeps-the-ink
rules: [chat-turn.show-a-draft-and-its-fields.r.a-typed-value-keeps-the-ink-of-what-it-replaced, chat-turn.show-a-draft-and-its-fields.r.the-count-of-what-was-filled-is-in-the-reply]
case: copy
states: []
given:
  - a draft of seven fields, five of them filled, open beside the chat
when: the person types over one of the five
then:
  - the value changes and its rule stays the ink of the source it replaced
  - no green rule appears
  - the count of what was filled is the one in the chat reply and does not change in the panel
proof: none
```

```example
id: chat-turn.show-a-draft-and-its-fields.x.a-focused-row-says-where-its-value-came-from
rules: [chat-turn.show-a-draft-and-its-fields.r.a-row-says-where-its-value-came-from]
case: who-may
states: []
given:
  - a draft whose address came from the repository and whose governing law is ours
when: the person focuses each of those two rows in turn
then:
  - a line under the focused row says where that value came from
  - the line goes when the row loses focus, so the list stays one row per field
proof: none
```

## 4. Ripple
None: it sets no link row of this book. Where a chat's draft is kept instead is written out under
kind.chat-job.draft-from-a-template on [kinds-chat-job.md](../kinds-chat-job.md), from
dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. A person typing in the field panel is
past that state: the turn has finished and the draft is on the screen.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.show-a-draft-and-its-fields.k.same-time | same-time | q.chat-asks-draft-two-people-typing |
| chat-turn.show-a-draft-and-its-fields.k.copy | copy | n/a: the page is not copied; the eleven outputs made from one analysis are each built again from it (chat-thread.make-something-else-from-this) |
| chat-turn.show-a-draft-and-its-fields.k.outside | outside | n/a: showing a draft sends nothing. What leaves is the export, and nothing is written, saved or sent until a person presses something (pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something.") |
| chat-turn.show-a-draft-and-its-fields.k.who-may | who-may | q.chat-asks-who-may-answer-a-card |
| chat-turn.show-a-draft-and-its-fields.k.time | time | chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open |
| chat-turn.show-a-draft-and-its-fields.k.empty-input | empty-input | chat-turn.show-a-draft-and-its-fields.r.emptying-a-field-puts-the-amber-gap-back |
| chat-turn.show-a-draft-and-its-fields.k.deleted-link | deleted-link | q.chat-asks-the-thing-a-question-is-about-is-gone |
| chat-turn.show-a-draft-and-its-fields.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.show-a-draft-and-its-fields.k.outside-value | outside-value | n/a: nothing goes out of the app from the page or the panel |
| chat-turn.show-a-draft-and-its-fields.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |
| chat-turn.show-a-draft-and-its-fields.k.keyboard | keyboard | chat-turn.show-a-draft-and-its-fields.x.focusing-a-field-finds-its-value |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.show-a-draft-and-its-fields.t.an-unanswered-field-in-the-page | screen.document-editor | a field nobody has answered stands in square brackets, on an amber ground | nothing was invented for it: it is a gap on purpose, and it is drawn so it cannot be read as a value somebody chose | chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source | yes |
| chat-turn.show-a-draft-and-its-fields.t.the-field-panels-rows | screen.field-panel.row | one row per field: its label and its value | the value can be typed into, and what is typed rewrites every place that value landed in the page | chat-turn.show-a-draft-and-its-fields.r.the-panel-and-the-page-are-bound-both-ways | yes |
| chat-turn.show-a-draft-and-its-fields.t.the-source-line-under-a-row | screen.field-panel.source-line | where that value came from, under the row that has focus | which of the three kinds of source filled it, which is what tells a value read from their file from one of our standards; the artifact has no such line and the prototype adds one | chat-turn.show-a-draft-and-its-fields.r.a-row-says-where-its-value-came-from | no |
| chat-turn.show-a-draft-and-its-fields.t.the-filled-count | screen.bot-turn | how many of the draft's fields were filled, in the reply | the count as it stood when the draft was made; it is not kept up to date as the person types, and the prototype's own live count in the panel is not the product's | chat-turn.show-a-draft-and-its-fields.r.the-count-of-what-was-filled-is-in-the-reply | no |

## 8. Open questions

```question
id: q.chat-asks-draft-panel-below-640px
blocks: [chat-turn.show-a-draft-and-its-fields.r.a-narrow-panel-gives-its-margins-back]
ask: The prototype hides the field panel below 640px, which her PRD says the artifact does not. What happens to the field panel in a panel too narrow to hold both it and the page?
options: [the panel stays and the page gives up more of its margins, as the artifact has it | the field panel folds to a strip that can be opened over the page | the field panel is hidden below 640px, as the prototype does]
recommended: the panel stays and the page gives up more of its margins, as the artifact has it
default_if_no_answer: the panel stays and the page gives up more of its margins, as the artifact has it
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-draft-a-typed-value-is-marked
blocks: [chat-turn.show-a-draft-and-its-fields.r.a-typed-value-keeps-the-ink-of-what-it-replaced]
ask: The artifact gives a typed value no ink of its own: it keeps the rule of the source it replaced. The prototype draws it green. Her fifteenth principle is that every value says where it came from, and a value the lawyer typed has a different source from the one it replaced. Is a typed value marked?
options: [no: it keeps the ink of the source it replaced, as the artifact has it | yes, with an ink of its own, as the prototype does | no ink of its own, but the field row says it was edited]
recommended: no: it keeps the ink of the source it replaced, as the artifact has it
default_if_no_answer: no: it keeps the ink of the source it replaced, as the artifact has it
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-draft-the-source-line-on-a-row
blocks: [chat-turn.show-a-draft-and-its-fields.r.a-row-says-where-its-value-came-from, chat-turn.show-a-draft-and-its-fields.t.the-source-line-under-a-row]
ask: The artifact shows no source line on a field row. The prototype adds one under the row while it has focus, naming the file, our standard, an edit or nothing filled. Does the product have it?
options: [yes, under the focused row, as the prototype does | no: where a value came from is in the ink of the page and on the citation chip, and the panel stays one row per field | yes, on every row at once rather than only the focused one]
recommended: yes, under the focused row, as the prototype does
default_if_no_answer: yes, under the focused row, as the prototype does
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-draft-two-people-typing
blocks: [chat-turn.show-a-draft-and-its-fields.k.same-time]
ask: A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so two people may have the same draft open beside the chat. What happens when both type in the field panel?
options: [the draft is the conversation's and only the person whose conversation it is may type; everyone else reads it | whoever types last wins, and the other sees the change when the panel redraws | the draft takes one typist at a time, as a conversation takes one message at a time (chat-thread.ask.r.one-typed-message-at-a-time)]
recommended: the draft is the conversation's and only the person whose conversation it is may type; everyone else reads it
default_if_no_answer: the draft is the conversation's and only the person whose conversation it is may type; everyone else reads it
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

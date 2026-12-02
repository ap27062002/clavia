---
id: legal-review-chat.send-from-the-create-page
kind: action
thing: legal-review-chat
verb: domain
title: Send from the Create page, which opens a new chat for the table
feature: feat.review-table-start.scope.send
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-create-page.send]
started_by: []
touches: []
writes_fields: [chat-thread.f.messages]
writes_history: []
edits_kinds: []
reads: [legal-review-template, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Send from the Create page, which opens a new chat for the table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-send-from-the-create-page.md](../../answers/legal-review-chat-send-from-the-create-page.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
New review table › Start from a template ends on the Create page, titled New review table: an ask box with chips
above its text for what was chosen (the template, documents from the Repository, files added), its + menu and Send
(dec.2026-12-02.new-review-table-has-two-ways). Start in chat no longer comes here: it opens the question-first Start in
chat page (legal-review-chat.send-from-the-question-page), and Start from the Repository is no longer a way to start.
Send is on once there is text or a chip. Send opens a new chat
with the person's words as its first message, or words made for them when there are chips only, and starts the table
start that fits: documents sent (legal-review-table.start-from-sent-documents), a search when there are words only
(legal-review-table.search-for-documents), or a template (legal-review-table.start-from-a-template). Leaving the page
keeps what was typed as a draft for that person. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen · Chips above the text show what was chosen
**While** the Create page is open, **the system shall** show above the ask box's text one chip per template chosen, one chip N documents from the Repository for the Repository documents chosen, and one chip per added file; a chip's × (screen.review-create-page.chip-remove) takes it off.

```rule
id: legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen
ears: state
uses: [chat-turn.f.files]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.send-from-the-create-page.x.chips-only]
sources:
  - pm:request-2026-11-30-review-tables.md "- Chips above the text show what was chosen: one per template (27.3), and "
  - pm:request-2026-11-30-review-tables.md ". Clicking a chip's × takes it off."
  - pm:request-2026-11-30-review-tables.md "Added documents show as chips too."
```

#### legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types · The Create page refuses a file that is not PDF, DOC or DOCX
**If** a person adds a file that is not PDF, DOC or DOCX to the Create page's ask box (from its + menu, Upload files, SharePoint or Google Drive, or by dragging it onto the box), **then the system shall** refuse that file before it is uploaded, show no chip for it and say legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx; the PDF, DOC and DOCX files of the same pick or drop are added as chips.

```rule
id: legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types
ears: unwanted
uses: [chat-turn.f.files, legal-review-row.f.file-kind]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-11-30.only-pdf-doc-and-docx-become-rows
questions: []
examples: [legal-review-chat.send-from-the-create-page.x.a-png-is-refused]
sources:
  - pm:request-2026-11-30-review-tables.md "the Create page and Add files refuse other types"
  - pm:request-2026-11-30-review-tables.md "PDF, DOC and DOCX only. Anything else is refused before upload:"
```

This is the plan check's choice (Q3): Home's box takes any type and leaves other files out of the table
(legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows), but the Create page
refuses them, as the table's Add files does (legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else).

#### legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip · Send is on once there is text or a chip
**While** the ask box on the Create page has no text other than spaces and no chip, **the system shall** keep Send (screen.review-create-page.send) off; it turns on once there is text or a chip.

```rule
id: legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip
ears: state
uses: [chat-turn.f.files, chat-turn.f.text]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.send-from-the-create-page.x.only-spaces, legal-review-chat.send-from-the-create-page.x.chips-only]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Send** is on once there is text or a chip."
```

Spaces alone count as no text, as part-1's ask box (chat-thread.ask) cannot send an empty message.

#### legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words · Send opens a new chat with the person's words, or words made for them
**When** a Legal person presses Send on the Create page, **the system shall** open a new chat with the person's words as its first message, the chips' documents sent with it; with chips only, the first message is made for them: legal-review-chat.send-from-the-create-page.t.from-the-template for one template, .t.from-the-templates for several, and .t.for-these-documents for Repository documents, with the documents as chips.

```rule
id: legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words
ears: event
uses: [chat-thread.f.messages, chat-turn.f.files, chat-turn.f.text]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.send-from-the-create-page.x.chips-only, legal-review-chat.send-from-the-create-page.x.words-and-files]
sources:
  - pm:request-2026-11-30-review-tables.md "- Send opens a **new chat** with the person's words as the first message. With chips only, the words are made for them: "
  - pm:request-2026-11-30-review-tables.md "Set up a review table from the <template> template."
  - pm:request-2026-11-30-review-tables.md "…for these N documents from the Repository."
```

#### legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat · Which table start the send begins
**When** the new chat's first message is sent, **the system shall** start the table start that fits what was sent: documents added on the Create page, in the words or as chips (files, or N documents from the Repository from its + menu), start legal-review-table.start-from-sent-documents; words only start legal-review-table.search-for-documents, which searches the Repository and asks with its card; a template chip, or a template named in the words ("use my NDA renewal template"), starts legal-review-table.start-from-a-template, whose columns come first; a template with documents does both, the template's columns first; **if** that start is refused or fails, the chat stays with the first message, Clavia says I couldn't set up the table. with Try again, and the draft is cleared, since the message was sent.

```rule
id: legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat
ears: event
uses: [chat-turn.f.files, chat-turn.f.text]
cases: []
states: []
status: decided
decision: dec.2026-12-02.new-review-table-has-two-ways
questions: []
examples: [legal-review-chat.send-from-the-create-page.x.chips-only, legal-review-chat.send-from-the-create-page.x.words-and-files, legal-review-chat.send-from-the-create-page.x.words-only]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Start from a template keeps the Create page ("
  - pm:request-2026-12-02-review-tables-new-design.md "Start from the Repository goes too, because Start in chat already searches every source."
  - pm:request-2026-11-30-review-tables.md "- Send opens a new chat (A9.2):"
  - pm:request-2026-11-30-review-tables.md "- A template named in the words ("
  - pm:request-2026-11-30-review-tables.md "- P11 A Create review table page (design coming): ask box "
  - pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)"
```

P11 of the decisions log has an older ask box text; the description's A9.1 ask box words are the later word and are
the screens page's (screen.review-create-page.ask-box).

#### legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft · What was typed is kept as a draft until sent or cleared
**When** the person leaves the Create page by its back link (screen.review-create-page.back) or the navigation without sending, **the system shall** keep what they typed, with its chips, as a draft for that person in their browser, and show it in the ask box the next time they open the Create page, until it is sent or cleared; a chip whose template or document is gone by then is dropped from the draft.

```rule
id: legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft
ears: event
uses: [chat-turn.f.text]
cases: []
states: []
remembers: the typed words and chips, for that person, in their browser, until they are sent or cleared (legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft)
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.send-from-the-create-page.x.grace-leaves-and-comes-back]
sources:
  - pm:request-2026-11-30-review-tables.md "- The back link, or the navigation, leaves the page. Anything typed is kept as a draft for that person until sent or cleared."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

The chips are kept with the draft, in the person's browser, and a chip whose template or document is gone is dropped:
group 2's answer to q.legal-review-chat-create-page-draft-where-kept
asks it with where.

## 3. Examples

```example
id: legal-review-chat.send-from-the-create-page.x.chips-only
rules: [legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen, legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip, legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words, legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat]
case: happy path
states: []
given:
  - Grace Coleman picked the NDA renewal template and 14 NDAs from the Repository; the chips read NDA renewal and 14 documents from the Repository
when: Grace removes nothing, types nothing and presses Send
then:
  - a new chat opens whose first message is Set up a review table from the NDA renewal template. with the 14 documents as chips
  - a table of 14 rows is made with the template's columns first (legal-review-table.start-from-a-template)
  - read back: the chat is in Grace's History, and reopening it shows that first message with its chips
proof: none
```

```example
id: legal-review-chat.send-from-the-create-page.x.words-and-files
rules: [legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words, legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat]
case: happy path
states: []
given:
  - Matt Rivera picked Start from a template, took the template's chip off, and added 6 PDFs from his computer on the Create page
when: Matt types "find the notice period and governing law" and presses Send
then:
  - a new chat opens with his words and the 6 files as its first message; a 6-row table opens beside it with Notice period and Governing law
  - read back: reopening the chat from History shows his words as the first message
proof: none
```

```example
id: legal-review-chat.send-from-the-create-page.x.words-only
rules: [legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat]
case: happy path
states: []
given:
  - Grace took the template's chip off the Create page, so no chip is on it
when: Grace types "all our DPAs" and presses Send
then:
  - Clavia searches the Repository and asks Put these documents in a review table? before any table is made (legal-review-table.search-for-documents)
  - read back: the new chat's first message is all our DPAs
proof: none
```

```example
id: legal-review-chat.send-from-the-create-page.x.a-png-is-refused
rules: [legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types]
case: bad-input
states: []
given:
  - Grace Coleman, a Legal Senior, is on the Create page with no chip
when: she drags Brightline MSA.pdf and a PNG image of a signed page onto the ask box
then:
  - the box says Only PDF, DOC and DOCX files can be added.
  - one chip shows, for Brightline MSA.pdf; the image is not uploaded and has no chip
  - read back: she presses Send; the new chat's first message holds Brightline MSA.pdf only, and the table has 1 row
proof: none
```

```example
id: legal-review-chat.send-from-the-create-page.x.only-spaces
rules: [legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip]
case: empty-input
states: []
given:
  - the Create page's ask box holds three spaces and no chip
when: Grace looks at Send, then picks one template
then:
  - Send is off with the spaces only; it turns on once the template's chip shows
proof: none
```

```example
id: legal-review-chat.send-from-the-create-page.x.grace-leaves-and-comes-back
rules: [legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft]
case: happy path
states: []
given:
  - Grace typed "supplier MSAs renewing next year" on the Create page
when: Grace presses ‹ Review Tables, signs out, signs in the next day and opens the Create page again
then:
  - the ask box holds supplier MSAs renewing next year
  - read back: after she clears the box and leaves, the next opening shows an empty box
proof: none
```

## 4. Ripple
None: the send changes no link (touches is empty); the table it starts stores the chat's id on its own page (legal-review-table.l.chat).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.send-from-the-create-page.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.send-from-the-create-page.k.copy | copy | n/a: a send makes a new chat; it copies nothing |
| legal-review-chat.send-from-the-create-page.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.send-from-the-create-page.k.who-may | who-may | conv.review-table-chat.r.legal-people-only-non-legal-person |
| legal-review-chat.send-from-the-create-page.k.server-check | server-check | conv.review-table-chat.r.legal-people-only-non-legal-person |
| legal-review-chat.send-from-the-create-page.k.time | time | legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft |
| legal-review-chat.send-from-the-create-page.k.empty-input | empty-input | legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip |
| legal-review-chat.send-from-the-create-page.k.deleted-link | deleted-link | legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft |
| legal-review-chat.send-from-the-create-page.k.part-done | part-done | legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat |
| legal-review-chat.send-from-the-create-page.k.call-fails | call-fails | legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat |
| legal-review-chat.send-from-the-create-page.k.changed-while-open | changed-while-open | n/a: the Create page shows no table; a template or document chosen and changed by someone else meanwhile is read when the table start runs |
| legal-review-chat.send-from-the-create-page.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.send-from-the-create-page.k.read-cap | read-cap | n/a: it reads only the chips' names; the documents are read by the table start, up to its 10,000 (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns) |
| legal-review-chat.send-from-the-create-page.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.send-from-the-create-page.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.send-from-the-create-page.t.from-the-template | screen.review-create-page.send | Set up a review table from the <template> template. | the first message made for a person who chose one template and typed nothing; the template's columns are added first | legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words | n/a: no code yet |
| legal-review-chat.send-from-the-create-page.t.from-the-templates | screen.review-create-page.send | Set up a review table from the <A> and <B> templates. | the same for several templates; the request writes it …from the <A> and <B> templates. after the first message's opening words | legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words | n/a: no code yet |
| legal-review-chat.send-from-the-create-page.t.for-these-documents | screen.review-create-page.send | Set up a review table for these N documents from the Repository. | the first message for Repository documents chosen with no words; the documents are its chips and become the rows | legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-create-page-draft-where-kept
blocks: [legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft]
ask: Where is the Create page's draft kept, and are its chips (templates, documents) kept with the words? What happens to a chip whose template or document is gone by the time the person comes back?
options: [in the browser, for that person, words and chips; a chip whose template or document is gone is dropped from the draft (recommended) | on the server, so it follows the person to another device | the words only; chips are not kept]
recommended: in the browser, for that person, words and chips; a chip whose template or document is gone is dropped from the draft
default_if_no_answer: in the browser, for that person, words and chips; a chip whose template or document is gone is dropped from the draft
door: two-way
level: edge
who: [engineering, product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: in the browser, for that person, words and chips; a chip whose template or document is gone is dropped from the draft, carried into legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft
```

```question
id: q.legal-review-chat-create-page-send-stops-part-way
blocks: [legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat]
ask: Send has made the new chat with its first message, but the table start it begins is refused or fails (or never answers). What does the person see, and is the Create page's draft still kept?
options: [the chat stays with the first message, Clavia says it couldn't set up the table and offers Try again; the draft is cleared, as the message was sent (recommended) | the new chat is taken away and the person is back on the Create page with the draft | the chat stays and nothing is said]
recommended: the chat stays with the first message, Clavia says it couldn't set up the table and offers Try again; the draft is cleared, as the message was sent
default_if_no_answer: the chat stays with the first message, Clavia says it couldn't set up the table and offers Try again; the draft is cleared, as the message was sent
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: the chat stays with the first message, Clavia says it couldn't set up the table and offers Try again; the draft is cleared, as the message was sent, carried into legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat
```

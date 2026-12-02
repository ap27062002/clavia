---
id: book.answer-chat-turn-show-a-draft-and-its-fields
kind: generated
title: What happens when someone does this: Show a draft or a redline, with the panel of fields it was built from
status: generated
---

# What happens when: Show a draft or a redline, with the panel of fields it was built from

Action `chat-turn.show-a-draft-and-its-fields`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/show-a-draft-and-its-fields.md](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 11 (10 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-1-chat/chat-turn/show-a-draft-and-its-fields.md](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md))

## 2. Rules it follows

#### chat-turn.show-a-draft-and-its-fields.r.the-page-opens-in-a-panel-at-640px · The draft opens as a page in a panel, 640px wide with 16px corners
**When** a draft or a redline is opened from the chat, **the system shall** show it as a page 640px wide with 16px corners on a cool-grey surround, with a serif title.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open: Given a draft built from a sheet of values and our own standard wording, with one field nobody has answered. When the person opens it from the chat. Then the page opens in the panel at 640px with 16px corners on a cool-grey surround; the values read out of their sheet are underlined in blue, ours in grey, and the unanswered field stands in square brackets with an amber rule on a ground; each rule sits under the line of type and none of them looks like a link; the fields are one flat list to the left, 264px wide, one row each, with the values typeable.

#### chat-turn.show-a-draft-and-its-fields.r.a-narrow-panel-gives-its-margins-back · In a narrow panel the page gives its margins back rather than squeezing the text
**While** the panel is too narrow for the page at its full width, **the system shall** take the width out of the page's margins and **shall not** squeeze the text.
- Status: decided; open: q.chat-asks-draft-panel-below-640px.
- Example chat-turn.show-a-draft-and-its-fields.x.a-narrow-panel-keeps-the-text: Given a draft open in a panel the person has dragged narrower than the page's full width. When the page is redrawn. Then the page's margins shrink and the measure of the text is unchanged; no line of type is squeezed or re-sized.

#### chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source · Each filled value is underlined in the ink of where it came from
**When** the page is drawn, **the system shall** underline each filled value in the ink of its source: their file in blue, our standard in grey, and a field nobody has answered in amber on a ground and in square brackets.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open: Given a draft built from a sheet of values and our own standard wording, with one field nobody has answered. When the person opens it from the chat. Then the page opens in the panel at 640px with 16px corners on a cool-grey surround; the values read out of their sheet are underlined in blue, ours in grey, and the unanswered field stands in square brackets with an amber rule on a ground; each rule sits under the line of type and none of them looks like a link; the fields are one flat list to the left, 264px wide, one row each, with the values typeable.

#### chat-turn.show-a-draft-and-its-fields.r.the-rule-is-drawn-under-the-type-and-never-as-a-link · The rule is drawn under the line of type, and never looks like a link
**The system shall** draw the ink as a rule under the line of type, and **shall not** draw it as a hyperlink.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open: Given a draft built from a sheet of values and our own standard wording, with one field nobody has answered. When the person opens it from the chat. Then the page opens in the panel at 640px with 16px corners on a cool-grey surround; the values read out of their sheet are underlined in blue, ours in grey, and the unanswered field stands in square brackets with an amber rule on a ground; each rule sits under the line of type and none of them looks like a link; the fields are one flat list to the left, 264px wide, one row each, with the values typeable.

#### chat-turn.show-a-draft-and-its-fields.r.a-redline-uses-two-muted-inks · A redline uses two muted inks, and ours is darker than theirs
**When** the page is a redline, **the system shall** show an insertion in a muted green and a deletion in a muted brick, never in a blue of the word processor's own and never in a warning red, and **shall** draw our marks a shade darker than theirs.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.a-redline-shows-two-hands: Given a redline of a document the counterparty had already marked up. When the person opens it from the chat. Then insertions are a muted green and deletions a muted brick, in neither the word processor's blue nor a warning red; our marks are a shade darker than theirs, so the two hands can be told apart.

#### chat-turn.show-a-draft-and-its-fields.r.the-field-panel-is-one-flat-list-to-the-left · The field panel is one flat list to the left, 264px by default and draggable
**When** the page is a draft, **the system shall** show a panel of its fields to the left, 264px wide by default and draggable, as one flat list with one row per field holding its label and its value as something that can be typed into.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open: Given a draft built from a sheet of values and our own standard wording, with one field nobody has answered. When the person opens it from the chat. Then the page opens in the panel at 640px with 16px corners on a cool-grey surround; the values read out of their sheet are underlined in blue, ours in grey, and the unanswered field stands in square brackets with an amber rule on a ground; each rule sits under the line of type and none of them looks like a link; the fields are one flat list to the left, 264px wide, one row each, with the values typeable.

#### chat-turn.show-a-draft-and-its-fields.r.the-panel-and-the-page-are-bound-both-ways · The panel and the page are bound both ways
**When** a field is focused, **the system shall** highlight and scroll to every place that value landed in the page, and **when** a field is typed into, **shall** rewrite the document where it landed.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.focusing-a-field-finds-its-value: Given a draft whose counterparty name landed in three places. When the person focuses that field and then types a different name. Then all three places are highlighted and the page scrolls to them; typing rewrites all three; emptying the field puts the amber gap back in all three.

#### chat-turn.show-a-draft-and-its-fields.r.emptying-a-field-puts-the-amber-gap-back · Emptying a field puts the amber gap back, and typing the original value back restores its source
**If** a field is emptied, **then the system shall** put the amber gap back where its value stood, and **when** the original value is typed back in, **shall** restore that value's original source.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.emptying-a-field-brings-the-gap-back: Given a draft with a term filled from their sheet. When the person clears that field and then types the original value back. Then clearing it puts the amber gap back, in square brackets; typing the original value back restores the blue of their sheet, not the ink of a typed value.
- Example chat-turn.show-a-draft-and-its-fields.x.focusing-a-field-finds-its-value: Given a draft whose counterparty name landed in three places. When the person focuses that field and then types a different name. Then all three places are highlighted and the page scrolls to them; typing rewrites all three; emptying the field puts the amber gap back in all three.

#### chat-turn.show-a-draft-and-its-fields.r.a-typed-value-keeps-the-ink-of-what-it-replaced · A typed value keeps the ink of the source it replaced
**When** a person types over a filled value, **the system shall** keep the ink of the source that value replaced and **shall not** give a typed value an ink of its own.
- Status: decided; open: q.chat-asks-draft-a-typed-value-is-marked.
- Example chat-turn.show-a-draft-and-its-fields.x.a-typed-value-keeps-the-ink: Given a draft of seven fields, five of them filled, open beside the chat. When the person types over one of the five. Then the value changes and its rule stays the ink of the source it replaced; no green rule appears; the count of what was filled is the one in the chat reply and does not change in the panel.

#### chat-turn.show-a-draft-and-its-fields.r.a-row-says-where-its-value-came-from · A field row says where its value came from
**While** a field row has focus, **the system shall** say under it where that value came from.
- Status: unknown; open: q.chat-asks-draft-the-source-line-on-a-row.
- Example chat-turn.show-a-draft-and-its-fields.x.a-focused-row-says-where-its-value-came-from: Given a draft whose address came from the repository and whose governing law is ours. When the person focuses each of those two rows in turn. Then a line under the focused row says where that value came from; the line goes when the row loses focus, so the list stays one row per field.

#### chat-turn.show-a-draft-and-its-fields.r.the-count-of-what-was-filled-is-in-the-reply · How many fields were filled is said in the reply, not counted live in the panel
**The system shall** say how many of the draft's fields were filled in the chat reply, and **shall not** keep a live count in the field panel.
- Status: decided.
- Example chat-turn.show-a-draft-and-its-fields.x.a-typed-value-keeps-the-ink: Given a draft of seven fields, five of them filled, open beside the chat. When the person types over one of the five. Then the value changes and its rule stays the ink of the source it replaced; no green rule appears; the count of what was filled is the one in the chat reply and does not change in the panel.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, the page is not copied; the eleven outputs made from one analysis are each built again from it (chat-thread.make-something-else-from-this).
- **deleted-link**: [q.chat-asks-the-thing-a-question-is-about-is-gone](../part-1-chat/chat-turn/ask-one-question.md). Open question: A card is open about a document, a playbook or a request that is deleted, or that the person may no longer open, before they answer it. What happens to the card?
- **empty-input**: [chat-turn.show-a-draft-and-its-fields.r.emptying-a-field-puts-the-amber-gap-back](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md) · Emptying a field puts the amber gap back, and typing the original value back restores its source (decided).
- **keyboard**: [chat-turn.show-a-draft-and-its-fields.x.focusing-a-field-finds-its-value](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md). Given a draft whose counterparty name landed in three places. When the person focuses that field and then types a different name. Then all three places are highlighted and the page scrolls to them; typing rewrites all three; emptying the field puts the amber gap back in all three.
- **outside**: n/a, showing a draft sends nothing. What leaves is the export, and nothing is written, saved or sent until a person presses something (pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something.").
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: n/a, nothing goes out of the app from the page or the panel.
- **same-time**: [q.chat-asks-draft-two-people-typing](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md). Open question: A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so two people may have the same draft open beside the chat. What happens when both type in the field panel?
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.show-a-draft-and-its-fields.x.the-page-and-its-panel-open](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md). Given a draft built from a sheet of values and our own standard wording, with one field nobody has answered. When the person opens it from the chat. Then the page opens in the panel at 640px with 16px corners on a cool-grey surround; the values read out of their sheet are underlined in blue, ours in grey, and the unanswered field stands in square brackets with an amber rule on a ground; each rule sits under the line of type and none of them looks like a link; the fields are one flat list to the left, 264px wide, one row each, with the values typeable.
- **who-may**: [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md). Open question: Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked.

## 8. Where the screen says something else

- screen.field-panel.source-line shows: where that value came from, under the row that has focus. What really happens: which of the three kinds of source filled it, which is what tells a value read from their file from one of our standards; the artifact has no such line and the prototype adds one (rule [chat-turn.show-a-draft-and-its-fields.r.a-row-says-where-its-value-came-from](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md)).
- screen.bot-turn shows: how many of the draft's fields were filled, in the reply. What really happens: the count as it stood when the draft was made; it is not kept up to date as the person types, and the prototype's own live count in the panel is not the product's (rule [chat-turn.show-a-draft-and-its-fields.r.the-count-of-what-was-filled-is-in-the-reply](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-asks-draft-a-typed-value-is-marked](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md) (two-way door, open): The artifact gives a typed value no ink of its own: it keeps the rule of the source it replaced. The prototype draws it green. Her fifteenth principle is that every value says where it came from, and a value the lawyer typed has a different source from the one it replaced. Is a typed value marked? If no answer: no: it keeps the ink of the source it replaced, as the artifact has it.
- [q.chat-asks-draft-panel-below-640px](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md) (two-way door, open): The prototype hides the field panel below 640px, which her PRD says the artifact does not. What happens to the field panel in a panel too narrow to hold both it and the page? If no answer: the panel stays and the page gives up more of its margins, as the artifact has it.
- [q.chat-asks-draft-the-source-line-on-a-row](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md) (two-way door, open): The artifact shows no source line on a field row. The prototype adds one under the row while it has focus, naming the file, our standard, an edit or nothing filled. Does the product have it? If no answer: yes, under the focused row, as the prototype does.
- [q.chat-asks-draft-two-people-typing](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md) (two-way door, open): A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so two people may have the same draft open beside the chat. What happens when both type in the field panel? If no answer: the draft is the conversation's and only the person whose conversation it is may type; everyone else reads it.
- [q.chat-asks-the-thing-a-question-is-about-is-gone](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): A card is open about a document, a playbook or a request that is deleted, or that the person may no longer open, before they answer it. What happens to the card? If no answer: the card says the thing is gone or no longer theirs to open, its options are off, and the run goes on without that thing as it does for a file it was handed back.
- [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked. If no answer: only the person whose conversation it is: anyone else sees the card and the receipt and cannot answer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

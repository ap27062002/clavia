---
id: book.answer-chat-turn-cite-a-source
kind: generated
title: What happens when someone does this: Cite the source of every value and every claim, as a chip
status: generated
---

# What happens when: Cite the source of every value and every claim, as a chip

Action `chat-turn.cite-a-source`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/cite-a-source.md](../part-1-chat/chat-turn/cite-a-source.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Every value Clavia states and every claim it makes carries where it came from, as a small chip in
the running text: the record's own short name and a glyph for the kind of source it is. The pointer
on the chip says what kind of source it is and the words it was read from. A chip never looks like a
link, because what it offers is the reading and not a page to go to.

**Nothing of this is built**, and the record names in her PRD are sample data. What a particular
claim rests on is the flow's own; this page is the chip. Her fifteenth principle is why it exists:
a draft from a thin source must not read like one from a strong source.

(from [part-1-chat/chat-turn/cite-a-source.md](../part-1-chat/chat-turn/cite-a-source.md))

## 2. Rules it follows

#### chat-turn.cite-a-source.r.every-value-and-every-claim-says-where-it-came-from · Every value and every claim says where it came from
**When** Clavia states a value or makes a claim, **the system shall** say where it came from, through the source it was actually read from.
- Status: decided.
- Example chat-turn.cite-a-source.x.a-value-carries-its-chip: Given a reply stating a term read out of their sheet and a governing law from our own standard. When the reply is drawn. Then each of the two carries a chip with that record's own short name and the glyph of its kind; the chips are 22px in the running text and 20px in the Filled and Left blank lists; neither is underlined or coloured like a link; every glyph used is one the sprite holds, so none of them fails to render.

#### chat-turn.cite-a-source.r.the-chip-carries-a-short-name-and-a-glyph · The chip carries the record's own short name and a glyph for the kind of source
**When** a citation is drawn, **the system shall** show a chip holding the record's own short name and a 12px glyph of the source, at 22px in running text and 20px in a list.
- Status: decided.
- Example chat-turn.cite-a-source.x.a-value-carries-its-chip: Given a reply stating a term read out of their sheet and a governing law from our own standard. When the reply is drawn. Then each of the two carries a chip with that record's own short name and the glyph of its kind; the chips are 22px in the running text and 20px in the Filled and Left blank lists; neither is underlined or coloured like a link; every glyph used is one the sprite holds, so none of them fails to render.

#### chat-turn.cite-a-source.r.the-pointer-says-the-kind-of-source-and-the-words-read · The pointer says what kind of source it is and the words it was read from
**When** the pointer rests on a chip, **the system shall** show, in a tooltip up to 260px wide, what kind of source it is and the words the value or the claim was read from.
- Status: decided.
- Example chat-turn.cite-a-source.x.the-pointer-shows-the-words-it-was-read-from: Given a chip on a value read out of a spreadsheet. When the pointer rests on it. Then a tooltip up to 260px wide says what kind of source it is and the words the value was read from; nothing is opened and nowhere is navigated to.

#### chat-turn.cite-a-source.r.a-chip-never-looks-like-a-link · A chip never looks like a link
**The system shall** draw a chip as a chip and **shall not** give it the look of a hyperlink.
- Status: decided.
- Example chat-turn.cite-a-source.x.a-value-carries-its-chip: Given a reply stating a term read out of their sheet and a governing law from our own standard. When the reply is drawn. Then each of the two carries a chip with that record's own short name and the glyph of its kind; the chips are 22px in the running text and 20px in the Filled and Left blank lists; neither is underlined or coloured like a link; every glyph used is one the sprite holds, so none of them fails to render.

#### chat-turn.cite-a-source.r.a-glyph-the-sprite-lacks-is-added-before-it-is-cited · A source whose glyph the sprite lacks has it added before it is cited
**If** a source's mark is not in the sprite, **then the system shall** have it added to the sprite before a chip for that source is drawn, because a mark the sprite lacks does not render at all.
- Status: decided.
- Example chat-turn.cite-a-source.x.a-new-source-needs-its-mark-first: Given a value read from a source whose brand mark is not in the sprite. When the reply would cite it. Then the mark is added to the sprite first, because a name the sprite lacks renders nothing; the chip then carries the source's short name and that mark.
- Example chat-turn.cite-a-source.x.a-value-carries-its-chip: Given a reply stating a term read out of their sheet and a governing law from our own standard. When the reply is drawn. Then each of the two carries a chip with that record's own short name and the glyph of its kind; the chips are 22px in the running text and 20px in the Filled and Left blank lists; neither is underlined or coloured like a link; every glyph used is one the sprite holds, so none of them fails to render.

#### chat-turn.cite-a-source.r.a-hedged-value-is-cited-as-a-proposal · A value read out of a sentence carries that sentence, and a hedge in it makes the value a proposal
**Where** a value was read out of a sentence rather than a cell, **the system shall** show the sentence beside the value, and **if** that sentence hedges it, **then shall** mark the value a proposal rather than a number.
- Status: decided.
- Example chat-turn.cite-a-source.x.a-hedge-makes-it-a-proposal: Given a value a salesperson wrote in the body of an email, in a sentence that hedges it. When that value is shown. Then the sentence it came from is shown beside it; the value is marked a proposal rather than a number; the same value written in a cell of a sheet is not marked a proposal.

#### chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions · A chip names its record, and quotes the words read from it, whatever the reader may open themselves
**The system shall** let a chip name the record a value or a claim was read from, and let its tooltip hold the words read from that record, whether or not the reader could open that record themselves.
- Status: decided.
- Example chat-turn.cite-a-source.x.a-chip-names-a-record-the-reader-cannot-open: Given a reply to Mo states a cap read out of a deal sheet that Mo himself has no access to, which the agent reached through a connected account that has. When the reply is drawn for Mo. Then the chip carries that deal sheet's own short name, as it would for anybody else; resting the pointer on it shows the words the cap was read from; nothing is opened and Mo is given no route into the deal sheet itself; the same chip and the same words are shown to a reader who could open it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a chip is never copied as a record; copying a reply's words is screen.bot-turn.copy and writes to the clipboard only.
- **deleted-link**: [chat-turn.cite-a-source.x.a-new-source-needs-its-mark-first](../part-1-chat/chat-turn/cite-a-source.md). Given a value read from a source whose brand mark is not in the sprite. When the reply would cite it. Then the mark is added to the sprite first, because a name the sprite lacks renders nothing; the chip then carries the source's short name and that mark.
- **empty-input**: n/a, a chip with no source is never drawn; a value with no source is a gap, which the page marks in amber instead (chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source).
- **keyboard**: [q.chat-asks-cite-by-keyboard](../part-1-chat/chat-turn/cite-a-source.md). Open question: What a chip's source is and the words it was read from are on the pointer. A person on the keyboard alone has no pointer. How is a chip's tooltip reached without one?
- **outside**: n/a, a chip sends nothing. What it names may have come from outside, and that read is the flow's.
- **outside-must-not-hold**: [chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions](../part-1-chat/chat-turn/cite-a-source.md) · A chip names its record, and quotes the words read from it, whatever the reader may open themselves (decided).
- **outside-value**: n/a, nothing goes out of the app from a chip.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.cite-a-source.x.a-value-carries-its-chip](../part-1-chat/chat-turn/cite-a-source.md). Given a reply stating a term read out of their sheet and a governing law from our own standard. When the reply is drawn. Then each of the two carries a chip with that record's own short name and the glyph of its kind; the chips are 22px in the running text and 20px in the Filled and Left blank lists; neither is underlined or coloured like a link; every glyph used is one the sprite holds, so none of them fails to render.
- **who-may**: [chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions](../part-1-chat/chat-turn/cite-a-source.md) · A chip names its record, and quotes the words read from it, whatever the reader may open themselves (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source](../part-1-chat/chat-turn/show-a-draft-and-its-fields.md) · Each filled value is underlined in the ink of where it came from (decided).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-asks-cite-a-source-the-reader-may-not-open](../part-1-chat/chat-turn/cite-a-source.md) (one-way door, answered): A chip names a record and its tooltip holds the words read from it. Her open decision 6 says a person may redline only documents they can already open. May a chip name, and quote, a record the reader cannot open themselves? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-cite-by-keyboard](../part-1-chat/chat-turn/cite-a-source.md) (two-way door, open): What a chip's source is and the words it was read from are on the pointer. A person on the keyboard alone has no pointer. How is a chip's tooltip reached without one? If no answer: each chip is focusable and its tooltip shows on focus as it does on hover.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing
kind: decision
title: A chip quotes its source in a popover and opens nothing, everywhere
status: agreed
---

# A chip quotes its source in a popover and opens nothing, everywhere

## 1. Question
Pressing a citation chip could navigate — to the document, the tracked change, the cited section — or it could simply show the words it cites where the reader already is. Which, and does the answer differ by where the chip sits?

## 2. Choice

```decision
id: dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing
question: Pressing a citation chip could navigate to what it cites, or simply show the words it cites where the reader already is. Which, and does the answer differ by where the chip sits?
options: [as the shared Chat prototype does, place by place: a redline chip opens the document in the editor and scrolls to the tracked change, a summary chip opens the source contract and flashes that section, a comparison chip opens the other side's change on our version, and in an email a chip is not a link | in every place it opens the cited document in the panel at that clause and marks it | in every place it opens the cited document in a new tab | the chip quotes its source in a popover, wherever the chip sits and whatever it points at, and opens nothing]
chosen: the chip quotes its source in a popover, wherever the chip sits and whatever it points at, and opens nothing
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "the chip quotes the source in a popover and it does not open anything, wherever the chip sits and whatever it points at" (answering q.canvas-citation-what-a-click-does). A fourth option she gave herself, added to the question rather than bent into one of the three the book offered; asked how far it reached, she said everywhere.
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.canvas-citation-what-a-click-does]
changes: [canvas.open-the-clause-a-chip-cites, canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access, canvas.conflict.a-claim-can-lose-its-chip]
may_change_if: lawyers are found to want the clause in its surrounding context often enough that the popover needs a way through to the document
```

## 3. Why
**It reverses a line of her own PRD, and it is the cleanest of the four readings.** The PRD says
"clicking the chip opens that spot in the panel", and all three options the book offered were kinds of
opening. She replaced them: a press quotes the source — a playbook provision, document text, an email body,
a Slack body — in a popover, and nothing opens. One behaviour in every place, instead of five.

**It settles something that had been open since 2026-12-02, and that is why it matters beyond chips.**
F-2026-12-02-788415 recorded a real tension: her ruling that citations are free of the reader's permissions
was given about a tooltip that quotes words, while
canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access concerns a chip that
**opens a document**, which is a read and not a showing. Once a chip never opens anything, the two are no
longer about the same act, and the tension goes. The finding is closed by this decision rather than left for
somebody to trip over.

**Her 2026-12-03 chip decision becomes a case of this rule instead of an exception to it.** That decision
says a chip whose document the reader may not open shows "no access", with none of the quoted words, and a
press opens nothing. The last clause was the distinctive part; now it is simply what every chip does, and
what survives as the special case is the one thing that still differs: such a chip shows no words.

**The ids no longer match what they say, and they are kept anyway.** The action page is
`canvas.open-the-clause-a-chip-cites` and its rule is `...r.every-claim-names-the-clause-it-rests-on`,
whose sentence used to make the name "a way into the clause itself". A chip is no longer a way in. The ids
are kept so their citations survive, as with the chip-export rule of 2026-12-03, and the titles and
sentences say what is true now.

**What it costs the reader, plainly.** A lawyer who wants the clause in its surrounding context has to open
the document themselves; the chip has stopped being navigation and become evidence. For a short quote that
is the better trade, because the quote is the thing being relied on. For a claim that turns on what
surrounds the clause it is a step backwards, and that is the reading this may have to be revisited on.

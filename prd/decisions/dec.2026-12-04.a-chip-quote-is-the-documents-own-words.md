---
id: dec.2026-12-04.a-chip-quote-is-the-documents-own-words
kind: decision
title: A quote on a chip is the document's own words, word for word
status: agreed
---

# A quote on a chip is the document's own words, word for word

## 1. Question
The short quote a chip carries could be the source text exactly, a shortened form of it, or Clavia's own wording. Which is it, and what happens when the quoted words cannot be found?

## 2. Choice

```decision
id: dec.2026-12-04.a-chip-quote-is-the-documents-own-words
question: The short quote a chip carries could be the source text exactly, a shortened form of it, or Clavia's own wording. Which is it, and what happens when the quoted words cannot be found?
options: [yes: a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote | close enough: a quote may be shortened with an ellipsis but no word may be changed | no: a chip may carry Clavia's own summary of the clause]
chosen: yes: a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote" (answering q.canvas-citation-the-quote-matches-word-for-word).
door: two-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.canvas-citation-the-quote-matches-word-for-word]
changes: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.conflict.a-claim-can-lose-its-chip]
may_change_if: chips are found to be unreadable because clause sentences are too long to carry whole
```

## 3. Why
**The recommendation, and the strictest of the three.** The prototype does not cover this, so no option was
its way; she took the one that makes a quote verifiable.

**It is the whole value of the popover.** Since 2026-12-04 a press shows the quoted words rather than
opening the document (dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing), so the quote
**is** the evidence — there is no longer a document view behind it to check against. A paraphrase inside a
popover that looks like a quotation would be a claim wearing the clothes of proof, and on work that reaches
a client or the other side that is the error hardest to explain afterwards.

**The shortening option was rejected and the reason is worth keeping.** Cutting without changing a word
still changes meaning: "shall not exceed 12 months" cut to "shall not exceed" is every word of the original
and none of its sense. Allowing ellipsis would have needed its own rules about where a cut is honest, which
is more specification than a chip is worth.

**What it costs.** Some real claims lose their quote because the matcher failed to find words that are
genuinely there, and a long clause cannot be trimmed to fit. A claim whose quote is not found is not shown as
a quote — and under dec.2026-12-04.a-claim-with-no-clause-is-made-with-no-chip the claim itself is still
made, with nothing attached. So a matcher that works poorly produces confident claims with no visible
grounding, which is the failure these two decisions invite together.

**Two-way, so it is cheap to revisit**, and the thing that would reopen it is readability rather than
correctness.

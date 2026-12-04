---
id: chg.2026-12-04.chips-quote-and-the-last-four-answers
kind: change
title: A citation chip quotes its source and opens nothing, and the last four of LB-955's PM Todo questions are answered
status: open
---

# A citation chip quotes its source and opens nothing, and the last four of LB-955's PM Todo questions are answered

## 1. Why
Five questions were left after the scope cut, all `two-way` with defaults. Apoorva Ankit answered all
five, and on one of them she replaced every option the book offered.

**A chip quotes its source in a popover and opens nothing, anywhere.** The three options on
`q.canvas-citation-what-a-click-does` were all kinds of opening, and the PRD says "clicking the chip opens
that spot in the panel". She gave a fourth: a press shows the cited words — a playbook provision, document
text, an email body, a Slack body — where the reader already is, and nothing opens. Asked how far it
reached, she said everywhere. It was added to the question's options rather than bent into one of the three.

**That closes a finding open since 2026-12-02.** `F-2026-12-02-788415` recorded a real tension: her ruling
that citations are free of the reader's permissions was given about a tooltip that quotes words, while
`canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access` concerns a chip that
**opens a document**, which is a read and not a showing. Once a chip never opens anything the two are not
about the same act, so they cannot contradict each other. Her 2026-12-03 chip decision becomes a case of the
general rule rather than an exception to it: what still differs is only that such a chip quotes no words.

**The ids no longer match what they say, and they are kept.** The action page is
`canvas.open-the-clause-a-chip-cites` and its rule `...r.every-claim-names-the-clause-it-rests-on`, whose
sentence used to make the name "a way into the clause itself". A chip is no longer a way in. The ids stay so
their citations survive — the same call as the chip-export rule of 2026-12-03 — and the titles and sentences
say what is true now.

**A chip may cite anything the job read, each saying its kind.** Her words named document text, a playbook
provision, and an email, Slack or Outlook message. Once a press quotes rather than navigates, a new kind of
source needs quotable text and not a place to navigate to, so the narrow readings were buying less than
before. The kind label is load-bearing, not decoration: `F-2026-12-04-620109` records that a chip on a web
result rests on nothing stable while reading with the same authority as a chip on a clause.

**Two kinds the prototype had are not in this phase** — a calendar event and an inbox item — because both
panels left the phase the same day.

**The other four took their defaults.** A quote is the document's own words word for word; a summary, memo
or issues list asks which playbook when none was named, which finally carries her 2026-11-18 ruling onto the
seven jobs that never got it; a deck is built on the firm's own template with a plain default shipped; and a
claim with no clause is made with no chip, written up in the earlier change of today.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing | added | decisions/ | her fourth-option answer; a press quotes, nothing opens |
| dec.2026-12-04.a-chip-may-point-at-any-source-the-job-read | added | decisions/ | any source the job read, each chip saying its kind |
| dec.2026-12-04.a-chip-quote-is-the-documents-own-words | added | decisions/ | word for word, or not shown as a quote |
| dec.2026-12-04.a-summary-memo-or-list-asks-which-playbook | added | decisions/ | asks in the chat, as the redline job does |
| dec.2026-12-04.a-deck-is-built-on-the-firms-own-template | added | decisions/ | the firm's own, plain default until uploaded |
| canvas.open-the-clause-a-chip-cites | changed | part-1-chat/canvas/open-the-clause-a-chip-cites.md | page title: see the words, not open the clause |
| canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on | changed | part-1-chat/canvas/open-the-clause-a-chip-cites.md | names its source, says which kind, quotes it in a popover, opens nothing |
| canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access | changed | part-1-chat/canvas/open-the-clause-a-chip-cites.md | now a case of the general rule: it quotes none of its words |
| chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template | changed | part-1-chat/chat-turn/upload-the-deck-template.md | `unknown` to `decided` |
| chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review | changed | part-1-chat/chat-thread/pull-an-issues-list.md | `unknown` to `decided` |
| 8 playbook rules and 2 deck rules | changed | part-1-chat/ | her answer as a source, the answered question dropped |
| chat-turn.upload-the-deck-template.k.deleted-link, .k.empty-input | changed | part-1-chat/chat-turn/upload-the-deck-template.md | settled by the deck decision |
| canvas.conflict.a-claim-can-lose-its-chip, chat-thread.conflict.a-summary-is-set-against-a-playbook | changed | part-1-chat/ | they name rules these decisions change |
| journeys.md | changed | journeys.md | two passages that called the playbook question open |
| 5 rows in data/answers.json | added | data/answers.json | her answers of 2026-12-04 |
| F-2026-12-02-788415 | changed | prd-work/findings/part-1-chat.md | closed by the popover decision; the work-log half stays open |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.chips-quote-and-the-last-four-answers
decisions: [dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing, dec.2026-12-04.a-chip-may-point-at-any-source-the-job-read, dec.2026-12-04.a-chip-quote-is-the-documents-own-words, dec.2026-12-04.a-summary-memo-or-list-asks-which-playbook, dec.2026-12-04.a-deck-is-built-on-the-firms-own-template]
added: [dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing, dec.2026-12-04.a-chip-may-point-at-any-source-the-job-read, dec.2026-12-04.a-chip-quote-is-the-documents-own-words, dec.2026-12-04.a-summary-memo-or-list-asks-which-playbook, dec.2026-12-04.a-deck-is-built-on-the-firms-own-template]
changed: [canvas.open-the-clause-a-chip-cites, canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access, chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template, chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review]
removed: []
why: pm:answers.md "the chip quotes the source in a popover and it does not open anything, wherever the chip sits and whatever it points at"
```

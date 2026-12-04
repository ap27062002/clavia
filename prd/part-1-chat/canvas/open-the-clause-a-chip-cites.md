---
id: canvas.open-the-clause-a-chip-cites
kind: action
thing: canvas
verb: domain
title: Press a citation chip, or View playbook clause, to see the words a claim rests on
feature: feat.chat-canvas.scope.clause-chip
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.bot-turn.clause-chip, screen.document-editor.view-playbook-clause]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.every-claim-names-the-clause-it-rests-on -> canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.r.a-chip-the-reader-may-not-open-shows-no-access -> canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access, canvas.x.a-shared-chat-cites-a-contract-the-reader-may-not-open -> canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open]
---

# Press a clause chip, or View playbook clause, to open the clause a claim rests on

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-open-the-clause-a-chip-cites.md](../../answers/canvas-open-the-clause-a-chip-cites.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

A claim in a reply, a memo, a table, a deck or an email carries a small clause chip. A press opens that clause in the panel. On a change card, View playbook clause shows the playbook position behind the change. What a chip says, and what a press does in each place, are open questions on the canvas page.

## 2. Rules

#### canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on · Every claim names the source it rests on, says which kind of source that is, and quotes it in a popover
**The system shall** make no claim about a contract — in the conversation, in a memo, in a table, on a slide or in an email — without naming the source it rests on, **shall** let that source be anything the job read, with each chip saying on its face which kind of source it is, and **when** the chip is pressed, **shall** quote that source's own words in a popover, word for word, and open nothing.

```rule
id: canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on
ears: ubiquitous
uses: []
cases: [deleted-link, bad-input]
states: []
status: decided
decision: dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing
questions: [q.canvas-citation-what-a-chip-shows, q.canvas-citation-several-documents, q.canvas-citation-a-cited-clause-that-changed, q.canvas-citation-a-claim-that-something-is-missing, q.canvas-citation-a-click-opens-the-playbook-clause]
examples: [canvas.x.a-claim-is-followed-to-its-clause, canvas.open-the-clause-a-chip-cites.x.a-chip-in-a-reply-opens-its-clause]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "1. Traceability: every claim in chat, memo, table, deck or email cites a clause; clicking the chip opens that spot in the panel."
  - pm:answers.md "the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does"
  - pm:answers.md "the chip quotes the source in a popover and it does not open anything, wherever the chip sits and whatever it points at"
  - pm:answers.md "all the sources should be cited, and each chip says which kind it is: document text as text, a playbook provision as a provision, and an email, Slack or Outlook message as that message"
  - pm:answers.md "a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote"

```

**It holds everywhere, which is why it is here and not on one job.** The deck a business owner
reads and the email the other side reads are as bound by it as the reply a lawyer reads: a product
that will say what a contract means must always be able to show where it got that.

**A press no longer opens anything, and that reverses a line of the PRD.** The PRD says "clicking the
chip opens that spot in the panel". On 2026-12-04 Apoorva Ankit replaced every opening reading with a
popover that quotes the source where the reader already is (dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing).
Three things were settled together that day: what a press does, what a chip may point at
(dec.2026-12-04.a-chip-may-point-at-any-source-the-job-read), and that the quote is the source's own words word for
word (dec.2026-12-04.a-chip-quote-is-the-documents-own-words). The ids on this page still say "open" and are kept
so their citations survive; the titles and sentences say what is true now.

**What the rule still does not say.** What a chip shows beyond the quote, what happens across several
documents, what a chip becomes when the work leaves the app, and what happens when the cited words change
are each a question below. The case kinds it names are answered by those: deleted-link by
q.canvas-citation-a-cited-clause-that-changed, and bad-input by
dec.2026-12-04.a-claim-with-no-clause-is-made-with-no-chip and
dec.2026-12-04.a-chip-quote-is-the-documents-own-words. Taken together those two mean a matcher that works
poorly produces confident claims with nothing visible behind them, which
canvas.conflict.a-claim-can-lose-its-chip records.

#### canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access · A chip whose source the reader may not read says so, and quotes none of its words
**If** a person reads a claim whose cited source they may not read, such as in a chat shared with them, **then the system shall** show the chip as "no access" and quote none of its words, so that the popover every other chip gives (dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing) is empty of the source for this reader alone.

```rule
id: canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-03.a-chip-the-reader-may-not-open-shows-no-access
questions: []
examples: [canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open]
proofs: []
sources:
  - pm:answers.md "with none of the quoted words, and a press opens nothing"
  - pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"
  - pm:request-2026-11-18-chat-prd.md "clicking the chip opens that spot in the panel."
```

#### canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback · View playbook clause on a change card shows the playbook position behind the change, and its fallback
**When** a person presses View playbook clause on a change card, **the system shall** show the playbook position the change rests on and, when the position has one, its fallback with Use fallback, so the person can see why Clavia drafted the change before they settle it.

```rule
id: canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-citation-a-click-opens-the-playbook-clause]
examples: [canvas.open-the-clause-a-chip-cites.x.the-playbook-clause-behind-a-change-is-read]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "With Show changes on, a card per change shows the edit"
  - pm:request-2026-11-18-chat-prd.md "View playbook clause"
  - pm:request-2026-11-18-chat-prd.md "(position, fallback with"
  - pm:request-2026-11-18-chat-prd.md "Use fallback"
```

## 3. Examples

```example
id: canvas.open-the-clause-a-chip-cites.x.a-chip-in-a-reply-opens-its-clause
rules: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
case: outside
states: []
given:
  - a redline reply on the Northwind NDA says the confidentiality term is too long, with a §3 chip after the claim
when: the lawyer presses the §3 chip
then:
  - the panel opens the redline at §3, and the words of §3 are in view
  - read back: pressing the same chip again later opens §3 again, and the claim in the reply has not changed
proof: none
```


```example
id: canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open
rules: [canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access]
case: who-may
states: []
given:
  - Ana shares a conversation with Ben, and one claim in it cites a Repository contract Ben may not open
when: Ben reads the claim and presses its chip
then:
  - the chip reads "no access", and shows none of the contract's words
  - pressing it opens nothing
  - read back: Ana, who may open the contract, sees the same chip open §3 in the panel, which is canvas.x.a-claim-is-followed-to-its-clause
proof: none
```

```example
id: canvas.open-the-clause-a-chip-cites.x.the-playbook-clause-behind-a-change-is-read
rules: [canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback]
case: outside
states: []
given:
  - a redline change on §3 of the Northwind NDA, drafted from the NDA playbook, whose position has a fallback
when: the lawyer presses View playbook clause on its card
then:
  - the card shows the playbook position for confidentiality, and the fallback with Use fallback
  - the change itself is still open: reading the clause settles nothing
  - read back: the card still has its Accept and Reject, and the document has not changed
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.open-the-clause-a-chip-cites.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.open-the-clause-a-chip-cites.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.open-the-clause-a-chip-cites.k.outside | outside | n/a: a press opens a clause inside the app; what a chip becomes when work leaves is canvas.export-a-document |
| canvas.open-the-clause-a-chip-cites.k.who-may | who-may | canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open |
| canvas.open-the-clause-a-chip-cites.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.open-the-clause-a-chip-cites.k.empty-input | empty-input | n/a: settled by dec.2026-12-04.a-claim-with-no-clause-is-made-with-no-chip, which answered q.canvas-citation-a-claim-with-no-clause: a claim Clavia cannot tie to a clause is made with no chip, as the chat does today |
| canvas.open-the-clause-a-chip-cites.k.deleted-link | deleted-link | q.canvas-citation-a-cited-clause-that-changed |
| canvas.open-the-clause-a-chip-cites.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| canvas.open-the-clause-a-chip-cites.k.input-while-busy | input-while-busy | n/a: a press only opens a clause, and the next press opens the next one |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the canvas page.

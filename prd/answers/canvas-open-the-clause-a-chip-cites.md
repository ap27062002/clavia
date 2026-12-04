---
id: book.answer-canvas-open-the-clause-a-chip-cites
kind: generated
title: What happens when someone does this: Press a citation chip, or View playbook clause, to see the words a claim rests on
status: generated
---

# What happens when: Press a citation chip, or View playbook clause, to see the words a claim rests on

Action `canvas.open-the-clause-a-chip-cites`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/open-the-clause-a-chip-cites.md](../part-1-chat/canvas/open-the-clause-a-chip-cites.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "a small clause chip, such as §3 or Preamble" on One reply (ours: not built yet. Inside the reply's words, after each claim, and inside a memo, a table or a deck the reply made. It is not today's screen.bot-turn.cite, which shows a title and opens nothing); "View playbook clause" on The document editor, the target (ours: not built yet. on each change card).
- **Where the code starts it:** `screen.bot-turn.clause-chip`, `screen.document-editor.view-playbook-clause`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

A claim in a reply, a memo, a table, a deck or an email carries a small clause chip. A press opens that clause in the panel. On a change card, View playbook clause shows the playbook position behind the change. What a chip says, and what a press does in each place, are open questions on the canvas page.

(from [part-1-chat/canvas/open-the-clause-a-chip-cites.md](../part-1-chat/canvas/open-the-clause-a-chip-cites.md))

## 2. Rules it follows

#### canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on · Every claim names the source it rests on, says which kind of source that is, and quotes it in a popover
**The system shall** make no claim about a contract — in the conversation, in a memo, in a table, on a slide or in an email — without naming the source it rests on, **shall** let that source be anything the job read, with each chip saying on its face which kind of source it is, and **when** the chip is pressed, **shall** quote that source's own words in a popover, word for word, and open nothing.
- Status: decided; open: q.canvas-citation-what-a-chip-shows, q.canvas-citation-several-documents, q.canvas-citation-a-cited-clause-that-changed, q.canvas-citation-a-claim-that-something-is-missing, q.canvas-citation-a-click-opens-the-playbook-clause.
- Example canvas.x.a-claim-is-followed-to-its-clause: Given a deal review pack built from a redline, with its memo, table, deck and email. When a lawyer reads a sentence on the deck saying the confidentiality term is off-position, and then reads the same point in the email. Then both name the clause the claim rests on, and both open it in the panel; nothing in the document itself has changed from either of them being read; a change she accepts in the redline can be undone afterwards, and a change she never accepted was never made; read back: the clause the deck and the email both name is the same clause, and the document still reads as she left it.
- Example canvas.open-the-clause-a-chip-cites.x.a-chip-in-a-reply-opens-its-clause: Given a redline reply on the Northwind NDA says the confidentiality term is too long, with a §3 chip after the claim. When the lawyer presses the §3 chip. Then the panel opens the redline at §3, and the words of §3 are in view; read back: pressing the same chip again later opens §3 again, and the claim in the reply has not changed.

#### canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access · A chip whose source the reader may not read says so, and quotes none of its words
**If** a person reads a claim whose cited source they may not read, such as in a chat shared with them, **then the system shall** show the chip as "no access" and quote none of its words, so that the popover every other chip gives (dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing) is empty of the source for this reader alone.
- Status: decided.
- Example canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open: Given Ana shares a conversation with Ben, and one claim in it cites a Repository contract Ben may not open. When Ben reads the claim and presses its chip. Then the chip reads "no access", and shows none of the contract's words; pressing it opens nothing; read back: Ana, who may open the contract, sees the same chip open §3 in the panel, which is canvas.x.a-claim-is-followed-to-its-clause.

#### canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback · View playbook clause on a change card shows the playbook position behind the change, and its fallback
**When** a person presses View playbook clause on a change card, **the system shall** show the playbook position the change rests on and, when the position has one, its fallback with Use fallback, so the person can see why Clavia drafted the change before they settle it.
- Status: decided; open: q.canvas-citation-a-click-opens-the-playbook-clause.
- Example canvas.open-the-clause-a-chip-cites.x.the-playbook-clause-behind-a-change-is-read: Given a redline change on §3 of the Northwind NDA, drafted from the NDA playbook, whose position has a fallback. When the lawyer presses View playbook clause on its card. Then the card shows the playbook position for confidentiality, and the fallback with Use fallback; the change itself is still open: reading the clause settles nothing; read back: the card still has its Accept and Reject, and the document has not changed.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **copy**: n/a, it makes no record that could be copied.
- **deleted-link**: [q.canvas-citation-a-cited-clause-that-changed](../part-1-chat/canvas/00-about.md). Open question: A claim cites a clause, and that clause is later edited or deleted. What does its chip open? The shared Chat prototype does not cover this, so no option is its way.
- **empty-input**: n/a, settled by dec.2026-12-04.a-claim-with-no-clause-is-made-with-no-chip, which answered q.canvas-citation-a-claim-with-no-clause: a claim Clavia cannot tie to a clause is made with no chip, as the chat does today.
- **input-while-busy**: n/a, a press only opens a clause, and the next press opens the next one.
- **outside**: n/a, a press opens a clause inside the app; what a chip becomes when work leaves is canvas.export-a-document.
- **same-time**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
- **server-check**: n/a, settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input.
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open](../part-1-chat/canvas/open-the-clause-a-chip-cites.md). Given Ana shares a conversation with Ben, and one claim in it cites a Repository contract Ben may not open. When Ben reads the claim and presses its chip. Then the chip reads "no access", and shows none of the contract's words; pressing it opens nothing; read back: Ana, who may open the contract, sees the same chip open §3 in the panel, which is canvas.x.a-claim-is-followed-to-its-clause.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-citation-a-cited-clause-that-changed](../part-1-chat/canvas/00-about.md) (two-way door, open): A claim cites a clause, and that clause is later edited or deleted. What does its chip open? The shared Chat prototype does not cover this, so no option is its way. If no answer: it opens the clause as it is now, and says "changed since" when the words differ, or "deleted" when it is gone.
- [q.canvas-citation-a-claim-that-something-is-missing](../part-1-chat/canvas/00-about.md) (two-way door, open): Some claims say a thing is missing, like a playbook position "not found" in a document. The PRD's eighth prototype issue is that reviewing v2 reported one position "wasn't found" with no way to see which. What does such a claim cite? The shared Chat prototype does not cover this, so no option is its way. If no answer: the playbook position it looked for, which opens in the panel, with the document's nearest clause named when there is one.
- [q.canvas-citation-a-claim-with-no-clause](../part-1-chat/canvas/00-about.md) (two-way door, answered): The PRD says "every claim in chat, memo, table, deck or email cites a clause". What happens to a claim Clavia cannot tie to a clause? Today the chat draws nothing at all when a bracketed number has no citation (chat-turn.r.a-citation-is-counted-off-the-list), so the claim silently loses its chip, and the shared Chat prototype draws nothing for a chip with a missing target either. That way breaks the PRD's rule, which is why canvas.conflict.a-claim-can-lose-its-chip is open. If no answer: the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does.
- [q.canvas-citation-a-click-opens-the-playbook-clause](../part-1-chat/canvas/00-about.md) (two-way door, open): A press on a redline chip brings that change's card into view. The card holds View playbook clause, which opens in the card the playbook position with its standard wording and, when there is one, the fallback with a Use fallback or Use preferred switch, above Accept and Reject. Should a chip press open View playbook clause already, or show only the card? The shared Chat prototype shows the card with it closed, and the person presses View playbook clause. If no answer: show only the change card, with View playbook clause closed until the person presses it, as the shared Chat prototype does.
- [q.canvas-citation-several-documents](../part-1-chat/canvas/00-about.md) (two-way door, open): The PRD says "one conversation can hold several documents and artifacts; each card reopens its own". A chip names a clause of one of them. Which document does a press open, and what happens when the panel is showing a different one? The shared Chat prototype switches the editor to the chip's document. If no answer: the chip carries its own document, and a press switches the editor to that document at the clause, whatever is open, as the shared Chat prototype does.
- [q.canvas-citation-what-a-chip-shows](../part-1-chat/canvas/00-about.md) (two-way door, open): The PRD names chips like "§3" and "Preamble". What does a chip say for a clause with no number, and does it show anything before it is pressed? The shared Chat prototype labels a chip "§<number>", "Title", the clause heading when there is no number, or "Preamble", and hovering shows only a browser tooltip with the change's action, such as the playbook action for that change. If no answer: "§" and the clause number, or "Title", or the clause heading when there is no number, or "Preamble"; hovering shows a browser tooltip with the change's action, and there is no other preview, as the shared Chat prototype does.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

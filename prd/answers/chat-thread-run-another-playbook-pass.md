---
id: book.answer-chat-thread-run-another-playbook-pass
kind: generated
title: What happens when someone does this: Run another playbook over a document already redlined, building on the redline as it stands
status: generated
---

# What happens when: Run another playbook over a document already redlined, building on the redline as it stands

Action `chat-thread.run-another-playbook-pass`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/run-another-playbook-pass.md](../part-1-chat/chat-thread/run-another-playbook-pass.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the 8 · One document, then another playbook, then another kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 7 (4 decided, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

After a redline, a lawyer says to check the same document against another playbook, and then
against a third. Each pass builds on the previous redlined version, which becomes the new
operational text, and the person does not have to accept anything first. That is Apoorva Ankit's
rule 9 of 2026-12-02, confirmed that day, and it replaces D5, which had made acceptance the
baseline for the next pass (dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text).

Because nothing has to be accepted, the agent cannot assume the earlier changes are settled: it
reads the text as it stands and raises, before drafting, that a change from the new playbook might
affect an earlier change. There are three ways it can, and each gets a card of its own with the
same three ways out.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample names and counts are never rules. Playbooks given at once are a different
journey and still give separate redlines: that is
chat-thread.redline-against-several-playbooks. The reading of each pass is
chat-thread.settle-a-clause-reading's and the ripples inside one pass are
chat-thread.settle-a-ripple's.

(from [part-1-chat/chat-thread/run-another-playbook-pass.md](../part-1-chat/chat-thread/run-another-playbook-pass.md))

## 2. Rules it follows

#### chat-thread.run-another-playbook-pass.r.the-previous-redlined-version-is-the-next-playbooks-text · The previous redlined version is the text the next playbook reads, with nothing accepted first
**When** a playbook is run over a document that an earlier pass has already redlined, **the system shall** read the previous redlined version as the operational text, **and shall** require no change of the earlier pass to have been accepted, kept or settled first.
- Status: decided.
- Example chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted: Given a document redlined against a subscription playbook, whose liability clause that pass rewrote; not one change of that pass has been accepted or rejected. When the lawyer asks for the same document to be checked against a services playbook, which also wants that liability clause. Then the second pass reads the previous redlined version as the text, and nothing has to be accepted for it to do so; before anything is drafted, one card says that clause was already rewritten for the first playbook, and which one; the card offers keeping what is there, taking the new wording, or leaving the clause as the counterparty drafted it; nothing is applied to that clause until she answers; read back: the cumulative redline holds exactly one wording for that clause, the one she chose, and the first pass's other changes are still there, still unaccepted.

#### chat-thread.run-another-playbook-pass.r.a-change-that-might-affect-an-earlier-one-is-raised-before-drafting · A change that might affect an earlier change is raised before anything is drafted
**When** a change the new playbook wants might affect a change an earlier pass made, **the system shall** raise it before anything is drafted, whether or not that earlier change was accepted.
- Status: decided.
- Example chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted: Given a document redlined against a subscription playbook, whose liability clause that pass rewrote; not one change of that pass has been accepted or rejected. When the lawyer asks for the same document to be checked against a services playbook, which also wants that liability clause. Then the second pass reads the previous redlined version as the text, and nothing has to be accepted for it to do so; before anything is drafted, one card says that clause was already rewritten for the first playbook, and which one; the card offers keeping what is there, taking the new wording, or leaving the clause as the counterparty drafted it; nothing is applied to that clause until she answers; read back: the cumulative redline holds exactly one wording for that clause, the one she chose, and the first pass's other changes are still there, still unaccepted.

#### chat-thread.run-another-playbook-pass.r.a-clause-the-last-pass-rewrote-is-one-card · A clause the last pass already rewrote gets a card of its own
**If** the new playbook would rewrite a clause the last analysis already rewrote, **then the system shall** ask on a card of its own, naming the clause and the playbook that rewrote it, because that wording is now part of the text and the person may have relied on it.
- Status: decided.
- Example chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted: Given a document redlined against a subscription playbook, whose liability clause that pass rewrote; not one change of that pass has been accepted or rejected. When the lawyer asks for the same document to be checked against a services playbook, which also wants that liability clause. Then the second pass reads the previous redlined version as the text, and nothing has to be accepted for it to do so; before anything is drafted, one card says that clause was already rewritten for the first playbook, and which one; the card offers keeping what is there, taking the new wording, or leaving the clause as the counterparty drafted it; nothing is applied to that clause until she answers; read back: the cumulative redline holds exactly one wording for that clause, the one she chose, and the first pass's other changes are still there, still unaccepted.

#### chat-thread.run-another-playbook-pass.r.a-clause-an-earlier-change-depends-on-is-one-card · A clause an earlier change depends on, or was conformed to, gets a card of its own
**If** the new playbook would change a clause that a change from the last analysis depends on, or was conformed to, so that the two would no longer read together, **then the system shall** ask about it on a card of its own before drafting.
- Status: unknown; open: q.chat-thread-run-another-playbook-pass-the-other-two-effects.
- Example chat-thread.run-another-playbook-pass.x.the-clause-the-earlier-change-was-conformed-to: Given a first pass that conformed the indemnity clause to the liability clause it had rewritten. When a second playbook would change that liability clause again. Then one card says the earlier change to the indemnity clause was conformed to this clause, so the two would no longer read together; it offers the same three ways out as every other effect card; nothing is drafted into either clause until she answers; read back: whichever she picks, the liability clause and the indemnity clause read together in the cumulative redline, and the issues list says which pass each wording came from.

#### chat-thread.run-another-playbook-pass.r.undoing-something-left-alone-on-purpose-is-one-card · Undoing something the last analysis left alone on purpose gets a card of its own
**If** the new playbook would undo something the last analysis left alone on purpose, **then the system shall** ask about it on a card of its own before drafting, naming what was left alone and why.
- Status: unknown; open: q.chat-thread-run-another-playbook-pass-the-other-two-effects.
- Example chat-thread.run-another-playbook-pass.x.a-clause-left-alone-on-purpose-would-be-undone: Given a first pass that left the counterparty's confidentiality clause alone on purpose, because it was better than our position. When a second playbook would rewrite that clause to our standard wording. Then one card says the last analysis left that clause alone on purpose, and why; it offers the same three ways out; read back: with keep what is there chosen, the clause is still the counterparty's own and the cumulative redline carries no change on it.

#### chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out · Each effect is one card, with the same three ways out, and nothing is applied until it is answered
**While** such a card is open, **the system shall** offer the same three ways out on every one of them — keep what is there, take the new wording, or leave the clause as the counterparty drafted it — and **shall** apply nothing until the person answers.
- Status: decided.
- Example chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted: Given a document redlined against a subscription playbook, whose liability clause that pass rewrote; not one change of that pass has been accepted or rejected. When the lawyer asks for the same document to be checked against a services playbook, which also wants that liability clause. Then the second pass reads the previous redlined version as the text, and nothing has to be accepted for it to do so; before anything is drafted, one card says that clause was already rewritten for the first playbook, and which one; the card offers keeping what is there, taking the new wording, or leaving the clause as the counterparty drafted it; nothing is applied to that clause until she answers; read back: the cumulative redline holds exactly one wording for that clause, the one she chose, and the first pass's other changes are still there, still unaccepted.
- Example chat-thread.run-another-playbook-pass.x.the-clause-the-earlier-change-was-conformed-to: Given a first pass that conformed the indemnity clause to the liability clause it had rewritten. When a second playbook would change that liability clause again. Then one card says the earlier change to the indemnity clause was conformed to this clause, so the two would no longer read together; it offers the same three ways out as every other effect card; nothing is drafted into either clause until she answers; read back: whichever she picks, the liability clause and the indemnity clause read together in the cumulative redline, and the issues list says which pass each wording came from.
- Example chat-thread.run-another-playbook-pass.x.a-clause-left-alone-on-purpose-would-be-undone: Given a first pass that left the counterparty's confidentiality clause alone on purpose, because it was better than our position. When a second playbook would rewrite that clause to our standard wording. Then one card says the last analysis left that clause alone on purpose, and why; it offers the same three ways out; read back: with keep what is there chosen, the clause is still the counterparty's own and the cumulative redline carries no change on it.

#### chat-thread.run-another-playbook-pass.r.a-later-pass-carries-paper-and-side-forward · A later pass carries whose paper and which side forward rather than asking them again
**When** a second or later pass runs over the same document, **the system shall** carry whose paper it is and which side we are forward from the earlier pass rather than ask them again, and **shall** ask the position again only where the person wants a different one.
- Status: unknown; open: q.chat-thread-run-another-playbook-pass-re-asks-the-setup-run.
- Example chat-thread.run-another-playbook-pass.x.the-third-pass-asks-nothing-it-already-knows: Given a document whose first pass settled that it is the counterparty's paper and that we are the provider. When the lawyer asks for a second playbook, and then a third, over the same document. Then neither later pass asks whose paper it is, nor which side we are: both are carried forward and said rather than asked; the position is asked again only where she wants to draft the new pass to a different rung; read back: the receipts in the conversation hold one paper answer and one side answer for the whole thread, not one per pass.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 8 · One document, then another playbook, then another (kind.chat-flow.flow-13-8-one-document-then-another-playbook-then-another): the 8 · One document, then another playbook, then another kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-13-8-one-document-then-another-playbook-then-another](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a pass is not a record, and a conversation is never copied.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about](../part-1-chat/chat-thread/redline-against-a-playbook.md) · A contract sent with no playbook is asked about, with the likely one offered in a press (decided; open: q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent).
- **how-many-passes**: [q.chat-thread-run-another-playbook-pass-how-many-passes](../part-1-chat/chat-thread/run-another-playbook-pass.md). Open question: Her flow 8 runs three passes over one document, each building on the last. Nothing in her PRD says where the passes stop, and each pass adds cards and another layer of wording to settle. How many passes may one document carry?
- **outside**: n/a, the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).
- **read-cap**: [q.chat-thread-redline-against-a-playbook-how-many-playbooks](../part-1-chat/chat-thread/redline-against-a-playbook.md). Open question: When no playbook is named, the job asks which one and offers the likely one, so it reads the list of playbooks the person may open. The PM said "there will be more playbooks". Does that read stop at some number, and how does the person reach a playbook past it?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, a later pass turns on what the earlier pass did, not on a date or a timer; the order of the passes is the order the person asked in.
- **who-may**: [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md). Open question: Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about](../part-1-chat/chat-thread/redline-against-a-playbook.md) · A contract sent with no playbook is asked about, with the likely one offered in a press (decided; open: q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent).
- [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf](../part-1-chat/canvas/export-a-document.md) · A document leaves the editor as Word with or without its marks, or as PDF (decided; open: q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states).
- [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request](../part-1-chat/canvas/tag-a-document-to-a-request.md) · A document can be tagged to an Intake request picked from a searchable list, with the likely matches first (conflict; open: q.canvas-a-redline-tag-writes-to-intake, q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request).

## 10. Open questions on the way

- [q.canvas-a-redline-tag-writes-to-intake](../part-1-chat/canvas/00-about.md) (one-way door, open): canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request says a document can be tagged to an Intake request (R-1.8). The Chat PRD's non-goals for v1 leave out "writing to Intake directly", and say the PM's prototype keeps tags on the page only. Its ninth prototype issue says v1 needs a real tag or a clear label. That rule is a conflict until you answer. The shared Chat prototype keeps the tag on the page and says so in the tag pane. A real tag writes to another part's record, so it waits for you. Which holds for v1? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open? If no answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so.
- [q.canvas-a-tag-row-tells-two-requests-apart](../part-1-chat/canvas/00-about.md) (two-way door, open): The PM's fifth prototype issue: the tag list offered two requests both titled "Northwind Ltd — NDA", with nothing to choose between them, and she asked for a date, an owner or a status. In the shared Chat prototype a row shows the request's key, its title and its status, likely matches come first marked "Suggested" and then show no status, and an empty search says "No requests match." What does a row show? If no answer: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks.
- [q.canvas-a-tagged-redline-shows-its-request](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Tag button reads the request's key once the redline is tagged, and the chat says "Tagged the redline to" the request. Asking in the chat to tag it works too: before any review it says "Run a review first, then I can tag the redline to a request."; with two matches it shows up to four to pick from. A new chat clears the tag. Is that how tagging shows? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, answered): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-redline-against-a-playbook-how-many-playbooks](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): When no playbook is named, the job asks which one and offers the likely one, so it reads the list of playbooks the person may open. The PM said "there will be more playbooks". Does that read stop at some number, and how does the person reach a playbook past it? If no answer: it reads every playbook the person may open, offers the likely one as one press, and lets the person name any other.
- [q.chat-thread-redline-against-a-playbook-no-contract-sent](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a message that asks for a review but sends no contract gets "Attach the contract and I'll check each clause against the" playbook, "then open the redline beside this chat." Is that what the person sees? If no answer: a reply asking for the contract, which names the playbook, as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-the-playbook-chip](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a playbook picked for the review shows as a chip in the composer, with its name, version and number of positions, and a cross that takes it off. The sent message's file chip then names the playbook too. Is that how a chosen playbook shows? If no answer: as the shared Chat prototype does.
- [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open. If no answer: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined.
- [q.chat-thread-run-another-playbook-pass-how-many-passes](../part-1-chat/chat-thread/run-another-playbook-pass.md) (two-way door, open): Her flow 8 runs three passes over one document, each building on the last. Nothing in her PRD says where the passes stop, and each pass adds cards and another layer of wording to settle. How many passes may one document carry? If no answer: as many as the person asks for, each building on the previous redlined version, with no cap.
- [q.chat-thread-run-another-playbook-pass-re-asks-the-setup-run](../part-1-chat/chat-thread/run-another-playbook-pass.md) (two-way door, open): Her open decision 9: in the prototype each pass re-asks history, whose paper, which side and which position, seventeen cards over three passes, though none of the answers about the document can have changed. What does a later pass ask? If no answer: whose paper and which side are carried forward and said, and the position is asked again only if the person wants a different one, which is her own recommendation.
- [q.chat-thread-run-another-playbook-pass-the-other-two-effects](../part-1-chat/chat-thread/run-another-playbook-pass.md) (two-way door, open): Her rule 9 and her R5 both name three ways a new change can affect an earlier one, and the prototype raises only the first of them. Do all three ship, each as its own card with the same three ways out? If no answer: all three ship, as her rule 9 and her R5 say: the clause already rewritten, the clause an earlier change depends on or was conformed to, and the thing left alone on purpose.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

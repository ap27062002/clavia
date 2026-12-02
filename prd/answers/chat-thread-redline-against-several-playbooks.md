---
id: book.answer-chat-thread-redline-against-several-playbooks
kind: generated
title: What happens when someone does this: Redline one document against several playbooks at once, one redline each
status: generated
---

# What happens when: Redline one document against several playbooks at once, one redline each

Action `chat-thread.redline-against-several-playbooks`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/redline-against-several-playbooks.md](../part-1-chat/chat-thread/redline-against-several-playbooks.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the 9 · One document against several playbooks at once kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer names two or more playbooks for one document in a single message. Two playbooks reading
one document are two opinions, not one, so each gives its own redline. Where two of them would
rewrite the same clause, that is a collision between ladders, and it is put on a card of its own
before anything is drafted.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample clause names and card counts are never rules.

Playbooks run one after another are a different journey, and the previous redlined version becomes
the text the next one reads: chat-thread.run-another-playbook-pass. The questions a batch asks once
— which position to draft to, how to work through them — are
chat-thread.redline-a-batch's and are not written again here; the reading of the document is
chat-thread.settle-a-clause-reading's, and the ripples inside one playbook's pass are
chat-thread.settle-a-ripple's. What a playbook holds is part-2-playbooks' (obj-lb-playbook).

(from [part-1-chat/chat-thread/redline-against-several-playbooks.md](../part-1-chat/chat-thread/redline-against-several-playbooks.md))

## 2. Rules it follows

#### chat-thread.redline-against-several-playbooks.r.one-redline-per-playbook · Several playbooks given at once give one redline each, never one merged redline
**When** two or more playbooks are given for one document in the same message, **the system shall** produce one redline per playbook and **shall** never merge them into a single marked-up document.
- Status: decided.
- Example chat-thread.redline-against-several-playbooks.x.two-playbooks-one-document: Given a lawyer names one master services agreement and two playbooks in one message, a subscription one and a services one. When she sends the message. Then which position to draft to is asked once, and how to work through them once, as a batch asks them; two redlines of the one document come back, one per playbook, each with its own issues list and pills; the two are never merged into one marked-up document; read back: the conversation holds two document cards for the one agreement, and each one names the playbook it was read against.

#### chat-thread.redline-against-several-playbooks.r.a-collision-is-one-card-before-anything-is-drafted · Where two playbooks would rewrite one clause, one card asks before anything is drafted
**If** two of the playbooks would rewrite the same clause, **then the system shall** ask about that clause on a card of its own, before anything is drafted, saying which playbooks want it and which wording goes in.
- Status: decided.
- Example chat-thread.redline-against-several-playbooks.x.two-playbooks-want-the-liability-clause: Given one document and two playbooks, both of which would rewrite its liability clause, in different words. When the drafting is worked out. Then one card names that clause and says both playbooks would rewrite it; it offers one option per playbook, each saying its wording goes in and the other leaves the clause alone, and one option to leave it as it is; nothing is drafted into that clause until she answers; leaving it as it is drafts neither wording and notes the clause in both redlines; read back: the clause in each redline reads as her answer says, and where she left it as it is both issues lists name it as undecided.
- Example chat-thread.redline-against-several-playbooks.x.two-playbooks-one-document: Given a lawyer names one master services agreement and two playbooks in one message, a subscription one and a services one. When she sends the message. Then which position to draft to is asked once, and how to work through them once, as a batch asks them; two redlines of the one document come back, one per playbook, each with its own issues list and pills; the two are never merged into one marked-up document; read back: the conversation holds two document cards for the one agreement, and each one names the playbook it was read against.

#### chat-thread.redline-against-several-playbooks.r.the-collision-card-offers-one-option-per-playbook-and-neither · A collision card offers one option per playbook, and one for leaving the clause as it is
**When** a collision card is shown, **the system shall** offer one option per playbook, each saying that its wording goes in and the others leave the clause as it is, and **shall** offer leaving it as it is, where neither wording is drafted, the clause is noted in both redlines, and the person decides later.
- Status: decided.
- Example chat-thread.redline-against-several-playbooks.x.two-playbooks-want-the-liability-clause: Given one document and two playbooks, both of which would rewrite its liability clause, in different words. When the drafting is worked out. Then one card names that clause and says both playbooks would rewrite it; it offers one option per playbook, each saying its wording goes in and the other leaves the clause alone, and one option to leave it as it is; nothing is drafted into that clause until she answers; leaving it as it is drafts neither wording and notes the clause in both redlines; read back: the clause in each redline reads as her answer says, and where she left it as it is both issues lists name it as undecided.

#### chat-thread.redline-against-several-playbooks.r.a-collision-is-between-ladders-never-within-one · A collision is between two playbooks, never inside one, and one playbook wanting two clauses is ordinary work
**If** one playbook alone wants two or more clauses of the document changed, **then the system shall** treat that as ordinary work and raise no collision card, because a collision is between ladders and never within one.
- Status: decided.
- Example chat-thread.redline-against-several-playbooks.x.one-playbook-wants-two-clauses: Given one document and one playbook, which wants both the liability clause and the indemnity clause changed. When the drafting is worked out. Then no collision card is raised: one ladder wanting two clauses changed is ordinary work; both changes are drafted, and a clause that moves with another is a ripple rather than a collision; read back: the redline holds both changes, and the conversation holds no collision receipt.
- Example chat-thread.redline-against-several-playbooks.x.two-playbooks-want-the-liability-clause: Given one document and two playbooks, both of which would rewrite its liability clause, in different words. When the drafting is worked out. Then one card names that clause and says both playbooks would rewrite it; it offers one option per playbook, each saying its wording goes in and the other leaves the clause alone, and one option to leave it as it is; nothing is drafted into that clause until she answers; leaving it as it is drafts neither wording and notes the clause in both redlines; read back: the clause in each redline reads as her answer says, and where she left it as it is both issues lists name it as undecided.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 9 · One document against several playbooks at once (kind.chat-flow.flow-14-9-one-document-against-several-playbooks-at-once): the 9 · One document against several playbooks at once kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-14-9-one-document-against-several-playbooks-at-once](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about](../part-1-chat/chat-thread/redline-against-a-playbook.md) · A contract sent with no playbook is asked about, with the likely one offered in a press (decided; open: q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent).
- **outside**: n/a, the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).
- **read-cap**: [q.chat-thread-redline-against-several-playbooks-how-many-playbooks-at-once](../part-1-chat/chat-thread/redline-against-several-playbooks.md). Open question: One redline per playbook means four playbooks named at once give four redlines of one document, and a collision between any two of them its own card. How many playbooks may be named for one document at once?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer; the playbooks are read as they stand when the message is sent.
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
- [q.chat-thread-redline-against-a-playbook-no-contract-sent](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a message that asks for a review but sends no contract gets "Attach the contract and I'll check each clause against the" playbook, "then open the redline beside this chat." Is that what the person sees? If no answer: a reply asking for the contract, which names the playbook, as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-the-playbook-chip](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a playbook picked for the review shows as a chip in the composer, with its name, version and number of positions, and a cross that takes it off. The sent message's file chip then names the playbook too. Is that how a chosen playbook shows? If no answer: as the shared Chat prototype does.
- [q.chat-thread-redline-against-several-playbooks-how-many-playbooks-at-once](../part-1-chat/chat-thread/redline-against-several-playbooks.md) (two-way door, open): One redline per playbook means four playbooks named at once give four redlines of one document, and a collision between any two of them its own card. How many playbooks may be named for one document at once? If no answer: as many as the person names, one redline each, with one card per pair of playbooks that collide on a clause.
- [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open. If no answer: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

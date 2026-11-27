---
id: book.answer-chat-turn-build-a-deck
kind: generated
title: What happens when someone does this: Build the deck a chat job asks for, as the platform's own deck beside the chat
status: generated
---

# What happens when: Build the deck a chat job asks for, as the platform's own deck beside the chat

Action `chat-turn.build-a-deck`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/build-a-deck.md](../part-1-chat/chat-turn/build-a-deck.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the slides, with a thumbnail rail kind on What the panel beside the chat can be; the action Build a deal review pack from a redline: issues table, deck, memo and email; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia builds a deck of slides inside a chat reply, when a job asks for one. Today the deal review pack
asks for it. The deck is the platform's own artifact, built on a PowerPoint template and shown beside
the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts).

What the whole pack does stays on chat-thread.build-a-deal-review-pack. Every claim on a slide names its
clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

(from [part-1-chat/chat-turn/build-a-deck.md](../part-1-chat/chat-turn/build-a-deck.md))

## 2. Rules it follows

#### chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order · The pack's deck is five slides, in the same order every time
**The system shall** build the pack's deck as five slides in one order: a title; where the review stands, with the issue count, how many are high risk, how many are on position and how many are still open with what has been accepted and rejected; the high-risk issues; the medium and low ones; and what happens next.
- Status: decided; open: q.chat-thread-build-a-deal-review-pack-what-each-slide-holds.
- Example chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then four things are built from the review as it stands: an issues table, a deck, a summary memo and an email to the other side's contact; the memo opens in the editor; the table, the deck and the email wait on their own cards and open in their own surfaces; the deck reads title, where we stand, high risk, medium and low, next steps; the deck's counts and the table's statuses both say six accepted and one rejected, because both were built from the same state; the email gives the high-risk points in plain words, says the rest are in the margin, and reminds her to attach the redline from Export; read back: opening each card afterwards shows the same four, with the same counts.
- Example chat-turn.build-a-deck.x.a-pack-gets-its-deck: Given a redline with nine changes, of which the lawyer has accepted six and rejected one; a PowerPoint template is set on the Clavia agent. When she asks for the deal review pack. Then the agent's tool list holds the deck tool, switched on, so the pack's deck is built; the agent builds a deck of five slides on the template; the slides read title, where we stand, high risk, medium and low, next steps; where we stand says nine issues, six accepted, one rejected and two still open; read back: downloading the deck from its card gives a PowerPoint file with the same five slides.

#### chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer · A deck opens beside the chat in the platform's viewer, view only, with a download of the file
**When** someone opens a deck's card, **the system shall** put the deck in the platform's deck viewer at the side of the conversation, where the person pages through it and downloads the PowerPoint file; a follow-up that asks for a change makes a new version of the deck.
- Status: unknown; open: q.chat-turn-build-a-deck-the-platform-deck-is-enough, q.chat-turn-a-changed-deck-or-document-is-a-new-file, q.canvas-what-a-reload-keeps, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs.
- Example chat-turn.build-a-deck.x.a-follow-up-changes-the-deck: Given the pack's deck, open beside the chat. When the lawyer writes "put the next steps first". Then Clavia builds a new version of the deck, with the next steps slide first; the deck beside the chat shows the new version, and the earlier one is kept as an older version; she cannot change a slide inside the viewer, because the platform's deck is view only; read back: Download gives the new version as a PowerPoint file.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- slides, with a thumbnail rail (kind.panel-surface.deck): the slides, with a thumbnail rail kind on What the panel beside the chat can be. Home: [kind.panel-surface.deck](../part-1-chat/kinds-panel-surface.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a deck is never copied; a follow-up builds a new version of it instead (chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer).
- **deleted-link**: n/a, it builds from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), and reads nothing later. A review changed or gone afterwards leaves the deck as it was built (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves).
- **empty-input**: [q.chat-thread-build-a-deal-review-pack-always-five-slides](../part-1-chat/chat-thread/build-a-deal-review-pack.md). Open question: chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order says five slides, ending with next steps. In the shared Chat prototype the medium and low slide is left out when there is no high risk or nothing else, so a deck can have four. Which holds?
- **outside**: n/a, the deck stays in the app. A download is the person's own act in the platform's viewer, and this action sends nothing.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state](../part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md) · The agent is handed the review state, so all four are built from it (decided).
- [chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves](../part-1-chat/chat-thread/build-a-deal-review-pack.md) · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns (decided).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [canvas.r.a-derived-thing-says-when-it-was-built](../part-1-chat/canvas/00-about.md) · Anything built out of a review says when it was built (decided).

## 10. Open questions on the way

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, open): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, open): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-build-a-deal-review-pack-always-five-slides](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order says five slides, ending with next steps. In the shared Chat prototype the medium and low slide is left out when there is no high risk or nothing else, so a deck can have four. Which holds? If no answer: the PRD: always five slides, and an empty slide says there is nothing at that risk.
- [q.chat-thread-build-a-deal-review-pack-what-each-slide-holds](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): In the shared Chat prototype the high-risk slide holds up to five items and the medium and low slide up to six. The last slide, "Decisions for this meeting", says what is still open, which fallbacks are ready, whether the redline is tagged to its request, and to send it back as Word. Every slide but the title has a foot with the firm's name, "Confidential" and "i / n". What a deck with no high risk shows is q.chat-thread-build-a-deal-review-pack-always-five-slides. Is that what each slide holds? If no answer: as the shared Chat prototype does.
- [q.chat-turn-a-changed-deck-or-document-is-a-new-file](../part-1-chat/chat-turn/write-a-document.md) (two-way door, open): When the person asks in the chat to change a deck or a document after it is built, the platform's edit is broken today: the deck tool never gets its own file back, and the document tool drops what it is asked to change. So a change makes a new file, shown beside the chat as the next version of the output. Is that enough for v1, or must a change edit the same file? If no answer: yes: each change makes a new file, kept as the next version.
- [q.chat-turn-build-a-deck-the-platform-deck-is-enough](../part-1-chat/chat-turn/build-a-deck.md) (two-way door, open): The PRD's deck pages through slides with a thumbnail rail, and has Download .pptx. The platform's own deck viewer shows the deck as pages, with no thumbnail rail, and is view only. Its PowerPoint export is a download of the file. Is that enough for v1? If yes, the thumbnails and arrow keys of q.canvas-the-deck-pages-and-keys are not built in v1. If no answer: yes: the platform's deck viewer is enough for v1.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

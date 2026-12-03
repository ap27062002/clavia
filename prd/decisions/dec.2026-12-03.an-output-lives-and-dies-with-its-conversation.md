---
id: dec.2026-12-03.an-output-lives-and-dies-with-its-conversation
kind: decision
title: An output is open to whoever may open its conversation, and is erased with it
status: agreed
---

# An output is open to whoever may open its conversation, and is erased with it

## 1. Question
The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. Who may open an output's record, how long is it kept, and does deleting the conversation erase it?

## 2. Choice

```decision
id: dec.2026-12-03.an-output-lives-and-dies-with-its-conversation
question: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. Who may open an output's record, how long is it kept, and does deleting the conversation erase it?
options: [only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it | outputs are kept by the platform's own rules, apart from the conversation]
chosen: only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it" (answering q.chat-turn-where-an-output-is-kept).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-turn-where-an-output-is-kept]
changes: [chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat, canvas.open-an-output-from-its-card.k.deleted-link, chat-turn.show-an-output-beside-the-chat.k.deleted-link, chat-turn.show-an-output-beside-the-chat.k.server-check, chat-turn.show-an-output-beside-the-chat.k.who-may, chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat, chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox]
may_change_if: a firm needs an output to outlive the conversation it came from, for its own records
```

## 3. Why
**What these records hold is why the question is main and not edge.** An output is not a picture of a
reply. The issues table holds a contract's issues, the deck holds its positions, the memo holds what was
accepted and what was conceded, and a marked-up document holds the contract the lawyer sent with every
change on it. A retention rule here is a rule about where a client's contract lives.

**The chosen reading ties three things to the conversation at once:** who may open an output, how long it
is kept, and what deletion reaches. One boundary, not three. A person who may open the conversation may
open its outputs and nothing more; an output lives exactly as long as its conversation; deleting the
conversation erases every output and every version of it.

**The cost is that deletion must be real, and must be proved.** The platform keeps a new version each
time an output is shown, so erasing a conversation means erasing a list of versions, not one record —
and it must reach the marked-up document, which is the sent contract itself. An erase that leaves a
version behind is the failure this decision invites, so it needs a proof row of its own rather than a
rule nobody checks.

**The other reading was not rejected as wrong but as unowned.** Letting the platform's own rules govern
costs nothing to build, and that is the trouble: nobody in Clavia could then answer a client asking
where their contract went after the chat was deleted.

---
id: chat-turn
kind: thing
title: Turn
part: part-1-chat
features: [feat.chat-ask, feat.chat-flows]
stored_as: nothing: a turn is an item in the conversation's own turn list
parent: chat-thread
held_by: []
runs: no
status: draft
old_ids: [chat-turn.r.three-card-kinds-leave-the-chat -> chat-turn.r.two-card-kinds-leave-the-chat, chat-turn.x.three-card-kinds-leave-the-chat -> chat-turn.x.two-card-kinds-leave-the-chat]
---

# Turn

## 1. What it is
One exchange in a conversation: either a person's bubble, which holds the words they sent, or the
assistant's reply, which holds four things beside its answer — the trace of what it says it did, the
citations the answer points into, at most one card for something in the product (in a template flow,
one card for each template made, conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside),
and a short list of follow-up questions. Five controls act on one turn by itself, which is why it has a page of its own.
Nothing writes a turn without writing the conversation that holds it, so no action here writes a field
of a turn. **Its actions are the outputs a reply makes.** Four of them make the platform's own
artifact: chat-turn.build-a-table, chat-turn.build-a-deck, chat-turn.write-a-document and
chat-turn.draft-an-email. The platform stores each one, and none of them writes a field of this page
(dec.2026-11-19.chat-outputs-are-platform-artifacts). A chat job starts them; today the deal review
pack does, the summary and memo jobs start the document, the issues list job starts the table and its
email, and the summary job starts its email.

chat-turn.show-tracked-changes-on-a-document shows a document with tracked changes, for the person to settle one by
one. The redline, edit and comparison jobs start it. chat-turn.show-proposals-on-a-document opens the edit job's document as
it was sent, with proposals that wait until they are applied, and its applied ones become tracked changes there.

**Eight more actions are what the outputs stand on.** Each is its own ticket: the agent's deck,
table and email tools (chat-turn.switch-on-the-deck-tool, chat-turn.switch-on-the-table-tool,
chat-turn.switch-on-the-email-tool), the document tool's instructions (chat-turn.instruct-the-document-tool),
the firm's deck template (chat-turn.upload-the-deck-template), the review state and the playbook handed to
the agent (chat-turn.hand-the-review-state-to-the-agent, chat-turn.hand-the-playbook-to-the-agent), and the
output shown beside the chat (chat-turn.show-an-output-beside-the-chat). The output that needs each one
starts it.

Two more actions lay out a panel no platform artifact is: chat-turn.build-a-calendar for the renewal
calendar job, and chat-turn.build-an-actionables-inbox for the actionables job. What they are built as is
q.chat-turn-calendar-and-inbox-are-built-as.

**A turn is not addressable.** It carries no id, and every piece of code that reaches one reaches it
by its position in the list — which is the single most important fact on this page, because it is
the reason Retry and Edit can only show a message, the reason a turn cannot be put in a project, and
the reason a price shown against a turn cannot be tied to anything later. See
chat-turn.r.a-turn-has-no-id.

**The question card is a turn's too.** When a reply asks the person something, it asks on the
question card above the chat box, and the answers come back as the person's next turn; the card's
rules are below, under The question card, and a working step that fails offers Try again
(chat-turn.r.a-failed-step-offers-try-again). Both are written here for the template flows only
(Describe, Upload, Extract, Edit with Chat and Rework with Chat): on 2026-11-27 the PM team kept the
Chat part to creating and changing templates, so no other chat asks on the card or gets this Try again.

What a turn's card leads to, and the twenty-two systems a trace step can name, are the two closed
lists of this part: [kind.chat-artifact](../kinds-chat-artifact.md) and
[kind.trace-source](../kinds-trace-source.md). Nothing behind either of them is ever called.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| chat-turn.f.role | whose turn | `role` | choice | yes | no | n/a: not an id | `user` for a person's bubble, `bot` for the assistant's reply. The list is closed by the declared type and has no third value; which fields a turn has depends on it, and the two shapes share only this field and the words | fe:clavia/chat/types.ts "role: 'user'" · fe:clavia/chat/types.ts "role: 'bot'" |
| chat-turn.f.text | the words | `text` | text | yes | yes | n/a: not an id | on a person's turn, exactly what they sent, with any pills they had set joined onto the front of it (chat-thread.ask.r.pills-are-flattened-into-the-text). On the assistant's turn, the answer, in which blank lines make paragraphs, leading dashes make a list, doubled stars make bold and a bracketed number makes a citation. Marked personal because a person's own words sit in it as typed | fe:clavia/chat/types.ts "text: string" · fe:clavia/chat/types.ts "/** The answer. Blank lines make paragraphs, leading dashes a list, **bold**, [n] a cite. */" |
| chat-turn.f.files | files sent with it | `files` | json | no | yes | n/a: keys are name, and a file name is not an id | the files a person attached to their message. Nothing writes it: the composer's Upload file shows a message and attaches nothing, and the View files item on the conversation says there are none. A file name is a value a person chose, so it is marked personal | fe:clavia/chat/types.ts "files?: { name: string" · fe:clavia/chat/Composer.tsx "toast('File upload comes with the Vault, in a later phase.')" |
| chat-turn.f.steps | the trace | `steps` | json | yes | no | n/a: keys are source, query, rows, count and running, and not one of them is an id | what the reply says it did before it answered, in order: each step names the system it went to from kind.trace-source, the words it looked for, the rows it says came back, and either a count of its own or the number of rows (chat-turn.r.a-step-counts-its-own-results). On the written planner's turns every one of those values is a sentence typed into the code. The target adds a failed step: it shows its reason and Try again (chat-turn.r.a-failed-step-offers-try-again) | fe:clavia/chat/types.ts "steps: TraceStep[]" · fe:clavia/chat/types.ts "export interface TraceStep {" · fe:clavia/chat/planner.ts "count: 'fallback' }," |
| chat-turn.f.cites | citations | `cites` | json | no | no | n/a: keys are source, title and label, and not one of them is an id | the sources the answer's bracketed numbers point at, in order. A citation is a title and a system, not a pointer to any record, and it is matched to the answer by counting — see chat-turn.r.a-citation-is-counted-off-the-list | fe:clavia/chat/types.ts "cites?: Cite[]" · fe:clavia/chat/types.ts "export interface Cite {" |
| chat-turn.f.artifact | the card | `artifact` | json | no | no | chat-turn.l.artifact-thread, chat-turn.l.artifact-playbook | at most one card under the answer, offering to open the thing the turn produced or pointed at; in a template flow (Describe, Upload, Extract), one card for each template made, the first opened beside the chat (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside), so the field holds every one of them there. Each card holds a kind from kind.chat-artifact, a name, a subtitle and an address. Three of the five kinds open beside the conversation, a playbook, a request and, since the Templates request of 2026-11-26, a template (canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card), and two leave it (chat-turn.r.two-card-kinds-leave-the-chat). Its address is the only place in a turn where an id of another record is kept, and it is kept inside a path | fe:clavia/chat/types.ts "artifact?: ChatArtifact" · fe:clavia/chat/types.ts "export interface ChatArtifact {" |
| chat-turn.f.suggest | suggestions | `suggest` | list | no | no | n/a: not an id | the follow-up questions offered under the reply, each one a sentence written into the code. Pressing one sends it as the next message, and the whole set then goes for good, even if the answer is never read | fe:clavia/chat/types.ts "suggest?: string[]" · fe:clavia/chat/ThreadScreen.tsx "setSuggestUsed(true)" |
| chat-turn.f.thinking | still running | `thinking` | bool | no | no | n/a: not an id | true from the moment the reply is put in the list until the last of its timers writes the answer. It is what the screen reads to open the trace, to grey the price out and to refuse a second message; it is written as the part-way state chat-turn.s.running below | fe:clavia/chat/types.ts "thinking?: boolean" · fe:clavia/chat/chatStore.ts "const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }" |
| chat-turn.f.cost | what the turn cost | nothing: worked out on read from the turn itself | number | no | no | n/a: not an id | the figure in dollars on the chip under the answer. It is not stored and not billed: it is arithmetic over how many rows the trace claims, how many steps were not reasoning and how many words the answer runs to, kept in a weak cache against the turn so the same turn gives the same figure. See chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer | fe:clavia/chat/cost.ts "export function costOf(m: BotMessage) {" · fe:clavia/chat/cost.ts "const cache = new WeakMap<BotMessage, number>()" |

## 3. States
None: a turn holds no state of its own that it stays in. The one value that marks where it has got
to is `thinking`, and a person sits waiting inside it, so it is written below as a part-way state
rather than here (`fe:clavia/chat/types.ts "/** True while the turn is still running. */"`).
Nothing else about a turn ever changes after its last timer lands: the reply is patched in place
while it runs and is never touched again
(`fe:clavia/chat/chatStore.ts "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>"`).

## 4. Part-way states
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| chat-turn.s.running | Still running | `thinking = true` on the reply | chat-thread.start and chat-thread.ask both put an empty reply in the list with this flag set before any step is drawn, so a person is inside it from the moment they press send | chat-thread.ask leaves it when the last of the turn's timers writes the answer and clears the flag; chat-thread.remove leaves it by taking the conversation away, and the timers still to come then land nowhere | fe:clavia/chat/chatStore.ts "const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }" · fe:clavia/chat/chatStore.ts "thinking: false," |

## 5. Part-way things that reach it
None: a turn's actions are its conversation's, so the reach row that brings chat-turn.s.running to
them lives on the conversation, as chat-thread.reach.running-turn.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | chat-thread | `artifact.href`, everything after `/chat/` | one | nothing | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation of the chat store is drawn off with a reason and cannot be picked | n/a: conversations are never merged; no action folds two into one | n/a: a turn is never copied; nothing reads one turn to write another | fe:clavia/chat/chatStore.ts "href: `/chat/${threadId}`" · fe:clavia/artifact/getArtifactState.ts "const draftId = /^\/chat\/rq-ses-(.+)$/.exec(artifact.href)?.[1]" |
| chat-turn.l.artifact-playbook | n/a: the playbook record `OBJ_lb_playbook`, which belongs to part-2-playbooks and has no page; its reason is in the Not written table on part-0-front/features.md | `artifact.href`, everything after `/playbooks/` | one | nothing | id only | n/a: no action in this book deletes a playbook. The code has one, in the Playbooks part, and that part is not written, so this book has nothing to answer with yet | n/a: archiving a playbook is a Playbooks action, and that part is not written, so this book has nothing to answer with yet | n/a: playbooks are never merged; no action folds two into one | n/a: a turn is never copied; nothing reads one turn to write another | fe:clavia/chat/chatStore.ts "href: `/playbooks/${pb.id}` }," · fe:clavia/artifact/getArtifactState.ts "const key = /^\/playbooks\/(.+)$/.exec(artifact.href)?.[1]" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Ask the person a whole list at once, on the mapping card](../../answers/chat-turn-ask-a-list.md), [Ask the person one question on a card docked above the composer](../../answers/chat-turn-ask-one-question.md), [Build the renewal calendar a chat job asks for, beside the chat](../../answers/chat-turn-build-a-calendar.md), [Build the deck a chat job asks for, as the platform's own deck beside the chat](../../answers/chat-turn-build-a-deck.md), [Build the negotiation map from an analysis: what to hold, what to trade, what moves with what](../../answers/chat-turn-build-a-negotiation-map.md), [Build the issues table a chat job asks for, as the platform's own table beside the chat](../../answers/chat-turn-build-a-table.md), [Build the actionables inbox a chat job asks for, beside the chat](../../answers/chat-turn-build-an-actionables-inbox.md), [Cite the source of every value and every claim, as a chip](../../answers/chat-turn-cite-a-source.md), [Draft the email a chat job asks for, as the platform's own email draft beside the chat](../../answers/chat-turn-draft-an-email.md), [Draw an agent reply in the chat: what Clavia is doing, its steps, the result with clause chips, a card per output, and follow-ups](../../answers/chat-turn-draw-a-reply.md), [The memo as a PDF and as Markdown: the same words, another file](../../answers/chat-turn-export-the-memo.md), [Gate a source the agent cannot reach, and confirm the place before the document](../../answers/chat-turn-gate-a-source.md), [Hand the agent the chosen playbook's positions and fallbacks](../../answers/chat-turn-hand-the-playbook-to-the-agent.md), [Hand the agent the redline's review state, so every output agrees with it](../../answers/chat-turn-hand-the-review-state-to-the-agent.md), [Tell the agent's document tool what each job's document holds](../../answers/chat-turn-instruct-the-document-tool.md), [Keep an answered card in the conversation as a one-line receipt](../../answers/chat-turn-leave-a-receipt.md), [Show a document with tracked changes beside the chat, for the person to accept or reject one by one](../../answers/chat-turn-mark-up-a-document.md), [Offer what the person might do next, as pills nothing runs on its own](../../answers/chat-turn-offer-follow-on-actions.md), [Press a follow-up under a reply, which sends it as your own message about its own output](../../answers/chat-turn-press-a-suggestion.md), [Say everything it cannot do once, together, and get on with the rest](../../answers/chat-turn-say-what-it-cannot-do.md), [Say what it read and what it assumed, in one sentence, before any question](../../answers/chat-turn-say-what-it-read-and-assumed.md), [Show a draft or a redline, with the panel of fields it was built from](../../answers/chat-turn-show-a-draft-and-its-fields.md), [Show an output beside the chat, in the platform's viewer inside Clavia's own chat](../../answers/chat-turn-show-an-output-beside-the-chat.md), [Open a person's own document as it was sent, with proposals that wait until they are applied](../../answers/chat-turn-show-proposals-on-a-document.md), [Show the work log of what the agent is doing, step by step](../../answers/chat-turn-show-the-work-log.md), [Show a document with tracked changes beside the chat, for the person to accept or reject one by one](../../answers/chat-turn-show-tracked-changes-on-a-document.md), [Switch on the agent's deck tool, and tell it how a job's deck is laid out](../../answers/chat-turn-switch-on-the-deck-tool.md), [Switch on the agent's email tool, and tell it what each job's email says](../../answers/chat-turn-switch-on-the-email-tool.md), [Switch on the agent's table tool, and tell it never to make up a row](../../answers/chat-turn-switch-on-the-table-tool.md), [Upload the firm's PowerPoint template that every deck is built on](../../answers/chat-turn-upload-the-deck-template.md), [Write the memo or document a chat job asks for, as the platform's own document beside the chat](../../answers/chat-turn-write-a-document.md), [Write the findings of an analysis as JSON, for a system rather than a person](../../answers/chat-turn-write-findings-as-json.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| chat-thread.remove (Delete a conversation) | chat-turn.l.artifact-thread | cascade | Every turn goes with it, including one still running | chat-thread.remove.r.takes-its-turns | [open](../../answers/chat-thread-remove.md) |
| chat-thread.remove (Delete a conversation) | chat-turn.l.artifact-thread | cascade | a turn whose card points back at this conversation is inside this conversation, so it goes with it: the card and the turn are deleted together and no card is left pointing at a conversation that has gone. The only card of this shape is the one the intake flow puts on its own replies, whose address is its own conversation | chat-thread.remove.r.takes-its-turns | [open](../../answers/chat-thread-remove.md) |
| chat-thread.ask (Send a message in a conversation, and get the turn it runs) | chat-turn.s.running | block | in a template's chat, somebody who types while the reply is still running keeps their words in the box, with send off until the reply ends. In a chat of the store a typed message is refused and they are told to wait (chat-thread.ask.r.one-typed-message-at-a-time), and only the newest reply shows follow-ups, so no press under an older reply starts a second run (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs) | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box | [open](../../answers/chat-thread-ask.md) |
| chat-thread.attach-context (Attach files and sources to an ask from the Add menu) | chat-turn.s.running | keep | a reply still running is untouched. Attaching a chip happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person brings the next ask's papers in | n/a: nothing this action does reaches a turn | [open](../../answers/chat-thread-attach-context.md) |
| chat-thread.build-a-deal-review-pack (Build a deal review pack from a redline: issues table, deck, memo and email) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-build-a-deal-review-pack.md) |
| chat-thread.build-a-renewal-calendar (Build a renewal calendar from the term, renewal, notice and option clauses) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-build-a-renewal-calendar.md) |
| chat-thread.compare-two-versions (Compare two versions, and show their edits as tracked changes on ours) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-compare-two-versions.md) |
| chat-thread.dictate-an-ask (Dictate an ask into the box with the mic before Send) | chat-turn.s.running | keep | a reply still running is untouched. Dictation writes into the box below it and reaches no turn, so the reply goes on drawing while the person dictates the next ask | n/a: nothing this action does reaches a turn | [open](../../answers/chat-thread-dictate-an-ask.md) |
| chat-thread.draft-from-a-file-of-values (Draft from a file of values, an email attachment or a sentence, with the pairing agreed first) | chat-turn.s.running | block | a person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-draft-from-a-file-of-values.md) |
| chat-thread.draft-from-a-template (Draft a document from a template, asking only the fields about this deal) | chat-turn.s.running | block | a person whose reply is still running cannot start a drafting turn in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-draft-from-a-template.md) |
| chat-thread.edit-a-document (Edit a document: open it as uploaded, and turn an instruction into proposals) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-edit-a-document.md) |
| chat-thread.gather-my-actionables (Gather the asks that mention me, wherever they came from) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-gather-my-actionables.md) |
| chat-thread.help-me-negotiate (Help negotiate, with what each point rests on and what it will not say) | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-help-me-negotiate.md) |
| chat-thread.improve-an-ask (Improve a half-written ask into the five-part shape) | chat-turn.s.running | keep | a reply still running is untouched. Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches, so the reply goes on drawing into its own position | n/a: nothing this action does reaches a turn | [open](../../answers/chat-thread-improve-an-ask.md) |
| chat-thread.make-a-template (Make a template in a chat, agreeing what becomes a field, and leave it a draft) | chat-turn.s.running | block | a person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-make-a-template.md) |
| chat-thread.make-something-else-from-this (Make something else from this: the eleven outputs behind the pill, each one a button) | chat-turn.s.running | block | while a reply in this conversation is still running, the person cannot start one of the eleven in it: the press is refused and the words are kept. A reply running in another conversation is untouched. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| chat-thread.pick-a-model (Pick the model a message goes with, from the model button under the box) | chat-turn.s.running | keep | a reply still running keeps the model its message went with. A pick made while it runs applies from the next message on | chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message | [open](../../answers/chat-thread-pick-a-model.md) |
| chat-thread.plan-my-day (Lay out the day by what goes wrong if nobody touches it) | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-plan-my-day.md) |
| chat-thread.playbook-thread (Open the conversation a playbook is changed in) | chat-turn.s.running | keep | nothing is stopped: a reply still running in the playbook's chat goes on, and opening the chat again shows it as it stands | n/a: opening the chat writes nothing to it, and the agent's chat draws its own turns | [open](../../answers/chat-thread-playbook-thread.md) |
| chat-thread.pull-an-issues-list (Pull the issues out of a document into a table) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-pull-an-issues-list.md) |
| chat-thread.read-how-they-negotiate (Read how the other firm negotiates, and shape the letter with it) | chat-turn.s.running | block | a person whose reply is still running cannot start this read in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-read-how-they-negotiate.md) |
| chat-thread.read-my-habits (Read the person's own habits out of the notes they have sent) | chat-turn.s.running | block | a person whose reply is still running cannot start this read in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-read-my-habits.md) |
| chat-thread.redline-a-batch (Redline several documents at once, each against the playbook on its row) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-redline-a-batch.md) |
| chat-thread.redline-against-a-playbook (Redline a contract against a playbook, and flag what is off-position) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| chat-thread.redline-against-a-signed-agreement (Redline a draft against an agreement we have signed, which has one rung) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-redline-against-a-signed-agreement.md) |
| chat-thread.redline-against-several-playbooks (Redline one document against several playbooks at once, one redline each) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-redline-against-several-playbooks.md) |
| chat-thread.remove (Delete a conversation) | chat-turn.s.running | cascade | somebody waiting for a reply loses it with the conversation, and is given no sign that an answer was on its way: the timers fire into nothing and the message only says the conversation was deleted | chat-thread.remove.r.takes-its-turns | [open](../../answers/chat-thread-remove.md) |
| chat-thread.rename (Rename a conversation) | chat-turn.s.running | keep | a reply still running is untouched: it goes on drawing into its own position while the name changes above it, and nothing about the rename reaches a turn. Renaming a conversation in the middle of a reply is safe, and the only oddity is that the intake flow may write its own title over the new name a moment later | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list | [open](../../answers/chat-thread-rename.md) |
| chat-thread.request-thread (Start Submit with AI) | chat-turn.s.running | keep | a reply running in any other conversation goes on as it was, and the new conversation has nothing running in it: its one reply arrives finished and no timer is set | n/a: this action puts a finished reply in a new conversation and reads no turn of any other | [open](../../answers/chat-thread-request-thread.md) |
| chat-thread.run-another-playbook-pass (Run another playbook over a document already redlined, building on the redline as it stands) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-run-another-playbook-pass.md) |
| chat-thread.say-where-a-request-stands (Say where a request stands, and what it did not read) | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-say-where-a-request-stands.md) |
| chat-thread.seed (Take in a conversation another screen wrote) | chat-turn.s.running | keep | a reply running in any other conversation is untouched, and the conversation taken in has no reply running in it: every turn it arrives with is already finished, and this action starts none | n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn | [open](../../answers/chat-thread-seed.md) |
| chat-thread.settle-a-clause-reading (Settle which clause answers which playbook position, before anything is drafted) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-settle-a-clause-reading.md) |
| chat-thread.settle-a-ripple (Settle what a change moves, and the doubts a clause raises, before drafting) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-settle-a-ripple.md) |
| chat-thread.start (Start a conversation from a message) | chat-turn.s.running | keep | a reply still running in some other conversation is left exactly as it was: its timers go on firing against their own conversation and their own position in it, and the new conversation starts a reply of its own beside them | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other | [open](../../answers/chat-thread-start.md) |
| chat-thread.summarise-a-contract (Summarise a contract in a Word document) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-summarise-a-contract.md) |
| chat-thread.summarise-every-open-request (Summarise every open request, grouped by what somebody senior would act on) | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-summarise-every-open-request.md) |
| chat-thread.tag-in-an-ask (Tag a person or a resource at the cursor in an ask) | chat-turn.s.running | keep | a reply still running is untouched. Tagging at the cursor happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person tags in the next ask | n/a: nothing this action does reaches a turn | [open](../../answers/chat-thread-tag-in-an-ask.md) |
| chat-thread.take-a-correction (Take a correction the person made in passing, say it back, and keep it) | chat-turn.s.running | block | a person whose reply is still running cannot send a correction in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled, so a correction is never taken half way through a draft. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-take-a-correction.md) |
| chat-thread.template-thread (Open the conversation a template is changed in) | chat-turn.s.running | keep | nothing is stopped: a reply still running in the template's conversation goes on, and opening the chat again shows it as it stands, with send off until it ends (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box) | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | [open](../../answers/chat-thread-template-thread.md) |
| chat-thread.translate-a-template (Translate a template, for reading and not for signing) | chat-turn.s.running | block | a person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-translate-a-template.md) |
| chat-thread.unlock-a-locked-file (Unlock a locked file, by asking for its password on a card of its own) | chat-turn.s.running | block | while a reply is still running in this conversation nothing new can be sent into it, so a second run cannot put a second unlock card over the one that is waiting; the card already up keeps the field as the person left it. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-unlock-a-locked-file.md) |
| chat-thread.update-a-request-from-chat (Change a request from the chat, shown before it is written) | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-update-a-request-from-chat.md) |
| chat-thread.use-the-prompt-library (Use, keep, share or delete a prompt in the prompt library) | chat-turn.s.running | keep | a reply still running is untouched. Everything this action does happens in the box below it — attaching a chip, tagging at the cursor, a rewrite, opening the library, keeping a prompt — and none of it reaches a turn, so the reply goes on drawing into its own position while the person writes the next ask over it. Two things follow and are deliberate: Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches; and the save-prompt offer under the message that started that reply is drawn as soon as the message is sent, not when the reply ends | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | [open](../../answers/chat-thread-use-the-prompt-library.md) |
| chat-thread.write-a-memo-on-a-document (Write a memo on a document, in the house format) | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-write-a-memo-on-a-document.md) |
| chat-thread.write-a-note (Draft a note to the counterparty in the person's own tone) | chat-turn.s.running | block | a person whose reply is still running cannot start this note in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-write-a-note.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the all at once, as a list on the mapping card, used where the answer is a set of pairings that only makes sense read as a whole kind on The six modes a chat flow asks in, and the surface each one uses (`kind.asking-mode.all-at-once-as-a-list`) | chat-turn.ask-a-list | [open](../../answers/chat-turn-ask-a-list.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.ask-a-list | [open](../../answers/chat-turn-ask-a-list.md) |
| the once for the whole batch, on the question card, used where the question is about the negotiation rather than about one document, and applied to every document in it kind on The six modes a chat flow asks in, and the surface each one uses (`kind.asking-mode.once-for-the-batch`) | chat-turn.ask-one-question | [open](../../answers/chat-turn-ask-one-question.md) |
| the once for each collision or ripple, on the question card, used where two playbooks want the same clause or one change moves another, asked before anything is drafted kind on The six modes a chat flow asks in, and the surface each one uses (`kind.asking-mode.once-per-collision-or-ripple`) | chat-turn.ask-one-question | [open](../../answers/chat-turn-ask-one-question.md) |
| the once for each document, on the question card, used where the question is about that document's own reading, and never skipped because it is a batch kind on The six modes a chat flow asks in, and the surface each one uses (`kind.asking-mode.once-per-document`) | chat-turn.ask-one-question | [open](../../answers/chat-turn-ask-one-question.md) |
| the one at a time, on the question card docked above the composer, used wherever the answer changes what happens next — all but ten of her flows kind on The six modes a chat flow asks in, and the surface each one uses (`kind.asking-mode.one-at-a-time`) | chat-turn.ask-one-question | [open](../../answers/chat-turn-ask-one-question.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.ask-one-question | [open](../../answers/chat-turn-ask-one-question.md) |
| the renewal dates read out of contracts kind on What the panel beside the chat can be (`kind.panel-surface.calendar`) | chat-turn.build-a-calendar | [open](../../answers/chat-turn-build-a-calendar.md) |
| the action Build a renewal calendar from the term, renewal, notice and option clauses (`chat-thread.build-a-renewal-calendar`) | chat-turn.build-a-calendar | [open](../../answers/chat-turn-build-a-calendar.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.build-a-calendar | [open](../../answers/chat-turn-build-a-calendar.md) |
| the A deck from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-50-a-deck-from-the-analysis`) | chat-turn.build-a-deck | [open](../../answers/chat-turn-build-a-deck.md) |
| the slides, with a thumbnail rail kind on What the panel beside the chat can be (`kind.panel-surface.deck`) | chat-turn.build-a-deck | [open](../../answers/chat-turn-build-a-deck.md) |
| the action Build a deal review pack from a redline: issues table, deck, memo and email (`chat-thread.build-a-deal-review-pack`) | chat-turn.build-a-deck | [open](../../answers/chat-turn-build-a-deck.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.build-a-deck | [open](../../answers/chat-turn-build-a-deck.md) |
| the A negotiation map from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-52-a-negotiation-map-from-the-analysis`) | chat-turn.build-a-negotiation-map | [open](../../answers/chat-turn-build-a-negotiation-map.md) |
| the The map as an email to the deal team kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-54-the-map-as-an-email-to-the-deal-team`) | chat-turn.build-a-negotiation-map | [open](../../answers/chat-turn-build-a-negotiation-map.md) |
| the action Make something else from this: the eleven outputs behind the pill, each one a button (`chat-thread.make-something-else-from-this`) | chat-turn.build-a-negotiation-map | [open](../../answers/chat-turn-build-a-negotiation-map.md) |
| the An issues list from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-48-an-issues-list-from-the-analysis`) | chat-turn.build-a-table | [open](../../answers/chat-turn-build-a-table.md) |
| the an issues table, one row per issue kind on What the panel beside the chat can be (`kind.panel-surface.table`) | chat-turn.build-a-table | [open](../../answers/chat-turn-build-a-table.md) |
| the action Build a deal review pack from a redline: issues table, deck, memo and email (`chat-thread.build-a-deal-review-pack`) | chat-turn.build-a-table | [open](../../answers/chat-turn-build-a-table.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.build-a-table | [open](../../answers/chat-turn-build-a-table.md) |
| the action Pull the issues out of a document into a table (`chat-thread.pull-an-issues-list`) | chat-turn.build-a-table | [open](../../answers/chat-turn-build-a-table.md) |
| the asks that mention the person, from every place they come from kind on What the panel beside the chat can be (`kind.panel-surface.actionables-inbox`) | chat-turn.build-an-actionables-inbox | [open](../../answers/chat-turn-build-an-actionables-inbox.md) |
| the action Gather the asks that mention me, wherever they came from (`chat-thread.gather-my-actionables`) | chat-turn.build-an-actionables-inbox | [open](../../answers/chat-turn-build-an-actionables-inbox.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.build-an-actionables-inbox | [open](../../answers/chat-turn-build-an-actionables-inbox.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.cite-a-source | [open](../../answers/chat-turn-cite-a-source.md) |
| the An email to send the drafted document with kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-31-an-email-to-send-the-drafted-document-with`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the An email to send the redline with kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-51-an-email-to-send-the-redline-with`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the An email written from the last three rounds kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-53-an-email-written-from-the-last-three-rounds`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the The map as an email to the deal team kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-54-the-map-as-an-email-to-the-deal-team`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the an email to the other side, ready to edit kind on What the panel beside the chat can be (`kind.panel-surface.email`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the action Build a deal review pack from a redline: issues table, deck, memo and email (`chat-thread.build-a-deal-review-pack`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the action Summarise a contract in a Word document (`chat-thread.summarise-a-contract`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the action Build the renewal calendar a chat job asks for, beside the chat (`chat-turn.build-a-calendar`) | chat-turn.draft-an-email | [open](../../answers/chat-turn-draft-an-email.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.draw-a-reply | [open](../../answers/chat-turn-draw-a-reply.md) |
| the The memo as a PDF kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-57-the-memo-as-a-pdf`) | chat-turn.export-the-memo | [open](../../answers/chat-turn-export-the-memo.md) |
| the The memo as Markdown kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-58-the-memo-as-markdown`) | chat-turn.export-the-memo | [open](../../answers/chat-turn-export-the-memo.md) |
| the action Make something else from this: the eleven outputs behind the pill, each one a button (`chat-thread.make-something-else-from-this`) | chat-turn.export-the-memo | [open](../../answers/chat-turn-export-the-memo.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.gate-a-source | [open](../../answers/chat-turn-gate-a-source.md) |
| the action Show a document with tracked changes beside the chat, for the person to accept or reject one by one (`chat-turn.show-tracked-changes-on-a-document`) | chat-turn.hand-the-playbook-to-the-agent | [open](../../answers/chat-turn-hand-the-playbook-to-the-agent.md) |
| the action Summarise a contract in a Word document (`chat-thread.summarise-a-contract`) | chat-turn.hand-the-playbook-to-the-agent | [open](../../answers/chat-turn-hand-the-playbook-to-the-agent.md) |
| the action Pull the issues out of a document into a table (`chat-thread.pull-an-issues-list`) | chat-turn.hand-the-playbook-to-the-agent | [open](../../answers/chat-turn-hand-the-playbook-to-the-agent.md) |
| the action Write a memo on a document, in the house format (`chat-thread.write-a-memo-on-a-document`) | chat-turn.hand-the-playbook-to-the-agent | [open](../../answers/chat-turn-hand-the-playbook-to-the-agent.md) |
| the action Build a deal review pack from a redline: issues table, deck, memo and email (`chat-thread.build-a-deal-review-pack`) | chat-turn.hand-the-review-state-to-the-agent | [open](../../answers/chat-turn-hand-the-review-state-to-the-agent.md) |
| the action Pull the issues out of a document into a table (`chat-thread.pull-an-issues-list`) | chat-turn.hand-the-review-state-to-the-agent | [open](../../answers/chat-turn-hand-the-review-state-to-the-agent.md) |
| the action Write a memo on a document, in the house format (`chat-thread.write-a-memo-on-a-document`) | chat-turn.hand-the-review-state-to-the-agent | [open](../../answers/chat-turn-hand-the-review-state-to-the-agent.md) |
| the action Write the memo or document a chat job asks for, as the platform's own document beside the chat (`chat-turn.write-a-document`) | chat-turn.instruct-the-document-tool | [open](../../answers/chat-turn-instruct-the-document-tool.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.leave-a-receipt | [open](../../answers/chat-turn-leave-a-receipt.md) |
| the action Redline a contract against a playbook, and flag what is off-position (`chat-thread.redline-against-a-playbook`) | chat-turn.mark-up-a-document | [open](../../answers/chat-turn-mark-up-a-document.md) |
| the action Edit a document: open it as uploaded, and turn an instruction into proposals (`chat-thread.edit-a-document`) | chat-turn.mark-up-a-document | [open](../../answers/chat-turn-mark-up-a-document.md) |
| the action Compare two versions, and show their edits as tracked changes on ours (`chat-thread.compare-two-versions`) | chat-turn.mark-up-a-document | [open](../../answers/chat-turn-mark-up-a-document.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.mark-up-a-document | [open](../../answers/chat-turn-mark-up-a-document.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.offer-follow-on-actions | [open](../../answers/chat-turn-offer-follow-on-actions.md) |
| the 2. Add a missing clause kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.add-a-missing-clause`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the 5. Add a missing field kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.add-a-missing-field`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the 1. Fix a drafting mistake kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.fix-a-drafting-mistake`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the 4. Improve a weak clause kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.improve-a-weak-clause`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the 8. Simplify wording kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.simplify-wording`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the 7. Tidy fields kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.tidy-fields`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the 6. Turn written text into a field kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.turn-text-into-a-field`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the 3. Update for a change in the law kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.update-for-the-law`) | chat-turn.press-a-suggestion | [open](../../answers/chat-turn-press-a-suggestion.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.say-what-it-cannot-do | [open](../../answers/chat-turn-say-what-it-cannot-do.md) |
| the said and not asked, in the thread with where it came from, used where the record or the sentence already answers it, and never asked again kind on The six modes a chat flow asks in, and the surface each one uses (`kind.asking-mode.said-not-asked`) | chat-turn.say-what-it-read-and-assumed | [open](../../answers/chat-turn-say-what-it-read-and-assumed.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.say-what-it-read-and-assumed | [open](../../answers/chat-turn-say-what-it-read-and-assumed.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.show-a-draft-and-its-fields | [open](../../answers/chat-turn-show-a-draft-and-its-fields.md) |
| the action Build the issues table a chat job asks for, as the platform's own table beside the chat (`chat-turn.build-a-table`) | chat-turn.show-an-output-beside-the-chat | [open](../../answers/chat-turn-show-an-output-beside-the-chat.md) |
| the action Build the deck a chat job asks for, as the platform's own deck beside the chat (`chat-turn.build-a-deck`) | chat-turn.show-an-output-beside-the-chat | [open](../../answers/chat-turn-show-an-output-beside-the-chat.md) |
| the action Write the memo or document a chat job asks for, as the platform's own document beside the chat (`chat-turn.write-a-document`) | chat-turn.show-an-output-beside-the-chat | [open](../../answers/chat-turn-show-an-output-beside-the-chat.md) |
| the action Draft the email a chat job asks for, as the platform's own email draft beside the chat (`chat-turn.draft-an-email`) | chat-turn.show-an-output-beside-the-chat | [open](../../answers/chat-turn-show-an-output-beside-the-chat.md) |
| the a Word-like page the person reads and edits kind on What the panel beside the chat can be (`kind.panel-surface.document-editor`) | chat-turn.show-proposals-on-a-document | [open](../../answers/chat-turn-show-proposals-on-a-document.md) |
| the action Edit a document: open it as uploaded, and turn an instruction into proposals (`chat-thread.edit-a-document`) | chat-turn.show-proposals-on-a-document | [open](../../answers/chat-turn-show-proposals-on-a-document.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.show-the-work-log | [open](../../answers/chat-turn-show-the-work-log.md) |
| the a Word-like page the person reads and edits kind on What the panel beside the chat can be (`kind.panel-surface.document-editor`) | chat-turn.show-tracked-changes-on-a-document | [open](../../answers/chat-turn-show-tracked-changes-on-a-document.md) |
| the action Redline a contract against a playbook, and flag what is off-position (`chat-thread.redline-against-a-playbook`) | chat-turn.show-tracked-changes-on-a-document | [open](../../answers/chat-turn-show-tracked-changes-on-a-document.md) |
| the action Edit a document: open it as uploaded, and turn an instruction into proposals (`chat-thread.edit-a-document`) | chat-turn.show-tracked-changes-on-a-document | [open](../../answers/chat-turn-show-tracked-changes-on-a-document.md) |
| the action Compare two versions, and show their edits as tracked changes on ours (`chat-thread.compare-two-versions`) | chat-turn.show-tracked-changes-on-a-document | [open](../../answers/chat-turn-show-tracked-changes-on-a-document.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.show-tracked-changes-on-a-document | [open](../../answers/chat-turn-show-tracked-changes-on-a-document.md) |
| the action Build the deck a chat job asks for, as the platform's own deck beside the chat (`chat-turn.build-a-deck`) | chat-turn.switch-on-the-deck-tool | [open](../../answers/chat-turn-switch-on-the-deck-tool.md) |
| the action Draft the email a chat job asks for, as the platform's own email draft beside the chat (`chat-turn.draft-an-email`) | chat-turn.switch-on-the-email-tool | [open](../../answers/chat-turn-switch-on-the-email-tool.md) |
| the action Build the issues table a chat job asks for, as the platform's own table beside the chat (`chat-turn.build-a-table`) | chat-turn.switch-on-the-table-tool | [open](../../answers/chat-turn-switch-on-the-table-tool.md) |
| the A memo from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-49-a-memo-from-the-analysis`) | chat-turn.write-a-document | [open](../../answers/chat-turn-write-a-document.md) |
| the What has to happen next kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-55-what-has-to-happen-next`) | chat-turn.write-a-document | [open](../../answers/chat-turn-write-a-document.md) |
| the a Word-like page the person reads and edits kind on What the panel beside the chat can be (`kind.panel-surface.document-editor`) | chat-turn.write-a-document | [open](../../answers/chat-turn-write-a-document.md) |
| the action Build a deal review pack from a redline: issues table, deck, memo and email (`chat-thread.build-a-deal-review-pack`) | chat-turn.write-a-document | [open](../../answers/chat-turn-write-a-document.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-turn.write-a-document | [open](../../answers/chat-turn-write-a-document.md) |
| the action Summarise a contract in a Word document (`chat-thread.summarise-a-contract`) | chat-turn.write-a-document | [open](../../answers/chat-turn-write-a-document.md) |
| the action Write a memo on a document, in the house format (`chat-thread.write-a-memo-on-a-document`) | chat-turn.write-a-document | [open](../../answers/chat-turn-write-a-document.md) |
| the The findings as JSON kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-56-the-findings-as-json`) | chat-turn.write-findings-as-json | [open](../../answers/chat-turn-write-findings-as-json.md) |
| the action Make something else from this: the eleven outputs behind the pill, each one a button (`chat-thread.make-something-else-from-this`) | chat-turn.write-findings-as-json | [open](../../answers/chat-turn-write-findings-as-json.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| chat-turn.c.card-opens-beside-the-chat | the card opens in the canvas instead of leaving | the card's kind is playbook and its address is a playbook page, or its kind is request and its address is an `rq-ses-` conversation in this app, or its kind is template and its address is a template page, or its kind is review-table and it names a table of this chat, the table card (canvas.c.kind-opens-beside, kind.chat-artifact.review-table; ours: the template and review-table halves are not built, and today such a card navigates away). Both the kind and the shape of the address have to agree; a card of either kind with any other address navigates away like the rest | fe:clavia/artifact/getArtifactState.ts "const key = /^\/playbooks\/(.+)$/.exec(artifact.href)?.[1]" · fe:clavia/artifact/getArtifactState.ts "const draftId = /^\/chat\/rq-ses-(.+)$/.exec(artifact.href)?.[1]" · fe:clavia/chat/ThreadScreen.tsx "if (state) openArtifact(state, { route: pathname })" · pm:request-2026-11-26-templates.md "and its card in a chat reply opens it beside that chat." · pm:request-2026-11-30-review-tables.md "clicking it opens the table beside the chat." |

This condition is today's code, with the template half added as the target. The four outputs of this page's actions are a target, with no code
yet: how their cards open beside the chat is each one's "opens beside the chat" rule, and
q.chat-turn-which-chat-shows-the-outputs.

## 9. Always-true rules






#### chat-turn.r.a-turn-has-no-id · A turn is found by counting, not by name
**The system shall** reach a turn only by where it sits in its conversation's list, and **shall** give it no id of any kind — so no turn can be named, pointed at, asked for again or changed, and the two controls that offer to do so can do nothing but show a message.

```rule
id: chat-turn.r.a-turn-has-no-id
ears: ubiquitous
uses: [chat-turn.f.role, chat-turn.f.text]
cases: []
states: []
status: today
decision: none
questions: [q.chat-move-to-project-says-two-things]
examples: [chat-turn.x.a-turn-has-no-id]
proofs: []
sources:
  - fe:clavia/chat/types.ts "export type Message = UserMessage"
  - fe:clavia/chat/chatStore.ts "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>"
  - fe:clavia/chat/chatStore.ts "const index = t.messages.length"
  - fe:clavia/chat/ThreadScreen.tsx "{thread.messages.map((m, i) => ("
```

**Three dead controls follow from this one absence, and they are not three separate gaps.** Retry on
a reply offers to run that turn again; Edit on a bubble offers to change a sent message; Move to
project on a reply offers to put that one turn somewhere. All three show a message and change
nothing today (`fe:clavia/chat/ThreadScreen.tsx "onClick={() => toast('Retry comes with a live model.')}"`,
`fe:clavia/chat/ThreadScreen.tsx "onClick={() => toast('Editing a sent message comes with a live model.')}"`,
`fe:clavia/chat/ThreadScreen.tsx "{ label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') },"`).
Two of them are explained on screen by the absence of a model, and that explanation is only half
true: a model would give the first two something to send, but there would still be nothing to send
it about, because the turn being retried or edited cannot be named. The third has no model in it at
all and was simply impossible as written — and it is now gone rather than waiting, because the PM
dropped putting a chat or a reply into a project everywhere until the Projects part is written
(q.chat-move-to-project-says-two-things).

This is also why the figure on the price chip cannot be checked. It is worked out from the turn in
front of the reader (chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer), and there is
no handle by which a later reader could ask what any particular turn was charged.

#### chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer · The price on a turn is arithmetic over the turn, not a bill
**The system shall** show a figure in dollars under every finished reply, worked out from how many result rows the trace claims, how many of its steps were not reasoning, how many words the answer runs to and whether it produced a card, priced against a table of two tiers written into the code and picked by the shape of that reply rather than by anything a person chose, and **shall** work it out once and keep it against that reply — recomputing it only while the reply is still running.

```rule
id: chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer
ears: ubiquitous
uses: [chat-turn.f.cost, chat-turn.f.steps, chat-turn.f.text, chat-turn.f.artifact]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-turn-no-ask-makes-these-replies, q.chat-cost-is-invented]
examples: [chat-turn.x.the-cost-is-worked-out-from-the-length-of-the-answer]
proofs: []
sources:
  - fe:clavia/chat/cost.ts "const TIER = {"
  - fe:clavia/chat/cost.ts "const R = art || rows > 4 ? TIER.opus : TIER.sonnet"
  - fe:clavia/chat/cost.ts "const tin = 8000 + rows * 4200 + searches.length * 1500"
  - fe:clavia/chat/cost.ts "const tout = Math.round(words * 1.35) + art * 900"
  - fe:clavia/chat/cost.ts "usd += searches.length * 0.018 + rows * 0.011"
  - fe:clavia/chat/cost.ts "if (art) usd += 0.09"
  - fe:clavia/chat/cost.ts "if (!m.thinking) cache.set(m, usd)"
```

The arithmetic is worth setting out, because it is what makes the figure hard to defend. Tokens in
are a flat eight thousand plus four thousand two hundred per claimed result row plus fifteen hundred
per step; tokens out are the words of the answer multiplied by one and thirty-five hundredths, plus
nine hundred if a card came with it. Both are priced at one of two tiers, chosen by whether there
was a card or more than four rows. Then a surcharge of 0.018 is added per step and 0.011 per claimed
row, and 0.09 more if there was a card. Every input to that is a property of a sentence that was
typed into the code by hand, so a longer written answer costs more than a shorter one and nothing
was ever bought. Once the reply has finished the figure is kept against it and is not worked out
again, so it does not drift between one reading and the next — while the reply is still running there
is nothing to keep, and it is recomputed on each draw.

What the two tiers are called, which of those two names a person also meets in the model picker, and
what that leads a reader to believe, is conv.money.r.nothing-meters-a-money-figure-in-the-chat. It is
written there rather than here because both of the screens that show money rest on it, and this page
holds only how the figure for one turn is arrived at.

#### chat-turn.r.two-card-kinds-leave-the-chat · A contract or a document card takes the reader out of the conversation
**When** a card whose kind is contract or doc is opened, **the system shall** navigate to the address written on it, which leaves the conversation and closes whatever the canvas was showing beside it. A template card no longer does: it opens beside the conversation (canvas.open-template).

```rule
id: chat-turn.r.two-card-kinds-leave-the-chat
ears: event
uses: [chat-turn.f.artifact]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-turn-no-ask-makes-these-replies, q.canvas-which-card-kinds-open-beside-the-conversation, q.canvas-a-chat-store-card-leaves-the-chat]
examples: [chat-turn.x.two-card-kinds-leave-the-chat]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)"
  - fe:clavia/artifact/ArtifactPanel.tsx "if (o && pathname !== o.route) close()"
  - fe:clavia/chat/types.ts "kind: 'playbook'"
```

The PM's sentence for this part is that the canvas follows whichever flow is running
(`pm:request-2026-10-29-chat.md "rest tthe flows the canvas evrything remains according to the flow"`),
and leaving the conversation to read what the chat pointed at is the one thing that rules out.
**The template card left this rule on 2026-11-26**, when the Templates request made a template an
artifact handled as a playbook is (pm:request-2026-11-26-templates.md "the rule that a template card leaves the chat"),
so the rule's old id, which named three kinds, became this one. Today's code still sends a template
card away (`fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)"`); that gap is
canvas.conflict.five-card-kinds-two-canvas-kinds. Two of the two
contract cards the planner can produce make it worse: both carry an address that does not exist, so
the reader is taken out of the conversation and landed on nothing — see
chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers.

#### chat-turn.r.a-citation-is-counted-off-the-list · A bracketed number is counted off the turn's own citations
**When** an answer holds a bracketed number, **the system shall** take that many places along the same turn's list of citations and draw a chip for what it finds, and **shall** draw nothing at all — not the brackets, not a gap, not a warning — when the list is shorter than the number.

```rule
id: chat-turn.r.a-citation-is-counted-off-the-list
ears: event
uses: [chat-turn.f.cites, chat-turn.f.text]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-turn-no-ask-makes-these-replies]
examples: [chat-turn.x.a-citation-is-counted-off-the-list]
proofs: []
sources:
  - fe:clavia/chat/Markdown.tsx "const c = cites?.[Number(m[7]) - 1]"
  - fe:clavia/chat/Markdown.tsx "if (c)"
  - fe:clavia/chat/Markdown.tsx "while ((m = re.exec(text)))"
```

#### chat-turn.r.a-step-counts-its-own-results · A finished step shows its own count, or the number of rows when there is more than one
**When** a step has finished and carries no count written on it, **the system shall** show the number of rows it brought back if that number is above one, and **shall** show no count at all when it brought back one row or none.

```rule
id: chat-turn.r.a-step-counts-its-own-results
ears: event
uses: [chat-turn.f.steps]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-turn-no-ask-makes-these-replies]
examples: [chat-turn.x.a-step-counts-its-own-results]
proofs: []
sources:
  - fe:clavia/chat/Trace.tsx "const count = step.running ? null : step.count ?? (rows.length > 1 ? `${rows.length} results` : null)"
  - fe:clavia/chat/Trace.tsx "{rows.length === 1 ? ("
```

### The question card, which the template flows ask with

The card a template flow asks its questions on. It is part-1's because the card is drawn in the chat,
but only the template flows use it: on 2026-11-27 the PM team kept the Chat part to creating and
changing templates, and nothing else. The template flows take it as it stands (which of them ask is conv.template-drafting.r.questions-use-the-existing-card),
and it follows the Intake Submit with AI card (feat.intake-submit.scope.one-question). Which
flows ask, what they ask and the words around the card (how many questions, the flow's last button,
a skipped value left as a field) are the flows' own: for templates, conv.template-drafting. The card
is drawn on screen.question-card. None of it is built (`ours: no-code-yet`); every rule here is
decided from the Templates request of 2026-11-26, the part the person placed in part-1 when asked
where Part B goes (dec.2026-11-26.part-b-lives-in-two-parts).

#### chat-turn.r.question-card-one-question-at-a-time · The card rises above the chat box and shows one question at a time
**When** Clavia asks the person something in a template flow (conv.template-drafting.r.questions-use-the-existing-card), **the system shall** raise the question card above the chat box and show one question on it at a time, the next coming when the current one is answered or skipped, and not before.

```rule
id: chat-turn.r.question-card-one-question-at-a-time
ears: event
uses: [screen.question-card]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-question-card-after-a-reload]
examples: [chat-turn.x.question-card-three-questions-one-by-one]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "The card rises above the chat box. **One question at a time.**"
  - pm:request-2026-11-26-templates.md "Used by Describe, Upload and Extract (and by Edit with Chat when an ask is unclear). It follows the Intake Submit with AI card and the design."
  - pm:request-2026-11-26-templates.md "For the chat section as well, we should only stick to the ases around creating template,nothing else"
```

#### chat-turn.r.question-card-at-most-four-at-a-time · A card carries at most four questions; more come in another round
**When** Clavia needs more than four answers in a template flow, **the system shall** put no more than four questions on one card, ask the rest on a further card that rises after the first card's answers are posted, never before, and never show two cards on screen together.

```rule
id: chat-turn.r.question-card-at-most-four-at-a-time
ears: event
uses: [screen.question-card, chat-turn.r.question-card-answers-post-as-one-message]
cases: [numeric-range]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-six-questions-two-cards]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "**At most four questions at a time; if more are needed, another round follows."
  - pm:request-2026-11-26-templates.md "- At most **4 questions at a time**, one card on screen at a time. If more are needed, Clavia asks another round."
```

#### chat-turn.r.question-card-top-row · The top row: Back from the second question, the question in bold, a dot per question
**While** the card is up, **the system shall** show along its top a Back arrow from the second question on (none on the first), the question in bold, and one step dot for each question on the card, marking the one on show; a card of one question shows no dots.

```rule
id: chat-turn.r.question-card-top-row
ears: state
uses: [screen.question-card.back, screen.question-card.step-dot]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-three-questions-one-by-one, chat-turn.x.question-card-one-question-has-no-dots]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- Top: a **Back** arrow (from the second question), the question in bold, and one **step dot** per question when there is more than one."
```

#### chat-turn.r.question-card-option-rows · Each option is a numbered row, and the recommended one starts selected
**While** a question is on the card, **the system shall** show each of its options as a row holding the option's label, its number from 1 to 4, and a Recommended tag on the recommended option only, and **shall** have the recommended option already selected when the question appears; a question with no recommended option starts with none selected.

```rule
id: chat-turn.r.question-card-option-rows
ears: state
uses: [screen.question-card.option]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-three-questions-one-by-one, chat-turn.x.question-card-no-recommended-option]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- Each option is a row with its label, a **Recommended** tag on the recommended one, and its number (1–4). The recommended option is selected from the start."
  - pm:request-2026-11-26-templates.md "A Recommended option appears only when it has a basis."
```

A question with no basis for a recommendation has no Recommended tag
(conv.template-drafting.r.the-basis-is-written-above-the-card), so nothing is selected for the person;
Next then waits for a pick, a Something else or, where it may, Skip.

#### chat-turn.r.question-card-something-else · Something else is a free-text row on every question but a fixed choice
**While** a question is on the card and is not marked fixed choice, **the system shall** show a last row, Something else, that takes free text, and **shall** select that row as soon as the person types in it; a fixed-choice question has no Something else row.

```rule
id: chat-turn.r.question-card-something-else
ears: state
uses: [screen.question-card.something-else]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-something-else-is-kept, chat-turn.x.question-card-fixed-choice-takes-a-matching-word]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "a free-text row, on every question except those marked "
  - pm:request-2026-11-26-templates.md "below. Typing selects it."
```

#### chat-turn.r.question-card-footer · The footer: Skip where a question may be skipped, and the main button
**While** a question is on the card, **the system shall** show in the card's footer a Skip button only when that question can be skipped, and a main button that reads Next on every question but the last; on the last question the main button reads the flow's own word (for the template flows, conv.template-drafting.r.the-last-button-says-draft-it-or-next).

```rule
id: chat-turn.r.question-card-footer
ears: state
uses: [screen.question-card.skip, screen.question-card.next]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-three-questions-one-by-one]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- Footer: **Skip** (only on questions that can be skipped) and the main button: **Next**, or on the last question the flow's own word"
```

#### chat-turn.r.question-card-keys · Keys 1 to 4 pick, Enter moves on, while nobody is typing
**While** the card is up and the person is not typing in the chat box or in Something else, **the system shall** take the keys 1 to 4 as picking the option of that number and Enter as the main button; while the person is typing, those keys type as usual and Enter does not move the card on.

```rule
id: chat-turn.r.question-card-keys
ears: state
uses: [screen.question-card.key, chat-turn.r.question-card-footer]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-keys-while-not-typing]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- Keys: 1–4 pick an option, Enter moves on, while nobody is typing."
```

#### chat-turn.r.question-card-answers-post-as-one-message · On the last question the answers go as the person's own message
**When** the person moves on from the last question of a card, **the system shall** post every answer of the card as one message from the person, one line per question reading `<Short name>: <answer>`, or `<Short name>: Skipped` for a question skipped, send it as a message of the conversation (chat-thread.ask), and take the card down.

```rule
id: chat-turn.r.question-card-answers-post-as-one-message
ears: event
uses: [chat-turn.f.text, chat-thread.ask, screen.question-card.next, screen.question-card.skip]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-three-questions-one-by-one]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- On the last question, the answers are posted as **the person's message**, one line per question: `<Short name>: <answer>` or `<Short name>: Skipped`."
```

Nothing a card holds is sent before then: Back, a pick, Something else and Skip on any question
but the last change only the card on screen. So an answered card is in the conversation as plain
words a reader can scroll back to, and a card abandoned part way leaves nothing in it. Who may post
the answers is who may send in that conversation; in a template's conversation that is
legal-template.start-editing-with-chat.r.who-may-send.

#### chat-turn.r.question-card-typing-answers-the-current-question · Typing in the chat box while a card is up answers the question on show
**While** the card is up, **when** the person types in the chat box and sends, **the system shall** take the words as the Something else answer of the question on show and move on as the main button would, except for the skip words of chat-turn.r.question-card-typed-skip-skips-only-skippable and a fixed-choice question (chat-turn.r.question-card-fixed-choice-typed-words).

```rule
id: chat-turn.r.question-card-typing-answers-the-current-question
ears: complex
uses: [screen.composer.send, chat-turn.r.question-card-something-else]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-typed-in-the-box]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- **Typing in the chat box while a card is up** answers the current question as Something else, except:"
```

#### chat-turn.r.question-card-typed-skip-skips-only-skippable · Typed skip words skip only what may be skipped; a needed question stays
**While** the card is up in a template flow (conv.template-drafting.r.questions-use-the-existing-card), **when** the person types skip, draft it, just draft it, go ahead or build it, **the system shall** skip every remaining question on the card that can be skipped; **if** a question that must be answered is among them, **then the system shall** keep the card on that question and have Clavia say "I need this one before I can draft it.", and draft or build nothing. The words are the template flows': the Templates request gives them, while Intake's Submit with AI card makes every question skippable, with Clavia saying what it will then assume (feat.intake-submit.scope.one-question).

```rule
id: chat-turn.r.question-card-typed-skip-skips-only-skippable
ears: complex
uses: [chat-turn.r.question-card-footer, screen.composer.send]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-typed-skip-stops-at-a-needed-one, chat-turn.x.question-card-typed-skip-skips-the-rest]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "skip **only the questions that can be skipped**. A question that must be answered stays, and Clavia says: "
  - pm:request-2026-11-26-templates.md "I need this one before I can draft it."
  - pm:request-2026-11-26-templates.md "never skips a card that must be answered."
  - pm:request-2026-11-26-templates.md "(Fixes the design, which skipped needed questions too.)"
```

**This fixes the design**, which let a typed skip pass over a needed question too. The five words
are matched as the whole message, so "skip the confidentiality question" is an ordinary Something
else answer, not a skip.

#### chat-turn.r.question-card-fixed-choice-typed-words · On a fixed-choice question, typed words pick a matching option or are refused
**While** a fixed-choice question is on the card, **when** the person types in the chat box, **the system shall** pick the option whose label the words match; **if** they match no option, **then the system shall** pick nothing, keep the question on show, and have Clavia say "Pick one of the options above."

```rule
id: chat-turn.r.question-card-fixed-choice-typed-words
ears: complex
uses: [screen.question-card.option, screen.composer.send]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-fixed-choice-refuses-other-words, chat-turn.x.question-card-fixed-choice-takes-a-matching-word]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "On a fixed-choice question, typed words that match an option pick it; anything else gets "
  - pm:request-2026-11-26-templates.md "Pick one of the options above."
```

#### chat-turn.r.question-card-something-else-keeps-the-words · Something else keeps the person's words and uses them
**When** the person answers with Something else, in its row or by typing in the chat box, **the system shall** keep their words exactly as typed, post them as that question's answer, and have Clavia work from those words, never from the recommended option it replaced.

```rule
id: chat-turn.r.question-card-something-else-keeps-the-words
ears: event
uses: [chat-turn.r.question-card-something-else, chat-turn.r.question-card-answers-post-as-one-message]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.question-card-something-else-is-kept]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- **Something else** keeps the person's words and uses them. (Fixes the design, which lost them on the kind question.)"
```

#### chat-turn.r.question-card-back-keeps-the-answer · Back returns to the question before, with its answer kept
**When** the person presses Back, **the system shall** show the previous question with the answer the person gave it still selected or typed, and keep every later answer already given, so moving on again changes nothing the person did not change. After a reload, or when the person leaves the conversation and comes back, the card comes back on its first question with nothing kept, since its answers are sent only after its last question.

```rule
id: chat-turn.r.question-card-back-keeps-the-answer
ears: event
uses: [screen.question-card.back]
cases: []
states: []
remembers: the card on screen, until its answers are posted or the page is reloaded
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-question-card-after-a-reload]
examples: [chat-turn.x.question-card-back-keeps-the-answer]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- Back returns to the previous question with its answer kept."
  - pm:answers.md "the card comes back on its first question with nothing kept, since its answers are sent only after its last question"
```

### Working steps

#### chat-turn.r.a-failed-step-offers-try-again · A step that fails says why and offers Try again from that step
**If** a working step of a reply in a template flow (Describe, Upload, Extract, Edit with Chat or Rework with Chat) fails, **then the system shall** show on that step the reason it failed and a Try again button that runs the work again from that step, keeping the steps before it, and **shall** leave nothing half-made behind: no half-made record is added to the list where the flow's work appears (for a template flow, the Templates list).

```rule
id: chat-turn.r.a-failed-step-offers-try-again
ears: unwanted
uses: [chat-turn.f.steps, screen.trace.try-again]
cases: [call-fails, part-done]
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.x.a-failed-step-offers-try-again, chat-turn.x.try-again-runs-from-the-failed-step]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "If a step fails, it shows the reason and **Try again** (from that step); nothing half-made is left in the list."
  - pm:request-2026-11-26-templates.md "For the chat section as well, we should only stick to the ases around creating template,nothing else"
```

What each step says while it works is the flow's own: for templates, a step names what it did and,
after a middle dot, its result (conv.template-drafting.r.working-steps-name-what-and-the-result).
Today's trace has no failed step at all, because the written planner's steps cannot fail
(chat-turn.r.a-step-counts-its-own-results). Try again is the person's own press and starts the
flow's action again (screen.trace.try-again); it never runs by itself.

```example
id: chat-turn.x.a-turn-has-no-id
rules: [chat-turn.r.a-turn-has-no-id]
case: n/a: an always-true rule, not a case
states: []
given:
  - a conversation has six turns, the fourth of them a reply about Acme's liability cap
when: Ana presses Retry on that reply, then Edit on the bubble above it, then Move to project on its own menu
then:
  - each of the three shows a message and nothing in the conversation changes
  - nothing anywhere in the app names that reply, so Ana cannot refer to it except by scrolling to it
  - the only thing that identifies it is that it is the fourth item of the list
proof: none
```

```example
id: chat-turn.x.the-cost-is-worked-out-from-the-length-of-the-answer
rules: [chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana asks about Acme's redline and gets a reply with three claimed result rows, three steps and a contract card
  - Roger asks about signatures and gets a reply with one claimed result row, two steps and no card
when: both read the chip under their own reply
then:
  - Ana's chip shows the higher of the two tiers, because her reply came with a card
  - Roger's chip shows the lower tier and a smaller figure, because his answer is shorter and claimed less
  - neither figure was charged by anybody, and no call left the browser for either turn
  - rewriting Ana's answer in half as many words, with nothing else changed, would lower her figure
proof: none
```

```example
id: chat-turn.x.two-card-kinds-leave-the-chat
rules: [chat-turn.r.two-card-kinds-leave-the-chat]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana is in a conversation about renewals with a playbook open beside it
  - the latest reply carries a card of kind contract, for the Acme master agreement
when: Ana presses Open on that card
then:
  - the conversation is left for the address written on the card
  - the playbook that was open beside the conversation is closed
  - nothing told Ana before she pressed it that she was leaving
proof: none
```

```example
id: chat-turn.x.a-citation-is-counted-off-the-list
rules: [chat-turn.r.a-citation-is-counted-off-the-list]
case: n/a: an always-true rule, not a case
states: []
given:
  - a reply's answer carries a first and a second bracketed number
  - that reply's citation list holds one citation, the Acme counter email
when: Ana reads the answer
then:
  - the first number shows as a chip reading Acme counter
  - the second number shows as nothing, so the sentence it belonged to reads as if it cited nobody
  - no warning appears anywhere, and the trace above is unaffected
proof: none
```

```example
id: chat-turn.x.a-step-counts-its-own-results
rules: [chat-turn.r.a-step-counts-its-own-results]
case: n/a: an always-true rule, not a case
states: []
given:
  - a finished reply's trace has a step that brought back three rows and carries no count of its own
  - a second step brought back one row and carries no count of its own
  - a third step carries the count fallback and brought back nothing
when: Ana opens the trace
then:
  - the first step reads 3 results
  - the second step shows no count, and its one row is shown on its own line rather than as a list
  - the third step reads fallback
proof: none
```

```example
id: chat-turn.x.question-card-three-questions-one-by-one
rules: [chat-turn.r.question-card-one-question-at-a-time, chat-turn.r.question-card-top-row, chat-turn.r.question-card-option-rows, chat-turn.r.question-card-footer, chat-turn.r.question-card-answers-post-as-one-message]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Grace asks Clavia to describe a mutual NDA template, and Clavia has three questions: Kind (must be answered), Our side and Governing law (both may be skipped)
when: Grace keeps Kind's recommended option, picks option 2 for Our side, and presses Skip on Governing law, the last question
then:
  - the card rises above the chat box with Kind alone on it, no Back arrow, three step dots with the first marked, the recommended option already selected and tagged Recommended, and no Skip in the footer
  - after Next, Our side shows with a Back arrow and the second dot marked, and Skip in the footer
  - on Governing law the main button reads the flow's own word, Draft It
  - after Skip on the last question the card goes, and one message from Grace is posted with three lines, Kind, Our side and Governing law: Skipped
  - read back: scrolling the conversation up after Clavia's reply shows Grace's three-line message, and no card
proof: none
```

```example
id: chat-turn.x.question-card-one-question-has-no-dots
rules: [chat-turn.r.question-card-top-row]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Roger asks Clavia, in a template's conversation, to change the notice period, and the template has two notice clauses
when: Clavia asks one question, which clause
then:
  - the card shows that one question in bold, with no Back arrow and no step dots
proof: none
```

```example
id: chat-turn.x.question-card-no-recommended-option
rules: [chat-turn.r.question-card-option-rows]
case: empty-input
states: []
given:
  - Clavia asks Grace which of two counterparties' forms to start from, and it has no basis to recommend either
when: the question shows
then:
  - neither option carries a Recommended tag and neither is selected
  - Next does nothing until Grace picks one, writes Something else, or presses Skip where the question may be skipped
proof: none
```

```example
id: chat-turn.x.question-card-six-questions-two-cards
rules: [chat-turn.r.question-card-at-most-four-at-a-time]
case: numeric-range
states: []
given:
  - Clavia needs six answers from Grace before it can draft
when: Grace answers the first card
then:
  - the first card holds four questions, with four step dots
  - only after her four answers are posted as her message does a second card rise, with the other two questions and two step dots
  - no moment shows two cards at once
  - read back: the conversation holds two messages from Grace, one of four lines and one of two
proof: none
```

```example
id: chat-turn.x.question-card-keys-while-not-typing
rules: [chat-turn.r.question-card-keys]
case: n/a: a plain behaviour, not a case
states: []
given:
  - a card is up on a question with three options, and Grace's cursor is not in any box
when: Grace presses 3, then Enter; on the next question she clicks into Something else and types "2 years"
then:
  - the third option is selected, and Enter moves the card on as Next would
  - while she types "2 years", the 2 is typed into the row and selects no option, and Enter does not move the card on
proof: none
```

```example
id: chat-turn.x.question-card-typed-in-the-box
rules: [chat-turn.r.question-card-typing-answers-the-current-question]
case: n/a: a plain behaviour, not a case
states: []
given:
  - a card is up on Confidentiality period, which is not fixed choice, with 3 years recommended
when: Grace types "5 years for trade secrets, 3 for the rest" in the chat box and sends
then:
  - the words become the Something else answer of Confidentiality period, and the card moves on to the next question
  - nothing is sent to the conversation until the card's last question is passed
proof: none
```

```example
id: chat-turn.x.question-card-typed-skip-stops-at-a-needed-one
rules: [chat-turn.r.question-card-typed-skip-skips-only-skippable]
case: bad-input
states: []
given:
  - a card of three questions is on its first, Who shares confidential information?, which must be answered; the other two may be skipped
when: Grace types "go ahead" in the chat box and sends
then:
  - the two skippable questions are marked skipped, and the card stays on the first question
  - Clavia says I need this one before I can draft it.
  - nothing is drafted, and no template is added to the Templates list
proof: none
```

```example
id: chat-turn.x.question-card-typed-skip-skips-the-rest
rules: [chat-turn.r.question-card-typed-skip-skips-only-skippable]
case: n/a: just across the line, every question left may be skipped
states: []
given:
  - Grace has answered the one needed question of a card, and the two left may be skipped
when: Grace types "just draft it"
then:
  - both are skipped, and her answers are posted as one message with the last two lines reading Skipped
  - Clavia goes on to draft
  - read back: the Templates list shows the new draft once Clavia's reply lands
proof: none
```

```example
id: chat-turn.x.question-card-fixed-choice-refuses-other-words
rules: [chat-turn.r.question-card-fixed-choice-typed-words]
case: bad-input
states: []
given:
  - a fixed-choice card asks Roger whose words stay, with the options Their words and As it was before my change
when: Roger types "whatever is shorter"
then:
  - no option is picked and the question stays on show
  - Clavia says Pick one of the options above.
proof: none
```

```example
id: chat-turn.x.question-card-fixed-choice-takes-a-matching-word
rules: [chat-turn.r.question-card-fixed-choice-typed-words, chat-turn.r.question-card-something-else]
case: n/a: just across the line, the words match an option
states: []
given:
  - the same fixed-choice card, which has no Something else row
when: Roger types "their words"
then:
  - Their words is picked, as if he had pressed it, and the card moves on
proof: none
```

```example
id: chat-turn.x.question-card-something-else-is-kept
rules: [chat-turn.r.question-card-something-else, chat-turn.r.question-card-something-else-keeps-the-words]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the card's first question asks what kind of document Grace means, with Mutual NDA recommended
when: Grace types "a one-way NDA for a pilot with a hospital" in Something else and presses Next
then:
  - Something else is selected as soon as she types, and the recommended option is no longer selected
  - her message posts Kind: a one-way NDA for a pilot with a hospital, word for word
  - read back: Clavia's reply drafts a one-way NDA for a pilot, not the mutual NDA the card had recommended
proof: none
```

```example
id: chat-turn.x.question-card-back-keeps-the-answer
rules: [chat-turn.r.question-card-back-keeps-the-answer]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Grace typed "Northwind Ltd" for the first question and picked option 2 on the second, and is on the third
when: Grace presses Back twice, then Next twice
then:
  - the first question shows "Northwind Ltd" still in Something else, and the second shows option 2 still selected
  - the card is back on the third question with nothing she had chosen lost
  - read back: when she reloads the page with the card still up, the card comes back on its first question with nothing she chose kept
proof: none
```

```example
id: chat-turn.x.a-failed-step-offers-try-again
rules: [chat-turn.r.a-failed-step-offers-try-again]
case: call-fails
states: [chat-turn.s.running]
given:
  - Clavia is drafting a consulting agreement template for Grace, and its step Searched the web for consulting agreements fails because the search service does not answer
when: the step gives up
then:
  - the step shows the reason and a Try again button, and the steps before it keep their results
  - no template is added to the Templates list, and the reply carries no card
  - read back: the Templates list, opened after the failure, holds no consulting agreement
proof: none
```

```example
id: chat-turn.x.try-again-runs-from-the-failed-step
rules: [chat-turn.r.a-failed-step-offers-try-again]
case: n/a: just across the line, the step works on the second try
states: [chat-turn.s.running]
given:
  - the same failed web search step, with Looked through your templates already done before it
when: Grace presses Try again and the search answers this time
then:
  - the run starts again at the web search, and Looked through your templates is not run a second time
  - the flow goes on to draft, and the reply carries one card for the template made
  - read back: the Templates list shows one Consulting agreement, Draft v1, not two
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: a turn is never created on its own. Every write in this part writes a conversation's turn list, so what creates turns are the four conversation makers and chat-thread.ask, each on chat-thread | fe:clavia/chat/chatStore.ts "const append = (threadId: string, m: Message) =>" |
| update | n/a: a turn is never updated on its own either. While a reply runs it is patched in place, found by its position, and that patching is part of chat-thread.ask; once the answer lands nothing writes it again | fe:clavia/chat/chatStore.ts "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>" |
| delete | n/a: nothing deletes one turn. A turn goes only when its whole conversation goes, which is the cascade on chat-turn.l.artifact-thread | fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"  |
| archive | n/a: no archive. An absence, so no running line can carry it: the declared shape of a turn has no field an archive could be written to, and every write to the list either adds a turn or patches a running one | fe:clavia/chat/types.ts "export interface BotMessage {" · fe:clavia/chat/chatStore.ts "const append = (threadId: string, m: Message) =>" |
| restore | n/a: nothing to restore, for the same absence as the archive row: no code path takes one turn away, so there is none to put back | fe:clavia/chat/types.ts "export interface BotMessage {" · fe:clavia/chat/chatStore.ts "const append = (threadId: string, m: Message) =>" |
| move | n/a: a turn cannot be moved, and is not to be. Move to project is offered on a reply's own menu today and shows a message, and that offer is withdrawn: the PM dropped it everywhere until the Projects part is written (q.chat-move-to-project-says-two-things). Even then a turn could not have been pointed at, under chat-turn.r.a-turn-has-no-id | fe:clavia/chat/ThreadScreen.tsx "{ label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') }," |
| copy | n/a: never copied as a record. Copy on a turn writes its words to the clipboard and makes nothing; no code reads one turn to write another | fe:clavia/chat/ThreadScreen.tsx "const copy = (text: string) =>" |
| merge | n/a: never merged. Nothing anywhere folds two turns into one; a reply is patched until it is finished and then left alone | fe:clavia/chat/chatStore.ts "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>" |
| table | chat-turn.build-a-table | pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands" |
| deck | chat-turn.build-a-deck | pm:request-2026-11-18-chat-prd.md "R-2.3 Deck slides: title, where we stand" |
| document | chat-turn.write-a-document | pm:request-2026-11-18-chat-prd.md "R-2.2 The memo opens in the editor" |
| email | chat-turn.draft-an-email | pm:request-2026-11-18-chat-prd.md "R-2.4 Email body lists the high-risk points in plain language" |
| marked-up document | chat-turn.show-tracked-changes-on-a-document | pm:request-2026-11-18-chat-prd.md "R-1.3 Open the redline in the editor" |
| proposals on a document | chat-turn.show-proposals-on-a-document | pm:request-2026-11-18-chat-prd.md "R-4.3 Proposals change nothing until applied." |
| calendar | chat-turn.build-a-calendar | pm:request-2026-11-18-chat-prd.md "R-9.3 Panel: four KPI tiles" |
| inbox | chat-turn.build-an-actionables-inbox | pm:request-2026-11-18-chat-prd.md "R-10.3 Panel: KPI tiles, source filter chips with counts" |
| deck tool | chat-turn.switch-on-the-deck-tool | pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands" |
| table tool | chat-turn.switch-on-the-table-tool | pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands" |
| email tool | chat-turn.switch-on-the-email-tool | pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands" |
| document tool | chat-turn.instruct-the-document-tool | pm:request-2026-11-18-chat-prd.md "R-8.1 A memo follows an attached format file" |
| deck template | chat-turn.upload-the-deck-template | pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands" |
| review state | chat-turn.hand-the-review-state-to-the-agent | pm:request-2026-11-18-chat-prd.md "R-2.5 Artifacts reflect accept/reject state at build time." |
| playbook | chat-turn.hand-the-playbook-to-the-agent | pm:request-2026-11-18-chat-prd.md "(position, fallback with" |
| draw a reply | chat-turn.draw-a-reply | pm:request-2026-11-18-chat-prd.md "**Reply anatomy.** Every AI reply follows the same pattern:" |
| press a follow-up | chat-turn.press-a-suggestion | pm:request-2026-11-18-chat-prd.md "list of 2 to 6 follow-ups. Clicking one sends it as a user message." |
| show beside the chat | chat-turn.show-an-output-beside-the-chat | pm:request-2026-11-18-chat-prd.md "the output open on the right" |
| question card | chat-turn.ask-one-question | pm:request-2026-12-02-chat-flows.md "Docked above the composer, in front of the conversation, so a question scrolled past is never lost." |
| list card | chat-turn.ask-a-list | pm:request-2026-12-02-chat-flows.md "A title, then one body line with the two counts" |
| work log | chat-turn.show-the-work-log | pm:request-2026-12-02-chat-flows.md "A hairline box of steps, collapsed to one line" |
| receipt | chat-turn.leave-a-receipt | pm:request-2026-12-02-chat-flows.md "It stays in the conversation as the record of what was decided." |
| connector gate | chat-turn.gate-a-source | pm:request-2026-12-02-chat-flows.md "Connector gate. If the source cannot be reached, a message (not a card) says" |
| draft and its fields | chat-turn.show-a-draft-and-its-fields | pm:request-2026-12-02-chat-flows.md "Emptying a field puts the amber gap back; typing the original value back restores its original source." |
| citation | chat-turn.cite-a-source | pm:request-2026-12-02-chat-flows.md "A chip carrying the record's short name (deal sheet, our standard, template) and a 12px source glyph; 22px in running text, 20px in lists." |
| follow-on pills | chat-turn.offer-follow-on-actions | pm:request-2026-12-02-chat-flows.md "For: what the person might do next, offered after a result." |
| what it read and assumed | chat-turn.say-what-it-read-and-assumed | pm:request-2026-12-02-chat-flows.md "One sentence in the thread, before any question: the job, restated. A wrong pairing is caught here, for free." |
| what it cannot do | chat-turn.say-what-it-cannot-do | pm:request-2026-12-02-chat-flows.md "Say what you cannot do once, together, and get on with the rest. Locked, scanned, an archive, cannot tell what this is: one message, never one question per file." |
| negotiation map | chat-turn.build-a-negotiation-map | pm:request-2026-12-02-chat-flows.md "What to hold, what to trade, what moves with what" |
| findings as json | chat-turn.write-findings-as-json | pm:request-2026-12-02-chat-flows.md "The findings as JSON" |
| memo as a file | chat-turn.export-the-memo | pm:request-2026-12-02-chat-flows.md "Same words, another file" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| chat-turn.history.none | n/a: no action writes a history row, because this thing has no actions | n/a: no history, audit, activity or log row is written. A turn is a record of what was said and not a record of what was done to anything, and nothing outside the page is told that a turn happened | n/a: nothing is copied, because there is no row to copy into | n/a: no history row exists, so there is no name in one to read back | n/a: no history row is kept, because none is written | fe:clavia/chat/chatStore.ts "const append = (threadId: string, m: Message) =>" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| chat-turn.keep.with-its-conversation | A turn lasts exactly as long as the list that holds it, which is the open tab: it is erased with its conversation the moment the page reloads, and no turn comes back. Everything a person sent is in it as they sent it, so a reload erasing it is the whole of what happens to their words: nothing is hidden, nothing is swept on a date, and no request from a person is answered, because nothing was written down. What the PM has settled is that a conversation is kept (chat-thread.r.a-conversation-is-kept), which takes that accidental erasure away and puts nothing in its place — this book says nothing about how long a kept turn is kept, and nothing anywhere takes one away. Whether a kept turn gets an id of its own is part of the choice of store, which is the developers'. | n/a: no duty on part-0-front/goals-duties-cost.md names a turn | fe:clavia/chat/chatStore.ts "threads: []," |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers | both contract cards the written planner can produce carry an address under `/requests/`, so pressing Open takes the reader there | each of the same two cards names its contract in its own subtitle under a different handle, and that is the handle the Contracts part uses, so the address leads to a page for a record that is not there | q.chat-three-card-kinds-leave-the-chat | fe:clavia/chat/planner.ts "href: '/requests/RQ-149' }," · fe:clavia/chat/planner.ts "href: '/requests/RQ-150' }," |
| chat-turn.conflict.the-agent-has-one-of-the-four-output-tools | chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck, chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email and chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output: the agent has all four output tools and the capability that shows them, because the PRD's deal review pack builds all four, each as the platform's own artifact (dec.2026-11-19.chat-outputs-are-platform-artifacts) | the Clavia agent as saved in this repo has one of them: the document tool. Its tool list names `createDocxOrPdf` and no tool for a deck, a table or an email, and `renderArtifact`, the tool that shows an output beside the chat, is not among the capabilities it lists as on. This is version 124, saved on 2026-11-06; the live agent is at version 161, and `backend/` is behind it | n/a: today's code against the target, named and not asked. The PM ruled the Chat PRD is the target and the pages already here stay as today (pm:request-2026-11-18-chat-prd.md "It is the target, and the pages already there stay as they are."), so switching the three tools on is the work of chat-turn.switch-on-the-deck-tool, chat-turn.switch-on-the-table-tool and chat-turn.switch-on-the-email-tool, and checking that the capability that shows an output is on (the research of the live agent says it is) is chat-turn.show-an-output-beside-the-chat | be:docs/agents/clavia-agent.md "createDocxOrPdf (built-in, editable document)" · be:docs/agents/clavia-agent.md "Other capabilities on: executeCodeInSandbox, loadSkill" · be:docs/agents/clavia-agent.md "Version 124 (draft, 2026-11-06, the LB-499 export" · pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands" |
| chat-turn.conflict.the-table-tool-makes-up-rows | chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row: a table holds only the rows the review gives it | the platform's own table tool tells the model, in its own instructions, to make up at least five rows that look real when it is given none. The platform's code is not in this repo, so it is not quoted | n/a: the rule is decided under the PRD's traceability line, which a made-up row breaks, so the build must stop the tool's instruction | pm:request-2026-11-18-chat-prd.md "1. Traceability: every claim in chat, memo, table, deck or email cites a clause" |
| chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions | chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts: every reply outside the template flows ends with a Suggestions list of two to six follow-ups (a template flow's reply carries up to three, or none rather than filler) | the shared Chat prototype shows no suggestions on a redline with no changes, on a comparison of two identical versions, or on a reply that only asks a question | q.chat-turn-every-reply-offers-follow-ups | pm:request-2026-11-18-chat-prd.md "list of 2 to 6 follow-ups" |
| chat-turn.conflict.the-agent-marks-up-only-a-requests-document | chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document: the agent writes tracked changes into a document sent in the chat | the agent's two tools that write tracked changes, `propose_edit` and `compare_versions`, write only into a request's own stored documents, and its document tool makes a new file. This is version 124 as saved in this repo; the live agent is at version 161 | n/a: today's code against the target, named and not asked. The PM ruled the Chat PRD is the target and the pages already here stay as today (pm:request-2026-11-18-chat-prd.md "It is the target, and the pages already there stay as they are."), so giving the agent a way to mark up a chat document is the work of this action's tickets | be:docs/automations/legal-document-propose-edit.md "Clavia's change to a request document goes into its live doc as tracked inserts and deletes" · be:docs/automations/legal-document-compare.md "each `<ins>` a `w:ins` and each `<del>` a `w:del`" · be:docs/agents/clavia-agent.md "createDocxOrPdf (built-in, editable document)" · pm:request-2026-11-18-chat-prd.md "R-1.4 Each change is a tracked change (red strike, green underline)." |
| chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox | chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat and chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat: the agent opens a renewal calendar and an actionables inbox beside the chat | the Clavia agent as saved in this repo has no tool for a calendar or an inbox. Its one output tool makes a document, and its other capabilities are the code sandbox and skills. This is version 124, saved on 2026-11-06, and `backend/` is behind the live agent | n/a: today's code against the target, named and not asked. The PM ruled the Chat PRD is the target and the pages already here stay as today (pm:request-2026-11-18-chat-prd.md "It is the target, and the pages already there stay as they are."). What the two are built as is the separate question q.chat-turn-calendar-and-inbox-are-built-as | be:docs/agents/clavia-agent.md "createDocxOrPdf (built-in, editable document)" · be:docs/agents/clavia-agent.md "Other capabilities on: executeCodeInSandbox, loadSkill" · be:docs/agents/clavia-agent.md "Version 124 (draft, 2026-11-06, the LB-499 export" · pm:request-2026-11-18-chat-prd.md "R-9.3 Panel: four KPI tiles" · pm:request-2026-11-18-chat-prd.md "R-10.3 Panel: KPI tiles, source filter chips with counts" |

## 14. Open questions

```question
id: q.chat-cost-is-invented
blocks: [chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer, chat-turn.f.cost, chat-thread.f.cost, conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing]
ask: Every reply carries a figure in dollars to two decimal places, and the conversation carries a running total against a budget of five dollars. The figure is arithmetic over the length of a written answer and the rows a written trace claims, priced at whichever of two written tiers the shape of that reply falls into, and nothing was ever bought. Should a surface where every AI flow begins show a money figure at all?
options: [show nothing until a model really bills a turn, and keep the dial on its own as a measure of use; show a measure of use rather than money — the dial and a word, with no figure; keep the figure and label it an estimate wherever it appears; keep it exactly as it is]
recommended: show nothing until a model really bills a turn, and keep the dial on its own as a measure of use
default_if_no_answer: show nothing until a model really bills a turn, and keep the dial on its own as a measure of use
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the four options was taken. The choice is delegated to whoever builds it (pm:answers.md "the developers' call: whether a money figure, a measure of use or nothing at all is shown for a reply is theirs to settle"), so this book fixes nothing about what is shown for a reply, and chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer stands as the record of what runs
```

**The answer is a delegation, not a choice between the four.** Whether a reply carries a money
figure, a measure of use or nothing is open; who settles it is not. So nothing on this page is now a
requirement about what a reply shows, and the rule above is the record of what runs rather than the
target. The PM was shown that a figure in dollars is something a person reads and quotes, unlike the
shape of a store, and delegated it anyway — that is recorded so the delegation is not later read as
the question having been missed.

**One rule on another page was left stranded by this, and its owner has since moved it.**
conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing was carried at `conflict` naming this
question as the thing that would settle it. A delegation settles who chooses and not what is shown,
so the rule was left naming an answered question without having been answered. Its owner retired it
to `status: today`, narrowed to the two places that do keep the floor, on the ground that a
`conflict` names a question whose answer will settle the rule and a delegation leaves no such
question. The breach it described did not go away; it is now written as a plain defect for a
developer to close rather than as something this book is still deciding.

The argument that was put, and that whoever builds it still has to answer: a figure given to the
cent reads as a bill, and people quote what they read. Today it can be moved
by rewording a sentence in the code, and it cannot be checked against any turn afterwards because a
turn has no id (chat-turn.r.a-turn-has-no-id). The dial is worth keeping whichever way this goes: it
answers a question people really have, which is whether this conversation has gone on long enough
to start another.

**Answering this also decided the fate of a rule on another page, which is why that rule is in the
list above.** conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing is what the product owes
a person who spent a third of a cent, and it was carried at `conflict` because one of the two
controls that shows money does not pay it. Taking the figure off the screen would have retired that
rule along with the breach; keeping it leaves the rule standing and makes the breach a plain defect.
The delegation did neither, so the rule now records the two places that keep the floor and the
breach is written as a defect. So this question cannot be
answered without saying which of those two worlds the book is in.

q.chat-three-card-kinds-leave-the-chat is the question that settles which of the five card kinds
open beside the conversation. It is written where the column it would open in is described, on
[canvas/00-about.md](../canvas/00-about.md), and the rule and the conflict row above both name it.

```question
id: q.chat-move-to-project-says-two-things
blocks: [feat.chat-threads.scope.into-a-project, screen.thread-screen.more-move-to-project, screen.bot-turn.more-move-to-project]
ask: Putting a chat into a project is offered from three menus in two different wordings — twice as moving a chat and once as adding one — and one of the three is on a single reply rather than on the conversation. All three show a message and change nothing. Is it one behaviour, and what is it on?
options: [one behaviour on the conversation, in one wording, and the item on a single reply goes; two behaviours, a conversation into a project and one reply into a project, each with its own wording; drop it everywhere until the Projects part is written]
recommended: one behaviour on the conversation, in one wording, and the item on a single reply goes
default_if_no_answer: one behaviour on the conversation, in one wording, and the item on a single reply goes
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dropped everywhere until the Projects part is written, so no menu offers it in any wording (pm:answers.md "drop it everywhere until the Projects part is written, so no menu offers it in any wording"). Neither of the first two options was taken: the behaviour goes rather than being made one or two
```

**The answer goes further than the recommendation did.** The recommendation kept one behaviour on
the conversation and dropped only the item on a single reply; the PM dropped all three, in every
wording, until the Projects part is written. So the question is not which wording wins — there is no
behaviour here to word. What a reader should take from this page is only why the item on a single
reply could never have worked: a reply cannot be pointed at while chat-turn.r.a-turn-has-no-id
holds, so there would have been nothing for a project to keep a pointer to.

Four rows follow from this answer and **none of them is on this page**: the three control rows for
the two Move-to-project items and the Add-to-project item, on
[screens/part-1-chat.md](../../screens/part-1-chat.md), and the scope row on
[feature-chat-threads.md](../feature-chat-threads.md). Their owners carry the answer in; what this
page does is withdraw the claim that the item on a reply is merely unbuilt, because it is now
withdrawn by decision.

```question
id: q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done
blocks: [chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts, chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run]
ask: In the shared Chat prototype a reply first shows a spinner. Its step list starts open while it works: each row waits, then spins, then gets a tick and a count such as "9 clauses". When the last row is done, the header names the total time ("· 3.4s"), says what was done ("Worked on the review"), and the list folds. A press on the header opens or folds it at any time. With reduced motion on, the waits are short. Is that how the step list works?
options: [as the shared Chat prototype does | the step list is folded from the start and shows only the current step]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-an-output-card-opens-and-closes-its-output
blocks: [chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts, canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output]
ask: In the shared Chat prototype pressing an output card opens its output in the panel, and pressing it again while that output is showing closes the panel. Enter does the same. Its label reads Open, and Close while its output is showing. The PM's seventh prototype issue says Close reads like dismissing the card. In a grid of four cards the label is hidden. What does the card say and do?
options: [a press opens and closes the output, Enter does the same, and the label reads Open, and Hide panel while it is showing, so it does not read like dismissing the card, as the PM's seventh issue asks | Open, and Close while it is showing, as the shared Chat prototype does]
recommended: a press opens and closes the output, Enter does the same, and the label reads Open, and Hide panel while it is showing, so it does not read like dismissing the card, as the PM's seventh issue asks
default_if_no_answer: a press opens and closes the output, Enter does the same, and the label reads Open, and Hide panel while it is showing, so it does not read like dismissing the card, as the PM's seventh issue asks
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-the-box-says-what-to-ask-next
blocks: [chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts]
ask: In the shared Chat prototype after each job the composer's hint changes to say what can be asked next, for example "Ask about renewals, filter the calendar, or draft a notice…" or "Revise a clause, draft a section, or add a comment…". Does the hint change with the job?
options: [yes, each job sets a hint naming what it can do next, as the shared Chat prototype does | no, the hint stays the same in every conversation]
recommended: yes, each job sets a hint naming what it can do next, as the shared Chat prototype does
default_if_no_answer: yes, each job sets a hint naming what it can do next, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-the-conversation-scrolls-to-the-newest
blocks: [chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts]
ask: In the shared Chat prototype the conversation scrolls to the newest message after each one, smoothly unless reduced motion is on. Does it always scroll, even when the person has scrolled up to read?
options: [it scrolls to the newest after each message, as the shared Chat prototype does | it scrolls only when the person is already at the bottom]
recommended: it scrolls to the newest after each message, as the shared Chat prototype does
default_if_no_answer: it scrolls to the newest after each message, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-a-typed-instruction-acts-on-which-output
blocks: [chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about]
ask: chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about settles a pressed suggestion. A typed instruction such as "make it shorter" is not settled. In the shared Chat prototype it acts on the output open in the panel, or on the newest output whose name it uses ("the issues list"). A memo's chat works only while the memo is open, and a summary's while the summary or its contract is open. The PM's first prototype issue is that acting on whatever the panel shows went wrong for suggestions. Which output does a typed instruction act on?
options: [the output its words name; when they name none, the output the last reply was about, whatever the panel shows | the one open in the panel, or the newest one it names, as the shared Chat prototype does | the newest output of the conversation, whatever is open | it asks which output when more than one could be meant]
recommended: the output its words name; when they name none, the output the last reply was about, whatever the panel shows
default_if_no_answer: the output its words name; when they name none, the output the last reply was about, whatever the panel shows
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-every-reply-offers-follow-ups
blocks: [chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions]
ask: chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts says every reply outside the template flows ends with two to six suggestions. In the shared Chat prototype a reply with nothing to work on has none: a redline with no changes, a comparison of two versions that are the same, and a reply that only asks a question. Which holds for those replies? The template flows are settled apart, by the Templates request: up to three, and none rather than filler when Clavia has just asked a question, its last step failed or nothing is worth suggesting (conv.template-drafting.r.up-to-three-suggestions, conv.template-drafting.r.none-rather-than-filler), whatever this question's answer.
options: [the Chat PRD: every reply outside the template flows offers two to six follow-ups, even with nothing to change | as the shared Chat prototype does: a reply with no result offers none]
recommended: the Chat PRD: every reply outside the template flows offers two to six follow-ups, even with nothing to change
default_if_no_answer: the Chat PRD: every reply outside the template flows offers two to six follow-ups, even with nothing to change
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-no-ask-makes-these-replies
blocks: [chat-turn.r.a-citation-is-counted-off-the-list, chat-turn.r.a-step-counts-its-own-results, chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer, chat-turn.r.two-card-kinds-leave-the-chat]
ask: These 4 rules say how a reply of the chat store is drawn: its citation chips, the count on a step, the price on a turn, and a contract or document card. Only the chat store's own flows make such a reply (the written planner, the intake flow and Edit with chat's written turns), and no screen draws a reply of the store this phase. The book names no message that makes a reply of that shape. So no proof row can test them. Which ask makes such a reply, or should the rules leave the target?
options: [take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them | keep them as the target, and name the ask that makes such a reply, so a proof row can run | keep them unknown until a screen reaches the chat store again]
recommended: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them
default_if_no_answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-turn-question-card-after-a-reload
blocks: [chat-turn.r.question-card-back-keeps-the-answer]
ask: A question card is up and the person has answered some of its questions, which nothing has sent yet, when the page reloads or the person leaves the conversation and comes back. What does the conversation show?
options: [the card comes back on its first question with nothing kept, since its answers are sent only after its last question | the card comes back on the question the person was on, with the answers given so far kept for that person | no card comes back, and Clavia asks its questions again in a new card when the person next sends anything]
recommended: the card comes back on its first question with nothing kept, since its answers are sent only after its last question
default_if_no_answer: the card comes back on its first question with nothing kept, since its answers are sent only after its last question
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "the card comes back on its first question with nothing kept, since its answers are sent only after its last question". Decided by Hitansh Chandra, 2026-11-27
```

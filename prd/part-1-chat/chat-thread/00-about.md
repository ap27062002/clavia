---
id: chat-thread
kind: thing
title: Conversation
part: part-1-chat
features: [feat.chat-ask, feat.chat-threads, feat.chat-flows]
stored_as: nothing: no table holds a conversation
parent: none
held_by: []
runs: no
status: draft
old_ids: [chat-thread.start.r.a-hidden-section-address-opens-new-chat -> chat-thread.r.a-hidden-section-address-opens-new-chat, chat-thread.start.x.nishtha-signs-in-on-a-contracts-address -> chat-thread.x.nishtha-signs-in-on-a-contracts-address]
---

# Conversation

## 1. What it is
One conversation in the master chat — the surface the PM says every AI flow begins in, including
Submit with AI (`pm:request-2026-10-29-chat.md "even submit with ai starts with that chat"`). It
carries a handle, a name, a line of text the rail shows where a time would go, and the turns in
order. A person renames one and deletes one. Until 2026-10-31 the rail's History listed them all,
newest at the top; since the History parity pass it lists none of them, only the person's
conversations with the Clavia agent (chat-thread.r.history-lists-only-the-agents-conversations), so a
conversation of this store is reached again only by its address or by the control that made it.

**Nothing writes one down.** The whole list lives in one store in the browser with no middleware
under it, and it starts empty, so every conversation a person starts is gone the next time the
page loads — see chat-thread.r.nothing-is-stored, now removed in favour of the PM's chat-thread.r.a-conversation-is-kept. Until LB-625 it started with five written sample
conversations that nobody had held; they are gone (chat-thread.r.history-shows-no-sample-conversations). The four tables the platform has for a stored chat
(`service_hub_case`, `service_hub_message`, `e_ai_agent_conversation_state`, `e_artifact_detail`)
belong to the `/assistant` copilot and not to this surface; each has its reason in the Not written
table on [part-0-front/features.md](../../part-0-front/features.md).

The handle is not just a key. It is the only thing that decides which of the three flows answers a
message in this conversation, by what its first few characters are
(chat-thread.ask.r.dispatch-is-by-prefix), and nobody sets it deliberately: each of the six screens
that makes a conversation composes its own.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.f.id | handle | `id` on `Thread` | text | yes | no | n/a: the conversation's own handle, not a link to another record | the conversation's own key. In the code it also chooses the flow, by how it begins. Five shapes exist in the code: `live-<n>` from the store's own start, which nothing calls now (chat-thread.start is removed); `rq-ses-<draft>` for Submit with AI, which nothing hands out since LB-99 took the caller off its maker; `pb-ses-<playbook>` for a playbook's address, which names the playbook and not its chat (which chat opens there is chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat); `proj-ses-<project>-<chat>` from a project; `tpl-ses-<random>` from a template. Which of them ran a flow was chat-thread.ask.r.dispatch-is-by-prefix, removed since 2026-11-20; the words of the message pick the flow now (chat-thread.r.how-chat-reaches-the-ai-flows) | fe:clavia/chat/types.ts "id: string" · fe:clavia/chat/chatStore.ts "const id = `live-${++liveN}`" · fe:clavia/intake/draftStore.ts "threadId.startsWith('rq-ses-')" |
| chat-thread.f.title | name | `title` | text | yes | no | n/a: not an id | the words the header shows for it. A conversation started from a message is named from that message, shortened (chat-thread.start.r.title-is-cut-at-38); a person may type any name over it in the Rename Chat dialog (chat-thread.rename.r.sets-the-name); the intake flow writes the draft's own title over it part way through (chat-thread.ask.r.the-intake-flow-renames-the-conversation); a conversation a project page or a template page hands over arrives with the name that page built from the project's chat or from the template's name and counterparty, and the app writes it with no title box on that screen (chat-thread.seed.r.takes-what-it-is-given); and Edit with chat names it after the playbook, so the app writes it and nobody types it there (chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws) | fe:clavia/chat/types.ts "title: string" · fe:clavia/chat/planner.ts "export function titleFor(text: string) {" |
| chat-thread.f.meta | how long ago | `meta` | text | yes | no | n/a: not an id | the small grey line the rail printed beside the name until 2026-10-31; nothing draws it now. It is set by the app and no person types it: each maker writes it when it makes the conversation (chat-thread.seed.r.takes-what-it-is-given, chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws). It is a finished piece of text and not a moment in time, so nothing can age it: all five makers write the word `now` into it and no code ever writes it again, which leaves every conversation a person starts reading `now` for as long as the tab is open. See chat-thread.r.meta-is-the-word-now-for-ever | fe:clavia/chat/types.ts "meta: string" · fe:clavia/chat/chatStore.ts "meta: 'now'" |
| chat-thread.f.messages | turns | `messages` | json | yes | yes | n/a: keys are role, text, files, steps, cites, artifact, suggest and thinking, and not one of them is an id | the turns of the conversation in the order they happened, each one a person's bubble or the assistant's reply. The shape of a turn, and everything hanging off it, is chat-turn. It is marked personal because a person's own words are in it, word for word as typed | fe:clavia/chat/types.ts "messages: Message[]" · fe:clavia/chat/types.ts "export type Message = UserMessage" |
| chat-thread.f.cost | what the chat has cost | nothing: added up on read from the turns | number | no | no | n/a: not an id | the running total the header's dial shows, added up over the finished assistant turns of this conversation and compared against a budget of five dollars written into the code. It is stored nowhere and is worked out again on every draw. How each turn's share of it is arrived at, and why the figure is worth doubting, is chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer | fe:clavia/chat/cost.ts "export const threadCost = (t: Thread) =>" · fe:clavia/chat/cost.ts "export const costBand = (n: number)" |

## 3. States
None: a conversation holds no state. `interface Thread` declares four fields — a handle, a name, the
rail's line of text and the turns — and not one of them records where the conversation has got to
(fe:clavia/chat/types.ts "id: string" · fe:clavia/chat/types.ts "title: string" ·
fe:clavia/chat/types.ts "meta: string" · fe:clavia/chat/types.ts "messages: Message[]"). The rail used to mark the open one
from the address in the browser; since 2026-10-31 it draws none of this store's conversations, and
the row it marks is an agent conversation's, picked from the address
(`fe:clavia/Shell.tsx "here={openCase === c.caseId}"`). Pin, Mark as
unread and Archive look like states and are not: see
chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold.

## 4. Part-way states
None: a conversation itself holds nobody waiting. The waiting in this part happens inside one
assistant turn while it plays out, which is chat-turn.s.running, and the reach row below is how this
thing's actions meet it.

## 5. Part-way things that reach it
| id | part-way states | through link | source |
|---|---|---|---|
| chat-thread.reach.running-turn | chat-turn.s.running | n/a: a turn is kept inside the conversation's own turn list and is joined to it by position, not by a stored id — see chat-turn.r.a-turn-has-no-id | fe:clavia/chat/chatStore.ts "messages: [...x.messages, thinking]" · fe:clavia/chat/ThreadScreen.tsx "const busy = thread.messages.some((m)" |

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| chat-thread.l.draft | n/a: the request being put together, which is `useDraftStore` — a browser store with no record of its own, and no inventory thing. The request it turns into is obj-lb-request, whose own create action is obj-lb-request.lb-intake-create-request in part-4-requests | `id` on `Thread`, everything after the `rq-ses-` prefix | one | nothing | id only | n/a: nothing deletes a draft; `useDraftStore` has a create and a patch and no way to remove one | n/a: a draft has no archive and no archived state | n/a: drafts are never merged | n/a: a conversation is never copied; no code reads one to write another | fe:clavia/chat/chatStore.ts "const id = `rq-ses-${draftId}`" · fe:clavia/intake/draftStore.ts "interface DraftStore {" |
| chat-thread.l.playbook | obj-lb-playbook | `id` on `Thread`, everything after the `pb-ses-` prefix. It names the playbook only; the id of the playbook's chat is kept on the playbook, obj-lb-playbook.l.chat | one | nothing | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | keep obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | n/a: playbooks are never merged; no action merges one | n/a: a conversation is never copied; no code reads one to write another | fe:clavia/playbooks/playbookChat.ts "export const pbThreadId = (pbId: string)" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Send a message in a conversation, and get the turn it runs](../../answers/chat-thread-ask.md), [Attach files and sources to an ask from the Add menu](../../answers/chat-thread-attach-context.md), [Build a deal review pack from a redline: issues table, deck, memo and email](../../answers/chat-thread-build-a-deal-review-pack.md), [Build a renewal calendar from the term, renewal, notice and option clauses](../../answers/chat-thread-build-a-renewal-calendar.md), [Compare two versions, and show their edits as tracked changes on ours](../../answers/chat-thread-compare-two-versions.md), [Write an ask with its context, improve it, and keep it as a prompt](../../answers/chat-thread-compose-an-ask.md), [Dictate an ask into the box with the mic before Send](../../answers/chat-thread-dictate-an-ask.md), [Draft from a file of values, an email attachment or a sentence, with the pairing agreed first](../../answers/chat-thread-draft-from-a-file-of-values.md), [Draft a document from a template, asking only the fields about this deal](../../answers/chat-thread-draft-from-a-template.md), [Edit a document: open it as uploaded, and turn an instruction into proposals](../../answers/chat-thread-edit-a-document.md), [Gather the asks that mention me, wherever they came from](../../answers/chat-thread-gather-my-actionables.md), [Help negotiate, with what each point rests on and what it will not say](../../answers/chat-thread-help-me-negotiate.md), [Improve a half-written ask into the five-part shape](../../answers/chat-thread-improve-an-ask.md), [Make a template in a chat, agreeing what becomes a field, and leave it a draft](../../answers/chat-thread-make-a-template.md), [Make something else from this: the eleven outputs behind the pill, each one a button](../../answers/chat-thread-make-something-else-from-this.md), [Pick the model a message goes with, from the model button under the box](../../answers/chat-thread-pick-a-model.md), [Lay out the day by what goes wrong if nobody touches it](../../answers/chat-thread-plan-my-day.md), [Open the conversation a playbook is changed in](../../answers/chat-thread-playbook-thread.md), [Pull the issues out of a document into a table](../../answers/chat-thread-pull-an-issues-list.md), [Read how the other firm negotiates, and shape the letter with it](../../answers/chat-thread-read-how-they-negotiate.md), [Read the person's own habits out of the notes they have sent](../../answers/chat-thread-read-my-habits.md), [Redline several documents at once, each against the playbook on its row](../../answers/chat-thread-redline-a-batch.md), [Redline a contract against a playbook, and flag what is off-position](../../answers/chat-thread-redline-against-a-playbook.md), [Redline a draft against an agreement we have signed, which has one rung](../../answers/chat-thread-redline-against-a-signed-agreement.md), [Redline one document against several playbooks at once, one redline each](../../answers/chat-thread-redline-against-several-playbooks.md), [Delete a conversation](../../answers/chat-thread-remove.md), [Rename a conversation](../../answers/chat-thread-rename.md), [Start Submit with AI](../../answers/chat-thread-request-thread.md), [Run another playbook over a document already redlined, building on the redline as it stands](../../answers/chat-thread-run-another-playbook-pass.md), [Say where a request stands, and what it did not read](../../answers/chat-thread-say-where-a-request-stands.md), [Take in a conversation another screen wrote](../../answers/chat-thread-seed.md), [Settle which clause answers which playbook position, before anything is drafted](../../answers/chat-thread-settle-a-clause-reading.md), [Settle what a change moves, and the doubts a clause raises, before drafting](../../answers/chat-thread-settle-a-ripple.md), [Start a conversation from a message](../../answers/chat-thread-start.md), [Summarise a contract in a Word document](../../answers/chat-thread-summarise-a-contract.md), [Summarise every open request, grouped by what somebody senior would act on](../../answers/chat-thread-summarise-every-open-request.md), [Tag a person or a resource at the cursor in an ask](../../answers/chat-thread-tag-in-an-ask.md), [Take a correction the person made in passing, say it back, and keep it](../../answers/chat-thread-take-a-correction.md), [Open the conversation a template is changed in](../../answers/chat-thread-template-thread.md), [Translate a template, for reading and not for signing](../../answers/chat-thread-translate-a-template.md), [Unlock a locked file, by asking for its password on a card of its own](../../answers/chat-thread-unlock-a-locked-file.md), [Change a request from the chat, shown before it is written](../../answers/chat-thread-update-a-request-from-chat.md), [Use, keep, share or delete a prompt in the prompt library](../../answers/chat-thread-use-the-prompt-library.md), [Write a memo on a document, in the house format](../../answers/chat-thread-write-a-memo-on-a-document.md), [Draft a note to the counterparty in the person's own tone](../../answers/chat-thread-write-a-note.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | [chat-turn](../chat-turn/00-about.md) | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation of the chat store is drawn off with a reason and cannot be picked | n/a: conversations are never merged; no action folds two into one |
| legal-review-chat.l.chat-thread | [legal-review-chat](../../part-10-review-tables/legal-review-chat/00-about.md) | id only | clear legal-review-table.r.a-deleted-chat-leaves-the-table-working | n/a: conversations have no archive | n/a: conversations are never merged |
| legal-template.l.conversation | [legal-template](../../part-3-templates/legal-template/00-about.md) | id only | clear legal-template.r.a-deleted-conversation-clears-the-link | n/a: a conversation has no archive and no archived state | n/a: conversations are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (chat-turn, legal-template). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | chat-thread.l.playbook | keep | The owner, and an Admin or a Contributor on the playbook's chat, may edit it | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | chat-thread.l.playbook | keep | A link to a thing that is gone shows a plain deleted state | conv.deleted-link.r.a-deleted-link-reads-as-deleted | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| legal-template.clone (Clone a template into a new draft) | legal-template.l.conversation | clear | the copy has no conversation; the original's chat stays the original's | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | [open](../../answers/legal-template-clone.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template.l.conversation | keep | the template's conversation stays in History, and keeps the people who had it at the delete (its owner, the Legal Admins of that moment and its share list) as its readers, who read and send as before; its template card reads as deleted | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.extract-build-and-reply (Build the extracted templates, and reply) | legal-template.l.conversation | keep | the Extract chat is kept in History and is the conversation of every template it built | legal-template.extract-build-and-reply.r.makes-one-draft-per-group | [open](../../answers/legal-template-extract-build-and-reply.md) |
| legal-template.start-describing (Start describing a template, and get one Draft back) | legal-template.l.conversation | keep | the chat the flow ran in is kept as it is, saved in History and titled after the template, and becomes the template's conversation | legal-template.start-describing.r.makes-one-draft-template | [open](../../answers/legal-template-start-describing.md) |
| legal-template.upload-build-and-reply (Build the uploaded templates, and reply) | legal-template.l.conversation | keep | the Upload chat is kept in History, titled after the template, and is the conversation of every template it made | legal-template.upload-build-and-reply.r.makes-one-draft-per-template | [open](../../answers/legal-template-upload-build-and-reply.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | chat-thread.l.playbook | keep | the playbook's chat keeps its address and still opens for an editor | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | chat-thread.l.playbook | keep | the playbook's chat keeps its address, `pb-ses-<key>`; it still opens, with no playbook beside it, and brings nothing in for a playbook that is gone | conv.deleted-link.r.a-deleted-link-reads-as-deleted | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| legal-intake-settings.set-template-edit-mode (Choose in Settings › Templates whether templates are edited in Word or in Clavia) | legal-template.s.open-in-word | keep | someone in Word when the mode switches to Clavia keeps working until Word closes, and their changes come back into the draft | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | [open](../../answers/legal-intake-settings-set-template-edit-mode.md) |
| legal-template-version.publish (Publish a template, putting its latest version in use) | legal-template.s.open-in-word | block | the person in Word keeps working; the publish is stopped with the warning that Word editing is still going on, until their session closes | legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | [open](../../answers/legal-template-version-publish.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template.s.open-in-word | clear | the person's Word changes come into the draft, a change Word tracked as a waiting suggestion, and then the template is read only | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template.s.open-in-word | clear | the Word session ends when the delete is final; its changes not yet back go with the template | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.edit-with-chat-land-the-change (Land Clavia's change in the template beside the chat) | legal-template.s.open-in-word | keep | someone has the template open in Word when Clavia changes its draft: the change is made at once and syncs into their open Word file, and a paragraph they are changing at that moment keeps their words | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | [open](../../answers/legal-template-edit-with-chat-land-the-change.md) |
| legal-template.reclaim-into-the-draft (Bring a closed Word session's changes into the draft) | legal-template.s.open-in-word | clear | the person's session ends: their changes are in the draft, whoever they are, and only the changes Word tracked wait as suggestions (legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions); their next Open in Word opens the same file again | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | [open](../../answers/legal-template-reclaim-into-the-draft.md) |
| legal-template.restore-a-version (Restore an older version into the draft) | legal-template.s.open-in-word | keep | the person in Word keeps working; the restored wording syncs into their open file at once, and what they type after lands on it | legal-template.restore-a-version.r.others-at-work-on-the-draft | [open](../../answers/legal-template-restore-a-version.md) |
| legal-template.set-placeholder-style (Choose how a template's placeholders look) | legal-template.s.open-in-word | keep | the person in Word keeps working; their open file shows the new style, set by Clavia on an ask, at once | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | [open](../../answers/legal-template-set-placeholder-style.md) |
| legal-template.share (Share a template as Editor or Commenter) | legal-template.s.open-in-word | keep | an Editor removed while in Word has their next change refused, and nothing they type after the removal comes back; their earlier untracked changes stay in the draft, and the changes Word tracked keep waiting as suggestions, for the owner or a Legal Admin to settle | legal-template.share.r.a-removed-editors-work-in-progress | [open](../../answers/legal-template-share.md) |
| legal-template.start-reworking-with-chat (Start a change of scope in a template's conversation) | legal-template.s.open-in-word | keep | someone has the template open in Word when a rework changes its draft: the change is made at once and syncs into their open Word file, a paragraph they are changing at that moment keeps their words, and their own changes come back into the draft when Word closes (a change Word tracked, as a suggestion, whoever made it) | legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| legal-template.take-a-new-version-from-a-file (Take a new version of a kept template, from an uploaded file, signed contracts or a described ask) | legal-template.s.open-in-word | keep | someone has the kept template open in Word when the new version goes into its draft: it goes in at once and syncs into their open Word file, and a paragraph they are changing at that moment keeps their words | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | [open](../../answers/legal-template-take-a-new-version-from-a-file.md) |
| legal-template.update (Type into a template's wording, or rename it) | legal-template.s.open-in-word | keep | no one types in Clavia while the mode is Word, so typing in Clavia meets an open Word session only just after a switch to Clavia; then the person in Word keeps working until their session closes, what they change comes into the draft beside the typing in Clavia, and for one paragraph the last save is kept | legal-template.update.r.two-people-in-one-paragraph | [open](../../answers/legal-template-update.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the redline, then build the issues table, the deck, the memo and the email from it — the memo in the document editor, the other three in their own surfaces kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.deal-review-pack`) | chat-thread.build-a-deal-review-pack | [open](../../answers/chat-thread-build-a-deal-review-pack.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.build-a-deal-review-pack | [open](../../answers/chat-thread-build-a-deal-review-pack.md) |
| the read term, renewal, notice and option clauses and lay the dates out — the calendar; never made into a review table (conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs, dec.2026-11-30.home-adds-the-review-table-paths) kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.renewal-calendar`) | chat-thread.build-a-renewal-calendar | [open](../../answers/chat-thread-build-a-renewal-calendar.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.build-a-renewal-calendar | [open](../../answers/chat-thread-build-a-renewal-calendar.md) |
| the 12 · Two versions of the same agreement kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-15-12-two-versions-of-the-same-agreement`) | chat-thread.compare-two-versions | [open](../../answers/chat-thread-compare-two-versions.md) |
| the diff a counterparty's version against ours and show their edits as tracked changes on ours — the document editor kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.compare-two-versions`) | chat-thread.compare-two-versions | [open](../../answers/chat-thread-compare-two-versions.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.compare-two-versions | [open](../../answers/chat-thread-compare-two-versions.md) |
| the Draft with the values in a spreadsheet kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-27-draft-with-the-values-in-a-spreadsheet`) | chat-thread.draft-from-a-file-of-values | [open](../../answers/chat-thread-draft-from-a-file-of-values.md) |
| the Draft with values that came by email kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-28-draft-with-values-that-came-by-email`) | chat-thread.draft-from-a-file-of-values | [open](../../answers/chat-thread-draft-from-a-file-of-values.md) |
| the Draft from the details a sales person emailed kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-29-draft-from-the-details-a-sales-person-emailed`) | chat-thread.draft-from-a-file-of-values | [open](../../answers/chat-thread-draft-from-a-file-of-values.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.draft-from-a-file-of-values | [open](../../answers/chat-thread-draft-from-a-file-of-values.md) |
| the Draft from one of our templates kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-22-draft-from-one-of-our-templates`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the Draft when the template is not named kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-23-draft-when-the-template-is-not-named`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the Draft from a template somebody uploaded kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-24-draft-from-a-template-somebody-uploaded`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the Draft from a template on SharePoint kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-25-draft-from-a-template-on-sharepoint`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the Draft from a template attached to an email kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-26-draft-from-a-template-attached-to-an-email`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the Draft from a template posted in Teams kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-30-draft-from-a-template-posted-in-teams`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the An email to send the drafted document with kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-31-an-email-to-send-the-drafted-document-with`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.draft-from-a-template | [open](../../answers/chat-thread-draft-from-a-template.md) |
| the open a document as uploaded and turn an instruction into proposals to apply or skip — the document editor kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.edit-a-document`) | chat-thread.edit-a-document | [open](../../answers/chat-thread-edit-a-document.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.edit-a-document | [open](../../answers/chat-thread-edit-a-document.md) |
| the gather the asks that mention the person, wherever they came from — the actionables inbox kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.my-actionables`) | chat-thread.gather-my-actionables | [open](../../answers/chat-thread-gather-my-actionables.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.gather-my-actionables | [open](../../answers/chat-thread-gather-my-actionables.md) |
| the Help me negotiate this kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-41-help-me-negotiate-this`) | chat-thread.help-me-negotiate | [open](../../answers/chat-thread-help-me-negotiate.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.help-me-negotiate | [open](../../answers/chat-thread-help-me-negotiate.md) |
| the Make a template from our signed agreements kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-32-make-a-template-from-our-signed-agreements`) | chat-thread.make-a-template | [open](../../answers/chat-thread-make-a-template.md) |
| the Make a template from a playbook kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-33-make-a-template-from-a-playbook`) | chat-thread.make-a-template | [open](../../answers/chat-thread-make-a-template.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.make-a-template | [open](../../answers/chat-thread-make-a-template.md) |
| the An issues list from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-48-an-issues-list-from-the-analysis`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the A memo from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-49-a-memo-from-the-analysis`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the A deck from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-50-a-deck-from-the-analysis`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the An email to send the redline with kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-51-an-email-to-send-the-redline-with`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the A negotiation map from the analysis kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-52-a-negotiation-map-from-the-analysis`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the An email written from the last three rounds kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-53-an-email-written-from-the-last-three-rounds`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the The map as an email to the deal team kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-54-the-map-as-an-email-to-the-deal-team`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the What has to happen next kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-55-what-has-to-happen-next`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the The findings as JSON kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-56-the-findings-as-json`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the The memo as a PDF kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-57-the-memo-as-a-pdf`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the The memo as Markdown kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-58-the-memo-as-markdown`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the action Press a follow-up under a reply, which sends it as your own message about its own output (`chat-turn.press-a-suggestion`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.make-something-else-from-this | [open](../../answers/chat-thread-make-something-else-from-this.md) |
| the What I should be doing today kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-40-what-i-should-be-doing-today`) | chat-thread.plan-my-day | [open](../../answers/chat-thread-plan-my-day.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.plan-my-day | [open](../../answers/chat-thread-plan-my-day.md) |
| the pull the issues out of a document into a table — the table, with a redline card beside it; for one document, and never made into a review table (conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs, dec.2026-11-30.home-adds-the-review-table-paths) kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.issues-list`) | chat-thread.pull-an-issues-list | [open](../../answers/chat-thread-pull-an-issues-list.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.pull-an-issues-list | [open](../../answers/chat-thread-pull-an-issues-list.md) |
| the A note written for how that firm negotiates kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates`) | chat-thread.read-how-they-negotiate | [open](../../answers/chat-thread-read-how-they-negotiate.md) |
| the A firm we have one round with kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-47-a-firm-we-have-one-round-with`) | chat-thread.read-how-they-negotiate | [open](../../answers/chat-thread-read-how-they-negotiate.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.read-how-they-negotiate | [open](../../answers/chat-thread-read-how-they-negotiate.md) |
| the Redraft a note in my tone kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-43-redraft-a-note-in-my-tone`) | chat-thread.read-my-habits | [open](../../answers/chat-thread-read-my-habits.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.read-my-habits | [open](../../answers/chat-thread-read-my-habits.md) |
| the 6 · Several documents, several playbooks kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-08-6-several-documents-several-playbooks`) | chat-thread.redline-a-batch | [open](../../answers/chat-thread-redline-a-batch.md) |
| the 6b · You say which goes with which kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-09-6b-you-say-which-goes-with-which`) | chat-thread.redline-a-batch | [open](../../answers/chat-thread-redline-a-batch.md) |
| the 6c · Several documents, one playbook kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-10-6c-several-documents-one-playbook`) | chat-thread.redline-a-batch | [open](../../answers/chat-thread-redline-a-batch.md) |
| the 6d · One of them is not ours to mark up kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-11-6d-one-of-them-is-not-ours-to-mark-up`) | chat-thread.redline-a-batch | [open](../../answers/chat-thread-redline-a-batch.md) |
| the 7 · A folder, an archive, a locked file kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-12-7-a-folder-an-archive-a-locked-file`) | chat-thread.redline-a-batch | [open](../../answers/chat-thread-redline-a-batch.md) |
| the 11b · Three drafts against the one we signed kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-21-11b-three-drafts-against-the-one-we-signed`) | chat-thread.redline-a-batch | [open](../../answers/chat-thread-redline-a-batch.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.redline-a-batch | [open](../../answers/chat-thread-redline-a-batch.md) |
| the 1 · Playbook + a file from this laptop kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-01-1-playbook-a-file-from-this-laptop`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 2 · …a file from the repository kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-02-2-a-file-from-the-repository`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 3 · …a file from SharePoint kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-03-3-a-file-from-sharepoint`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 3b · …a Google Drive link kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-04-3b-a-google-drive-link`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 4 · …something you made in an earlier chat kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-05-4-something-you-made-in-an-earlier-chat`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 5 · A playbook that is itself a spreadsheet kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-06-5-a-playbook-that-is-itself-a-spreadsheet`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 5b · A playbook written as a document kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-07-5b-a-playbook-written-as-a-document`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 13 · A draft somebody posted in Slack kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-16-13-a-draft-somebody-posted-in-slack`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 13b · A draft another attorney sent you directly kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-17-13b-a-draft-another-attorney-sent-you-directly`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 10 · A document out of an email kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-18-10-a-document-out-of-an-email`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the Redline the latest document on a ticket kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-37-redline-the-latest-document-on-a-ticket`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the A locked file: its password is asked for kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-59-a-locked-file-its-password-is-asked-for`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the redline a contract against a playbook, and flag what is off-position — the document editor kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.playbook-redline`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.redline-against-a-playbook | [open](../../answers/chat-thread-redline-against-a-playbook.md) |
| the 11 · Their draft against the one we signed kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-19-11-their-draft-against-the-one-we-signed`) | chat-thread.redline-against-a-signed-agreement | [open](../../answers/chat-thread-redline-against-a-signed-agreement.md) |
| the 11c · Two SharePoint links, no playbook kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-20-11c-two-sharepoint-links-no-playbook`) | chat-thread.redline-against-a-signed-agreement | [open](../../answers/chat-thread-redline-against-a-signed-agreement.md) |
| the 11b · Three drafts against the one we signed kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-21-11b-three-drafts-against-the-one-we-signed`) | chat-thread.redline-against-a-signed-agreement | [open](../../answers/chat-thread-redline-against-a-signed-agreement.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.redline-against-a-signed-agreement | [open](../../answers/chat-thread-redline-against-a-signed-agreement.md) |
| the 9 · One document against several playbooks at once kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-14-9-one-document-against-several-playbooks-at-once`) | chat-thread.redline-against-several-playbooks | [open](../../answers/chat-thread-redline-against-several-playbooks.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.redline-against-several-playbooks | [open](../../answers/chat-thread-redline-against-several-playbooks.md) |
| the 8 · One document, then another playbook, then another kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-13-8-one-document-then-another-playbook-then-another`) | chat-thread.run-another-playbook-pass | [open](../../answers/chat-thread-run-another-playbook-pass.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.run-another-playbook-pass | [open](../../answers/chat-thread-run-another-playbook-pass.md) |
| the Where a request stands kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-38-where-a-request-stands`) | chat-thread.say-where-a-request-stands | [open](../../answers/chat-thread-say-where-a-request-stands.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.say-where-a-request-stands | [open](../../answers/chat-thread-say-where-a-request-stands.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.settle-a-clause-reading | [open](../../answers/chat-thread-settle-a-clause-reading.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.settle-a-ripple | [open](../../answers/chat-thread-settle-a-ripple.md) |
| the write a summary of a contract: parties, key terms, dates, obligations, and what differs from the playbook — the document editor kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.summarise-a-contract`) | chat-thread.summarise-a-contract | [open](../../answers/chat-thread-summarise-a-contract.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.summarise-a-contract | [open](../../answers/chat-thread-summarise-a-contract.md) |
| the A summary of every open request kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-42-a-summary-of-every-open-request`) | chat-thread.summarise-every-open-request | [open](../../answers/chat-thread-summarise-every-open-request.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.summarise-every-open-request | [open](../../answers/chat-thread-summarise-every-open-request.md) |
| the Correcting the agent’s memory of you kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-45-correcting-the-agent-s-memory-of-you`) | chat-thread.take-a-correction | [open](../../answers/chat-thread-take-a-correction.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.take-a-correction | [open](../../answers/chat-thread-take-a-correction.md) |
| the Translate one of our templates kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-34-translate-one-of-our-templates`) | chat-thread.translate-a-template | [open](../../answers/chat-thread-translate-a-template.md) |
| the Translate a template somebody sent kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-35-translate-a-template-somebody-sent`) | chat-thread.translate-a-template | [open](../../answers/chat-thread-translate-a-template.md) |
| the Translate, without saying which or into what kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-36-translate-without-saying-which-or-into-what`) | chat-thread.translate-a-template | [open](../../answers/chat-thread-translate-a-template.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.translate-a-template | [open](../../answers/chat-thread-translate-a-template.md) |
| the A locked file: its password is asked for kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-59-a-locked-file-its-password-is-asked-for`) | chat-thread.unlock-a-locked-file | [open](../../answers/chat-thread-unlock-a-locked-file.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.unlock-a-locked-file | [open](../../answers/chat-thread-unlock-a-locked-file.md) |
| the Update a request kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-39-update-a-request`) | chat-thread.update-a-request-from-chat | [open](../../answers/chat-thread-update-a-request-from-chat.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.update-a-request-from-chat | [open](../../answers/chat-thread-update-a-request-from-chat.md) |
| the write a memo on a document, in the house format where one is attached — the document editor, with a redline card beside it kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.memo-from-a-document`) | chat-thread.write-a-memo-on-a-document | [open](../../answers/chat-thread-write-a-memo-on-a-document.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.write-a-memo-on-a-document | [open](../../answers/chat-thread-write-a-memo-on-a-document.md) |
| the Redraft a note in my tone kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-43-redraft-a-note-in-my-tone`) | chat-thread.write-a-note | [open](../../answers/chat-thread-write-a-note.md) |
| the A note when the request is not named kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-44-a-note-when-the-request-is-not-named`) | chat-thread.write-a-note | [open](../../answers/chat-thread-write-a-note.md) |
| the A note written for how that firm negotiates kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates`) | chat-thread.write-a-note | [open](../../answers/chat-thread-write-a-note.md) |
| the A firm we have one round with kind on Every chat journey that can happen, one row each (`kind.chat-flow.flow-47-a-firm-we-have-one-round-with`) | chat-thread.write-a-note | [open](../../answers/chat-thread-write-a-note.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | chat-thread.write-a-note | [open](../../answers/chat-thread-write-a-note.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| chat-thread.c.runs-a-flow | this conversation runs one of the two flows | the handle begins `pb-ses-`, which runs the playbook flow, or `rq-ses-`, which runs the intake flow. Every other handle is answered by the written planner, and no third prefix is tested anywhere | fe:clavia/chat/chatStore.ts "const pbId = pbIdOfThread(threadId)" · fe:clavia/chat/chatStore.ts "const draftId = draftIdOfThread(threadId)" |
| chat-thread.c.there-is-something-to-send | the send button will take what is in the box | words have been typed, or at least one pill is sitting above the box. An empty box with one pill in it sends, and so does a box with words and no pill | fe:clavia/chat/Composer.tsx "const canSend = !!text.trim() \|\| sorted.length > 0" · fe:clavia/chat/Composer.tsx "if (!t && !sorted.length" |

## 9. Always-true rules

#### chat-thread.r.one-conversation-holds-many-things-and-each-card-reopens-its-own · One conversation can hold many documents and outputs, and each card reopens the one it belongs to
**The system shall** let one conversation hold as many documents and outputs as the work needs, and **shall** make every card reopen the thing it belongs to, so a thread that produced a redline, a memo and a table can be returned to any of the three without starting again.

```rule
id: chat-thread.r.one-conversation-holds-many-things-and-each-card-reopens-its-own
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.x.one-thread-holds-three-things]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "4. Multi-document threads: one conversation can hold several documents and artifacts; each card reopens its own."
```

**It is what makes a suggestion's target matter.** Because one thread holds several things at once,
a follow-up has to carry the thing it belongs to rather than act on whatever is open — which is
chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about, and the defect she found three times in the
prototype.

```example
id: chat-thread.x.one-thread-holds-three-things
rules: [chat-thread.r.one-conversation-holds-many-things-and-each-card-reopens-its-own]
case: outside
states: []
given:
  - one conversation in which a redline was made, then a memo on it, then an issues table
when: the lawyer scrolls back and presses the redline's card, then the memo's
then:
  - each card opens the thing it belongs to, not the last thing that was open
  - all three are still in the thread, in the order they were made
  - read back: coming back the next day and pressing any of the three cards opens that thing as it was left
proof: none
```


#### chat-thread.r.a-starter-pill-stages-and-never-runs · A starter pill stages its inputs and fills in a prompt, and runs nothing until the person presses Send
**When** a person presses a starter pill on the home screen, **the system shall** put that pill's inputs into the composer as chips and fill in its prompt, and **shall** run nothing, so what runs is always what the person read and sent.

```rule
id: chat-thread.r.a-starter-pill-stages-and-never-runs
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.x.a-pill-fills-the-composer-and-waits]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "A pill never runs anything by itself: it stages inputs (files, playbook, template, precedents) as chips in the composer and pre-fills a prompt. The user reviews and presses Send."
```

**Why it is a rule and not a detail.** It is what keeps the sixteen pills from being sixteen
buttons that do things: every one of them ends at the same composer, with the same Send, and a
person can change the prompt or take a chip out before sending. It also means the jobs on
[kinds-chat-job.md](../kinds-chat-job.md) are reachable by typing, with no pill involved, which is
why the book names the job and not the pill.

```example
id: chat-thread.x.a-pill-fills-the-composer-and-waits
rules: [chat-thread.r.a-starter-pill-stages-and-never-runs]
case: outside
states: []
given:
  - a lawyer is on the home screen, where the starter pills are
when: they press Redline against playbook, then change the prompt to name a different counterparty, then press Send
then:
  - pressing the pill puts the contract and the playbook in the composer as chips and fills in its prompt, and runs nothing
  - the lawyer's edit stands: what is sent is the prompt as they left it, not the one the pill wrote
  - the job runs only on Send
  - read back: the conversation's first message is the prompt the lawyer sent, with the chips it carried, and there is no turn before it
proof: none
```

#### chat-thread.r.nothing-is-stored · Every conversation lives in the browser and nowhere else
**The system shall** keep the whole list of conversations in one store in the page, with nothing behind it and nothing written down, and **shall** start that list empty every time the app loads — so a conversation started, renamed or deleted in one visit leaves no trace in the next. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.r.nothing-is-stored
ears: ubiquitous
uses: [chat-thread.f.id, chat-thread.f.messages]
cases: []
states: []
status: removed
decision: none
questions: [q.chat-is-not-stored]
examples: [chat-thread.x.nothing-is-stored]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {"
  - fe:clavia/chat/chatStore.ts "threads: [],"
```

This is the fact that shapes the whole part, and it is worth saying what it is not. It is not that
the chat is unfinished in places: it is that there is no record anywhere of a conversation held in
this surface. No call leaves the browser from the chat layer, no store in it carries persistence,
and the code says in its own words that nothing answers
(`fe:clavia/chat/chatStore.ts "There is no model behind this, so"`). What the PM has settled is
only that this surface is the one the product must have, not that it stores anything today.
The requirement that replaces this one is chat-thread.r.a-conversation-is-kept, settled by the PM on
2026-10-29; what it deliberately does not settle is which store carries it. **Removed from the book on
2026-11-20** (chg.2026-11-20.chat-rules-no-proof-can-test): the PM's rule says the opposite, so no proof row tests this one. It stays as the
record of what runs.

#### chat-thread.r.a-conversation-is-kept · A conversation survives a reload, and the store is the developers' to choose
**The system shall** keep a conversation so that it is still there after the page is reloaded, and **shall** leave the choice of what keeps it — a browser store, a row of its own, a row per turn, or the platform's own chat runtime — to whoever builds it, because the requirement is that a conversation is not lost and not that it is held in any particular shape.

```rule
id: chat-thread.r.a-conversation-is-kept
ears: ubiquitous
uses: [chat-thread.f.id, chat-thread.f.messages]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.x.a-conversation-is-kept]
proofs: []
sources:
  - pm:answers.md "a conversation survives a reload: that is the requirement"
  - pm:answers.md "Which shape carries it is the developers' call, not a product decision"
```

**The delegation is part of the answer, not a gap in it.** The PM was offered five shapes and chose
none, saying in terms that which one carries a conversation is the developers' call. So this rule is
deliberately silent on the mechanism, and a reader must not take the recommendation on
q.chat-is-not-stored as the decision: it is what an agent put forward, and it was not what was
taken.

**Nothing in the code does this yet.** The removed chat-thread.r.nothing-is-stored still
describes what runs, and what runs loses every conversation on reload. This rule is the requirement
that replaces it, and the distance between the two is the whole of the work.

**What the choice of store still decides, so that it is weighed and not defaulted.** Whether a turn
gets an id of its own, which is what Retry, Edit, putting one reply in a project and attributing a
price all wait on (chat-turn.r.a-turn-has-no-id); and whether a second person can ever be given
access, which the ownership rule below now requires a mechanism for.

#### chat-thread.r.only-the-starter-may-read-it · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation
**The system shall** let only the person who started a conversation read it, and **shall** give nobody else any route to it — no role, no seat and no membership of the legal team — unless that person has shared it with them; a template's conversation is read as chat-thread.r.a-templates-conversation-is-read-by-its-templates-people says, and a review table's chat as legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people says.

```rule
id: chat-thread.r.only-the-starter-may-read-it
ears: ubiquitous
uses: [chat-thread.f.id]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-27.a-templates-people-read-its-conversation
questions: []
examples: [chat-thread.x.only-the-starter-may-read-it]
proofs: []
sources:
  - pm:answers.md "only the person who started a conversation may read it"
  - pm:answers.md "sharing is a grant the starter makes"
  - pm:answers.md "on a template's conversation the Templates request holds: the template's owner, Legal Admins and the people on its one share list read it, and the owner, Legal Admins and the Editors send as B1.1 says; every other conversation keeps the starter-only rule"
  - pm:request-2026-11-30-review-tables.md "A table has **one chat**, shared by the owner, Edit, Legal Admins and Review people on it."
```

**The second half is the sharper half.** Sharing is a grant the starter makes, so being in the legal
team is not a route in. That rules out the arrangement the code has today, where the list is simply
whatever is in the reader's own page (chat-thread.r.who-may), and it also rules out the easiest
thing to build instead, which is letting any seat read any conversation.

**Since 2026-10-31 the grant has a mechanism**, decided in
dec.2026-10-31.chat-sharing-follows-the-enterprise-chat: the enterprise chat's. Share opens its Share
Chat dialog. It grants a person one of three roles on the chat, Admin, Contributor or Commenter, or
opens it to anyone with the link, and it writes each grant through the platform
(`fe:data/chatShare.ts "post('/api/governance/share', shareRequest(caseId, input.current, input.write))"`).
Each control then follows the right it needs, as there: the composer CREATE, Rename EDIT, Delete
DELETE, Share SHARE and the Comments box COMMENT
(`fe:data/chatShare.ts "return { canSend: may('CREATE'), canComment: may('COMMENT'), canEdit: may('EDIT'), canDelete: may('DELETE'), canShare: may('SHARE') }"`),
so a Commenter reads and comments and does nothing else. A link to a chat the platform will not show
the person opens a new chat, with no message
(`fe:clavia/chat/CaseChatHeader.tsx "else if (denied && !waiting) navigate('/', { replace: true })"`). The header's
presence element is still empty (q.chat-presence-is-empty).

**A template's conversation is read by others the starter never shared it with.** The Templates
request has a template's conversation read by the template's owner, every Legal Admin and the people
shared on the template, and shared by the owner, a chat Admin or a Legal Admin. This rule gave no
role a route in and let only the starter share. Hitansh Chandra settled the two on 2026-11-27
(dec.2026-11-27.a-templates-people-read-its-conversation): on a template's conversation the Templates
request holds, and every other conversation keeps this rule.

#### chat-thread.r.a-templates-conversation-is-read-by-its-templates-people · A template's conversation is read by the template's owner, Legal Admins and its share list
**While** a conversation is a template's conversation (legal-template.f.conversation), or was one when its template was deleted, **the system shall** let the template's owner, every Legal Admin and the people on the template's one share list read it, whether or not they started it, and let the owner, Legal Admins and the Editors send in it, a Commenter reading only; once the template is deleted, those are the people who had it at the delete, who keep it in their History and read and send as before, with no context of the deleted template (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people); every other conversation keeps chat-thread.r.only-the-starter-may-read-it.

```rule
id: chat-thread.r.a-templates-conversation-is-read-by-its-templates-people
ears: state
uses: [chat-thread.f.id, legal-template.f.conversation, legal-template.f.owner, legal-template.f.shared-with, legal-template.r.list-share-and-chat-share-are-one-list]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-27.a-templates-people-read-its-conversation
questions: []
examples: [chat-thread.x.a-legal-admin-reads-a-templates-conversation]
proofs: []
remembers: the people who had the conversation when its template was deleted (its owner, the Legal Admins of that moment and its share list, each with the role they had), a list kept on the conversation at the delete, until the conversation is deleted
sources:
  - pm:answers.md "it stays in the History of the people who had it when the template was deleted, who read and send as before, with no template context"
  - pm:answers.md "on a template's conversation the Templates request holds: the template's owner, Legal Admins and the people on its one share list read it, and the owner, Legal Admins and the Editors send as B1.1 says; every other conversation keeps the starter-only rule"
  - pm:request-2026-11-26-templates.md "The template's owner, Legal Admins, and people shared as Editor (Admin or Contributor in chat share)."
  - pm:request-2026-11-26-templates.md "The above, plus people shared as Commenter. A Commenter reads the conversation but cannot send messages; the box says"
```

A Legal Admin reads a template's conversation without being shared on it, as a Legal Admin is let
into a playbook's chat (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook). After a
delete the template's share list is erased with it, so the conversation keeps its own list of the
people who had it at that moment; a Legal Admin made after the delete is not on it and does not read it. Who may
open it from the template is chat-thread.template-thread.r.who-may.

**A conversation that holds a review table is also a review table chat** (part-10's legal-review-chat):
who reads and sends in it is legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people, and
what a Non-legal person it is shared with sees is legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line.

#### chat-thread.r.pin-unread-and-archive-are-real · Pinning, marking unread and archiving all work, and all survive a reload
**The system shall** let a person pin a conversation, mark one as unread and archive one, and **shall** keep all three on the record so each survives a reload — leaving how each is stored, and how pinning and archiving change the order and the contents of the rail, to whoever builds it.

```rule
id: chat-thread.r.pin-unread-and-archive-are-real
ears: ubiquitous
uses: [chat-thread.f.id]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.x.pin-unread-and-archive-are-real]
proofs: []
sources:
  - pm:answers.md "all three become real and are built"
  - pm:answers.md "how each is stored and sorted is the developers' call"
```

**Three fields' worth of requirement, and not one of them exists.** `interface Thread` declares a
handle, a name, the rail's line of text and the turns, so all three of these need somewhere new to
live, and that is part of the same choice of store as
chat-thread.r.a-conversation-is-kept. Marking unread needs more than a field: it needs to know who
is reading, which the ownership answer now supplies
(chat-thread.r.only-the-starter-may-read-it), and a conversation only one person may read is the
case where a single unread flag is enough.

**What the four menu items become.** Pin is offered twice, from two menus, in the same
word; Mark as unread once; Archive once. In a conversation of the chat store, Mark as unread shows a
message and changes nothing, and since 2026-10-31 both Pins and Archive are drawn off with a reason
(chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold). In a conversation the agent
answers, Pin and Archive already work, on the platform case behind it, and Mark as unread does not. Under this rule each becomes a
control that works, and the duplication is the developers' to resolve along with the storage — the
book does not say whether Pin keeps two homes.

#### chat-thread.r.newest-first · The conversation with the newest message comes first
**When** the rail's History, or the History page in its Most Recent order, lists the person's conversations, **the system shall** put the one whose last message is newest at the top and the rest after it in the same order, so a conversation just written to is the first row of both.

```rule
id: chat-thread.r.newest-first
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.x.newest-first]
proofs: []
sources:
  - pm:request-2026-10-31-chat-history-chargepoint-parity.md "should be latest before"
  - pm:request-2026-10-31-chat-history-chargepoint-parity.md "I want complete parity"
  - fe:data/chatCase.ts "export const BY_LAST_MESSAGE = { field: 'properties_lastFanMessageTime', order: 'DESC' } as const"
  - fe:data/chatCase.ts "SortBy: BY_LAST_MESSAGE, excludePinSpace: true, excludePinAgent: true"
  - fe:data/chatCase.ts "{ key: 'recent', label: 'Most Recent', sortBy: BY_LAST_MESSAGE },"
```

**Rewritten on 2026-10-31 under the PM's own words.** Until then this rule said that this store puts a
new conversation in front of the others and that the rail drew them in that order. The store still
does the first (`fe:clavia/chat/chatStore.ts "set((s) => ({ threads: [thread, ...s.threads] }))"`),
but nothing draws this store's list any more (chat-thread.r.history-lists-only-the-agents-conversations),
and the PM asked for the newest first in the list the rail does draw. The order is asked of the
platform's case list, by the time of each case's last message, and the platform does the sorting.
The Pinned section is not under this rule: the rail asks for it by each case's created time
(`fe:data/chatCase.ts "SortBy: { field: 'cTm', order: 'DESC' }"`), which the code calls the
newest pin and which is in fact the oldest conversation's birth, and the PM said nothing about it.

#### chat-thread.r.history-puts-the-agents-conversations-first · History used to list the agent's conversations first, above this store's
**The system shall** draw the rail's History fold with the person's recent conversations with the Clavia agent at its head — at most twenty read from the platform, none of them pinned or archived, less any whose case belongs to no playbook — and the conversations of this store under them. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.r.history-puts-the-agents-conversations-first
ears: ubiquitous
uses: [chat-thread.f.id, chat-thread.f.title]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [chat-thread.x.history-puts-the-agents-conversations-first]
proofs: []
sources:
  - fe:data/chatCase.ts "export function useRecentCases(limit = 20, { newChat: withNewChat = true }"
```

**This is not what the rail does now.** The History parity pass of 2026-10-31 made the fold one list:
the agent's conversations alone, whatever they are about, with this store's rows and the five written
ones taken out and a conversation from New Chat put in. That is
chat-thread.r.history-lists-only-the-agents-conversations, under a new id, because the old one names
an order between two lists that no longer meet.

#### chat-thread.r.history-lists-only-the-agents-conversations · History is one list, of the person's conversations with the agent
**The system shall** draw the rail's History as one list of the person's conversations with the Clavia agent — the twenty with the newest last message, read from the platform, none of them pinned or archived, whatever playbook they are about or none — with the pinned ones in a Pinned section of their own above it when there are any, and **shall** list none of this store's conversations, neither the five written ones nor any started this visit. It **shall** draw no row until both lists and the read of their cases have answered; then `Your chats will appear here` when the list is empty, nothing at all when the read failed, and a `View all` row under the twenty when the platform has more, which opens the History page.

```rule
id: chat-thread.r.history-lists-only-the-agents-conversations
ears: ubiquitous
uses: [chat-thread.f.id, chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: [q.chat-history-leaves-out-the-chat-store]
examples: [chat-thread.x.history-lists-only-the-agents-conversations]
proofs: []
sources:
  - fe:clavia/Shell.tsx "{!conversations.loading && conversations.recent.map(row)}"
  - fe:clavia/Shell.tsx "Your chats will appear here"
  - fe:clavia/Shell.tsx "{!conversations.loading && conversations.hasMore && ("
  - fe:clavia/Shell.tsx "View all"
  - fe:clavia/Shell.tsx "{conversations.pinned.map(row)}"
  - fe:data/chatCase.ts "export function useRecentCases(limit = 20, { newChat: withNewChat = true }"
  - fe:data/chatCase.ts "const settled = !pinned.isLoading && !recent.isLoading"
  - fe:data/chatCase.ts "loading: !settled || keysLoading,"
```

The PM asked for the order and for complete parity with the enterprise chat; she did not say that
this store's conversations leave the rail. That is the code's call, made to match the enterprise
chat, and it leaves two ways a conversation of this store is reached again: by its address,
or from the screen that made it (a project's chat list, a playbook's Edit with chat). A draft's
conversation from a template's Create Draft has no way back at all once it is left. Asked as
q.chat-history-leaves-out-the-chat-store, and recorded as `f.chat-history-hides-the-chat-store`.

#### chat-thread.r.a-history-row-opens-where-its-conversation-lives · A row opens its conversation beside its playbook, or in the home chat
**When** somebody clicks a row of the rail's History or Pinned, or of the History page, **the system shall** open that conversation where it lives: a conversation about a playbook beside that playbook, on that conversation (`/chat/pb-ses-<playbook>?case=<case>`), and any other — one started from New Chat, say — in the home chat, the agent's copilot resumed on it (`/chat/c/<case>`).

```rule
id: chat-thread.r.a-history-row-opens-where-its-conversation-lives
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.a-history-row-opens-where-its-conversation-lives]
proofs: []
sources:
  - fe:data/chatCase.ts "export const caseRoute = (caseId: string, playbookKey: string | undefined"
  - fe:data/chatCase.ts "playbookKey ? `/chat/pb-ses-${playbookKey}?case=${caseId}` :"
  - fe:App.tsx "/chat/c/:caseId"
  - fe:clavia/home/HomeScreen.tsx "chatId={caseId}"
```

Which playbook a case is about is read from the runtime context its messages carry, in a second read
after the list, so a row is drawn only once that read has answered: a row drawn before it would open
on the home chat and then move. The rail marks the row whose conversation is open, from the `?case=`
of a playbook's address or the path of the home chat's.

#### chat-thread.r.the-history-head-folds-the-list · A click anywhere on the History header folds the list
**When** somebody clicks the rail's History header row anywhere but See All — the word History, the empty space beside it, or the chevron — **the system shall** fold the list shut, or open it again if it was shut.

```rule
id: chat-thread.r.the-history-head-folds-the-list
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.x.the-history-head-folds-the-list]
proofs: []
sources:
  - pm:request-2026-10-31-chat-history-chargepoint-parity.md "even when clicking in empty space, the chat panel should expand collapse"
  - fe:clavia/Shell.tsx "aria-expanded={historyOpen} onClick={() => setHistoryOpen((o) => !o)}"
  - fe:clavia/clavia.css ".rail-section-head .sec-toggle { flex: 1; min-width: 0; text-align: left; }"
```

The word History is a button that fills the row, so the empty space is the same button; the chevron
is a second target for the mouse only, hidden from the keyboard and from screen readers, which reach
the fold through the word.

#### chat-thread.r.history-opens-expanded-every-load · The History list is open on every load
**The system shall** draw the rail's History list open every time the app loads, and **shall not** remember a fold the person made the last time.

```rule
id: chat-thread.r.history-opens-expanded-every-load
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.history-opens-expanded-every-load]
proofs: []
sources:
  - fe:clavia/Shell.tsx "const [historyOpen, setHistoryOpen] = useState(true)"
```

This reverses an earlier fix. The fold used to start shut and then stay the way the person left it,
kept in the browser, because a fold that shut again on every load made the conversations look gone.
The enterprise chat opens every section expanded and saves nothing, and the code now does the same.
The PM asked for the header to fold the list, not for how it starts, so this is the code's call
(`f.chat-history-fold-is-not-remembered`).

#### chat-thread.r.history-shows-no-sample-conversations · History lists only the person's own conversations, never sample ones
**The system shall** list in the rail's History, and on the History page, only conversations the person has held themselves — with the Clavia agent, or started in this visit — and **shall not** list any sample or made-up conversation that nobody held: the chat store **shall** start empty on every load.

```rule
id: chat-thread.r.history-shows-no-sample-conversations
ears: ubiquitous
uses: [chat-thread.f.id, chat-thread.f.title]
cases: [empty]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-no-sample-conversations]
examples: [chat-thread.x.history-shows-no-sample-conversations]
proofs: []
sources:
  - pm:answers.md "These are placeholder chats, not created by user. Please remove this."
```

Added on 2026-11-12 for LB-625. Until then the chat store started with five written sample
conversations, made for the prototype so the app could be read without waiting for a run — Acme's
liability cap, Brightline's renewal, Northwind's change of control, Harbor Retail's DPA and SLA credits
under German law — and the rail listed them under the person's own as if they had been held. Nobody
had held them. With them gone, a person with no conversations sees `Your chats will appear here`.

#### chat-thread.r.see-all-opens-the-history-page · See All opens the History page
**When** somebody presses See All beside History in the rail, **the system shall** open the History page.

```rule
id: chat-thread.r.see-all-opens-the-history-page
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.x.see-all-opens-the-history-page]
proofs: []
sources:
  - pm:request-2026-10-31-chat-history-chargepoint-parity.md "clicking on see all, the history page should open just like chargepoint"
  - pm:answers.md "a History screen is built"
  - fe:clavia/Shell.tsx "onClick={() => navigate('/history')}"
  - fe:App.tsx "element={<HistoryScreen />}"
```

#### chat-thread.r.the-history-page-lists-every-conversation · The History page lists every conversation, pinned ones first
**When** somebody opens the History page, **the system shall** show the heading History, the line `Find all your chat history here`, a search box and a sort button, then a Pinned table when the person has pinned any conversation and a Recents table of the rest, each with the columns CHAT and TIME & DATE, and **shall** list in them every conversation the person may see with the Clavia agent, not archived, in the chosen order; a row opens its conversation as the rail's row does, and on hover its age gives way to a ⋮ that opens Rename and Delete.

```rule
id: chat-thread.r.the-history-page-lists-every-conversation
ears: event
uses: [chat-thread.f.id, chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.the-history-page-lists-every-conversation]
proofs: []
sources:
  - fe:clavia/history/HistoryScreen.tsx "History</h1>"
  - fe:clavia/history/HistoryScreen.tsx "Find all your chat history here"
  - fe:clavia/history/HistoryScreen.tsx "{pinnedRows.rows.length > 0 && <HistoryTable label="
  - fe:clavia/history/HistoryScreen.tsx "Recents"
  - fe:data/chatCase.ts "includeAllChats: true,"
  - fe:data/chatCase.ts "export const HISTORY_PINNED_LIMIT = 2000"
```

`includeAllChats` is what the enterprise chat's own History page sends for its "All" filter: every
kind of chat the agent has (its agent chats, routines and artifacts), not other people's chats.
Who may see a chat is its grants (chat-thread.r.only-the-starter-may-read-it), so a chat shared
with the reader is listed and nobody else's is (`f.chat-history-reads-all-chats`). The Pinned table is read whole, up to 2000, in one read.

#### chat-thread.r.the-history-page-reads-thirty-at-a-time · Recents comes thirty at a time
**While** the History page's Recents table is on screen, **the system shall** read it thirty conversations at a time, read the next thirty when its end comes within reach of the screen, show the ring with the words `Loading more…` beside it, while it does, and stop when the platform says there are no more; a new sort or a new search **shall** start the list again from its first thirty, leaving the rows it had on screen, faded, until the new ones land.

```rule
id: chat-thread.r.the-history-page-reads-thirty-at-a-time
ears: state
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.the-history-page-reads-thirty-at-a-time]
proofs: []
sources:
  - fe:data/chatCase.ts "export const HISTORY_PAGE = 30"
  - fe:data/chatCase.ts "getNextPageParam: (last) => (pinned || last.next.every((o) => o == null) ? undefined : last.next),"
  - fe:clavia/history/HistoryScreen.tsx "const io = new IntersectionObserver((seen) => seen.some((s) => s.isIntersecting) && loadMore(), { rootMargin: '200px' })"
  - fe:clavia/history/HistoryScreen.tsx "Loading more…"
  - fe:clavia/history/HistoryScreen.tsx "data-stale={pinned.searching || recent.searching || undefined}"
```

#### chat-thread.r.the-history-page-sorts-four-ways · The History page sorts four ways, and starts on Most Recent
**When** somebody picks an order from the History page's sort menu, **the system shall** list both tables again in that order — Most Recent (newest last message first), Oldest First (oldest last message first), A to Z or Z to A (by the conversation's name) — tick the one chosen and show its name on the button; the page **shall** start on Most Recent every time it opens and remember no choice.

```rule
id: chat-thread.r.the-history-page-sorts-four-ways
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.the-history-page-sorts-four-ways]
proofs: []
sources:
  - fe:data/chatCase.ts "{ key: 'oldest', label: 'Oldest First', sortBy: { field: 'properties_lastFanMessageTime', order: 'ASC' } },"
  - fe:data/chatCase.ts "{ key: 'az', label: 'A to Z', sortBy: { field: 'properties_subject', order: 'ASC' } },"
  - fe:data/chatCase.ts "{ key: 'za', label: 'Z to A', sortBy: { field: 'properties_subject', order: 'DESC' } },"
  - fe:clavia/history/HistoryScreen.tsx "const [sort, setSort] = useState<HistorySort>('recent')"
  - fe:clavia/history/HistoryScreen.tsx "items={HISTORY_SORTS.map((s) => ({ label: s.label, tick: s.key === sort, run: () => setSort(s.key) }))}"
```

Most Recent is chat-thread.r.newest-first, which the PM decided. The other three, and that the Pinned
table follows the same order on this page while the rail's Pinned section does not, are the code's.

#### chat-thread.r.the-history-page-search · The search box narrows both tables to what matches
**When** somebody types in the History page's search box, **the system shall** wait until the typing has stopped for 300 milliseconds, then ask for both tables again narrowed by what was typed, blank space at each end dropped, and show under each matching row's name the words of the message that matched, with the platform's `**` marks taken out; when nothing matches it **shall** say `No chats match “<what was typed>”.`, and an emptied box **shall** bring back the whole list in the chosen order.

```rule
id: chat-thread.r.the-history-page-search
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.the-history-page-search]
proofs: []
sources:
  - fe:clavia/history/HistoryScreen.tsx "const SEARCH_WAIT_MS = 300"
  - fe:data/chatCase.ts "...(q ? { searchQuery: q } : {}),"
  - fe:data/chatCase.ts "export const unmark = (s: string | undefined) => (s ? s.replace(/\*\*/g, '')"
  - fe:clavia/history/HistoryScreen.tsx "{search ? `No chats match “${search}”.` : 'Your chats will appear here'}"
```

#### chat-thread.r.a-chats-age-is-said-short · A row's age is short: Just now, then 5m ago, 2h ago, 3d ago
**The system shall** show in the History page's TIME & DATE column how long ago the conversation last moved: `Just now` under a whole minute, and after that the distance in whole units with one letter or two and `ago` — `21m ago`, `2h ago`, `3d ago`, `2mo ago`, `1y ago` — and nothing when the list gives no time. The rail's rows show no time at all.

```rule
id: chat-thread.r.a-chats-age-is-said-short
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.a-chats-age-is-said-short]
proofs: []
sources:
  - fe:clavia/history/chatAge.ts "const UNITS: Record<string, string> = { xSeconds: 's', xMinutes: 'm', xHours: 'h', xDays: 'd', xWeeks: 'w', xMonths: 'mo', xYears: 'y' }"
  - fe:clavia/history/chatAge.ts "return isJustNow(at, now) ? 'Just now' : `${chatAgeDistance(at, now)} ago`"
  - fe:data/chatCase.ts "export const caseMovedAt = (c: ChatCase) => Math.max(c.lastFanMessageTime ?? 0, c.modifiedTime ?? 0) || c.createdTime"
  - fe:data/chatCase.ts "the last message's time, which the list carries and the order sorts on"
```

**The age and the order are taken from two different times.** The list is sorted by each
conversation's last message, and a row's age is the later of that time and the case's last change, so
a conversation renamed this minute reads `Just now` in a list that still puts it where its last
message was (`f.chat-age-is-not-the-sort-time`). Until 2026-10-31 the rail printed a time today or a
date before beside each agent row; it prints nothing now.

#### chat-thread.r.the-history-page-says-what-it-is-waiting-for · The History page says why it shows no rows
**While** the History page has no rows to show, **the system shall** say why, in one line: `Loading your chats…` until both lists, and which playbook each row is about, have been read; `Chat history is not available in this workspace.` when the workspace has no case list to read; `Your chats could not be loaded. Try again in a moment.` when both reads failed; and `Your chats will appear here` when the person has no conversation, or the search line of chat-thread.r.the-history-page-search when a search matched none.

```rule
id: chat-thread.r.the-history-page-says-what-it-is-waiting-for
ears: state
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.the-history-page-says-what-it-is-waiting-for]
proofs: []
sources:
  - fe:clavia/history/HistoryScreen.tsx "Loading your chats…"
  - fe:clavia/history/HistoryScreen.tsx "Chat history is not available in this workspace."
  - fe:clavia/history/HistoryScreen.tsx "Your chats could not be loaded. Try again in a moment."
  - fe:clavia/history/HistoryScreen.tsx "const failed = pinned.failed && recent.failed"
```

Only both reads failing is said. When one of the two fails and the other answers, the page shows the
one that answered and says nothing about the other.

#### chat-thread.r.a-row-menu-pins-renames-and-deletes · A listed conversation's menu pins, renames and deletes it
**When** somebody opens the menu of a listed conversation — the ⋯ that shows on hover on a rail row, or the ⋮ on a History page row — **the system shall** offer Pin, or Unpin on a pinned one, on the rail only; then Rename; then, under a rule, Delete. Pin and Unpin **shall** write the conversation's case at once and say `Chat pinned.` or `Chat unpinned.`; Rename **shall** open the Rename Chat dialog; Delete **shall** ask first. While one write from these menus is running, another **shall** do nothing.

```rule
id: chat-thread.r.a-row-menu-pins-renames-and-deletes
ears: event
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.a-row-menu-pins-renames-and-deletes]
proofs: []
sources:
  - fe:clavia/history/chatRowActions.tsx "? { label: 'Unpin', icon: 'pin' as const, run: () => void act(() => actions.unpin(row.caseId), 'Chat unpinned.', 'This chat could not be unpinned.') }"
  - fe:clavia/history/chatRowActions.tsx ": { label: 'Pin', icon: 'pin' as const, run: () => void act(() => actions.pin(row.caseId), 'Chat pinned.', 'This chat could not be pinned.') },"
  - fe:clavia/history/chatRowActions.tsx "[{ label: 'Rename', icon: 'rename' as const, run: () => setRenaming(row) }]"
  - fe:clavia/history/chatRowActions.tsx "{ label: 'Delete', icon: 'trash' as const, danger: true, run: () => setDeleting(row) }"
  - fe:clavia/history/chatRowActions.tsx "if (busy.current) return"
  - fe:clavia/Shell.tsx "const rowMenu = useChatRowMenu({ withPin: true, onGone: (caseId) => caseId === openCase && navigate('/') })"
```

These write the platform case behind an agent conversation, not a record of this thing, which is why
no action page of this book carries them. The enterprise chat's menu also has Mark as read or unread
and the project items; this one leaves them out, as nothing here is behind them. The History page's
menu leaves Pin out, to match the enterprise chat's page. A second write refused while one runs says
nothing, so a second press looks lost. A rename from a row is the same dialog as the header's, and
renames the case (chat-thread.rename.r.the-menu-item-only-opens-the-box).

#### chat-thread.r.deleting-a-listed-chat-is-for-ever · Delete chat erases the conversation and its messages for good, and an already-gone chat is said to be gone
**When** somebody confirms `Delete chat` on a listed conversation — the question reads `This will permanently delete this chat and its messages. This can’t be undone.`, and the same question is the open conversation's own title-menu Delete on the playbook, request and home chats — **the system shall** delete the platform case behind it, say `Chat deleted.`, read every list again, and, when it was deleted from the rail while it was the conversation on screen, move to New Chat; when the delete comes back as a failure and a read of that chat finds no case, because another tab deleted it first, **the system shall** say `This chat is already gone.` instead, read every list again and move off the conversation, while a read that finds the chat, or one that fails, **shall** leave the platform's own failure sentence; Cancel, Escape or a click outside the question **shall** delete nothing.

```rule
id: chat-thread.r.deleting-a-listed-chat-is-for-ever
ears: event
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so
questions: [q.chat-history-delete-is-permanent]
examples: [chat-thread.x.deleting-a-listed-chat-is-for-ever]
proofs: [proof.chat-delete-a-chat-already-gone-says-so]
sources:
  - fe:clavia/history/chatRowActions.tsx "export const DELETE_CHAT_TITLE = 'Delete chat'"
  - fe:clavia/history/chatRowActions.tsx "export const DELETE_CHAT_LEAD = 'This will permanently delete this chat and its messages. This can’t be undone.'"
  - fe:clavia/history/chatRowActions.tsx "await actions.remove(caseId)"
  - fe:clavia/history/chatRowActions.tsx "'Chat deleted.',"
  - fe:clavia/history/chatRowActions.tsx "return CHAT_ALREADY_GONE"
  - fe:clavia/chat/caseControls.tsx "await actions.remove(caseId)"
  - fe:data/chatCase.ts "export const CHAT_ALREADY_GONE = 'This chat is already gone.'"
  - fe:data/chatCase.ts "export const deleteParameters = (caseId: string) => ({ object_type: CASE_OBJECT, entityId: caseId })"
```

The PM did not say a chat's delete is for good; the enterprise chat's is, and the code copies it.
Deleting data is a one-way door, so it is asked as q.chat-history-delete-is-permanent, and the
answer she gave on 2026-11-18 settles it. The two delete decisions in this book,
dec.2026-10-28.delete-is-a-hard-delete and dec.2026-10-30.delete-is-reversible-for-now, are about a
request, not a chat, and neither reaches this.

**What the screen says when the chat is already gone** is
dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so, engineering's call on 2026-11-30: a
conversation whose row another tab already deleted leaves a stale row behind, and a second delete of
it comes back as a failure, whose raw platform words name an internal URL and a request id instead of
what happened. Both delete paths read the chat again by the id they were aimed at and say
`This chat is already gone.` when that read lands and finds no case, read every list again and leave
the conversation; a read that finds the chat, or one that fails, keeps the platform's own sentence,
which is the refusal a person may really have earned.
conv.deleted-link.r.a-deleted-link-reads-as-deleted is the PM answer behind this, and
qa.flow.chat-threads.delete-not-found-stale-row is the case that checks it.

#### chat-thread.r.the-lists-are-read-again · The lists are read again when a conversation may have moved
**When** the browser window comes back into focus, the agent starts or stops answering, a conversation is opened that the rail's lists do not hold yet, or a pin, rename or delete has been written, **the system shall** read the rail's lists and the History page's again, so a conversation just started or just written to takes its place at the top; for a conversation opened and not listed it **shall** do this once, so a read that still lacks it does not repeat.

```rule
id: chat-thread.r.the-lists-are-read-again
ears: event
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.the-lists-are-read-again]
proofs: []
sources:
  - fe:data/chatCase.ts "refetchOnWindowFocus: true"
  - fe:clavia/assistant/ClaviaCopilot.tsx "if (!on) void reread()"
  - fe:clavia/chat/generatingChange.ts "if (gate.current(generating)) latest.current(generating)"
  - fe:clavia/Shell.tsx "if (!openCase || listed || conversations.loading || rereadFor.current === openCase) return"
  - fe:data/chatCase.ts "queryClient.invalidateQueries({ predicate: (q) => isCaseListQuery(q.queryKey, list) }),"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "if (!on) void reread(PLAYBOOK_CHAT_TAG)"
```

#### chat-thread.r.meta-is-the-word-now-for-ever · The line that stood for a time never moves, and nothing draws it now
**The system shall** write into each conversation, when it is made, a piece of text that stands where a time would go and is never written again — the word `now` for every conversation the app itself makes — and since 2026-10-31 **shall** draw it nowhere, because the rail no longer lists this store's conversations.

```rule
id: chat-thread.r.meta-is-the-word-now-for-ever
ears: ubiquitous
uses: [chat-thread.f.meta]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.x.meta-is-the-word-now-for-ever]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "meta: 'now'"
  - fe:clavia/chat/chatStore.ts "meta: 'now',"
  - fe:clavia/projects/ProjectPage.tsx "meta: 'now',"
  - fe:clavia/templates/use/UseTemplatePage.tsx "meta: 'now',"
```

Until 2026-10-31 the rail printed it beside each of this store's rows, so the rail could not tell a
conversation held a minute ago from one held an hour ago. The rail no longer lists them, and nothing
else reads the field.

It is filed for the developers as `f.chat-thread-meta-is-a-literal` rather than asked as a product
question, because no option is in doubt: a list ordered by recency needs the moment, and the field
holds a rendered phrase instead.

#### chat-thread.r.chat-does-what-the-ai-flows-do · A conversation reaches whatever Submit with AI and Build with AI reach
**The system shall** let a person get done from a conversation whatever they could get done through Submit with AI on Intake or Build with AI on Playbooks: building a request and submitting it to legal, and building a playbook with its clauses. What chat builds is what those flows build — the same request part-4 describes, made by the same action, and the same playbook part-2 describes — so chat is another way in and not a second flow or a second store.

```rule
id: chat-thread.r.chat-does-what-the-ai-flows-do
ears: ubiquitous
uses: [chat-thread.f.messages]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-chat-does-what-the-ai-flows-do]
examples: [chat-thread.x.a-playbook-built-from-a-conversation]
proofs: []
sources:
  - pm:request-2026-11-11-chat-matches-the-ai-flows.md "whatever can be done through the submit with ai or build with ai features in playbook and intake can be done through chat as well"
  - pm:answers.md "whatever Submit with AI on Intake and Build with AI on Playbooks can do, a conversation can do as well"
```

This widens her answer of 2026-10-29, which reached intake alone
(pm:request-2026-10-29-chat.md "chat also has the ability to take intake request"), to Build with AI
as well, and makes it parity rather than one more thing chat happens to do. It does not move either
doorway: Submit with AI still opens the agent and Build with AI still starts from Playbooks. How a
person reaches either flow from inside a conversation is the open
q.chat-thread-how-chat-reaches-the-ai-flows — today a flow is picked by the conversation's handle
alone (chat-thread.ask.r.dispatch-is-by-prefix), which cannot choose one inside a conversation
already running, so this rule is owed a way in (f.2026-11-11-chat-cannot-reach-build-with-ai).

```example
id: chat-thread.x.a-playbook-built-from-a-conversation
rules: [chat-thread.r.chat-does-what-the-ai-flows-do]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana is in a conversation and wants the supplier playbook built, rather than starting from Playbooks
when: Ana asks for it there
then:
  - she gets what Build with AI would have given her: a playbook with its clauses, hers to publish
  - it is the same playbook part-2 describes, in the same store, not a copy the chat keeps
  - today nothing in a running conversation can reach that flow, which is the gap and not the rule
proof: none
```

```question
id: q.chat-thread-chat-does-what-the-ai-flows-do
blocks: [chat-thread.r.chat-does-what-the-ai-flows-do]
ask: Does a conversation reach everything Submit with AI and Build with AI reach, or is chat the lesser surface with the two flows kept to their own doorways?
options: [chat reaches whatever both flows reach: a request submitted to legal, and a playbook with its clauses; chat takes an intake request only, as her answer of 2026-10-29 had it; the two flows stay at their own doorways and chat reaches neither]
recommended: chat takes an intake request only, as her answer of 2026-10-29 had it
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: chat reaches both — pm:request-2026-11-11-chat-matches-the-ai-flows.md "whatever can be done through the submit with ai or build with ai features in playbook and intake can be done through chat as well". Apoorva Ankit, in chat, 2026-11-11, widening her own answer of 2026-10-29 from intake alone to Build with AI as well. Neither doorway moves
```

#### chat-thread.r.when-the-words-are-read-wrongly · A reading that is not plain is asked about before anything runs
**When** a message arrives whose words do not plainly pick one flow, **the system shall** ask the person which they meant and run nothing until they have said, so a reading that misses creates no request, no playbook and nothing else to undo.
```rule
id: chat-thread.r.when-the-words-are-read-wrongly
ears: event
uses: [chat-thread.f.messages]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-when-the-words-are-read-wrongly]
examples: [chat-thread.x.the-words-are-taken-for-the-wrong-flow]
proofs: []
sources:
  - pm:answers.md "ask which they meant before the flow runs, whenever the reading is not plain"
  - pm:answers.md "How the words are read, and what happens when they are read wrongly, is not settled by this answer"
```

```example
id: chat-thread.x.the-words-are-taken-for-the-wrong-flow
rules: [chat-thread.r.when-the-words-are-read-wrongly]
case: bad-input
states: []
given:
  - Ana writes "I need the supplier terms sorted out" in a conversation
when: Clavia cannot tell from those words whether she wants a request or a playbook
then:
  - Clavia asks her which she meant, before any flow runs
  - nothing is made while she has not answered: no draft request for legal to see, and no draft playbook
  - once she says a playbook, the playbook flow takes the message in that same conversation
  - read back: Intake and Playbooks hold nothing new from the first message
proof: none
```

```question
id: q.chat-thread-when-the-words-are-read-wrongly
blocks: [chat-thread.r.when-the-words-are-read-wrongly]
ask: The words of a message now pick the flow. When the reading misses — a person asking for a playbook is taken into intake — what should happen?
options: [ask which they meant before the flow runs, whenever the reading is not plain; run the flow the words were read as, and let the person say it was wrong and send it back; run it, and leave whatever it made for the person to delete]
recommended: ask which they meant before the flow runs, whenever the reading is not plain
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "ask which they meant before the flow runs, whenever the reading is not plain". So nothing is created from a reading that is not plain: Clavia stops and asks which flow the person meant, and only runs one when they have said. A wrong reading therefore leaves nothing to undo - no draft request for legal to see, no draft playbook - and the cost she accepted is a question put to people whose wording was fine all along
```

#### chat-thread.r.how-chat-reaches-the-ai-flows · The words of the message pick the flow
**When** a person writes in a conversation, **the system shall** read what they asked for and let the flow that does it answer — a message asking for a playbook is taken by the playbook flow, one asking for a request by the intake flow — whatever handle the conversation was started on, so one conversation may do both in turn and nobody is sent to start again somewhere else. This is what replaces picking a flow by the handle alone (chat-thread.ask.r.dispatch-is-by-prefix), which cannot choose inside a conversation already running.

```rule
id: chat-thread.r.how-chat-reaches-the-ai-flows
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-how-chat-reaches-the-ai-flows]
examples: [chat-thread.x.asking-for-a-playbook-mid-conversation]
proofs: []
sources:
  - pm:answers.md "the words of the message pick the flow: a person asks for what they want in any conversation and the right flow takes it"
```

```example
id: chat-thread.x.asking-for-a-playbook-mid-conversation
rules: [chat-thread.r.how-chat-reaches-the-ai-flows]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana is part way through a conversation on the planner's handle, having just asked about a deal
when: Ana asks it to build the supplier playbook
then:
  - her words are what decide: the playbook flow takes the message, in that same conversation
  - asking for a request next takes her to intake in the same conversation, without starting another
  - today the handle decides and nothing else can, so the ask falls through to the planner, which is the gap and not the rule
proof: none
```

```question
id: q.chat-thread-how-chat-reaches-the-ai-flows
blocks: [chat-thread.r.how-chat-reaches-the-ai-flows]
ask: How does a person reach the intake or the playbook flow from inside a conversation? Dispatch is by the conversation's handle today, which cannot pick a flow in a conversation already running.
options: [the words of the message pick the flow; a pill or a suggestion the person presses picks it; a new conversation is started on the right handle, as dispatch works today]
recommended: the words of the message pick the flow
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the words of the message pick the flow — pm:answers.md "the words of the message pick the flow: a person asks for what they want in any conversation and the right flow takes it". Apoorva Ankit, in chat, 2026-11-11, over a pill the person presses and over starting a fresh conversation on the right handle. So one conversation may build a playbook and then a request without being sent anywhere else. How the words are read, and what a reading that misses does, she did not settle: q.chat-thread-when-the-words-are-read-wrongly
```

#### chat-thread.r.who-may · Anyone with the app open may read, rename and delete any conversation
**The system shall** let whoever has the app open open, rename and delete every conversation in the list, and **shall** check nothing before it does — no conversation records whose it is, no role is read, and no call leaves the page for anything to check. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.r.who-may
ears: ubiquitous
uses: [chat-thread.f.id]
cases: [who-may]
states: []
status: removed
decision: none
questions: [q.chat-conversation-ownership]
examples: [chat-thread.x.who-may]
proofs: []
sources:
  - fe:clavia/chat/types.ts "id: string"
  - fe:clavia/chat/types.ts "title: string"
  - fe:clavia/chat/types.ts "meta: string"
  - fe:clavia/chat/types.ts "messages: Message[]"
  - fe:clavia/chat/chatStore.ts "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"
  - fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"
```

**This rule is removed from the book (2026-11-20, chg.2026-11-20.chat-rules-no-proof-can-test), and stays as a record of what runs.** What the product
must do is chat-thread.r.only-the-starter-may-read-it: the starter alone may read a conversation, and
nobody else without a grant from them. Storing conversations without that would be this rule again
on a database instead of in a page, which is the one outcome the ownership answer rules out.

There is no hole here to close **yet**, because there is nothing to reach: the list is in the
reader's own page and holds only what they themselves put there. That is the only thing protecting
it, and it stops protecting anything the moment a conversation is kept.

#### chat-thread.r.the-screens-follow-the-persons-own-access · The screens show a person only what their own account was given
**The system shall** draw every screen for the signed-in person from the teams and access their own platform account was given, and from nothing else; the rail **shall** have no switch that makes the screens treat a person as a legal admin, or as anybody they are not.

```rule
id: chat-thread.r.the-screens-follow-the-persons-own-access
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-no-legal-admin-switch]
examples: [chat-thread.x.a-lawyer-sees-no-legal-admin-switch]
proofs: []
sources:
  - pm:answers.md "Please remove this toggle and keep permissions according to assigned user role as was done before."
```

Until Atlas LB-622 the rail's foot carried a Legal admin switch, a developer's convenience that made
the screens draw a legal admin's controls for whoever turned it on, in that tab (it had the row
screen.rail.legal-admin). The server never trusted it, but the screens did, so a lawyer or a
requester saw controls their role does not give them. The switch is gone; its row stays, saying so.

#### chat-thread.r.who-may-run-a-job · Anyone who can open what a chat job needs may run it, and what they get is bounded by what they could already open
**When** a person presses Send on a message that starts a chat job, **the system shall** run that job for them whoever they are, and **shall** bound what it reads and what it hands back by what that person could already open, so the document and playbook permissions do the gating.

```rule
id: chat-thread.r.who-may-run-a-job
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-02.any-signed-in-person-may-run-a-chat-job
level: edge
questions: []
examples: [chat-thread.x.a-requester-runs-a-job-on-what-they-can-open]
proofs: []
sources:
  - pm:answers.md "anyone who can open what it needs: what they get is bounded by what they could already open, so the document and playbook permissions do the gating"
```

**No job has a gate of its own, which is the whole of what she settled.** Asked who may run the
redline, the pack, an edit, a summary, a memo, an issues list and a comparison, Apoorva Ankit said on
2026-12-02 that anyone who can open what a job needs may run it, and that the document and playbook
permissions do the gating. So there is no list of roles on any job page, and a requester who can open
a document may run a job over it. What this rule does not say is anything about the screens or the
conversation: who may read a conversation at all is chat-thread.r.only-the-starter-may-read-it, and
what the screens draw for a person is chat-thread.r.the-screens-follow-the-persons-own-access.

**Where the permission is checked is a different question, and it is not answered.** Her words put
the gating on the document and playbook permissions and say nothing about where that gating runs. A
permission checked only in the browser is this repo's most repeated bug, so the question stays open:
q.chat-thread-a-job-checks-who-may-on-the-server asks whether the server checks, on every call a job
makes, that this person may write in the conversation and may open each thing the job reads. It is a
one-way door at edge level, it waits by default, and it needs her. This rule is written so that it
does not pretend to answer it: it says what bounds the result, not what enforces the bound.

```example
id: chat-thread.x.a-requester-runs-a-job-on-what-they-can-open
rules: [chat-thread.r.who-may-run-a-job]
case: who-may
states: []
given:
  - Mo is a requester, not on the legal team, who can open one agreement and the playbook it was reviewed against
  - a second agreement on the same request is one Mo cannot open
when: Mo asks for a summary of each of the two
then:
  - the job runs for Mo on the agreement he can open, with no role checked anywhere and nothing saying the job is for legal
  - the job hands him back nothing drawn from the agreement he cannot open
  - a lawyer who can open both gets both, from the same job and the same words
  - nothing on this page says where that bound is enforced; that is q.chat-thread-a-job-checks-who-may-on-the-server
proof: none
```

```example
id: chat-thread.x.nothing-is-stored
rules: [chat-thread.r.nothing-is-stored]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana has started two conversations of her own this visit, and has renamed one of them
when: Ana reloads the page
then:
  - her two conversations are gone, and nothing anywhere records that they happened
  - no conversation of this store is in History, as on a machine that has never opened the app
proof: none
```

```example
id: chat-thread.x.pin-unread-and-archive-are-real
rules: [chat-thread.r.pin-unread-and-archive-are-real]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana has one conversation she keeps coming back to, one she has not finished reading, and one she is done with
when: Ana pins the first, marks the second unread, archives the third, and reloads the page
then:
  - the first is still pinned, the second still reads as unread, and the third is still out of the rail's main list
  - nothing in this book says where the rail puts a pinned conversation, or where an archived one goes, or how either is stored
  - in a conversation of the chat store none of this happens today: Mark as unread shows a message, both Pins and Archive cannot be picked, and the record has no field for any of them
proof: none
```

```example
id: chat-thread.x.a-conversation-is-kept
rules: [chat-thread.r.a-conversation-is-kept]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana holds a conversation about Acme's cap and renames it Acme cap
when: Ana closes the tab, comes back the next morning and opens the app
then:
  - the conversation is there, under the name she gave it, with every turn in it
  - nothing in this book says whether that was a browser store, one row, a row per turn or the platform's chat runtime
  - today none of this happens: the conversation is gone
proof: none
```

```example
id: chat-thread.x.a-legal-admin-reads-a-templates-conversation
rules: [chat-thread.r.a-templates-conversation-is-read-by-its-templates-people]
case: who-may
states: []
given:
  - Ana started the New Chat in which Clavia described "Mutual NDA (UK)", which Roger Bennett owns; Ana never shared the chat
  - Asha is a Legal Admin who is on no share list of it; Matt Rivera is on its share list as Commenter
  - Ana also has a conversation about termination that is no template's
when: Asha and Matt open the template's conversation, and Asha looks for Ana's termination conversation
then:
  - Asha reads the template's conversation and may send in it; Matt reads it and cannot send
  - Asha has no route to the termination conversation, which only Ana reads until she shares it
  - read back: Asha reloads History from the template and the template's conversation opens again
proof: none
```

```example
id: chat-thread.x.only-the-starter-may-read-it
rules: [chat-thread.r.only-the-starter-may-read-it]
case: who-may
states: []
given:
  - Ana started a conversation in which she asked what the company would concede on termination
  - Roger is a lawyer on the same team, and actor.link-guesser is Mo, who has a seat and no part in it
when: Roger looks for it, Mo guesses its address, and then Ana shares it with Roger
then:
  - Roger cannot reach it before she shares it, and being in the legal team gives him no route to it
  - Mo cannot reach it at all
  - after she shares it, Roger can read it and Mo still cannot
  - none of this is built: Share opens a dialog whose choices stay in Ana's browser and give nobody access, so there is no way for her to make that grant today
proof: none
```

```example
id: chat-thread.x.newest-first
rules: [chat-thread.r.newest-first]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana has three conversations with the agent, Brightline, Kestrel and Acme, last written to in that order, so Acme's last message is the newest
when: she asks one more thing in the Brightline conversation and opens the rail
then:
  - Brightline is the first row of History, then Acme, then Kestrel
  - the History page, on Most Recent, lists its Recents in the same order
proof: none
```

```example
id: chat-thread.x.history-puts-the-agents-conversations-first
rules: [chat-thread.r.history-puts-the-agents-conversations-first]
case: n/a: an always-true rule, not a case
states: []
given:
  - this is the behaviour before 2026-10-31, kept with its removed rule
  - Ana has pinned one conversation about the DPA playbook, has two more about the SaaS playbook, and has asked one question from New Chat
  - History also holds the five written conversations of this store
when: Ana loads the app and opens the History fold
then:
  - the five written conversations are there at once
  - a moment later the DPA conversation appears under Pinned, and the two SaaS conversations appear together at the head of History, above the five
  - the New Chat question has no row at all
proof: none
```

```example
id: chat-thread.x.history-lists-only-the-agents-conversations
rules: [chat-thread.r.history-lists-only-the-agents-conversations]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana has pinned one conversation about the DPA playbook, has two more about the SaaS playbook, and has asked one question from New Chat
  - this visit she also pressed Ask Clavia on the Acme Corp vault
when: Ana loads the app
then:
  - for a moment History shows no row and no line
  - then the DPA conversation is under Pinned, and History lists the New Chat question and the two SaaS conversations, newest message first
  - the vault's conversation has no row
  - there is no View all row, because she has fewer than twenty
proof: none
```

```example
id: chat-thread.x.a-history-row-opens-where-its-conversation-lives
rules: [chat-thread.r.a-history-row-opens-where-its-conversation-lives]
case: n/a: a plain behaviour, not a case
states: []
given:
  - History lists a conversation about the SaaS playbook and one Ana started from New Chat
when: she clicks the SaaS row, and then the New Chat row
then:
  - the first opens beside the SaaS playbook, on that conversation, and its row is marked as the open one
  - the second opens in the home chat at /chat/c/ and its case, with its earlier turns, and its row is marked instead
proof: none
```

```example
id: chat-thread.x.the-history-head-folds-the-list
rules: [chat-thread.r.the-history-head-folds-the-list]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the rail's History list is open
when: Ana clicks the empty space between the word History and See All, and then clicks the chevron
then:
  - the first click folds the list shut
  - the second opens it again
  - neither opens the History page
proof: none
```

```example
id: chat-thread.x.history-opens-expanded-every-load
rules: [chat-thread.r.history-opens-expanded-every-load]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana folded the rail's History list shut yesterday
when: she opens the app today
then:
  - the History list is open
proof: none
```

```example
id: chat-thread.x.history-shows-no-sample-conversations
rules: [chat-thread.r.history-shows-no-sample-conversations]
case: empty
states: []
given:
  - Ana has never talked to the Clavia agent and has started nothing this visit
when: Ana loads the app and opens the History page from See All
then:
  - the rail's History shows `Your chats will appear here` and no row
  - neither the rail nor the History page lists Acme's liability cap, Brightline, Northwind, Harbor Retail's DPA or SLA credits under German law
  - read back: Ana asks one question from New Chat and reloads; History lists that one conversation and nothing else
proof: none
```

```example
id: chat-thread.x.see-all-opens-the-history-page
rules: [chat-thread.r.see-all-opens-the-history-page]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is in a conversation
when: she presses See All beside History
then:
  - the History page opens, with the heading History, its search box and its lists
proof: none
```

```example
id: chat-thread.x.the-history-page-lists-every-conversation
rules: [chat-thread.r.the-history-page-lists-every-conversation]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has pinned two conversations and has forty others with the agent
when: she opens the History page
then:
  - a Pinned table lists the two, and a Recents table under it lists the first thirty of the forty
  - each row shows the conversation's name and how long ago it last moved
  - over a row, the age gives way to a ⋮ with Rename and Delete; clicking the row itself opens the conversation
proof: none
```

```example
id: chat-thread.x.the-history-page-reads-thirty-at-a-time
rules: [chat-thread.r.the-history-page-reads-thirty-at-a-time]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has seventy conversations with the agent, none pinned
when: she opens the History page and scrolls to the foot of Recents, twice
then:
  - Recents shows thirty, then sixty, then seventy, with the ring with the words Loading more… beside it under the list while each next part is read
  - after the seventieth nothing more is read
proof: none
```

```example
id: chat-thread.x.the-history-page-sorts-four-ways
rules: [chat-thread.r.the-history-page-sorts-four-ways]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the History page is open on Most Recent, with conversations named Acme cap, Brightline and Kestrel
when: Ana opens the sort menu and picks A to Z, then leaves the page and opens it again
then:
  - the list reads Acme cap, Brightline, Kestrel, and the button reads A to Z
  - on the second visit the button reads Most Recent again
proof: none
```

```example
id: chat-thread.x.the-history-page-search
rules: [chat-thread.r.the-history-page-search]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the History page lists twelve conversations, and in one of them Ana once wrote about the Acme liability cap
when: Ana types liability cap, waits, then types zzz instead, then empties the box
then:
  - after liability cap, one row is left, with the words of her message under its name
  - after zzz, the page says No chats match “zzz”.
  - with the box empty, all twelve are back in the chosen order
proof: none
```

```example
id: chat-thread.x.a-chats-age-is-said-short
rules: [chat-thread.r.a-chats-age-is-said-short]
case: n/a: an always-true rule, not a case
states: []
given:
  - three conversations last moved twenty seconds ago, twenty-one minutes ago and two hours ago
when: Ana opens the History page
then:
  - the three rows read Just now, 21m ago and 2h ago
  - the same three rows in the rail show only their names
proof: none
```

```example
id: chat-thread.x.the-history-page-says-what-it-is-waiting-for
rules: [chat-thread.r.the-history-page-says-what-it-is-waiting-for]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has never had a conversation with the agent
when: she opens the History page
then:
  - it reads Loading your chats… for a moment
  - then Your chats will appear here, with no table at all
proof: none
```

```example
id: chat-thread.x.a-row-menu-pins-renames-and-deletes
rules: [chat-thread.r.a-row-menu-pins-renames-and-deletes]
case: n/a: a plain behaviour, not a case
states: []
given:
  - History in the rail lists Brightline, which is not pinned
when: Ana points at the row, opens its ⋯ and picks Pin
then:
  - the menu offered Pin, Rename and, under a rule, Delete
  - Chat pinned. is said, and Brightline moves to the Pinned section above History
  - on the History page the same row's ⋮ offers Rename and Delete only
proof: none
```

```example
id: chat-thread.x.deleting-a-listed-chat-is-for-ever
rules: [chat-thread.r.deleting-a-listed-chat-is-for-ever]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has the Kestrel conversation open in the home chat, and its row is in the rail
when: she picks Delete from the row's menu, and presses Delete on the question
then:
  - the question was titled Delete chat and said the chat and its messages go for good
  - Chat deleted. is said, the row is gone from the rail and from the History page, and the screen moves to New Chat
  - the Kestrel conversation cannot be opened again from anywhere
proof: none
```

```example
id: chat-thread.x.the-lists-are-read-again
rules: [chat-thread.r.the-lists-are-read-again]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is on New Chat, and History lists Brightline at the top
when: she asks a first question and the agent answers it
then:
  - the new conversation appears at the top of History once the platform lists it, above Brightline, without a reload
proof: none
```

```example
id: chat-thread.x.meta-is-the-word-now-for-ever
rules: [chat-thread.r.meta-is-the-word-now-for-ever]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana started a conversation from the Acme Corp vault at nine in the morning
when: she looks for a time on it at five in the afternoon, without reloading
then:
  - its line still holds the word now, as it did when it was made
  - nothing on screen shows that line: the rail has no row for the conversation, and the header shows only its name
proof: none
```

```example
id: chat-thread.x.who-may
rules: [chat-thread.r.who-may]
case: who-may
states: []
given:
  - actor.link-guesser is Mo, who has the app open in a browser of his own
when: Mo starts a conversation from the home screen, opens it, renames it and deletes it
then:
  - every one of the three works, and nothing refuses him
  - nobody else sees any of it, because the list he changed is the one in his own page
proof: none
```

```example
id: chat-thread.x.a-lawyer-sees-no-legal-admin-switch
rules: [chat-thread.r.the-screens-follow-the-persons-own-access]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana is a lawyer: she is on the Legal team and does not hold the Admin role
when: Ana opens the app and looks at the foot of the rail, and then opens a request
then:
  - the rail's foot shows her name and no Legal admin switch
  - the request shows a lawyer's controls, and no Assign, which only a legal admin may use
  - read back: reloading the page shows the same; nothing in the tab can widen what she sees
proof: none
```

#### chat-thread.r.a-hidden-section-address-opens-new-chat · An address in a section hidden this phase opens New Chat
**When** the browser opens an address in a section hidden this phase (Agents, Vault, Contracts or Projects: the section's own page or any page under it), typed, bookmarked or returned to after sign-in, **the system shall** open New Chat at `/` in its place, so nobody lands on a page the menu hides; the sections not hidden (New Chat, a conversation, History, Playbooks, Templates and a template, Intake and a request, Review, Settings) **shall** open as addressed, including after sign-in. Sign-in's return to the address someone started from is unchanged. A section that comes back into scope opens as addressed again.

```rule
id: chat-thread.r.a-hidden-section-address-opens-new-chat
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-26.templates-is-in-the-menu-now
questions: [q.chat-thread-start-hidden-section-address]
examples: [chat-thread.x.nishtha-signs-in-on-a-contracts-address]
proofs: []
sources:
  - pm:answers.md "an address in a section hidden this phase opens New Chat"
  - pm:request-2026-11-26-templates.md "(The PRD today hides Templates this phase; that rule is lifted.)"
```

**Templates left the hidden list on 2026-11-26.** The Templates request makes Templates a menu item
between Playbooks and Intake, shown to everyone signed in, and lifts the rule that hid it
(dec.2026-11-26.templates-is-in-the-menu-now, which reverses LB-573 for Templates only). So
`/templates` and a template's own address open as addressed; the other four sections stay hidden.

Moved here from chat-thread.start on 2026-11-14, when that page was removed with the Vault's Ask Clavia (chg.2026-11-14.vault-ask-goes-with-the-vault): it says what any address opens, so it belongs to the app's frame, beside chat-thread.r.the-screens-follow-the-persons-own-access, and not to one action.

```example
id: chat-thread.x.nishtha-signs-in-on-a-contracts-address
rules: [chat-thread.r.a-hidden-section-address-opens-new-chat]
case: n/a: an always-true rule, not a case
states: []
given:
  - Nishtha's session has ended, and the last address she had open was Contracts' New Request page, `/requests/new`
when: she opens the app at that address and signs in
then:
  - New Chat opens, at `/`, and not the Contracts page
  - read back: the address bar reads `/`; opening `/intake/RQ-1`, `/playbooks` or `/templates` the same way opens that page as addressed
proof: none
```

#### chat-thread.r.the-name-menu-closes-on-a-second-press · A second press on the conversation's name closes its name menu
**When** a person presses the conversation's name while its name menu is already open, **the system shall** close that menu, as a press outside it or Escape already does, so the press that opened the menu is the press that closes it.

```rule
id: chat-thread.r.the-name-menu-closes-on-a-second-press
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-30.the-name-menu-closes-on-a-second-press
questions: []
examples: [chat-thread.x.a-second-press-on-the-name-closes-its-menu]
proofs: [proof.chat-name-menu-closes-on-a-second-press]
sources:
  - pm:engineering-2026-11-30-lb-1329.md "A second press on the button that opened a menu closes it."
```

**It is the key the app already uses elsewhere.** A filter menu closes on "a second click on the
filter" (legal-template.r.a-filter-menu-closes) and a Repository chip's menu on "a second click on
its chip" (legal-repository-document.r.chips-or-within-and-across), both from the PM's own answers,
and engineering settled on 2026-11-30 that the same press closes the name menu
(dec.2026-11-30.the-name-menu-closes-on-a-second-press). What the name menu holds is unchanged: Pin,
Mark as unread, Rename and Delete, the second of which is still a stub
(screen.title.mark-unread), and a press on another control that opens its own menu is that other
control's own business.

```example
id: chat-thread.x.a-second-press-on-the-name-closes-its-menu
rules: [chat-thread.r.the-name-menu-closes-on-a-second-press]
case: n/a: an always-true rule, not a case
states: []
given:
  - actor.lawyer Ana is reading one of her own conversations, with no menu open
when: she presses the conversation's name, then presses the same name again
then:
  - the first press opens the name menu under the name
  - the second press closes it, and no menu is in the page, read at once and again after 800 ms
  - read back: a third press opens it again, and the name reads the same words throughout
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | chat-thread.start | fe:clavia/chat/chatStore.ts "start: (text) => {" |
| create | chat-thread.seed | fe:clavia/templates/use/UseTemplatePage.tsx "const id = seed({" |
| create | chat-thread.playbook-thread | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const id = playbookThread(pb)" |
| update | chat-thread.rename | fe:clavia/chat/ThreadScreen.tsx "onSave={(name) => (chatCase ? chatCase.rename(name) : rename(thread.id, name))}" |
| delete | chat-thread.remove | fe:clavia/chat/ThreadScreen.tsx "label: 'Delete'," |
| archive | n/a: no archive action on this thing exists in the code. In a conversation of the chat store, Archive sits in the More menu drawn off with a reason and cannot be picked, and the record declares no field it could be written to; the Archive that works is on the platform case behind a conversation the agent answers, which is not this record. It is nonetheless **required**: chat-thread.r.pin-unread-and-archive-are-real settles that archiving is to work, with the store and the second list left to the developers, so this row is an absence in the code and not a decision that archiving is out | fe:clavia/chat/ThreadScreen.tsx "{ label: 'Archive', icon: 'archive', disabled: true" · fe:clavia/chat/types.ts "id: string" · fe:clavia/chat/types.ts "title: string" · fe:clavia/chat/types.ts "meta: string" · fe:clavia/chat/types.ts "messages: Message[]" |
| restore | n/a: nothing to restore, because nothing is taken away but a delete, and a delete drops the conversation from the list outright | fe:clavia/chat/chatStore.ts "threads: s.threads.filter((t) => t.id !== threadId)" |
| move | n/a: a conversation cannot be moved anywhere, and is not to be. Moving one into a project is offered from three menus today and every one of them shows a message; the PM has dropped the behaviour everywhere until the Projects part is written (q.chat-move-to-project-says-two-things), so this is a withdrawn offer rather than an unbuilt one | fe:clavia/chat/ThreadScreen.tsx "run: () => toast('Moving chats into projects comes with the project page.')" · fe:clavia/chat/types.ts "id: string" · fe:clavia/chat/types.ts "title: string" · fe:clavia/chat/types.ts "meta: string" · fe:clavia/chat/types.ts "messages: Message[]" |
| copy | n/a: never copied. No code reads one conversation to write another: the five makers each build a fresh one, and Copy on a turn writes to the clipboard | fe:clavia/chat/chatStore.ts "return {" · fe:clavia/chat/ThreadScreen.tsx "const copy = (text: string) =>" |
| merge | n/a: never merged. Nothing anywhere folds two conversations into one; the only write that takes a conversation out of the list is the delete | fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) }))," |
| ask | chat-thread.ask | fe:clavia/chat/chatStore.ts "ask: (threadId, text) => {" |
| create | chat-thread.request-thread | fe:clavia/chat/chatStore.ts "requestThread: () => {" |
| compose-an-ask | chat-thread.compose-an-ask | pm:request-2026-11-28-chat-composer-and-prompts.md "The chat composer is the main input surface in Clavia." |
| attach | chat-thread.attach-context | pm:request-2026-11-28-chat-composer-and-prompts.md "Items: Upload files, Upload folder, Add from Repository, then SharePoint, Google Drive, OneDrive, Dropbox" |
| tag | chat-thread.tag-in-an-ask | pm:request-2026-11-28-chat-composer-and-prompts.md "Typing @ opens a menu at the cursor, opening downward and kept on screen." |
| improve | chat-thread.improve-an-ask | pm:request-2026-11-28-chat-composer-and-prompts.md "Shortcuts: Cmd+J runs it. Cmd+Z straight afterwards restores the original text." |
| prompts | chat-thread.use-the-prompt-library | pm:request-2026-11-28-chat-composer-and-prompts.md "Pinned prompts sit above a divider and the rest below it." |
| pick | chat-thread.pick-a-model | pm:answers.md "picker under the box like the prototype (Auto + tenant's enabled models)" |
| dictate | chat-thread.dictate-an-ask | pm:answers.md "Make mic working" |
| redline | chat-thread.redline-against-a-playbook | pm:request-2026-11-18-chat-prd.md "R-1 Playbook redline (flows 1 to 3)" |
| pack | chat-thread.build-a-deal-review-pack | pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands" |
| edit | chat-thread.edit-a-document | pm:request-2026-11-18-chat-prd.md "R-4 Edit a document (flow 7)" |
| summary | chat-thread.summarise-a-contract | pm:request-2026-11-18-chat-prd.md "R-7 Summarise a contract (flows 11 and 12)" |
| memo | chat-thread.write-a-memo-on-a-document | pm:request-2026-11-18-chat-prd.md "R-8.1 A memo follows an attached format file" |
| issues | chat-thread.pull-an-issues-list | pm:request-2026-11-18-chat-prd.md "R-8.2 The issues list opens as a table with 7 columns" |
| compare | chat-thread.compare-two-versions | pm:request-2026-11-18-chat-prd.md "R-5 Compare two versions (flow 15)" |
| calendar | chat-thread.build-a-renewal-calendar | pm:request-2026-11-18-chat-prd.md "R-9 Renewal calendar (flows 9 and 10)" |
| actionables | chat-thread.gather-my-actionables | pm:request-2026-11-18-chat-prd.md "R-10 My actionables (flow 8)" |
| template | chat-thread.template-thread | pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it. Same as Playbook." |
| reading | chat-thread.settle-a-clause-reading | pm:request-2026-12-02-chat-flows.md "A reading is a question." |
| ripple | chat-thread.settle-a-ripple | pm:request-2026-12-02-chat-flows.md "One card per collision or ripple, before anything is drafted, and the answer is applied." |
| batch redline | chat-thread.redline-a-batch | pm:request-2026-12-02-chat-flows.md "One redline per document against the playbook on its row." |
| redline against what we signed | chat-thread.redline-against-a-signed-agreement | pm:request-2026-12-02-chat-flows.md "A signed agreement used as the yardstick has one rung. So there is no posture question, and a departure is reported as a departure, never graded acceptable." |
| another playbook pass | chat-thread.run-another-playbook-pass | pm:request-2026-12-02-chat-flows.md "A playbook run after another builds on the previous redlined version, which becomes the new operational text. The person does not have to accept anything first." |
| redline against several playbooks | chat-thread.redline-against-several-playbooks | pm:request-2026-12-02-chat-flows.md "One redline per playbook when several are given at once" |
| draft | chat-thread.draft-from-a-template | pm:request-2026-12-02-chat-flows.md "Only fields about this deal are asked, one card each, with a recommendation and Leave it blank." |
| draft from a file of values | chat-thread.draft-from-a-file-of-values | pm:request-2026-12-02-chat-flows.md "So the pairing is shown and agreed first" |
| make a template | chat-thread.make-a-template | pm:request-2026-12-02-chat-flows.md "Nothing attached is a refusal: it asks what to build from, because a template from house style looks exactly like one built from fifty signed agreements." |
| translate a template | chat-thread.translate-a-template | pm:request-2026-12-02-chat-flows.md "A translation is not a legal equivalent. This one is for reading, not for signing: before it goes out, a lawyer qualified in that language has to read it against the English." |
| status | chat-thread.say-where-a-request-stands | pm:request-2026-12-02-chat-flows.md "A summary written for somebody senior; pill As a document" |
| update a request | chat-thread.update-a-request-from-chat | pm:request-2026-12-02-chat-flows.md "1 card, shown before the write because others see it." |
| the day | chat-thread.plan-my-day | pm:request-2026-12-02-chat-flows.md "The day as a page; pill As a dashboard" |
| negotiation help | chat-thread.help-me-negotiate | pm:request-2026-12-02-chat-flows.md "It will not say our red line out loud as a threat, will not invent a precedent, and will not tell anybody what their deal is worth." |
| open requests summary | chat-thread.summarise-every-open-request | pm:request-2026-12-02-chat-flows.md "Reads every open request and groups them by what somebody senior would act on." |
| note | chat-thread.write-a-note | pm:request-2026-12-02-chat-flows.md "It drafts, it never sends. The note has no recipient and nothing in it says where our fallback sits." |
| habits | chat-thread.read-my-habits | pm:request-2026-12-02-chat-flows.md "Tone is observable or it is flattery. It reads the person's last five sent notes for habits rather than content." |
| correction | chat-thread.take-a-correction | pm:request-2026-12-02-chat-flows.md "The redrafted note, and the memory updated for next time" |
| how they negotiate | chat-thread.read-how-they-negotiate | pm:request-2026-12-02-chat-flows.md "How the other firm negotiates is used in the letter and never said in it" |
| outputs | chat-thread.make-something-else-from-this | pm:request-2026-12-02-chat-flows.md "Opens the eleven outputs in the last group of section 5." |
| unlock | chat-thread.unlock-a-locked-file | pm:request-2026-12-02-chat-flows.md "A locked file gets its own card with a masked field (flow 59)." |

**The fourth create row is a maker nothing reaches.**
`requestThread` makes the conversation the intake flow answers — the only handle shape that points at
another thing — and since LB-99 the one control that called it opens the real Clavia Intake agent
instead (`fe:clavia/intake/IntakeListScreen.tsx "k === 'ai' ? navigate('/assistant')"`), under
[dec.2026-10-29.submit-with-ai-opens-the-agent](../../decisions/dec.2026-10-29.submit-with-ai-opens-the-agent.md).
The code still holds the maker whole (`fe:clavia/chat/chatStore.ts "requestThread: () => {"`),
and the comment above the control says why it was left there
(`fe:clavia/intake/IntakeListScreen.tsx "It used to open a /chat thread whose request turn was a simulation"`).
No screen, hook or store calls it anywhere in the frontend source. Its page,
[request-thread.md](request-thread.md), stays in the book at `status: removed`; the page's own
heading says why that shape was chosen over deleting it. The fuller working notes are in
`prd-work/notes/unreached-submit-with-ai-thread.md`, to be picked up the day a caller lands. What
goes with it is chat-thread.l.draft, which now has no writer, and the intake branch of
chat-thread.ask.r.dispatch-is-by-prefix, which now has nothing to dispatch.

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| chat-thread.history.none | n/a: no action of this thing writes a history row, with one exception since 2026-12-02: chat-thread.unlock-a-locked-file, whose row is chat-thread.history.a-file-was-unlocked below | n/a: no history, audit, activity or log row is written anywhere in this part. The turn list is the conversation's own content and not a record of what was done to it, and nothing outside the page is told that anything happened | n/a: nothing is copied, because there is no row to copy into | n/a: no history row exists, so there is no name in one to read back | n/a: no history row is kept, because none is written | fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {" · fe:clavia/chat/chatStore.ts "return {" |
| chat-thread.history.a-file-was-unlocked | chat-thread.unlock-a-locked-file | one record saying who unlocked which file and when: the account that pressed Unlock it, the name of the file as the person gave it to us, and the moment it opened. No password, and no part of one, is in it, and nothing of it is handed to the model | n/a: it copies no field of this book. The file is the person's own attachment and this book stores no row for it, so there is nothing to copy from | n/a: it names the file by the name the person gave us rather than by a link, so no linked record exists whose name could go | as long as the conversation it belongs to, and gone with it: when that conversation is erased the record is erased with it. No date falls, no sweep runs, and the person has to ask nobody | pm:answers.md "a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| chat-thread.keep.until-the-page-reloads | A conversation lasts exactly as long as the open tab. Everything in it — the handle, the name and every word a person put into it — is erased when the page reloads, and the list starts empty again. No date falls, no sweep runs and no request from a person is needed, because none of it was ever written down. What that costs is not only a lost conversation: there is also no way to keep one, so a person cannot be told where their words went, and nothing can be produced if they are ever asked for. One thing now rides on that: the unlock record of chat-thread.history.a-file-was-unlocked belongs to its conversation and goes when that conversation goes, which is the only erase it has. That is what chat-thread.r.a-conversation-is-kept now requires to change — and it says nothing about a keeping period or an erasure, so once a conversation is kept, how long it is kept and what takes one away are both unwritten. | n/a: no duty on part-0-front/goals-duties-cost.md names a conversation | fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {" · fe:clavia/chat/chatStore.ts "threads: []," |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold | the title menu offers Pin and Mark as unread, and the More menu offers Pin chat and Archive, so a reader is told a conversation can be pinned, marked unread and archived — and is told the first of those twice, from two menus, in the same word | `interface Thread` declares a handle, a name, a line of text and the turns, and nothing else, so not one of the three can be recorded on a conversation of the chat store. There, Mark as unread shows a message and changes nothing, and since 2026-10-31 both Pins and Archive are drawn off with a reason and cannot be picked. Only a conversation the agent answers can be pinned and archived, and that writes the platform case behind it, not this record. **The two sources no longer disagree about what should be true**: the PM settled it in favour of the menus, and all three are to be built (chat-thread.r.pin-unread-and-archive-are-real). This row is kept for the record of how they came to agree, and because the second half of it is still exactly what the code does with this record | q.chat-thread-has-no-pin-unread-or-archive | fe:clavia/chat/ThreadScreen.tsx "{ label: 'Pin', icon: 'pin', keyHint: 'P', disabled: true" · fe:clavia/chat/ThreadScreen.tsx "run: () => toast('Marked unread.')" · fe:clavia/chat/ThreadScreen.tsx "{ label: 'Pin chat', icon: 'pin', disabled: true" · fe:clavia/chat/types.ts "id: string" · fe:clavia/chat/types.ts "title: string" · fe:clavia/chat/types.ts "meta: string" · fe:clavia/chat/types.ts "messages: Message[]" |
| chat-thread.conflict.a-clause-holds-several-of-their-edits | chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared and chat-thread.compare-two-versions.x.a-comparison-reply-lists-the-clauses: one entry in the change list per clause they touched | the shared Chat prototype makes one tracked change per edit, so one clause can hold several, and Context counts them per clause | q.chat-thread-compare-two-versions-one-change-per-clause-or-several | n/a: the book's examples carry no source of their own; the prototype is not in this repo, so it is not quoted |
| chat-thread.conflict.a-second-message-is-taken-while-a-job-runs | chat-thread.ask.r.one-typed-message-at-a-time: a second typed Send is refused while a reply runs, and keeps the words | the shared Chat prototype's composer never waits: Send and Enter start a second job while the first runs | q.chat-thread-a-second-message-while-a-job-runs | n/a: the book's rule quotes the code on its own page; the prototype is not in this repo, so it is not quoted |
| chat-thread.conflict.who-reads-a-templates-conversation | chat-thread.r.only-the-starter-may-read-it, with the grant of dec.2026-10-31.chat-sharing-follows-the-enterprise-chat: only the person who started a conversation reads it, no role is a route in, and sharing is a grant the starter makes, of Admin, Contributor or Commenter | a template's conversation is read by the template's owner, Legal Admins and the people shared on it as Editor or Commenter, and it is shared by the owner, a chat Admin or a Legal Admin (the Templates request, B1.1 and §3.2) | q.chat-thread-who-may-read-a-templates-conversation, answered on 2026-11-27: on a template's conversation the Templates request holds, carried by dec.2026-11-27.a-templates-people-read-its-conversation | pm:request-2026-11-26-templates.md "The template's owner, Legal Admins, and people shared as Editor (Admin or Contributor in chat share)." |
| chat-thread.conflict.a-job-renames-the-conversation | chat-thread.start.r.title-is-cut-at-38: a conversation is named from its first message | the shared Chat prototype renames the conversation after each job's output, and adds a History entry for it | q.chat-thread-a-job-names-the-conversation-after-its-output | n/a: the book's rule quotes the code on its own page; the prototype is not in this repo, so it is not quoted |
| chat-thread.conflict.a-matching-position-is-called-on-position | chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did: the states are Redlined, Matches and Not found | the shared Chat prototype labels the second state On position | q.chat-thread-a-position-that-matches-is-called-matches | pm:request-2026-11-18-chat-prd.md "Context menu lists every playbook position with its status for this document (Redlined, Matches, Not found)." |
| chat-thread.conflict.the-deck-drops-a-slide | chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order: five slides, in one order | the shared Chat prototype leaves out the medium and low slide when there is no high risk or nothing else, so a deck can have four slides, and its last slide is called Decisions for this meeting | q.chat-thread-build-a-deal-review-pack-always-five-slides | pm:request-2026-11-18-chat-prd.md "R-2.3 Deck slides: title, where we stand" |
| chat-thread.conflict.which-chat-runs-the-jobs | the live Clavia agent, which New Chat runs (chat-thread.r.how-chat-reaches-the-ai-flows), never judges a document against a playbook, the law or the market outside Word: a document someone sends for legal to look at goes to intake-drafting, not to a review | the PM's Chat PRD makes New Chat the one place for the common legal jobs, and five of them judge a document: redline it against a playbook, edit it, compare two versions, write a memo on it and pull its issues list | n/a: today's code against the target, named and not asked. The PM ruled the Chat PRD is the target and the pages already here stay as today (pm:request-2026-11-18-chat-prd.md "It is the target, and the pages already there stay as they are."), and no PM answer stands behind the agent's line, so the line is changed by the job tickets' agent work. Who may run a job is q.chat-thread-who-may-run-a-job | be:entities/ai_agent/clavia_agent_2919.json "judging it against a playbook, the law or the market is legal's, so outside Word you never do that yourself" · be:entities/ai_agent/clavia_agent_2919.json "is such a need, not one for you to review" · pm:request-2026-11-18-chat-prd.md "One entry point for the common legal jobs: review, draft, edit, compare, summarise, track dates, triage asks." · pm:request-2026-11-18-chat-prd.md "R-1.1 On Send with a contract and a playbook, show steps: read file, split into clauses, check N playbook positions, draft M tracked changes." · pm:request-2026-11-18-chat-prd.md "R-8 Memo and issues list from a document (flows 13 and 14)" |
| chat-thread.conflict.a-summary-is-set-against-a-playbook | the live Clavia agent, which New Chat runs (chat-thread.r.how-chat-reaches-the-ai-flows), never judges a document against a playbook outside Word | a contract summary ends with the points where the contract differs from the current playbook (chat-turn.write-a-document.r.a-contract-summary-has-one-shape), so the summary job sets the contract against a playbook in New Chat. chat-thread.conflict.which-chat-runs-the-jobs names the five other jobs that do | n/a: today's code against the target, named and not asked, for the same reason as chat-thread.conflict.which-chat-runs-the-jobs: the PM ruled the Chat PRD is the target (pm:request-2026-11-18-chat-prd.md "It is the target, and the pages already there stay as they are."), so the line is changed by the summary ticket's agent work | be:entities/ai_agent/clavia_agent_2919.json "judging it against a playbook, the law or the market is legal's, so outside Word you never do that yourself" · pm:request-2026-11-18-chat-prd.md "R-7.1 Produce a summary document: header block (agreement, parties, status, prepared by), overview, key terms, dates, obligations, points that differ from the current playbook." |
| chat-thread.conflict.the-agent-reads-none-of-the-outside-places | chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection: the actionables job reads the asks that name the person in Slack, Gmail and DocuSign | the Clavia agent as saved in this repo has no tool that reads Slack, Gmail or DocuSign. Its tools are reading playbooks, asking a question, reading a file, making a playbook, searching the web and making a document, and its other capabilities are the code sandbox and skills. This is version 124, saved on 2026-11-06, and `backend/` is behind the live agent | n/a: today's code against the target, named and not asked. The PM ruled the Chat PRD is the target and the pages already here stay as today (pm:request-2026-11-18-chat-prd.md "It is the target, and the pages already there stay as they are."), so the reads are the work of the job's tickets | be:docs/agents/clavia-agent.md "createDocxOrPdf (built-in, editable document)" · be:docs/agents/clavia-agent.md "Other capabilities on: executeCodeInSandbox, loadSkill" · be:docs/agents/clavia-agent.md "Version 124 (draft, 2026-11-06, the LB-499 export" · pm:request-2026-11-18-chat-prd.md "R-10.1 Gather asks that mention the user across Slack, Gmail, DocuSign, Intake and Clavia." |

## 14. Open questions

```question
id: q.chat-thread-who-may-read-a-templates-conversation
blocks: [chat-thread.conflict.who-reads-a-templates-conversation]
ask: The answer of 2026-10-27 says only the person who started a conversation may read it, and sharing is a grant the starter makes, so no role is a route in. The Templates request says a template's conversation is read by the template's owner, Legal Admins, and the people shared on the template as Editor or Commenter, and that a chat Admin or a Legal Admin may share it. A Legal Admin who never was shared on it, and a template's owner who did not start the chat (a template made in someone else's chat), are the cases where the two give different answers. Which holds on a template's conversation?
options: [on a template's conversation the Templates request holds: the template's owner, Legal Admins and the people on its one share list read it, and the owner, Legal Admins and the Editors send as B1.1 says; every other conversation keeps the starter-only rule (recommended) | the starter-only rule holds everywhere: a Legal Admin or an owner who did not start the chat reads a template's conversation only once the starter shares it | the Templates request holds everywhere: a Legal Admin may read every conversation]
recommended: on a template's conversation the Templates request holds: the template's owner, Legal Admins and the people on its one share list read it, and the owner, Legal Admins and the Editors send as B1.1 says; every other conversation keeps the starter-only rule
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "on a template's conversation the Templates request holds: the template's owner, Legal Admins and the people on its one share list read it, and the owner, Legal Admins and the Editors send as B1.1 says; every other conversation keeps the starter-only rule". Carried by dec.2026-11-27.a-templates-people-read-its-conversation and chat-thread.r.a-templates-conversation-is-read-by-its-templates-people
```

```question
id: q.chat-is-not-stored
blocks: [chat-thread.r.nothing-is-stored, chat-thread.keep.until-the-page-reloads, chat-turn.r.a-turn-has-no-id, chat-turn.keep.with-its-conversation]
ask: The master chat keeps nothing: reload the page and every conversation held in it is gone. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second.
options: [keep it in the browser and nowhere else: the conversation list takes the persistence middleware it does not use today, so a reload no longer loses anything, with no table, no backend and no migration; one row for the conversation, with its turns kept as JSON on it; a row for the conversation and a row for each turn, every turn with an id of its own; rebuild the master chat's surface on the platform's own Enterprise Chat runtime, which already has a conversation row (service_hub_case), a turn row (service_hub_message), a record of which agent is answering (e_ai_agent_conversation_state) and a canvas row (e_artifact_detail), with the Legal Intake agent already wired into its turns; it stays a prototype and nothing is ever kept]
recommended: a row for the conversation and a row for each turn, every turn with an id of its own
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: a conversation survives a reload, and which store carries it is the developers' call rather than a product decision (pm:answers.md "a conversation survives a reload: that is the requirement"). None of the five shapes offered was chosen; the requirement is carried by chat-thread.r.a-conversation-is-kept
```

**The answer took none of the five options, and that is the whole of it.** What the PM settled is
the requirement — a conversation survives a reload — and explicitly not the mechanism: which store
carries it is the developers' call. So the book carries the requirement as
chat-thread.r.a-conversation-is-kept and names the choice of shape as theirs; nobody should read an
option below as chosen. The five are kept here because they are what was offered, and because the
trade-offs under them are what a developer choosing a store will have to weigh.

**What is still true, and still unpriced.** The requirement does not by itself give a turn an id, so
everything that absence costs stands until a store is picked that provides one: Retry and Edit stay
messages, one reply cannot be put in a project, and a price cannot be attributed to a reply
afterwards (chat-turn.r.a-turn-has-no-id). And the build cost below is unchanged by the answer.

**Why the recommendation had been the third option.** A turn has no identity at all today
(chat-turn.r.a-turn-has-no-id), and that single absence is what makes Retry and Edit messages rather
than controls, what makes one reply impossible to put in a project, and what makes the price on a
reply impossible to attribute to anything afterwards. Giving a turn its own row is the only option
that settles all three.

**Why the first option is in the list, and what it does not buy.** It is the cheapest thing that
answers the harm this question actually states, and it is cheap for a reason that is on disk: the
chat's list is a plain store built with no middleware under it
(`fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {"`),
from a library this app already depends on
(`fe:../package.json "zustand": "^5.0.14"`) whose own persistence middleware is imported nowhere
in the app today. Turning it on needs no table, no server call and nothing to migrate.
What it does not buy is anybody else: a conversation kept in one browser cannot be shared, cannot be
read by a second person, cannot show who else is in it (q.chat-presence-is-empty), cannot be handed
to a colleague picking up the work, and cannot be produced later if anybody is ever asked for it. If
none of those is wanted, this is the whole answer and the door is not one-way at all. If any of them
is wanted, this option delays the door rather than closing it.

**What already exists, and what does not — because the fourth option is a build-cost judgement.**
What exists, and would be reused: four stored tables, and three Legal automations that touch them —
two read the conversation row, one renames it after the draft request it produced, two read the
record of which agent is answering, and the turn read takes the ten newest. That is real and it is
not small.

What does **not** exist, under every option including the fourth, is everything the master chat's
surface is: the eight written planner turns and the trace design behind them (`planner.ts`), the
price chip and its arithmetic (`cost.ts`), the canvas frame beside the conversation
(`artifactStore.ts`, `ArtifactPanel.tsx`), the three flows and the six handle prefixes they dispatch
on (`chatStore.ts:188-193`), and the bindings of every control on
[screens/part-1-chat.md](../../screens/part-1-chat.md). **None of that is priced, scoped or listed
anywhere in this book**, and nothing in the four tables supplies any of it. So the contrast to put
to the PM is not cheap against expensive: the second and third options keep this surface and put
storage under it, while the fourth keeps the storage and moves the surface onto a runtime whose
screens are not these. Which is cheaper depends entirely on a number nobody has produced, and this
question should not be answered as though the fourth were free.

**Why it was a one-way door.** Every id in this part, every screen that reads the list and every flow
that writes it rests on a list that lives in one page, and a conversation held before the answer
landed could not be recovered afterwards under any option, because there was nothing to migrate
from. The cost of waiting was paid in conversations rather than in work, which is why this was asked
first.

**What this answer does not settle.** Who may read, rename or delete a conversation once one is
kept. That is q.chat-conversation-ownership below, which the PM answered in the same pass.

```question
id: q.chat-conversation-ownership
blocks: [chat-thread.r.who-may]
ask: Once a conversation is kept at all, who does it belong to, and who may read, rename and delete one? Nothing records whose a conversation is today — the record has a handle, a name, a line of text and the turns, and no field for a person — and nothing is checked, because the list is in the reader's own page. A conversation in this surface can hold a counterparty's redline, what a lawyer thinks of it, and a request before anybody outside legal has seen it.
options: [the person who started it owns it, nobody else may reach it, and sharing is a separate grant decided later; the person who started it owns it, and anybody in the legal team may read but not rename or delete; the workspace owns it and anybody with a seat may read any conversation, which is what happens today; ownership follows whatever the conversation is about, so a request conversation is reachable by whoever may see that request and a playbook conversation by whoever may see that playbook]
recommended: the person who started it owns it, nobody else may reach it, and sharing is a separate grant decided later
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: only the person who started a conversation may read it, and nobody else may reach it unless that person shares it with them (pm:answers.md "only the person who started a conversation may read it"). The recommended option, carried by chat-thread.r.only-the-starter-may-read-it
```

**This was a second one-way door, for the same reason as the first.** A conversation stored with no
record of who started it cannot be given an owner afterwards: there is nothing in the row to work it
out from. So the answer had to come before the first conversation was written, which is why it was
asked here rather than left to whoever writes the table.

The narrow option was taken, and it is the only one of the four that cannot leak. What the answer
adds to the recommendation is the second half of the sentence: sharing is a grant the starter makes,
so reaching somebody else's conversation is never a consequence of being in the legal team. That
settles more than it looks: it means no role, no seat and no team membership is a route in, and it
means the Share control is now the whole of how a second person ever reads a conversation — see
chat-thread.r.only-the-starter-may-read-it, which says what that costs while Share is still a stub.

```question
id: q.chat-thread-has-no-pin-unread-or-archive
blocks: [chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold]
ask: Pin, Mark as unread and Archive are offered from two menus on a conversation, and Pin is offered from both in the same word. All four items show a message and change nothing, and the conversation's record has no field any of them could be written to. Which of the three are real?
options: [all three become fields, and pinning sorts the rail; pin only, and the other two items go; none of the three, and all four menu items go]
recommended: pin only, and the other two items go
default_if_no_answer: pin only, and the other two items go
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: all three become real and are built, and how each is stored and sorted is the developers' call (pm:answers.md "all three become real and are built — pin, mark as unread and archive — and how each is stored and sorted is the developers' call"). The first of the three options, not the recommended one; carried by chat-thread.r.pin-unread-and-archive-are-real
```

**The widest of the three options was taken, and not the recommended one.** All three are to work.
What the answer leaves to the developers is narrower than the question offered: how each is stored,
and how pinning and archiving change what the rail shows. So the behaviour is settled and the
mechanism is not — see chat-thread.r.pin-unread-and-archive-are-real.

The argument the recommendation rested on, which the answer overrode: pinning is the one of the
three with a visible job, because the rail is ordered newest first
(chat-thread.r.newest-first) and a conversation somebody keeps coming back to has nowhere to sit.
Unread needs a mark per person against something that records who read what, and archive needs a
second list and a way back to it; both are features rather than fields, and both now have somewhere
to live, because a conversation is kept (chat-thread.r.a-conversation-is-kept). An unread mark also
needs to know who is reading, which the ownership answer now supplies
(chat-thread.r.only-the-starter-may-read-it).

```question
id: q.chat-history-leaves-out-the-chat-store
blocks: [chat-thread.r.history-lists-only-the-agents-conversations]
ask: Since 2026-10-31 the rail's History lists only the person's conversations with the Clavia agent, as the enterprise chat's does. The conversations this app still keeps in the browser — one from Ask Clavia on a vault, a project's chats, a template's Create Draft — are no longer listed anywhere. A vault's comes back if the same question is asked again, a project's from the project page, but a template's draft conversation has no way back once it is left. Should History list them?
options: [no: History lists only the agent's conversations, and each surface that still starts a conversation in the browser moves to the agent, so everything lands in one list; yes: History lists the browser's conversations too, under the agent's, as it did before; no, and until those surfaces move, each one gets its own way back, as the vault's ask has]
recommended: no: History lists only the agent's conversations, and each surface that still starts a conversation in the browser moves to the agent, so everything lands in one list
default_if_no_answer: no, and until those surfaces move, each one gets its own way back, as the vault's ask has
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "History lists only the agent's conversations, and each surface that still starts a conversation in the browser moves to the agent". So History is not widened to hold the browser's conversations; the surfaces that still make them - Ask Clavia on a vault, a project's chats, a template's Create Draft - move onto the agent instead, and until each one moves its conversations stay unlisted. The template's draft conversation keeps having no way back until that move, which is the cost of the choice and is work owed rather than a rule
```

Why that recommendation. The enterprise chat, which the request wants matched in full, keeps in History
holds only its stored conversations, and a conversation kept in the browser is gone at the next
reload anyway (chat-thread.r.nothing-is-stored), so listing it promises a way back that lasts only
until then.

```question
id: q.chat-history-delete-is-permanent
blocks: [chat-thread.r.deleting-a-listed-chat-is-for-ever]
ask: Delete on a conversation's row in the rail or on the History page asks once — "This will permanently delete this chat and its messages. This can't be undone." — and then deletes the conversation and its messages on the platform for good, as the enterprise chat does. Nothing keeps a copy and nothing can bring it back. Is that what a chat's delete should do in Legal Brain?
options: [yes: a confirmed delete erases the conversation and its messages for good, as the enterprise chat does; no: Delete archives the conversation, and only an admin can erase one for good; no: Delete hides the conversation with an undo for a short time, and erases it after that]
recommended: yes: a confirmed delete erases the conversation and its messages for good, as the enterprise chat does
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "a confirmed delete erases the conversation and its messages for good, as the enterprise chat does". One confirm and the conversation is gone from the platform, with nothing keeping a copy and no way back. It matches the playbook delete she made unconditional on 2026-11-09 and the enterprise chat it sits inside. What it costs is named rather than hidden: a legal conversation can hold advice, and once erased nobody can recover it, the person who wrote it included
```

A deleted conversation cannot be got back, which is why this is a person's call. What a lawyer types
to the agent can be the firm's record of advice, so whether it may be erased by its writer alone is
a question of law and of the firm's own keeping rules as much as of the screen.

```question
id: q.chat-thread-a-reopened-chats-name-menu-matches
blocks: [chat-thread.r.pin-unread-and-archive-are-real]
ask: A saved conversation reopened from History at /chat/c/<case> had a name menu of Pin, Rename and Delete with no key hints and no rule above Delete, while the same conversation's menu on its first opening shows P, R and D and a rule above Delete (LB-354). Should the reopened chat's name menu be drawn the same way?
options: [the same as on its first opening, with the P, R and D key hints and a rule above Delete (recommended); as it is, with no key hints]
recommended: the same as on its first opening, with the P, R and D key hints and a rule above Delete
default_if_no_answer: the same as on its first opening, with the P, R and D key hints and a rule above Delete
door: two-way
who: QA for the PM, Hitansh Chandra
status: answered
answer: the recommended option — pm:answers.md "please make sure that this is consistent"
```

```question
id: q.chat-thread-no-legal-admin-switch
blocks: [chat-thread.r.the-screens-follow-the-persons-own-access]
ask: The rail's foot has a Legal admin switch, On or Off, that makes the screens treat whoever turns it on as a legal admin in that tab; the server still checks the real session. Should it stay?
options: [remove it, and draw every screen from the roles and teams the person was given (recommended); keep it as a developer's switch]
recommended: remove it, and draw every screen from the roles and teams the person was given
default_if_no_answer: remove it, and draw every screen from the roles and teams the person was given
door: one-way
level: main
who: [product]
status: answered
answer: remove it, the recommended option — pm:answers.md "Please remove this toggle and keep permissions according to assigned user role as was done before." Atlas LB-622 (QA, 12 Nov 2026), urgent.
```

```question
id: q.chat-thread-no-sample-conversations
blocks: [chat-thread.r.history-shows-no-sample-conversations]
ask: The rail's History listed five sample conversations that nobody had held (Acme's liability cap, Brightline, Northwind, Harbor Retail's DPA, SLA credits under German law), left from the prototype. Should History show them?
options: [take them out, so History lists only the person's own conversations (recommended); keep them as examples]
recommended: take them out, so History lists only the person's own conversations
default_if_no_answer: take them out, so History lists only the person's own conversations
door: two-way
level: edge
who: [product]
status: answered
answer: take them out, the recommended option — pm:answers.md "These are placeholder chats, not created by user. Please remove this." Atlas LB-625 (QA), 2026-11-12.
```

```question
id: q.chat-thread-start-hidden-section-address
blocks: [chat-thread.r.a-hidden-section-address-opens-new-chat]
ask: Signing in returns a person to the address they started from, and the sections hidden this phase (Templates, Agents, Vault, Contracts, Projects) still open by address, so a person can land on a page the menu hides. What should such an address open?
options: [an address in a section hidden this phase opens New Chat; the sections not hidden open as addressed, including after sign-in (recommended); always open New Chat after sign-in, whatever the address; keep opening the hidden page]
recommended: an address in a section hidden this phase opens New Chat; the sections not hidden open as addressed, including after sign-in
default_if_no_answer: an address in a section hidden this phase opens New Chat; the sections not hidden open as addressed, including after sign-in
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "an address in a section hidden this phase opens New Chat". Sujal Aggarwal, in chat, 2026-11-12, chose "Hidden sections go to New Chat" for Atlas LB-623, whose words are "First Page should open new chat … Expected : New chat opened".
```

**Questions the chat jobs share.** The nine chat jobs each have a page of their own
(kinds-chat-job.md names them), and these are asked of several of them in the same words, so each
is asked once, here, and each job's case row names it.

```question
id: q.chat-thread-a-job-input-is-gone
blocks: [chat-thread.redline-against-a-playbook.k.deleted-link, chat-thread.summarise-a-contract.k.deleted-link, chat-thread.compare-two-versions.k.deleted-link, chat-thread.build-a-renewal-calendar.k.deleted-link, chat-thread.build-a-deal-review-pack.k.deleted-link, chat-thread.edit-a-document.k.deleted-link, chat-thread.write-a-memo-on-a-document.k.deleted-link, chat-thread.pull-an-issues-list.k.deleted-link, chat-turn.build-a-calendar.k.deleted-link]
ask: A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do?
options: [the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another (recommended); the job runs on the inputs that are left, and the reply says which one it left out]
recommended: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another
default_if_no_answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another
door: two-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, decided by engineering (Harshal Kotti) on 2026-11-30: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another. Atlas LB-1187, where a redline against a put-away playbook did not say it was gone. Carried by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs
```

```question
id: q.chat-thread-a-job-checks-who-may-on-the-server
blocks: [chat-thread.redline-against-a-playbook.k.server-check, chat-thread.build-a-deal-review-pack.k.server-check, chat-thread.edit-a-document.k.server-check, chat-thread.summarise-a-contract.k.server-check, chat-thread.write-a-memo-on-a-document.k.server-check, chat-thread.pull-an-issues-list.k.server-check, chat-thread.compare-two-versions.k.server-check, chat-thread.build-a-renewal-calendar.k.server-check, chat-thread.gather-my-actionables.k.server-check, chat-turn.write-a-document.k.server-check, chat-turn.build-a-deck.k.server-check, chat-turn.draft-an-email.k.server-check, chat-turn.build-a-table.k.server-check, chat-turn.build-a-calendar.k.server-check, chat-turn.build-an-actionables-inbox.k.server-check]
ask: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
options: [yes: every call a job makes is checked on the server, as the signed-in person, and a call they may not make is refused with a reason (recommended); the screen's own checks are enough]
recommended: yes: every call a job makes is checked on the server, as the signed-in person, and a call they may not make is refused with a reason
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-what-a-job-sends-out-must-not-hold
blocks: [chat-turn.switch-on-the-deck-tool.k.outside-must-not-hold, chat-turn.switch-on-the-table-tool.k.outside-must-not-hold, chat-turn.switch-on-the-email-tool.k.outside-must-not-hold, chat-turn.instruct-the-document-tool.k.outside-must-not-hold, chat-thread.build-a-renewal-calendar.k.outside-must-not-hold, chat-thread.gather-my-actionables.k.outside-must-not-hold, chat-thread.build-a-deal-review-pack.k.outside-must-not-hold, chat-thread.summarise-a-contract.k.outside-must-not-hold, chat-thread.pull-an-issues-list.k.outside-must-not-hold, chat-turn.draft-an-email.k.outside-must-not-hold, chat-turn.build-a-calendar.k.outside-must-not-hold]
ask: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
options: [only the words the person saw on the panel when they pressed, with no address inside the app, no draft note, and nothing from a contract the reader was not sent (recommended); whatever the job drafted, as it stands]
recommended: only the words the person saw on the panel when they pressed, with no address inside the app, no draft note, and nothing from a contract the reader was not sent
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-who-may-run-a-job
blocks: [chat-thread.redline-against-a-playbook.k.who-may, chat-thread.build-a-deal-review-pack.k.who-may, chat-thread.edit-a-document.k.who-may, chat-thread.summarise-a-contract.k.who-may, chat-thread.write-a-memo-on-a-document.k.who-may, chat-thread.pull-an-issues-list.k.who-may, chat-thread.compare-two-versions.k.who-may, chat-turn.write-a-document.k.who-may, chat-turn.build-a-deck.k.who-may, chat-turn.draft-an-email.k.who-may, chat-turn.build-a-table.k.who-may]
ask: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
options: [anybody who may send in the conversation, a requester included, each job reading only what that person may already open (recommended); the Legal team only, and a requester who asks is told the job is for legal; anyone who can open what it needs: what they get is bounded by what they could already open, so the document and playbook permissions do the gating]
recommended: anybody who may send in the conversation, a requester included, each job reading only what that person may already open
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: anyone who can open what it needs, so no job has a gate of its own — pm:answers.md "anyone who can open what it needs: what they get is bounded by what they could already open, so the document and playbook permissions do the gating". Apoorva Ankit on 2026-12-02, carried by dec.2026-12-02.any-signed-in-person-may-run-a-chat-job and written as chat-thread.r.who-may-run-a-job. **It is the recommended option with her own gate rather than the book's:** the recommendation gated on being able to send in the conversation, and she gated on being able to open what the job needs, which is why the third option above is her own wording and is what the decision chose. Where that gating is enforced she did not say, and q.chat-thread-a-job-checks-who-may-on-the-server still asks it
```

```question
id: q.chat-thread-a-job-email-is-really-sent
blocks: [chat-thread.build-a-deal-review-pack.k.outside, chat-thread.build-a-deal-review-pack.k.outside-value, chat-thread.summarise-a-contract.k.outside, chat-thread.summarise-a-contract.k.outside-value, chat-thread.pull-an-issues-list.k.outside, chat-thread.pull-an-issues-list.k.outside-value, chat-turn.draft-an-email.k.outside, chat-turn.draft-an-email.k.outside-value, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action]
ask: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
options: [Send opens the person's own mail app with the draft, addressed to the person the job named, and nothing leaves until they send it there (recommended); the app sends the email itself, as the person; the person presses Send on the platform's draft, and it goes through a mailbox connected for them]
recommended: Send opens the person's own mail app with the draft, addressed to the person the job named, and nothing leaves until they send it there
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

**From the shared Chat prototype (2026-11-19).** Each question below asks the PM about one small behaviour of the Chat prototype Saumya Pandey shared on 2026-11-19. It is not in this repo, so it is never quoted; its way is the recommended option unless the PRD says otherwise (prd-work/research/2026-11-19-chat-artifact-citations.md lists every behaviour).

```question
id: q.chat-thread-a-second-message-while-a-job-runs
blocks: [chat-thread.conflict.a-second-message-is-taken-while-a-job-runs]
ask: chat-thread.ask.r.one-typed-message-at-a-time refuses a second typed message while a reply runs. In the shared Chat prototype the composer never waits: Send and Enter work at any time, and a second job can start while the first still runs. Which holds for the chat jobs?
options: [the book's rule: one typed message at a time, and a second Send waits with the words kept | as the shared Chat prototype does: a second message is taken at once]
recommended: the book's rule: one typed message at a time, and a second Send waits with the words kept
default_if_no_answer: the book's rule: one typed message at a time, and a second Send waits with the words kept
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-a-job-names-the-conversation-after-its-output
blocks: [chat-thread.conflict.a-job-renames-the-conversation]
ask: chat-thread.start.r.title-is-cut-at-38 names a conversation from its first message. In the shared Chat prototype each job renames it after its output ("Renewal calendar", the document's short name with "review", "· summary" or "· editing") and adds an entry to History. Which holds?
options: [the book's rule: the conversation keeps the name from its first message | as the shared Chat prototype does: each job renames the conversation after what it made]
recommended: the book's rule: the conversation keeps the name from its first message
default_if_no_answer: the book's rule: the conversation keeps the name from its first message
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-which-playbook-a-summary-memo-or-list-uses
blocks: [chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook, chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review, chat-turn.write-a-document.r.a-contract-summary-has-one-shape, chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review, chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds, chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract, chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file]
ask: A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do?
options: [they ask which playbook in the chat when none was named, as the redline job does | they use the playbook the person used last in the conversation, and say which]
recommended: they ask which playbook in the chat when none was named, as the redline job does
default_if_no_answer: they ask which playbook in the chat when none was named, as the redline job does
door: two-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
seen: prd-work/pm/request-2026-11-18-chat-prd.md "and if no told by user ask them in the chat only"
```

```question
id: q.chat-thread-a-position-that-matches-is-called-matches
blocks: [chat-thread.conflict.a-matching-position-is-called-on-position]
ask: chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did names the three states Redlined, Matches and Not found, from the PRD. In the shared Chat prototype the second one reads "On position". Which word does the list use?
options: [Matches, as the PRD says | On position, as the shared Chat prototype does]
recommended: Matches, as the PRD says
default_if_no_answer: Matches, as the PRD says
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```


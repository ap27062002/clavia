# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-jobs-all/prd`
- As-built book: `none`
- Inventory: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-jobs-all/prd-work/inventory.json`
- Made: 2026-11-19T16:37:27Z

**10 confirmed, 0 still to check, 7 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 10 |

| kind | rows |
|---|---|
| missing-action | 8 |
| rule-differs | 2 |

| slice | rows |
|---|---|
| slice.canvas-copy-or-show-a-clean-copy | 1 |
| slice.canvas-export-a-document | 1 |
| slice.canvas-lay-out-the-chat-and-the-panel | 1 |
| slice.canvas-open-an-output-from-its-card | 1 |
| slice.canvas-open-the-clause-a-chip-cites | 1 |
| slice.canvas-settle-a-change | 1 |
| slice.canvas-settle-every-change | 1 |
| slice.canvas-switch-show-or-track-changes | 1 |
| slice.chat-turn-draw-a-reply | 1 |
| slice.chat-turn-press-a-suggestion | 1 |

| part | rows |
|---|---|
| part-1-chat | 10 |

## Confirmed: normal (10)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| missing-action:canvas.copy-or-show-a-clean-copy | missing-action | canvas.copy-or-show-a-clean-copy | Copy the clean draft or the issues summary, or show the clean copy, from the editor's More menu. Not built yet (`ours: no-code-yet`). Started from: screen.document-editor.more-copy-clean-draft, screen.document-editor.more-copy-issues-summary, screen.document-editor.more-show-clean-copy. | No panel beside the chat shows a document a chat job made, so there is no editor More menu with Copy clean draft, Copy issues summary or Show clean copy. The only document beside a chat is a request's own document, shown view-only by default. | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "VIEW ONLY FOR NOW" | slice.canvas-copy-or-show-a-clean-copy |
| missing-action:canvas.export-a-document | missing-action | canvas.export-a-document | Export a document from the editor, as Word with or without its tracked changes, or as PDF. Not built yet (`ours: no-code-yet`). Started from: screen.document-editor.export-word-tracked, screen.document-editor.export-word-clean, screen.document-editor.export-pdf. | The only way a document leaves the panel beside a chat is Download of a request document's newest Word file, or its signed PDF. No Export menu offers Word with tracked changes, clean Word or PDF for a document a chat job made. | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "'Download signed PDF' : 'Download'" | slice.canvas-export-a-document |
| missing-action:canvas.lay-out-the-chat-and-the-panel | missing-action | canvas.lay-out-the-chat-and-the-panel | Lay out the chat and the panel: the chat narrows, the panel expands to the full width or closes. Not built yet (`ours: no-code-yet`). Started from: screen.output-panel.expand, screen.output-panel.close. | The one panel beside a chat today is the playbook and request canvas: it takes 70% and leaves the chat at least 360 px, with no 520 px ceiling. No output panel opens with the chat at 38%, and nothing makes the panel a full-screen sheet below 960 px. | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" | slice.canvas-lay-out-the-chat-and-the-panel |
| missing-action:canvas.open-an-output-from-its-card | missing-action | canvas.open-an-output-from-its-card | Press an output card under a reply to open its output beside the chat. Not built yet (`ours: no-code-yet`). Started from: screen.bot-turn.output-card. | A reply's card opens beside the chat only for a playbook or a request; a doc, contract or template card goes to its own page instead. None of the six output panels exists, and a reply holds at most one card. | fe:clavia/artifact/getArtifactState.ts "What a chat's artifact chip opens in the canvas" | slice.canvas-open-an-output-from-its-card |
| missing-action:canvas.open-the-clause-a-chip-cites | missing-action | canvas.open-the-clause-a-chip-cites | Press a clause chip, or View playbook clause, to open the clause a claim rests on. Not built yet (`ours: no-code-yet`). Started from: screen.bot-turn.clause-chip, screen.document-editor.view-playbook-clause. | A citation in an app-answered reply opens the reply's steps and shows the cite's title in a toast; nothing opens the clause. The live agent chat turns its citations action off, and no change card has View playbook clause. | fe:clavia/chat/ThreadScreen.tsx "const onCite = (c: Cite) => {" | slice.canvas-open-the-clause-a-chip-cites |
| missing-action:canvas.settle-a-change | missing-action | canvas.settle-a-change | Accept, reject or undo one change on its card, or take its fallback. Not built yet (`ours: no-code-yet`). Started from: screen.document-editor.change-accept, screen.document-editor.change-reject, screen.document-editor.change-use-fallback, screen.document-editor.change-undo. | Accept and Reject exist only in the request page's live editor, for a request's own document, and beside a chat that editor is drawn only when the DOCUMENT_EDITING switch is on (off by default). No change card of a chat job's redline has Accept, Reject, Undo or Use fallback. | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "the same editor (LiveDocEditor, with Show changes" | slice.canvas-settle-a-change |
| missing-action:canvas.settle-every-change | missing-action | canvas.settle-every-change | Accept every change, reject every change, or reset the review, from the editor's More menu. Not built yet (`ours: no-code-yet`). In the document editor beside the chat, the More menu has three items that act on the whole review at once: Accept all, Reject all and Reset review. A person who has read every change does not have to press Accept nine times. The other three items of the same menu only copy or show the review, and are canvas.copy-or-show-a-clean-copy. Started from: screen.document-editor.more-accept-all, screen.document-editor.more-reject-all, screen.document-editor.more-reset-review. | Accept all and Reject all exist only in the request page's live editor, for a request's own document, behind the DOCUMENT_EDITING switch. No More menu on a chat output's editor offers Accept all, Reject all or Reset review. | fe:clavia/intake/LiveDocEditor.tsx "<b>Accept all tracked edits</b>" | slice.canvas-settle-every-change |
| missing-action:canvas.switch-show-or-track-changes | missing-action | canvas.switch-show-or-track-changes | Turn Show changes or Track changes on or off in the editor. Not built yet (`ours: no-code-yet`). Started from: screen.document-editor.show-changes, screen.document-editor.track-changes. | Show changes and Track changes exist only in the request page's live editor, which is drawn only when VITE_DOCUMENT_EDITING is 1. No editor of a chat job's document has these toggles. | fe:clavia/intake/documentEditing.ts "export const DOCUMENT_EDITING: boolean =" | slice.canvas-switch-show-or-track-changes |
| missing-action:chat-turn.draw-a-reply | rule-differs | chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts | Every reply is built the same way: what it is doing, what it did, the result with citations, a card per output, and what to do next. The system shall build every reply of the assistant from the same five parts, in order: one line saying what Clavia is doing; a collapsible step list; the result with a clause chip on every claim; one card per artifact the turn produced; and a Suggestions list of between two and six follow-ups. | The live agent chat draws the platform copilot's own reply, with no follow-ups (ClaviaCopilot does not turn on showFollowUpPrompts) and its citations action off. An app-answered chat draws steps, the answer with numbered cites that only toast a title, at most one card, and suggestions. Neither draws one card per output or a clause chip. | fe:clavia/chat/ThreadScreen.tsx "m.artifact && <ArtifactCard a={m.artifact} />" | slice.chat-turn-draw-a-reply |
| missing-action:chat-turn.press-a-suggestion | rule-differs | chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about | A follow-up acts on the artifact it belongs to, not on whatever the panel happens to be showing. When a person presses a suggestion, the system shall send it as their own message and act on the artifact that suggestion belongs to, whatever the panel is showing at the time. | In an app-answered chat a pressed suggestion is sent as the person's own text only, with nothing saying which output it belongs to. The live agent chat draws no follow-ups at all. | fe:clavia/chat/ThreadScreen.tsx "if (thread) ask(thread.id, t)" | slice.chat-turn-press-a-suggestion |

## Dropped (7)

| id | reason |
|---|---|
| missing-action:canvas.tag-a-document-to-a-request | the target row is a book question, not a code gap: the action's only rule, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request, is conflict and waits on the one-way q.canvas-a-redline-tag-writes-to-intake |
| missing-screen-control:screen.document-editor.context | same as missing-action:chat-turn.show-tracked-changes-on-a-document: Context calls no action and opens the list that action's rule the-editor-says-what-every-playbook-position-did says, on an editor that is not drawn at all |
| rule-differs:screen.document-editor.how-records-open | same as missing-action:canvas.open-an-output-from-its-card: the document editor is not drawn at all, and the rule each-card-reopens-its-own-output belongs to that action |
| rule-differs:screen.document-editor.where-actions-sit | same as missing-action:canvas.settle-a-change and the other missing-action rows of this list: the document editor is not drawn at all, so each control is missing with its own action, not misplaced |
| missing-screen-control:screen.document-editor.export | same as missing-action:canvas.export-a-document: Export calls no action and only opens the menu of that action's three items, on an editor that is not drawn at all |
| missing-screen-control:screen.document-editor.more | same as missing-action:canvas.settle-every-change and missing-action:canvas.copy-or-show-a-clean-copy: More calls no action and only opens the menu of those two actions' six items |
| missing-screen-control:screen.document-editor.tag | same as missing-action:canvas.tag-a-document-to-a-request, which is a book question, not a code gap: its only rule is conflict and waits on the one-way q.canvas-a-redline-tag-writes-to-intake |

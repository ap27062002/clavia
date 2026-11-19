# gap-confirmer-panel-actions

17 candidates: 10 confirmed, 7 dropped, 0 added. No one-way-door row.

## Book work

- **chat-turn.draw-a-reply is marked `ours: no-code-yet`, but replies are drawn today.** The live agent chat draws the platform copilot's reply (fe:clavia/assistant/ClaviaCopilot.tsx "<CopilotChat onGeneratingResponseChange"). An app-answered chat draws steps, the answer, cites, one card and suggestions (fe:clavia/chat/ThreadScreen.tsx "m.artifact && <ArtifactCard a={m.artifact} />"). The mark should say what is built and what is not. The row was confirmed as `rule-differs` on r.every-reply-has-the-same-five-parts.
- **chat-turn.press-a-suggestion is marked `ours: no-code-yet`, but an app-answered chat sends a pressed suggestion as the person's own message** (fe:clavia/chat/ThreadScreen.tsx "if (thread) ask(thread.id, t)"). Rule r.a-follow-up-is-sent-as-the-persons-own-message is met there. Rule r.a-suggestion-carries-the-thing-it-is-about is not. The live agent chat draws no follow-ups: ClaviaCopilot does not pass showFollowUpPrompts, which fe:ask/AskScreen.tsx does.
- **The request page's live editor already has Accept, Reject, Accept all, Reject all, Show changes, Track changes and a clean copy** (fe:clavia/intake/LiveDocEditor.tsx, fe:clavia/intake/trackedTyping.ts), for a request's own document, behind DOCUMENT_EDITING (off by default). The canvas pages settle-a-change, settle-every-change, switch-show-or-track-changes and copy-or-show-a-clean-copy do not say whether the chat's document editor reuses it. A builder should be told.
- find.py's own notes on canvas.export-a-document and canvas.open-the-clause-a-chip-cites: canvas.lay-out-the-chat-and-the-panel settles no-change, and canvas.set-expanded settles rollback, on a domain action of canvas, and these pages never mention them. Left for write-prd.
- canvas.tag-a-document-to-a-request: its only rule is `conflict` (q.canvas-a-redline-tag-writes-to-intake, one-way, open). Dropped as a book question, with its Tag control. It comes back once the PM answers.

## Menu controls on the not-built editor

Context, Export, More and Tag call no action. Each was dropped as the same as the action(s) whose items it opens. The ticket of each action builds its menu button. More is shared by canvas.settle-every-change and canvas.copy-or-show-a-clean-copy: whichever is built first draws the More button.

## Ids I could not place

None.

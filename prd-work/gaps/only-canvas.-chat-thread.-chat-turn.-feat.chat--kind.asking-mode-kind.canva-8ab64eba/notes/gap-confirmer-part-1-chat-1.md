# gap-confirmer-part-1-chat-1 notes

## Book work
- chat-thread/template-thread.md is marked `ours: no-code-yet`, but Edit with Chat on a template is built (fe:clavia/templates/chat/serverChat.ts "export const editServerChatId = (templateKey: string)"). The mark is stale.
- chat-thread/make-a-template.md says it starts only from the main chat's Send; the Templates area's Extract flow already builds a template from documents. The book should say whether the Templates flows count.
- chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit: no `in` row of feat.chat-ask covers review-table paths on Home; the row sits on feat.chat-ask.scope.composer as the nearest.
- fe:data/plusMenu.ts cites chat-thread.attach-context.r.a-create-row-shows-only-when-the-agent-can-make-it; the rule it follows is chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section (dropped after round-1 review: a comment-only citation fix, not a user-visible gap).
- canvas.set-width.r.a-review-tables-width-is-kept-for-the-person waits on q.canvas-set-width-where-a-review-tables-width-is-kept (book question).

## Gaps of other lists
- canvas.set-width.r.the-keyboard-moves-the-line (decided) is not followed: the split has no key handler (fe:clavia/artifact/ArtifactPanel.tsx "tabIndex={0} onPointerDown={drag}"). Covered by seed:code-the-resize-line-still-answers-canvas-set-width in unplaced-1/2, so not added here.
- legal-template.share (part-3): sharing one of several templates made in one chat warns first; not checked.

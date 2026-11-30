---
slice: slice.lb-1418-gate-side-view-steps-aside
bug: bug.narrow-rule-says-nothing-about-a-page-in-the-conversation-place
finder: finder-code-lb1418
angle: by code
kind_of_miss: "a rule for a narrow window says what the canvas takes there, and never says what a page drawn in the conversation's own column does at that width"
---

| place | why it may be the same miss |
|---|---|
| canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen | `fe:clavia/clavia.css "@media (max-width: 960px)"` and the `.rqp` sheet rules beside it: the stylesheet has a second narrow-window rule of the same frame, and the book's rule for it says what the panel does and never what the conversation's column holds there |
| screen.artifact-blocked.k.before-first-answer | `fe:clavia/playbooks/ArtifactBlocked.tsx "export default function ArtifactBlocked({ kind, onBack }"`: this page is drawn in the conversation's column (PlaybookChatGate, PlaybookArtifact and PlaybookDetailsPage all render it there), and the book's only row for it says when it is drawn, never that it can be given no width |
| screen.playbook-chat-gate.clone | `fe:clavia/playbooks/PlaybookChatGate.tsx "{mayClonePlaybook(row, me) && ("`: the code draws Clone inside a page that the narrow rule can zero out, and the book's row for Clone says where it sits and what it copies, never that the page it sits on can be off screen |

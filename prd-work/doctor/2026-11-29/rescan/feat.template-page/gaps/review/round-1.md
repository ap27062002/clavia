# Gap review, round 1: feat.template-page

Fresh reviewer (confirmed and dropped no row of this scan). Target book: prd. No as-built book.

| count | n |
|---|---|
| rows in the sample | 1 |
| rows checked | 1 |
| rows upheld | 1 |
| rows refuted | 0 |

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g1.01 | missing-action:canvas.open-template | upheld | fe:clavia/artifact/getArtifactState.ts "export function getArtifactState(artifact: Pick<ChatArtifact" maps only 'playbook' and 'request'; a 'template' card falls to "default:" and gets undefined, so fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)" leaves the chat. Template cards are made by fe:clavia/chat/planner.ts "href: '/templates/mutual-nda/use'". fe:clavia/artifact/types.ts "export const CanvasType = {" has no Template kind. The book page prd/part-1-chat/canvas/open-template.md is ours: no-code-yet, and its rule canvas.open-template.r.a-template-opens-beside-the-conversation is decided. A small fact to fix in code_does, which does not change the gap: this phase the jump does not reach the template page. fe:App.tsx "return inHiddenSection(pathname) ? <Navigate to=\"/\" replace /> : children" sends /templates/... to home, because fe:clavia/railNav.ts "new Set(['/templates', '/agents', '/requests', '/projects'])". Labels right: missing-action, normal, slice.canvas-open-template (seed:the-code-has-5-canvas-kinds was folded into the same slice). | no |

Notes after reading the confirm agents' drops (done/*.json): the 14 dropped rows in done/unplaced.json are book, proof or placement questions, or code that already matches the target. Checks: fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setVersion(null)" and fe:clavia/chat/ProposedEditPanel.tsx "if (last) openDocument(last)" are both present. One drop is worth a book follow-up but is not a code gap: seed:the-code-has-5-canvas-kinds notes that the code has 3 canvas kinds (ChatRequest, RequestDocument, PlaybookIncoming) that canvas.f.kind does not name. The code is ahead of the book there, so it is book work, non-blocking.

---
id: kind.chat-artifact
kind: kinds
title: What a card under a reply leads to
of: chat-turn.f.artifact, in `kind` on the card
closed: yes
status: draft
---

# What a card under a reply leads to

## 1. What the list is
A reply may carry one card, offering to open the thing that turn produced or pointed at. The card's
kind is one of the rows below. Five are declared in the card's own shape and nowhere else, so the
list is closed by the type (`fe:clavia/chat/types.ts "export interface ChatArtifact {"`); the review
table card is planned. The kind decides two
things: which mark is drawn on the card, and whether pressing Open keeps the reader in the
conversation or takes them out of it.

**The six kinds and the four the canvas takes.** The column beside a conversation holds a
playbook, a request, since the Templates request of 2026-11-26 a template, and a review table
(canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card), so a card of any of those four kinds
opens beside the conversation — and only if its address is of the right shape as well
(chat-turn.c.card-opens-beside-the-chat). The other two, contract and doc, navigate, which closes the
canvas and leaves the conversation (chat-turn.r.two-card-kinds-leave-the-chat); whether a contract
card should open beside it too is q.canvas-which-card-kinds-open-beside-the-conversation, written on
[canvas/00-about.md](canvas/00-about.md). **Today's code still has two:** the column takes a
playbook or a request and nothing else
(`fe:clavia/artifact/getArtifactState.ts "or `undefined` when no viewer shows it"`), so a template
card navigates away until the template row below is built.

**The review table card is a sixth kind, and planned.** A table made
in a chat leaves its card in the chat, and pressing it opens the table beside that chat
(legal-review-table.r.the-chat-shows-the-table-card, part-10). It is the fourth kind the canvas takes
(canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card). A Non-legal person the chat is shared
with sees one line in the card's place (legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line).

No kind has an outside effect, because nothing behind any of them leaves the browser: four open a
column in the same page, and two are a change of address inside the app.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.chat-artifact.playbook | `playbook` | a playbook, opened beside the conversation | built | canvas.open-playbook | chat-turn.l.artifact-playbook | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/types.ts "kind: 'playbook'" · fe:clavia/artifact/getArtifactState.ts "case 'playbook': {" · fe:clavia/chat/ThreadScreen.tsx "if (state) openArtifact(state, { route: pathname })" |
| kind.chat-artifact.request | `request` | a request being put together, opened beside the conversation | built | canvas.open-request | chat-turn.l.artifact-thread | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/chatStore.ts "kind: 'request' as const" · fe:clavia/artifact/getArtifactState.ts "case 'request': {" · fe:clavia/chat/ThreadScreen.tsx "if (state) openArtifact(state, { route: pathname })" |
| kind.chat-artifact.template | `template` | a template, opened beside the conversation | built | canvas.open-template | n/a: the card names its template inside the address it carries, and no link row of this book holds that address; a template gone by the time the card is pressed reads as deleted on the template page (legal-template.r.a-deleted-templates-link-says-so) | no | n/a: a card is pressed by a person and listens to nothing | pm:request-2026-11-26-templates.md "A template is its own **artifact type**, handled exactly as a playbook is" · pm:request-2026-11-26-templates.md "and its card in a chat reply opens it beside that chat." · pm:request-2026-11-26-templates.md "The reply carries one **card** for each template made: icon, name, " · fe:clavia/templates/chat/TemplateCards.tsx "{MADE_CARD_SUB}</span>" |
| kind.chat-artifact.review-table | `review-table` | a review table, opened beside its chat | planned | legal-review-chat.open-a-table | n/a: the card names its table, and the table holds the chat (legal-review-table.l.chat); no link row of this part holds the card's table. A table gone by the time the card is pressed reads as deleted in its place (legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so) | no | n/a: a card is pressed by a person and listens to nothing | pm:request-2026-11-30-review-tables.md "The chat shows the table card:" · pm:request-2026-11-30-review-tables.md "clicking it opens the table beside the chat." |
| kind.chat-artifact.contract | `contract` | a contract, on its own page | built | n/a: no action of this book. The card changes the address instead of opening anything beside the conversation, and the address both of its written cards carry answers to no record — see chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers | n/a: the address is written into the plan that produced the card and names no record this book has | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/planner.ts "href: '/requests/RQ-149' }," · fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)" |
| kind.chat-artifact.doc | `doc` | a document, on its own page | planned | n/a: no action of this book, and nothing produces a card of this kind, so nothing has ever been pressed. It would navigate like the two above it | n/a: nothing produces one, so no address exists to read an id out of | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/types.ts "kind: 'playbook'" · fe:clavia/chat/ThreadScreen.tsx "import word from '@/clavia/icons/brand/word.svg'" |

The mark on a card is drawn from the kind in three branches, not five: a playbook gets the playbook
mark, a request gets a drawn outline of a request, and everything else gets the Word logo
(`fe:clavia/chat/ThreadScreen.tsx "{a.kind === 'playbook' ? ("`). So a template card and a
contract card are both shown as Word documents, which is a third thing the kind decides and a reader
would not expect from the word on the card's own subtitle. **A template card, as the Templates
request wants it**, shows an icon, the template's name, "Template · Draft" under it, and Open; one
card for each template a reply made, the first of them opened beside the chat
(conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside). The prototype's card
reads "Template · Version N"; the request wins.

## 3. Open questions
None of its own. The one question these rows wait on is
q.canvas-which-card-kinds-open-beside-the-conversation, which is written where the column they would
open in is described, on [canvas/00-about.md](canvas/00-about.md); the two rows above that call no
action name the rule it blocks. The Templates request answered it for templates, so the template row
now calls canvas.open-template.

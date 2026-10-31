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
kind is one of five values, declared in the card's own shape and nowhere else, so the list is closed
by the type (`fe:clavia/chat/types.ts:54 "export interface ChatArtifact {"`). The kind decides two
things: which mark is drawn on the card, and whether pressing Open keeps the reader in the
conversation or takes them out of it.

**The five kinds and the two the canvas takes do not line up.** The column beside a conversation
holds a playbook or a request and nothing else
(`fe:clavia/artifact/getArtifactState.ts:11 "or `undefined` when no viewer shows it"`), so a card of
either of those two kinds opens beside the conversation — and only if its address is of the right
shape as well (chat-turn.c.card-opens-beside-the-chat). The other three navigate, which closes the canvas and
leaves the conversation (chat-turn.r.three-card-kinds-leave-the-chat). Whether that should be so is
q.chat-three-card-kinds-leave-the-chat, written on [canvas/00-about.md](canvas/00-about.md).

No kind has an outside effect, because nothing behind any of them leaves the browser: two open a
column in the same page, and three are a change of address inside the app.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.chat-artifact.playbook | `playbook` | a playbook, opened beside the conversation | built | canvas.open-playbook | chat-turn.l.artifact-playbook | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/types.ts:55 "kind: 'playbook'" · fe:clavia/artifact/getArtifactState.ts:16 "case 'playbook': {" · fe:clavia/chat/ThreadScreen.tsx:59 "if (state) openArtifact(state, { route: pathname })" |
| kind.chat-artifact.request | `request` | a request being put together, opened beside the conversation | built | canvas.open-request | chat-turn.l.artifact-thread | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/chatStore.ts:124 "kind: 'request' as const" · fe:clavia/artifact/getArtifactState.ts:20 "case 'request': {" · fe:clavia/chat/ThreadScreen.tsx:59 "if (state) openArtifact(state, { route: pathname })" |
| kind.chat-artifact.template | `template` | a template, on its own page | built | n/a: no action of this book. The card changes the address instead of opening anything beside the conversation, which closes the canvas — see chat-turn.r.three-card-kinds-leave-the-chat | n/a: the address is written into the plan that produced the card and names no record this book has | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/planner.ts:106 "artifact: { kind: 'template', name: 'Notice of Non-renewal', sub: 'Template" · fe:clavia/chat/ThreadScreen.tsx:60 "else navigate(a.href)" |
| kind.chat-artifact.contract | `contract` | a contract, on its own page | built | n/a: no action of this book. The card changes the address instead of opening anything beside the conversation, and the address both of its written cards carry answers to no record — see chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers | n/a: the address is written into the plan that produced the card and names no record this book has | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/planner.ts:67 "href: '/requests/RQ-149' }," · fe:clavia/chat/ThreadScreen.tsx:60 "else navigate(a.href)" |
| kind.chat-artifact.doc | `doc` | a document, on its own page | planned | n/a: no action of this book, and nothing produces a card of this kind, so nothing has ever been pressed. It would navigate like the two above it | n/a: nothing produces one, so no address exists to read an id out of | no | n/a: a card is pressed by a person and listens to nothing | fe:clavia/chat/types.ts:55 "kind: 'playbook'" · fe:clavia/chat/ThreadScreen.tsx:22 "import word from '@/clavia/icons/brand/word.svg'" |

The mark on a card is drawn from the kind in three branches, not five: a playbook gets the playbook
mark, a request gets a drawn outline of a request, and everything else gets the Word logo
(`fe:clavia/chat/ThreadScreen.tsx:69 "{a.kind === 'playbook' ? ("`). So a template card and a
contract card are both shown as Word documents, which is a third thing the kind decides and a reader
would not expect from the word on the card's own subtitle.

## 3. Open questions
None of its own. The one question these rows wait on is
q.chat-three-card-kinds-leave-the-chat, which is written where the column they would open in is
described, on [canvas/00-about.md](canvas/00-about.md); the three rows above that call no action
name the rule it blocks.

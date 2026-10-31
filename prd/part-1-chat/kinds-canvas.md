---
id: kind.canvas
kind: kinds
title: Canvas kinds
of: useArtifactStore.open.artifact.type
closed: yes
status: draft
---

# Canvas kinds

## 1. What the list is
The closed list of things the canvas can show. The value is kept on the open canvas in
`open.artifact.type` (`fe:clavia/artifact/types.ts:7 "export const CanvasType = {"`), and exactly
one thing reads it: the viewer switch, which draws one of two components
(`fe:clavia/artifact/ArtifactViewer.tsx:12 "case CanvasType.Playbook:"`,
`fe:clavia/artifact/ArtifactViewer.tsx:14 "case CanvasType.RequestDraft:"`). Its third branch draws
nothing (`fe:clavia/artifact/ArtifactViewer.tsx:17 "return null"`), so a value outside the list would
leave the canvas open and empty. The list is closed by
the type that declares it; nothing reads it from a record, because nothing stores the canvas at all
(canvas.r.nothing-stores-it).

Each kind has one action in this book that puts it in the canvas. The code opens both through one
call, and the book keeps two actions because they take different things and set different values: a
playbook may be opened full screen and from a list, a request never is.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.canvas.playbook | `Playbook` | Playbook | built | canvas.open-playbook | canvas.l.playbook | yes | n/a: a canvas kind is not a trigger and listens to nothing | fe:clavia/artifact/types.ts:8 "Playbook: 'Playbook'," · fe:clavia/playbooks/usePlaybookEditor.ts:2 "written back to OBJ_lb_playbook_clause" |
| kind.canvas.request | `RequestDraft` | Request | built | canvas.open-request | canvas.l.request-draft | no | n/a: a canvas kind is not a trigger and listens to nothing | fe:clavia/artifact/types.ts:9 "RequestDraft: 'RequestDraft'," · fe:clavia/artifact/ArtifactViewer.tsx:15 "<RequestDraftArtifactLazy key={key} draftId={artifact.props.draftId} />" |

**Why one of the two reaches outside the app and the other does not.** A playbook canvas is read
live: the panel asks the server for the playbook, writes every clause edit back to the stored clause
table, and its publish, archive and restore controls call real runs
(`fe:clavia/playbooks/usePlaybookEditor.ts:2 "written back to OBJ_lb_playbook_clause"`). None of that
behaviour is part-1's — it is part-2-playbooks, on the Not written list on
part-0-front/features.md — but that the kind reaches outside the browser at all is a fact about the
kind. A request canvas reaches nothing: the draft it shows lives in the browser's own memory, and the
one control on it that does reach outside, Submit, is part-4-requests' with its own action page.

**Two values here, five on the card that opens one.** A bot turn's artifact card declares five kinds
— `fe:clavia/chat/types.ts:55 "kind: 'playbook' \| 'template' \| 'contract' \| 'doc' \| 'request'"` —
and this list has a value for two of them. A card whose kind is `template` or `contract` navigates to
that thing's own page instead (`fe:clavia/chat/ThreadScreen.tsx:60 "else navigate(a.href)"`), which
closes whatever canvas was open; `doc` is declared on the card and produced nowhere in the app. The
two lists are read from two separate declarations and neither knows about the other. That is written
once, as canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card on the canvas's own page, with the
card's own side of it in part-1-chat/chat-turn/.

## 3. Open questions
None of its own: whether this list should have five values rather than two is
q.chat-three-card-kinds-leave-the-chat, which is asked on part-1-chat/canvas/00-about.md and names
both rows above among what it blocks. Nothing else about the list is open — the type declares both
values, the panel reads them and nothing writes a third.

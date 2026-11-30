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
`open.artifact.type` (`fe:clavia/artifact/types.ts "export const CanvasType = {"`), and exactly
one thing reads it: the viewer switch, which draws one of two components
(`fe:clavia/artifact/ArtifactViewer.tsx "case CanvasType.Playbook:"`,
`fe:clavia/artifact/ArtifactViewer.tsx "case CanvasType.RequestDraft:"`). Its third branch draws
nothing (`fe:clavia/artifact/ArtifactViewer.tsx "return null"`), so a value outside the list would
leave the canvas open and empty. The list is closed by
the type that declares it; nothing reads it from a record, because nothing stores the canvas at all
(canvas.r.nothing-stores-it).

Each kind has one action in this book that puts it in the canvas. The code opens both of its kinds
through one call, and the book keeps one action per kind because they take different things and set
different values: a playbook may be opened full screen and from a list, a request never is, and a
template is opened beside a conversation only, its full page over the Templates list being part-3's
template page. **The third kind, Template, is the target of the Templates request of 2026-11-26**
(canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card); the code's list still has two values, and
its third branch still draws nothing.
**Review table, the fourth value, is planned.** Part-10's legal-review-chat.open-a-table puts it in
the frame; no action of this part does. It is opened beside its chat only;
from the Review tables list it opens with the chat hidden, which is the same frame with the chat
folded (legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.canvas.playbook | `Playbook` | Playbook | built | canvas.open-playbook | canvas.l.playbook | yes | n/a: a canvas kind is not a trigger and listens to nothing | fe:clavia/artifact/types.ts "Playbook: 'Playbook'," · fe:clavia/playbooks/usePlaybookEditor.ts "with every edit written back through" |
| kind.canvas.request | `RequestDraft` | Request | built | canvas.open-request | canvas.l.request-draft | no | n/a: a canvas kind is not a trigger and listens to nothing | fe:clavia/artifact/types.ts "RequestDraft: 'RequestDraft'," · fe:clavia/artifact/ArtifactViewer.tsx "<RequestDraftArtifactLazy key={key} draftId={artifact.props.draftId} />" |
| kind.canvas.template | `Template` | Template | planned | canvas.open-template | canvas.l.template | yes | n/a: a canvas kind is not a trigger and listens to nothing | pm:request-2026-11-26-templates.md "the canvas beside a conversation holds a playbook, a request **or a template**" · pm:request-2026-11-26-templates.md "it opens **beside the conversation** (with its versions, Publish, Edit with Chat, Share and comments)" |
| kind.canvas.review-table | `ReviewTable` | Review table | planned | legal-review-chat.open-a-table | canvas.l.review-table | yes | n/a: a canvas kind is not a trigger and listens to nothing | pm:request-2026-11-30-review-tables.md "The table opens **beside the chat**; the navigation stays as it is." · pm:request-2026-11-30-review-tables.md "picking one shows it in place of the current one." |

**Why three of the four reach outside the app and one does not.** A playbook canvas is read
live: the panel asks the server for the playbook, writes every clause edit back to the stored clause
table, and its publish, clone and delete controls call real runs
(`fe:clavia/playbooks/usePlaybookEditor.ts "with every edit written back through"`). None of that
behaviour is part-1's — it is part-2-playbooks, on the Not written list on
part-0-front/features.md — but that the kind reaches outside the browser at all is a fact about the
kind. A request canvas reaches nothing: the draft it shows lives in the browser's own memory, and the
one control on it that does reach outside, Submit, is part-4-requests' with its own action page. A
template canvas reaches outside as a playbook's does: it is the template page, which reads the
stored template and writes every change into its draft, and its Publish, Share and Open in Word
call real runs. Every one of those is part-3-templates'; that the kind reaches outside at all is the
fact this row holds. A review table canvas reaches outside too: it reads the stored table and its
answers, and its controls write them; all of that is part-10-review-tables'.

**Four values here, six on the card that opens one.** A bot turn's artifact card declares five kinds
— `fe:clavia/chat/types.ts "kind: 'playbook' \| 'template' \| 'contract' \| 'doc' \| 'request'"` —
and this list has a value for three of them, two built and one planned; the review table card,
kind.chat-artifact.review-table, is a sixth card kind, planned, and Review table the fourth value here. A card whose kind is
`contract` navigates to that thing's own page instead (`fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)"`), which
closes whatever canvas was open, and so does a `template` card until the row above is built; `doc` is
declared on the card and produced nowhere in the app. The
two lists are read from two separate declarations and neither knows about the other. That is written
once, as canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card on the canvas's own page, with the
card's own side of it in part-1-chat/chat-turn/.

## 3. Open questions
None of its own: whether this list should also hold the contract is
q.canvas-which-card-kinds-open-beside-the-conversation, which is asked on
part-1-chat/canvas/00-about.md. Its template half was settled by the Templates request, so the list
gains Template. Nothing else about the list is open.

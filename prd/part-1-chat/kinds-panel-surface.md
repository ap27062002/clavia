---
id: kind.panel-surface
kind: kinds
title: What the panel beside the chat can be
of: canvas.f.kind, as the Chat PRD wants it
closed: yes
status: draft
---

# What the panel beside the chat can be

## 1. What the list is
Every flow in Chat ends the same way: a short answer in the conversation, a card for each output,
and the output itself open in a panel on the right. **What that panel can be is six things and no
others** — the PM's Chat PRD of 2026-11-18 covers all sixteen starter flows and says plainly that
"Six surfaces cover all 16 flows"
(pm:request-2026-11-18-chat-prd.md "**Right-panel surfaces.** Six surfaces cover all 16 flows."),
so the list is closed by her document rather than by a type in the code.

**This is the target, not what is built.** Today the column beside a conversation holds a playbook
or a request and nothing else, which is canvas.f.kind and the list on
[kinds-canvas.md](kinds-canvas.md); what that panel holds today is not on the list below, and nothing
on the list below exists. The two lists are kept apart on purpose, under the PM's ruling of 2026-11-18 that her
PRD is the target and the pages already there stay as today, so nothing here withdraws anything.
What each surface's rules are, and which action opens it, is later waves.

A surface is what the panel *is*, not what is in it: the same document editor holds a redline, a
draft, a memo, a summary and a template, and the flow that opened it decides which. Eleven jobs
reach six surfaces, and seven of the eleven end in the document editor.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.panel-surface.document-editor | `document` | a Word-like page the person reads and edits | planned | chat-turn.show-tracked-changes-on-a-document opens it with tracked changes for the redline, edit and comparison jobs, chat-turn.show-proposals-on-a-document shows an edit's proposals in it, and chat-turn.write-a-document writes the pack's memo, a contract summary and a memo on a document into it, as the platform's own document (dec.2026-11-19.chat-outputs-are-platform-artifacts). Which editor shows a marked-up document is q.canvas-the-chat-editor-is-the-request-pages-editor, and whether the three documents open in the platform's editor is q.chat-turn-write-a-document-opens-in-the-editor; with both recommended answers they are two editors | n/a: not written yet — the thing a document surface holds is part-4's legal-document and the Chat PRD's own uploads, and which is not settled | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.table | `table` | an issues table, one row per issue | planned | chat-turn.build-a-table builds it, as the platform's own table (dec.2026-11-19.chat-outputs-are-platform-artifacts) | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.deck | `deck` | slides, with a thumbnail rail | planned | chat-turn.build-a-deck builds it, as the platform's own deck; whether it keeps the thumbnail rail is q.chat-turn-build-a-deck-the-platform-deck-is-enough | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.email | `email` | an email to the other side, ready to edit | planned | chat-turn.draft-an-email drafts it, as the platform's own email draft. Who sends it, and how, is q.chat-thread-a-job-email-is-really-sent | n/a: not written yet | yes | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.calendar | `calendar` | renewal dates read out of contracts | planned | chat-turn.build-a-calendar laid it out, and both are out of this phase since 2026-12-04 (dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase, which answered q.chat-turn-calendar-and-inbox-are-built-as): nothing the platform offers can carry its live buttons, so it would need a surface of Legal Brain's own | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.actionables-inbox | `inbox` | asks that mention the person, from every place they come from | planned | chat-turn.build-an-actionables-inbox laid it out, and both are out of this phase since 2026-12-04 (dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase, which answered q.chat-turn-calendar-and-inbox-are-built-as): nothing the platform offers can carry its live buttons, so it would need a surface of Legal Brain's own | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |

Every one of the six reads **planned**: not one is built, and the two that are
(kind.canvas.playbook, kind.canvas.request) are not on this list. A reader who needs to know what
the panel does today should read [kinds-canvas.md](kinds-canvas.md) instead; this page says what it
is to become.

## 3. Open questions
One of its own, below. What each surface may do, who may open it, and what it stores are later waves of
the Chat PRD carry-in, and the questions they raise are written there. The PRD's own five open
questions were answered on 2026-11-18 and are recorded in
[request-2026-11-18-chat-prd.md](../../prd-work/pm/request-2026-11-18-chat-prd.md); two of them
reach this page's surfaces and are written into the waves that build them — the calendar and the
inbox read only what the signed-in person may already see, and a pack's four artifacts stay as
snapshots once built.

```question
id: q.canvas-what-a-reload-keeps
blocks: [kind.panel-surface.document-editor, kind.panel-surface.table, kind.panel-surface.deck, kind.panel-surface.email, kind.panel-surface.calendar, kind.panel-surface.actionables-inbox, chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat]
ask: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
options: [every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it | nothing is saved, and a reload starts the panel again, as the shared Chat prototype does]
recommended: every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
```

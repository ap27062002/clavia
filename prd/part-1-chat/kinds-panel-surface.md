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
| kind.panel-surface.document-editor | `document` | a Word-like page the person reads and edits | planned | n/a: no action of this book opens one yet; which action does is a later wave | n/a: not written yet — the thing a document surface holds is part-4's legal-document and the Chat PRD's own uploads, and which is not settled | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.table | `table` | an issues table, one row per issue | planned | n/a: no action of this book opens one yet | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.deck | `deck` | slides, with a thumbnail rail | planned | n/a: no action of this book opens one yet | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.email | `email` | an email to the other side, ready to edit | planned | n/a: no action of this book opens one yet. Its Send opens the mail app and sends nothing itself, which is the PM's own non-goal for v1 | n/a: not written yet | yes | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.calendar | `calendar` | renewal dates read out of contracts | planned | n/a: no action of this book opens one yet | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |
| kind.panel-surface.actionables-inbox | `inbox` | asks that mention the person, from every place they come from | planned | n/a: no action of this book opens one yet | n/a: not written yet | no | n/a: a panel is opened by a person pressing a card and listens to nothing | n/a: nothing is built, so no code says it; what this surface is comes from the Chat PRD, quoted on the rules that carry it |

Every one of the six reads **planned**: not one is built, and the two that are
(kind.canvas.playbook, kind.canvas.request) are not on this list. A reader who needs to know what
the panel does today should read [kinds-canvas.md](kinds-canvas.md) instead; this page says what it
is to become.

## 3. Open questions
None of its own. What each surface may do, who may open it, and what it stores are later waves of
the Chat PRD carry-in, and the questions they raise are written there. The PRD's own five open
questions were answered on 2026-11-18 and are recorded in
[request-2026-11-18-chat-prd.md](../../prd-work/pm/request-2026-11-18-chat-prd.md); two of them
reach this page's surfaces and are written into the waves that build them — the calendar and the
inbox read only what the signed-in person may already see, and a pack's four artifacts stay as
snapshots once built.

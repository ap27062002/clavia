---
id: chg.2026-12-02.lb-1993-template-chat-header-link
kind: change
title: A template chat's header opens its template again
slice: slice.lb-1993-template-chat-header-link
status: open
---

# A template chat's header opens its template again

## 1. Why
Atlas LB-1993: once the template beside its chat is closed, the chat has no way back. Vinay Khatri decided it on
2 December 2026 (option 1 of the build loop's question): the template chat's header gets Open <the template's name>,
and its Outputs and files list holds the template; both open it beside the chat at its latest version, the same words
and control a playbook's chat already has (screen.playbook-chat.open-playbook). Both start canvas.open-template.
Nothing else changes: no stored data, no history row, no message, no permission.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.open-template.r.the-template-chats-header-brings-it-back | added | part-1-chat/canvas/open-template.md | the header controls put the template beside the chat again on its latest version; why: d.01, request |
| canvas.open-template.t.template-chat-shortcut | added | part-1-chat/canvas/open-template.md | the shortcut's words, Open <the template's name>; why: d.02, request |
| canvas.open-template.t.template-chat-outputs | added | part-1-chat/canvas/open-template.md | Outputs and files lists <the template's name> · Template; why: d.02, request |
| screen.template-chat | added | screens/part-3-templates.md | the template chat as a screen of its own; why: d.01 |
| screen.template-chat.open-template | added | screens/part-3-templates.md | the header shortcut; why: d.01, request |
| screen.template-chat.outputs | added | screens/part-3-templates.md | the header's Outputs and files; why: d.02, request |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1993-template-chat-header-link
why: Vinay Khatri decided on LB-1993 that a template chat's header brings its template back, as a playbook chat's header does
decisions: []
added: [canvas.open-template.r.the-template-chats-header-brings-it-back, canvas.open-template.t.template-chat-shortcut, canvas.open-template.t.template-chat-outputs, screen.template-chat, screen.template-chat.open-template, screen.template-chat.outputs]
changed: []
removed: []
```

### part-1-chat/canvas/open-template.md, 2. Rules

#### canvas.open-template.r.the-template-chats-header-brings-it-back · A template chat's header opens its template beside the chat again
**When** somebody presses Open <the template's name> or picks the template in Outputs and files in a template chat's header, **the system shall** put that template beside the chat again on its latest version (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version), also after the panel was closed; an Edit with Chat chat names the template it edits, a Describe, Upload or Extract chat names the templates its replies made (the shortcut the one beside the chat, else the first, and Outputs and files every one), and a chat with no template yet shows neither control.

```rule
id: canvas.open-template.r.the-template-chats-header-brings-it-back
ears: event
uses: [canvas.f.kind, canvas.f.id, canvas.f.route, legal-template.f.key, legal-template.f.title, canvas.open-template.r.a-template-opens-beside-the-conversation, canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-12-02.the-template-chats-header-opens-its-template
questions: []
examples: [canvas.open-template.x.a-card-opens-the-template-beside]
proofs: [proof.tec-the-template-chats-header-brings-its-template-back]
sources:
  - pm:request-2026-12-02-template-chat-header-link.md "the template chat's header gets an Open <the template's name> control, and its Outputs and files list holds the template; both open it beside the chat at its latest version"
```

### part-1-chat/canvas/open-template.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-template.t.template-chat-shortcut | screen.template-chat.open-template | Open \<the template's name\> | true, and it is the same control and words a playbook's chat draws (canvas.open-playbook.t.playbook-chat-shortcut): the template comes back beside this chat on its latest version, and the address does not change | canvas.open-template.r.the-template-chats-header-brings-it-back | yes |
| canvas.open-template.t.template-chat-outputs | screen.template-chat.outputs | Outputs and files, listing \<the template's name\> · Template | true: each template the chat is about is listed once, and picking one puts it beside this chat on its latest version | canvas.open-template.r.the-template-chats-header-brings-it-back | yes |

### screens/part-3-templates.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.template-chat | Template chat | ours: route /chat/tpl-ses-edit-<key> (Edit with Chat) or /chat/tpl-ses-<flow> (Describe, Upload, Extract), the template's conversation with Clavia, the template beside it (chat-thread.template-thread) | fe:clavia/templates/chat/TemplateServerThread.tsx "export default function TemplateServerThread" |

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.template-chat.open-template | Open \<the template's name\> (the aria-label) | the chat's header, beside the title and its other controls, while the chat has a template: the one it edits, else the one beside it, else the first a reply made | canvas.open-template | actor.lawyer, actor.legal-admin, actor.requester, as the chat's own sharing or the template's rights already let them read it | fe:clavia/templates/chat/TemplateServerThread.tsx "quickLink={header.quickLink}" |
| screen.template-chat.outputs | Outputs and files (the aria-label), listing \<the template's name\> · Template | the chat's header, beside Open \<the template's name\>, while the chat has a template; one row per template it is about | canvas.open-template | actor.lawyer, actor.legal-admin, actor.requester, as the chat's own sharing or the template's rights already let them read it | fe:clavia/templates/chat/TemplateServerThread.tsx "outputs={header.outputs}" |

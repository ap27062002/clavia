---
id: chg.2026-12-02.lb-2019-template-card-in-the-reply
kind: change
title: A template chat's reply carries one card for each template made
slice: slice.lb-2019-template-card-in-the-reply
status: open
skill_version: git:082da3a2b files:d57ff6c2
---

# A template chat's reply carries one card for each template made

## 1. Why
Atlas LB-2019, reported on QA: in a Describe, Upload or Extract chat, the reply that made a template carries no
template card. The template opens beside the chat by itself once, and after × nothing in the chat opens it again.
The book's rule conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside is decided (the PM's
request) and is kept word for word; the code follows it. The screen row and the kind row said the card was not
built; they now say it is. No stored field, automation or object changes: the server already posts one
`legal_template` card message per template made; the app now draws each one.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | changed | conventions/template-drafting.md | target text kept; the code must follow it: one card per template made, the first opens beside the chat, a card opens its template; why: d.01, d.02, d.03, d.04 |
| screen.bot-turn.artifact-card | changed | screens/part-1-chat.md | the note "ours: the template card is not built" becomes where ours draws it: each card in its own message's row; why: t.02, d.02 |
| kind.chat-artifact.template | changed | part-1-chat/kinds-chat-artifact.md | status planned becomes built, with the code that draws the card as a source; why: t.02, d.02 |
| canvas.open-template.t.card | changed | part-1-chat/canvas/open-template.md | the words "navigates away in the code" go: in a server template chat the card opens its template beside the conversation; why: t.02, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-2019-template-card-in-the-reply
why: a template chat's reply drew no template card, so a template closed beside the chat could not be opened again; the decided rule is kept and the code follows it
decisions: []
added: []
changed: [conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, screen.bot-turn.artifact-card, kind.chat-artifact.template, canvas.open-template.t.card]
removed: []
```

### conventions/template-drafting.md, 2. Rules

#### conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside · One card per template made; the first opens beside the chat
**When** Clavia's reply has made templates, **the system shall** carry one card for each template made (icon, name, "Template · Draft", and Open; kind.chat-artifact.template), open the first beside the chat, leave the others a click away on their cards, and highlight every one in the Templates list (legal-template.r.a-new-template-is-highlighted-once); clicking a card opens that template beside the chat (canvas.open-template).

```rule
id: conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside
ears: event
uses: [kind.chat-artifact.template, canvas.open-template, legal-template.r.a-new-template-is-highlighted-once, chat-turn.f.artifact]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.template-drafting.x.three-cards-from-one-upload]
sources:
  - pm:request-2026-11-26-templates.md "The reply carries one **card** for each template made: icon, name, "
  - pm:request-2026-11-26-templates.md "Clicking a card opens that template beside the chat."
  - pm:request-2026-11-26-templates.md "With several templates, the first opens beside the chat; the others are a click away on their cards and are highlighted in the Templates list."
  - pm:request-2026-11-26-templates.md "One card per template; the first opens beside the chat (§B4.3)."
```

### part-1-chat/kinds-chat-artifact.md, 2. Kinds

| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.chat-artifact.template | `template` | a template, opened beside the conversation | built | canvas.open-template | n/a: the card names its template inside the address it carries, and no link row of this book holds that address; a template gone by the time the card is pressed reads as deleted on the template page (legal-template.r.a-deleted-templates-link-says-so) | no | n/a: a card is pressed by a person and listens to nothing | pm:request-2026-11-26-templates.md "A template is its own **artifact type**, handled exactly as a playbook is" · pm:request-2026-11-26-templates.md "and its card in a chat reply opens it beside that chat." · pm:request-2026-11-26-templates.md "The reply carries one **card** for each template made: icon, name, " · fe:clavia/templates/chat/TemplateCards.tsx "<span className=\"artifact-sub\">{MADE_CARD_SUB}</span>" |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | at most one per reply, under the words, except in a template flow, where a reply carries one card for each template made (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside); a template card reads the template's name, Template · Draft and Open (ours: in a server template chat each card sits in its own message's row of the thread, with the template's mark); a review table card reads <table name> · Review table · N documents · N columns, with · reading while it is read (legal-review-table.r.the-chat-shows-the-table-card; ours: not built) | canvas.open-playbook or canvas.open-request or canvas.open-template or legal-review-chat.open-a-table | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "onClick={() => openArtifact(a)}>" |

### part-1-chat/canvas/open-template.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-template.t.card | screen.bot-turn.artifact-card | the template's name, Template · Draft, and Open | Open puts that template beside the conversation; the conversation stays on screen, also after the panel was closed. The prototype's card reads Template · Version N; the request's words and behaviour win | canvas.open-template.r.a-template-opens-beside-the-conversation | yes |

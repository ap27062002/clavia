---
id: dec.2026-12-03.several-templates-in-any-template-chat
kind: decision
title: Any template chat can make several templates; changes go to the template open beside the chat
status: agreed
---

# Any template chat can make several templates; changes go to the template open beside the chat

## 1. Question
A Describe chat made one template, and a second one asked for got "please start a new chat"
(legal-template.start-describing.r.one-template-per-chat). Rework's "A new template" was started with New
Template, Describe, naming the template as the basis. Upload and Extract chats already made several, and a
change asked in them went to the template open beside the chat. May any template chat make several
templates, and where does a change go when it has?

## 2. Choice

```decision
id: dec.2026-12-03.several-templates-in-any-template-chat
question: May a Describe chat and a Rework in a template's chat make more than one template, as Upload and Extract chats do, and which template does a change asked there go to?
options: [Any template chat (Describe, Rework, Upload, Extract) can make several templates, one after the other; Rework's A new template is made in the same chat; every change goes to the template open beside the chat, and with none open Clavia asks "Which template should I change?" | One template per Describe chat, and a new chat for the next one, as before]
chosen: Any template chat (Describe, Rework, Upload, Extract) can make several templates, one after the other; Rework's A new template is made in the same chat; every change goes to the template open beside the chat, and with none open Clavia asks "Which template should I change?"
reason: Hitansh Chandra in chat on 2026-12-03, pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Multiple templates possible in any chat, even in describe and rework" and pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Yes need to change"
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: []
changes: [legal-template.start-describing.r.one-template-per-chat, legal-template.start-describing.r.several-templates-in-one-chat, legal-template.start-describing.t.another-template, feat.template-describe.scope.second-template-in-one-chat, legal-template.start-reworking-with-chat.r.a-new-template-is-made-here, legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat, legal-template.edit-with-chat-land-the-change.t.which-template, legal-template.start-describing.t.next-template, legal-template.start-reworking-with-chat.t.new-or-change-for-a-country, legal-template.start-reworking-with-chat.t.new-or-change-for-a-language]
may_change_if: people lose track of which template a chat is changing
```

## 3. Why
Two-way: no stored data changes shape (a chat is already the conversation of several templates after an
Upload or an Extract), nothing is sent to anyone, and nobody is part way through, since none of it is built.

What holds now:

- **Several in one chat.** A Describe chat, a Rework in a template's chat, an Upload chat and an Extract chat
  can each make more than one template. Nobody is sent to a new chat to make another.
- **One after the other.** An ask that names several ("an NDA and a DPA") makes them in the order asked, each
  through its own Existing check, plan, questions, draft and reply; the next starts once the one before is
  drafted, with "Next, the <second>." (legal-template.start-describing.r.several-templates-in-one-chat).
- **A later ask.** A later ask that asks for a new template makes one; any other ask is a change to the
  template open beside the chat.
- **Rework's new template.** Another jurisdiction, a translation or a variant comes out of the same chat, built
  on the template open there and owned by whoever asked; it then opens beside the chat, and its basis stays as it was
  (legal-template.start-reworking-with-chat.r.a-new-template-is-made-here).
- **Where a change goes.** Every change goes to the template open beside the chat, never another one; with
  none open and more than one made, Clavia asks on one question card "Which template should I change?"
  (legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat).

As for Upload and Extract before, such a chat belongs to each template it made, so Edit with Chat from any of
them comes back to it.

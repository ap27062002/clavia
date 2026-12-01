---
id: dec.2026-12-01.the-create-section-comes-back
kind: decision
title: The Add menu ends with a Create section, Document, Presentation, Sheet and App, each adding its own chip
status: agreed
---

# The Add menu ends with a Create section, Document, Presentation, Sheet and App, each adding its own chip

## 1. Question
Does the Add menu of New Chat's box show the Create section?

## 2. Choice

```decision
id: dec.2026-12-01.the-create-section-comes-back
question: Does the Add menu of New Chat's box show the Create section?
options: [add the Create section with Document, Presentation, Sheet and App, each adding its chip to the box as the prototype does | keep it out, as feat.chat-composer.scope.create-targets had it]
chosen: add the Create section with Document, Presentation, Sheet and App, each adding its chip to the box as the prototype does
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1562), pm:answers.md "need to add those 'Create' section (Document, Presentation, Sheet, App) too"
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-the-create-section-comes-in]
changes: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, feat.chat-composer.scope.create-targets, screen.composer.create-document, screen.composer.create-presentation, screen.composer.create-sheet, screen.composer.create-app, screen.composer.create-routine]
may_change_if: the PM decides what Clavia makes from a Create chip, and that needs the chip to say more
```

## 3. Why
The PM's request lists the Create section, and the prototype draws it at the foot of the Add menu, each row adding a New document, New presentation, New sheet or New app chip (proto:chat-input-v1/chat-input.html "CMPX.add('doc','New '+k.slice(4).toLowerCase()"). feat.chat-composer.scope.create-targets had put it out because the book has no surface for any of the four. Harshal Kotti brought it in. This decision covers the menu and the chip only. What Clavia makes once a message with a Create chip is sent is not decided by anyone yet; it is asked of the PM in prd-work/findings/part-1-chat.md, and no rule here invents it. It is a two-way door: nothing is made, stored or sent when the row is chosen.

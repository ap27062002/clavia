---
id: chg.2026-12-01.lb-1750-create-sends-its-type
kind: change
title: A Create pick sends its kind as messageContext.create.type, and the App row comes out
status: open
---

# A Create pick sends its kind as messageContext.create.type, and the App row comes out

## 1. Why
Atlas LB-1750: Harshal Kotti decided on 2026-12-01 that a pick from the chat input's Create section
sends its kind with the message as the platform's own `messageContext.create.type`, so the platform
hands the agent one hidden instruction for what to make, and that the App row comes out, since no
capability builds an app in Clavia or Enterprise Brain. The visible text is unchanged. His words are
in prd-work/pm/engineering-2026-12-01-lb-1750.md.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | changed | part-1-chat/chat-thread/attach-context.md | three rows, no App; the sent message carries the kind as messageContext.create.type; why: rule-differs:chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section.lb-1750, dec.2026-12-01.create-sends-its-type |
| chat-thread.attach-context.x.grace-puts-the-box-in-create-document-mode | changed | part-1-chat/chat-thread/attach-context.md | three rows, no App; the send carries DOCUMENT; why: rule-differs:chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section.lb-1750 |
| chat-thread.ask.r.a-create-pill-only-changes-the-words | changed | part-1-chat/chat-thread/ask.md | only the Projects ask box; the agent's box sends the kind; why: rule-differs:chat-thread.ask.r.a-create-pill-only-changes-the-words.lb-1750 |
| chat-thread.ask.x.a-create-pill-only-changes-the-words | changed | part-1-chat/chat-thread/ask.md | the Projects ask box; no kind rides with the message; why: rule-differs:chat-thread.ask.r.a-create-pill-only-changes-the-words.lb-1750 |
| screen.composer.create-app | changed | screens/part-1-chat.md | removed by Atlas LB-1750; why: dec.2026-12-01.create-sends-its-type |
| feat.chat-composer.scope.create-targets | changed | part-1-chat/feature-chat-composer.md | three kinds; each sends its kind; why: dec.2026-12-01.create-sends-its-type |
| feat.chat-ask.scope.create-targets | changed | part-1-chat/feature-chat-ask.md | the Projects ask box's list, App out of the agent's box; why: dec.2026-12-01.create-sends-its-type |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1750-create-sends-its-type
why: Harshal Kotti, 2026-12-01 (Atlas LB-1750): a Create pick sends its kind as messageContext.create.type, and the App row comes out
decisions: [dec.2026-12-01.create-sends-its-type]
added: []
changed: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, chat-thread.attach-context.x.grace-puts-the-box-in-create-document-mode, chat-thread.ask.r.a-create-pill-only-changes-the-words, chat-thread.ask.x.a-create-pill-only-changes-the-words, screen.composer.create-app, feat.chat-composer.scope.create-targets, feat.chat-ask.scope.create-targets]
removed: []
```

### part-1-chat/chat-thread/attach-context.md, 2. Rules

#### chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section · The Add menu ends with Create: Document, Presentation and Sheet, each putting the box in its Create mode and sending its kind with the message
**Where** the box is New Chat's, at home or docked, **the system shall** end the Add menu with a Create heading and three rows, Document, Presentation and Sheet, each with its kind's mark; **the system shall not** draw an App row, because no capability builds an app, in Clavia or Enterprise Brain. **The system shall** draw a row only while the agent that will answer has the capability that row makes through, read from that agent's own saved config: Document only with createDocxOrPdf on, Presentation only with createPPTX on, and Sheet only with createExcel on; **when** none of the three is on, **the system shall not** draw the Create heading either. **While** those capabilities are still being read, **or when** they cannot be read, **the system shall** draw all three rows, never none for a read that did not land. **When** the person chooses one, **the system shall** close the menu, put the box in that kind's Create mode, **and shall** put the cursor back in the box. The mode is not a chip and is not in the chip row above the box: it is the kind's own mark, the same one its menu row shows, then the words Create document, Create presentation or Create sheet, in the accent colour, with no border and no background. It stands IN the line the person types, at the start of that line. The mode alone is enough to send. **When** the message is sent, its words lead with the mode, as Create document — and the words typed, or Create document alone with no words, **and** the box has no mode after it; **the system shall** also carry the kind with that message as the platform's own messageContext.create.type, DOCUMENT, PRESENTATION or SHEET, which the platform turns into one hidden instruction for the agent, **and shall not** carry a create key on a message the box had no mode for. **The system shall not** make or reserve anything when the row is chosen.

`decision: dec.2026-12-01.create-sends-its-type`
`uses: [screen.composer.create-document, screen.composer.create-presentation, screen.composer.create-sheet]`

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.create-app | none: removed by Atlas LB-1750 | none; it was the Create group's fourth row, at the foot of the add menu | no action: the control is gone. Until Atlas LB-1750 it put the box in a Create app mode; no capability builds an app, in Clavia or Enterprise Brain, so the row was hidden (dec.2026-12-01.create-sends-its-type) | actor.lawyer, actor.legal-admin | pm:engineering-2026-12-01-lb-1750.md "hide the App row" |

### part-1-chat/chat-thread/ask.md, 2. Rules

#### chat-thread.ask.r.a-create-pill-only-changes-the-words · Choosing something to create adds words and a prompt, and makes nothing
**When** somebody chooses Document, Presentation, Sheet, App or Routine from the Projects ask box, **the system shall** add a pill saying what is to be made and change the box's prompt to ask for the detail it would need, and **shall** make nothing and reserve nothing — that box's choice reaches the turn only as the words in front of the message. **In** the box where Clavia's agent answers, the Create section's Document, Presentation and Sheet go further: the kind rides with the message as messageContext.create.type, which the platform turns into one instruction for the agent (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section).

`decision: dec.2026-12-01.create-sends-its-type`

### part-1-chat/feature-chat-composer.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-composer.scope.create-targets | in | the Create section's Document, Presentation and Sheet at the foot of the Add menu, each putting the box in its one Create mode, shown as the kind's mark and the words Create document, Create presentation or Create sheet, and each sending its kind with the message as messageContext.create.type (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section) | Harshal Kotti brought it in on 2026-12-01 (q.chat-composer-the-create-section-comes-in), made it a mode in the box instead of a chip the same day (q.chat-composer-create-shows-as-a-mode-in-the-box), and later that day decided what a pick sends and took the App row out (dec.2026-12-01.create-sends-its-type, Atlas LB-1750) | pm:request-2026-11-28-chat-composer-and-prompts.md "then a Create section with Document" |

### part-1-chat/feature-chat-ask.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-ask.scope.create-targets | out | the Projects ask box's Create a document, presentation, sheet, app and routine | out of scope: picking one adds a pill with a placeholder hint and nothing else, and these are surfaces this book does not contain in that box. In the box where Clavia's agent answers, the Add menu's Create section (Document, Presentation and Sheet — App came out on 2026-12-01, dec.2026-12-01.create-sends-its-type) came in under feat.chat-composer.scope.create-targets; this row stays out for the other boxes | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" |

---
id: chg.2026-12-01.lb-1750-create-sends-its-type
kind: change
title: A Create pick sends its kind as messageContext.create.type, and the App row comes out
slice: slice.lb-1750-create-sends-its-type
status: open
---

# A Create pick sends its kind as messageContext.create.type, and the App row comes out

## 1. Why
Atlas LB-1750: Harshal Kotti decided on 2026-12-01 that a pick from the chat input's Create section
sends its kind with the message as the platform's own `messageContext.create.type`, and that the App
row comes out. The visible text is unchanged; the platform half is uacode#67789.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | changed | part-1-chat/chat-thread/attach-context.md | three rows, no App; the sent message carries the kind; why: rule-differs:chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section.lb-1750, t.01, t.03, t.04, d.01, d.03, d.04, dec.2026-12-01.create-sends-its-type |
| chat-thread.ask.r.a-create-pill-only-changes-the-words | changed | part-1-chat/chat-thread/ask.md | only the Projects ask box; the agent's box sends the kind; why: rule-differs:chat-thread.ask.r.a-create-pill-only-changes-the-words.lb-1750, t.02, d.02 |
| screen.composer.create-app | changed | screens/part-1-chat.md | removed by Atlas LB-1750; why: t.01, d.01 |
| feat.chat-composer.scope.create-targets | changed | part-1-chat/feature-chat-composer.md | three kinds; each sends its kind; why: t.01, d.01 |
| feat.chat-ask.scope.create-targets | changed | part-1-chat/feature-chat-ask.md | the Projects ask box's list; why: t.02, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1750-create-sends-its-type
why: Harshal Kotti, 2026-12-01 (Atlas LB-1750): a Create pick sends its kind as messageContext.create.type, and the App row comes out
decisions: [dec.2026-12-01.create-sends-its-type]
added: []
changed: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, chat-thread.ask.r.a-create-pill-only-changes-the-words, screen.composer.create-app, feat.chat-composer.scope.create-targets, feat.chat-ask.scope.create-targets]
removed: []
```

### part-1-chat/chat-thread/attach-context.md, 2. Rules

#### chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section · The Add menu ends with Create: Document, Presentation and Sheet, each putting the box in its Create mode and sending its kind with the message
**Where** the box is New Chat's, at home or docked, **the system shall** end the Add menu with a Create heading and three rows, Document, Presentation and Sheet, each with its kind's mark; **the system shall not** draw an App row, because no capability builds an app, in Clavia or Enterprise Brain. **When** the person chooses one, **the system shall** close the menu, put the box in that kind's Create mode, **and shall** put the cursor back in the box. The mode is not a chip and is not in the chip row above the box: it is the kind's own mark, the same one its menu row shows, then the words Create document, Create presentation or Create sheet, in the accent colour, with no border and no background. The mode alone is enough to send. **When** the message is sent, its words lead with the mode, as Create document — and the words typed, or Create document alone with no words, **and** the box has no mode after it; **the system shall** also carry the kind with that message as the platform's own messageContext.create.type, DOCUMENT, PRESENTATION or SHEET, which the platform turns into one hidden instruction for the agent, **and shall not** carry a create key on a message the box had no mode for. **The system shall not** make or reserve anything when the row is chosen.

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.create-app | none: removed by Atlas LB-1750 | none; it was the Create group's fourth row, at the foot of the add menu | no action: the control is gone. Until Atlas LB-1750 it put the box in a Create app mode; no capability builds an app, in Clavia or Enterprise Brain, so the row was hidden (dec.2026-12-01.create-sends-its-type) | actor.lawyer, actor.legal-admin | pm:engineering-2026-12-01-lb-1750.md "hide the App row" |

### part-1-chat/chat-thread/ask.md, 2. Rules

#### chat-thread.ask.r.a-create-pill-only-changes-the-words · Choosing something to create adds words and a prompt, and makes nothing
**When** somebody chooses Document, Presentation, Sheet, App or Routine from the Projects ask box, **the system shall** add a pill saying what is to be made and change the box's prompt to ask for the detail it would need, and **shall** make nothing and reserve nothing — that box's choice reaches the turn only as the words in front of the message. **In** the box where Clavia's agent answers, the Create section's Document, Presentation and Sheet go further: the kind rides with the message as messageContext.create.type, which the platform turns into one instruction for the agent (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section).

### part-1-chat/feature-chat-composer.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-composer.scope.create-targets | in | the Create section's Document, Presentation and Sheet at the foot of the Add menu, each putting the box in its one Create mode, shown as the kind's mark and the words Create document, Create presentation or Create sheet, and each sending its kind with the message as messageContext.create.type (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section) | Harshal Kotti brought it in on 2026-12-01 (q.chat-composer-the-create-section-comes-in), made it a mode in the box instead of a chip the same day (q.chat-composer-create-shows-as-a-mode-in-the-box), and later that day decided what a pick sends and took the App row out (dec.2026-12-01.create-sends-its-type, Atlas LB-1750) | pm:request-2026-11-28-chat-composer-and-prompts.md "then a Create section with Document" |

### part-1-chat/feature-chat-ask.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-ask.scope.create-targets | out | the Projects ask box's Create a document, presentation, sheet, app and routine | out of scope: picking one adds a pill with a placeholder hint and nothing else, and these are surfaces this book does not contain in that box. In the box where Clavia's agent answers, the Add menu's Create section (Document, Presentation and Sheet — App came out on 2026-12-01, dec.2026-12-01.create-sends-its-type) came in under feat.chat-composer.scope.create-targets; this row stays out for the other boxes | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" |

### proofs.md

The two proof rows the ticket names now say the decided behaviour:
`proof.composer-each-create-row-adds-its-new-chip-makes-nothing-and-backspace-takes-it-off`
(three rows, no App, and the send carrying messageContext.create.type) and
`proof.create-document-pill-adds-words-and-makes-nothing` (the Projects ask box, no kind with the
message). `why: t.01, t.02, d.01, d.02`.

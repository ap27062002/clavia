---
id: dec.2026-12-01.create-shows-as-a-mode-in-the-box
kind: decision
title: A Create pick shows as one mode in the box, the kind's mark and its Create words, not as a chip
status: agreed
---

# A Create pick shows as one mode in the box, the kind's mark and its Create words, not as a chip

## 1. Question
How does a pick from the Add menu's Create section show in New Chat's box?

## 2. Choice

```decision
id: dec.2026-12-01.create-shows-as-a-mode-in-the-box
question: How does a pick from the Add menu's Create section show in New Chat's box?
options: [as one mode in the box, not a chip: the kind's own mark then the words Create document, Create presentation, Create sheet or Create app, words only, the mark changing with the kind | as a chip in the chip row above the box, as the prototype draws it]
chosen: as one mode in the box, not a chip: the kind's own mark then the words Create document, Create presentation, Create sheet or Create app, words only, the mark changing with the kind
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1562), pm:answers.md "only the text should shown and also the image in the front should change"
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-create-shows-as-a-mode-in-the-box]
changes: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, feat.chat-composer.scope.create-targets, screen.composer.create-document, screen.composer.create-presentation, screen.composer.create-sheet, screen.composer.create-app]
may_change_if: the PM decides what Clavia makes from a Create pick, and that needs the box to say more
```

## 3. Why
Harshal Kotti asked for every Create pick to look like the "Create image" mode of the picture he gave: no chip, only the words, and the mark in front changing with the kind. The rest follows from that ask and from the picture, and is decided here as two-way, since nothing is made, stored or sent when the row is chosen:

- **Where it stands.** It sat in the bar (after Improve Prompt) from 2026-12-01. Harshal Kotti moved it into the text line itself on 2026-12-02, on Atlas LB-1750 (pm:engineering-2026-12-01-lb-1750.md "the Create tag rides inline in the text line"), with that ticket's reference picture as the look: the tag opens the line the person types, so the words run on after it and a long message wraps beneath it, and the bar keeps only its own controls. The rule carries the exact wording.
- **One at a time.** A box makes one thing, so choosing another kind replaces the mode and choosing the same kind again keeps it.
- **Taking it off.** As in the picture, the mark turns into an × when pointed at or focused, and pressing it takes the mode off; it is a button named Remove Create document (and so on). Backspace treats it as one more chip.
- **The empty line.** While a mode is on, the box reads Describe the document you want (presentation, sheet). These words are ours; no PM named them. The App row came out on the same day (dec.2026-12-01.create-sends-its-type).
- **What is sent.** Only the words leading the message change, from New document to Create document, and the box has no mode after the send. What the pick sends besides those words is decided separately, later the same day: the kind rides as the platform's own messageContext.create.type (dec.2026-12-01.create-sends-its-type).

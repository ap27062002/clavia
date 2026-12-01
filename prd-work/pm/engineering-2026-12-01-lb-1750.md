---
who: Harshal Kotti
date: 2026-12-01
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1750, decided by Harshal Kotti on 2026-12-01
---

# The decision, 2026-12-01: a Create pick sends its kind

Atlas LB-1750 asked how the chat input's Create section behaves, now that it draws as a mode in the
box. Harshal Kotti decided it on 2026-12-01. The door is two-way: the pick sends one field the
platform reads, nothing is stored by the app, no message goes to a real person, nothing is deleted,
and no permission changes.

## The words

> when someone picks Create → Document, Presentation or Sheet from the chat input + menu, send
> `messageContext.create.type` (DOCUMENT, PRESENTATION, SHEET) with the message, so the platform
> gives the agent a fixed instruction for what to make, on both engines

> hide the App row: no capability builds an app, in Clavia or Enterprise Brain

> the visible text is unchanged: the message still leads with Create document — and the words typed

> the Create tag rides inline in the text line — the kind's icon, then the label in the accent
> colour, no border, no background, at the start of the line the person types, so the words
> continue right after it on the same line and long text wraps under it; the bar keeps only +, @,
> Improve Prompt, then mic and send

> show each Create row only when the answering agent can make it (createDocxOrPdf, createPPTX,
> createExcel, read from the agent's own config); no rows on -> no Create heading; while the flags
> load, or when they cannot be read, keep all three rows

## What it means in the book

The Add menu ends with a Create heading and three rows, Document, Presentation and Sheet. The App
row is gone. Each row still puts the box in that kind's one Create mode, drawn as the kind's mark
and its words, and the mode alone is still enough to send. The mode stands IN the text line at its
start, not in the bar (Harshal Kotti, 2026-12-02, the same ticket's review). A row is drawn only
while the answering agent has that kind's capability on, read from the agent's own config; while
those flags are read, or when the read fails, all three rows stay, and none on leaves the heading
out too.

When the message is sent, the kind goes with it as `messageContext.create.type`, the platform's own
field. The platform turns it into one hidden note just before the person's message, which names no
skill, so each agent's own skills pick the engine. The visible text does not change: the turn still
reads Create document — and the words typed. A message sent with no Create mode carries no create
key at all, so nothing about a plain message, a doc ask or a regenerate changes.

The platform half is uacode#67789 and is not in this repository.

Carried by dec.2026-12-01.create-sends-its-type.

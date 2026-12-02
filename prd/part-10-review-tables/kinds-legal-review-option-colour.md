---
id: kind.legal-review-option-colour
kind: kinds
title: Colours of a Single select or Multi-select option
of: legal-review-column.f.options (the colour of each option)
closed: yes
status: draft
---

# Colours of a Single select or Multi-select option

## 1. What the list is
The 12 colours an option of a Single select or Multi-select column can have (dec.2026-12-02.twelve-option-colours).
Each option in legal-review-column.f.options holds its label and one of these colours. An answer of a Single
select or Multi-select column shows as a chip in its option's colour, in the cell, the card and the document
view (legal-review-answer.r.a-select-answer-is-a-chip-in-its-colour). The rows below are in their turn order;
how a new option takes its colour and how Change colour picks another is legal-review-column.add.r.each-option-has-a-colour. Colours are set when a column is made
(legal-review-column.add and the other adds) and changed by legal-review-column.edit; a change of colours
only is a plain Save ("Column saved") and reads nothing again. A template keeps each option with its colour
(legal-review-template.create), and legal-review-table.duplicate copies them.

The list is closed: the request names the 12 colours and their order, which replaces the six of the 30 Nov
request (Grey, Blue, Green, Amber, Terracotta, Violet) and settles the parked question of the turn
(q.legal-review-option-colour-the-turn, answered). Terracotta and Violet are no longer colours; their rows
stay as removed. A 13th option starts the order again, at grey. A colour is a
look only: it starts nothing, stores no id and reaches nothing outside the app. Nothing of it is built
(`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-option-colour.grey | `grey` | Grey (1 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." · pm:request-2026-12-02-review-tables-new-design.md "A square beside each option (Change colour) opens the 12 colours to pick from." |
| kind.legal-review-option-colour.blue | `blue` | Blue (2 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.green | `green` | Green (3 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.amber | `amber` | Amber (4 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.red | `red` | Red (5 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.purple | `purple` | Purple (6 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.teal | `teal` | Teal (7 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.sky | `sky` | Sky (8 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.rose | `rose` | Rose (9 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.olive | `olive` | Olive (10 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.brown | `brown` | Brown (11 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.slate | `slate` | Slate (12 of 12) | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." |
| kind.legal-review-option-colour.terracotta | `terracotta` | Terracotta (removed: not one of the 12; dec.2026-12-02.twelve-option-colours) | removed | n/a: a colour calls nothing; removed | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "This replaces the 6 colours (Grey, Blue, Green, Amber, Terracotta, Violet); the parked" |
| kind.legal-review-option-colour.violet | `violet` | Violet (removed: not one of the 12; dec.2026-12-02.twelve-option-colours) | removed | n/a: a colour calls nothing; removed | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "This replaces the 6 colours (Grey, Blue, Green, Amber, Terracotta, Violet); the parked" |

## 3. Open questions

```question
id: q.legal-review-option-colour-the-turn
blocks: [kind.legal-review-option-colour.grey, legal-review-column.add.r.each-option-has-a-colour]
ask: New options of a Pick list take the next colour in turn. The request lists the six colours as Grey, Blue, Green, Amber, Terracotta, Violet but does not say which colour the first option (Yes) takes, or what the seventh option takes. The 30 Nov prototype, since replaced by the new design, gave Blue, Green, Amber, Violet, Terracotta, Grey and then starts again at Blue. Which turn is it, and so which colours do Yes and No start with?
options: [the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green (recommended) | the request's order: Grey, Blue, Green, Amber, Terracotta, Violet, then again from Grey | the next colour no other option of the column uses yet, in the request's order, and Grey when all six are used | Yes Green, No Terracotta, then the six in the request's order from Grey, starting again after Violet]
recommended: the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green
default_if_no_answer: the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate.": Hitansh Chandra, 2026-12-02, in the request brought in line with the new design (pm:request-2026-12-02-review-tables-new-design.md "the parked"), none of the options above: 12 colours in their own order, the first option taking grey, carried into dec.2026-12-02.twelve-option-colours, legal-review-column.add.r.each-option-has-a-colour and the kinds of this page
```

```question
id: q.legal-review-option-colour-after-the-twelfth
blocks: [legal-review-column.add.r.each-option-has-a-colour]
ask: Each new option takes the next of 12 colours in order. What colour does a 13th option take?
options: [it starts the order again: grey, then blue, and so on | it takes grey, and the person changes it with Change colour | the colour no other option of the column uses least]
recommended: it starts the order again: grey, then blue, and so on
default_if_no_answer: it starts the order again: grey, then blue, and so on
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-option-colour-after-the-twelfth: the order starts again.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-column.add.r.each-option-has-a-colour
```

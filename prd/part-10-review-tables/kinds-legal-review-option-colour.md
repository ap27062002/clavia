---
id: kind.legal-review-option-colour
kind: kinds
title: Colours of a pick-list option
of: legal-review-column.f.options (the colour of each option)
closed: yes
status: draft
---

# Colours of a pick-list option

## 1. What the list is
The six colours an option of a Pick list column can have. Each option in legal-review-column.f.options holds
its label and one of these colours. An answer of a Pick list (one) or Pick list (many) column shows as a tag
in its option's colour, in the cell, the card and the document view (legal-review-answer.r.pick-list-answer-tag-option-colour).
Clicking an option on the column card opens the six; a new option takes the next colour in turn
(legal-review-column.add.r.each-option-has-a-colour). Colours are set when a column is made
(legal-review-column.add and the other adds) and changed by legal-review-column.edit; a change of colours
only is a plain Save ("Column saved") and reads nothing again. A template keeps each option with its colour
(legal-review-template.create), and legal-review-table.duplicate copies them.

The list is closed: the request names six colours. Which colour the first option takes and which comes
after the sixth is not said: q.legal-review-option-colour-the-turn. A colour is a look only: it starts
nothing, stores no id and reaches nothing outside the app. Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-option-colour.grey | `grey` | Grey | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-11-30-review-tables.md "Each option has a **colour** (Grey, Blue, Green, Amber, Terracotta, Violet)" |
| kind.legal-review-option-colour.blue | `blue` | Blue | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-11-30-review-tables.md "Each option has a **colour** (Grey, Blue, Green, Amber, Terracotta, Violet)" |
| kind.legal-review-option-colour.green | `green` | Green | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-11-30-review-tables.md "Each option has a **colour** (Grey, Blue, Green, Amber, Terracotta, Violet)" |
| kind.legal-review-option-colour.amber | `amber` | Amber | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-11-30-review-tables.md "Each option has a **colour** (Grey, Blue, Green, Amber, Terracotta, Violet)" |
| kind.legal-review-option-colour.terracotta | `terracotta` | Terracotta | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-11-30-review-tables.md "Each option has a **colour** (Grey, Blue, Green, Amber, Terracotta, Violet)" |
| kind.legal-review-option-colour.violet | `violet` | Violet | planned | n/a: a colour calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the option; it stores no id | no | n/a: a colour is not a trigger | pm:request-2026-11-30-review-tables.md "Each option has a **colour** (Grey, Blue, Green, Amber, Terracotta, Violet)" · pm:request-2026-11-30-review-tables.md "new options take the next colour in turn" |

## 3. Open questions

```question
id: q.legal-review-option-colour-the-turn
blocks: [kind.legal-review-option-colour.grey, legal-review-column.add.r.each-option-has-a-colour]
ask: New options of a Pick list take the next colour in turn. The request lists the six colours as Grey, Blue, Green, Amber, Terracotta, Violet but does not say which colour the first option (Yes) takes, or what the seventh option takes. The prototype (prototype/review-tables/src/zzzzzzzzzzzzzzz-rerun.js, its TG_ORDER) gives Blue, Green, Amber, Violet, Terracotta, Grey and then starts again at Blue. Which turn is it, and so which colours do Yes and No start with?
options: [the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green (recommended) | the request's order: Grey, Blue, Green, Amber, Terracotta, Violet, then again from Grey | the next colour no other option of the column uses yet, in the request's order, and Grey when all six are used | Yes Green, No Terracotta, then the six in the request's order from Grey, starting again after Violet]
recommended: the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green
default_if_no_answer: the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green
door: two-way
level: edge
who: [product]
seen: pm:request-2026-11-30-review-tables.md "Keep parked" (Hitansh Chandra, 2026-11-30, shown the recommendation again in the last answers in chat, kept it parked again); earlier: pm:request-2026-11-30-review-tables.md "A new prototype would be uploaded in some time, so it should clear your doubt then"
status: open
answer: none
```

Recommended because the option colours of the design were accepted in round 7
(pm:request-2026-11-30-review-tables.md "option colours, resizable Name column"), and the prototype's
review-table screens (on branch prototype/review-tables) give new options that turn; a colour is a look
only and can be changed later.

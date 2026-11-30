---
id: chg.2026-11-30.lb-1296-link-name-trailing-dash
kind: change
title: The link name box may show a dash at the end while typing, and Publish trims it (LB-1296)
slice: slice.lb-1296-link-name-trailing-dash
status: open
---

# The link name box may show a dash at the end while typing, and Publish trims it (LB-1296)

## 1. Why
Atlas LB-1296 asked whether the link name box on the Publish dialog may show a `-` at the end while the
owner types, or whether every dash at the end must leave the box at once. The rule
`obj-lb-playbook.set-link-name.r.the-link-name-shape` said dashes at the end are dropped "when it is
set", and never said which moment sets the name, so both readings stood: the book was silent on the
moment, and the box's own while-typing behaviour was never written down. Engineering decided it on
2026-11-30 (Harshal Kotti, pm:engineering-2026-11-30-lb-1296.md "box may show trailing - while typing,
Publish trims it"), carried by dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing. The code
already does it, so this holds the book fix alone: no code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.set-link-name.r.the-link-name-shape | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | the one line that says the moment: the box may show a dash at the end while the name is being typed, and Publish's own moment of setting it drops that dash, so the name that is written carries none; the rule now names dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing and quotes the engineering answer; why: rule-differs:obj-lb-playbook.set-link-name.r.the-link-name-shape.lb-1296, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1296-link-name-trailing-dash
why: the link name rule never said which moment sets the name, so whether the box may show a dash at the end while typing was unstated; engineering decided on LB-1296 that the box keeps it and Publish trims it
bug: bug.link-name-shape-never-says-the-moment
decisions: [dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing]
added: []
changed: [obj-lb-playbook.set-link-name.r.the-link-name-shape]
removed: []
```

### part-2-playbooks/obj-lb-playbook/set-link-name.md, 2. Rules

#### obj-lb-playbook.set-link-name.r.the-link-name-shape · A link name is lower case letters, numbers and single dashes, at most 40
**When** the owner types a link name, **the system shall** keep it lower case, turn every run of other characters into one dash, drop dashes at the start and, when it is set, at the end, and cut it at 40; the box may show a dash at the end while the name is being typed, and Publish's own moment of setting it is what drops that dash, so the name that is written carries none; an emptied name goes back to the offered one, which is the title cut to fit, a dash and the last six characters of the key.

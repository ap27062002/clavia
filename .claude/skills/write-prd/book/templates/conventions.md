---
id: conv.<area>
kind: conventions
title: <What these rules cover, in plain words>
status: draft
old_ids: []
---
<!-- TEMPLATE for conventions/<area>.md. One page per area of rules that hold on every screen:
     how a date is shown, what an empty list says, how a refusal reason is shown, what a deleted
     linked item shows. Such a rule is not one action on one thing, so it lives here, not on an
     action page. The page id is conv.<area>; its rules are conv.<area>.r.<slug>, its examples
     conv.<area>.x.<slug>. A rule here is written and checked like any other rule (K08, K21, K22).
     A screen text row (<action>.t.<slug>) or a decision cites it by id. Behaviour of one action
     never lives here: it goes on that action's page.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <What these rules cover, in plain words>

## 1. What it covers
<Two plain sentences: which screens, and what kind of rule.>

## 2. Rules

<!-- EXAMPLE rule below. -->
#### conv.screens.r.deleted-link-name · A deleted linked item keeps its last name on screen
**While** a screen shows a link whose target is deleted, **the system shall** show the target's last known name with the word "deleted", never a blank or a raw id.

```rule
id: conv.screens.r.deleted-link-name
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-01-15.deleted-names
questions: []
examples: [conv.screens.x.deleted-label]
proofs: []
sources:
  - pm:answers.md:9 "show the last name, marked deleted"
```

## 3. Examples

<!-- EXAMPLE example below. -->
```example
id: conv.screens.x.deleted-label
rules: [conv.screens.r.deleted-link-name]
case: link
states: []
given:
  - task T1 carries the label Urgent
  - the label Urgent is deleted
when: Ana opens the task board
then:
  - T1 shows "Urgent (deleted)"
  - no cell on the board is blank or shows the label's id
proof: none
```

## 4. Open questions
None: nothing is open.

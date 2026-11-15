---
id: chg.2026-11-15.repository-group-look
kind: change
title: The Group button, Collapse all and group headers look as designed
slice: slice.repository-list-group-look
status: open
---

# The Group button, Collapse all and group headers look as designed

## 1. Why
QA (Atlas LB-851, LB-852, LB-853, under LB-843 Repository QA) found the Group button, its menu, the Collapse all icon and the group headers drawn differently from the design. The book was silent on these looks and the prototype drew the old ones, so each ticket asked the PM. Hitansh Chandra answered all three on the tickets: match the design (pm:answers.md "a small stack picture before the word Group and a filled light button while grouped", pm:answers.md "Collapse all is two V marks pointing in to the middle", pm:answers.md "a building before each counterparty group and layers before each type group"). The book is fixed first (t.01, t.02, t.03, d.01, d.02, d.03). Only the look changes; what grouping does is unchanged. The fix touches app/src and the prototype only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-group-button-shows-it-is-on | added | part-6-vault/legal-repository-document/00-about.md | the Group button's stack picture and filled light look while grouped, the plain Group menu, and the inward and outward V marks of Collapse all and Expand all; why: rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.group-button, rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.collapse-icon, t.01, t.02, d.01, d.02 |
| legal-repository-document.x.the-group-button-while-grouped | added | part-6-vault/legal-repository-document/00-about.md | its example; why: t.01, t.02 |
| legal-repository-document.r.a-group-header-says-its-name-and-count | changed | part-6-vault/legal-repository-document/00-about.md | a building or layers picture after the chevron, and a semibold name; why: rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.picture-and-weight, t.03, d.03 |
| legal-repository-document.x.a-counterparty-group-shows-a-building | added | part-6-vault/legal-repository-document/00-about.md | its example; why: t.03 |
| q.legal-repository-document-group-button-look | added | part-6-vault/legal-repository-document/00-about.md | the PM's answered question, LB-851; why: request |
| q.legal-repository-document-collapse-all-icon | added | part-6-vault/legal-repository-document/00-about.md | the PM's answered question, LB-852; why: request |
| q.legal-repository-document-group-header-look | added | part-6-vault/legal-repository-document/00-about.md | the PM's answered question, LB-853; why: request |
| screen.repository-list.group | changed | screens/part-6-vault.md | text shown: the stack picture, and the filled light button while grouped; why: t.01 |
| screen.repository-list.group-counterparty | changed | screens/part-6-vault.md | text shown: marked while chosen, no check box; why: t.01 |
| screen.repository-list.group-type | changed | screens/part-6-vault.md | text shown: marked while chosen, no check box; why: t.01 |
| screen.repository-list.collapse-all | changed | screens/part-6-vault.md | text shown: the inward and outward V marks, no filled square at rest; why: t.02 |
| screen.repository-list.group-header | changed | screens/part-6-vault.md | text shown: the building or layers picture and the semibold name; why: t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-group-look
why: the PM answered LB-851, LB-852 and LB-853 on the tickets to match the design's look of the Group button, its menu, Collapse all and the group headers
decisions: []
added: [legal-repository-document.r.the-group-button-shows-it-is-on, legal-repository-document.x.the-group-button-while-grouped, legal-repository-document.x.a-counterparty-group-shows-a-building, q.legal-repository-document-group-button-look, q.legal-repository-document-collapse-all-icon, q.legal-repository-document-group-header-look]
changed: [legal-repository-document.r.a-group-header-says-its-name-and-count, screen.repository-list.group, screen.repository-list.group-counterparty, screen.repository-list.group-type, screen.repository-list.collapse-all, screen.repository-list.group-header]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-group-header-says-its-name-and-count · A group header shows and says its name and count
**The system shall** show on each group header a chevron, a picture for the kind of group (a building when grouped by Counterparty, layers when grouped by Type), the group's name in a heavier (semibold) weight, the number of documents in it and a ⋯ button, and give screen readers the group's name and its count of documents in words.

```rule
id: legal-repository-document.r.a-group-header-says-its-name-and-count
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-group-header-look]
examples: [legal-repository-document.x.a-screen-reader-on-a-group, legal-repository-document.x.a-counterparty-group-shows-a-building]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Shows a chevron, the group name, the number of documents in it, and a ⋯ button on the right."
  - pm:request-2026-11-12-repository.md "Screen readers hear the name and count, for example"
  - pm:answers.md "a building before each counterparty group and layers before each type group"
  - pm:answers.md "the group name in a heavier (semibold) weight"
```

The picture and the weight are only how the header looks; they change nothing that is read,
stored or heard (q.legal-repository-document-group-header-look, Atlas LB-853).

```example
id: legal-repository-document.x.a-counterparty-group-shows-a-building
rules: [legal-repository-document.r.a-group-header-says-its-name-and-count]
case: figures
states: []
given:
  - the list is grouped by Counterparty, and Birch Labs has one document
when: a Legal user looks at the Birch Labs header
then:
  - a building shows after the chevron and before the name, and the name is semibold
  - grouped by Type instead, each header shows layers in that place
proof: none
```

```example
id: legal-repository-document.x.a-screen-reader-on-a-group
rules: [legal-repository-document.r.a-group-header-says-its-name-and-count]
case: figures
states: []
given:
  - the list is grouped by Counterparty, and Birch Labs has one document
when: a screen reader user moves focus to the Birch Labs header
then:
  - they hear "Birch Labs, 1 document"
proof: none
```

#### legal-repository-document.r.the-group-button-shows-it-is-on · The Group button and Collapse all show their state by their look
**The system shall** show the Group button with a small stack picture before its word, as a filled light button while the list is grouped; show the Group menu as a plain list of Counterparty and Type with the current choice marked and its × beside it, and no check boxes; and show the Collapse all button as two V marks pointing in to the middle, or Expand all as two V marks pointing out, with no filled square until the pointer is on it.

```rule
id: legal-repository-document.r.the-group-button-shows-it-is-on
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-group-button-look, q.legal-repository-document-collapse-all-icon]
examples: [legal-repository-document.x.the-group-button-while-grouped]
proofs: []
sources:
  - pm:answers.md "a small stack picture before the word Group and a filled light button while grouped"
  - pm:answers.md "the Group menu is a plain list with the current choice marked and its ×"
  - pm:answers.md "Collapse all is two V marks pointing in to the middle"
  - pm:answers.md "Expand all is two V marks pointing out"
```

Only the look; what Group, ×, Collapse all and Expand all do is in
legal-repository-document.r.one-level-of-grouping (Atlas LB-851, LB-852).

```example
id: legal-repository-document.x.the-group-button-while-grouped
rules: [legal-repository-document.r.the-group-button-shows-it-is-on]
case: figures
states: []
given:
  - the list is grouped by Counterparty and every group is open
when: a Legal user looks at the toolbar and opens the Group menu
then:
  - the button shows the stack picture and "Group: Counterparty" on a filled light background
  - beside it, Collapse all shows two V marks pointing in, with no square behind them until the pointer is on it
  - the menu lists Counterparty, marked, with its ×, and Type, with no check boxes
proof: none
```

### part-6-vault/legal-repository-document/00-about.md, 14. Open questions

```question
id: q.legal-repository-document-group-button-look
blocks: [legal-repository-document.r.the-group-button-shows-it-is-on]
ask: Should the Group button follow the design? A small pile picture before the word and a filled light button while grouped; the menu becomes a plain list, with the current choice marked and its ×. The prototype draws no picture, a light border and check boxes. (Atlas LB-851)
options: [yes, match the design, only the look changes; no, keep the prototype's look]
recommended: yes, match the design, only the look changes
default_if_no_answer: yes, match the design, only the look changes
door: two-way
level: edge
who: [product]
status: answered
answer: yes, match the design — pm:answers.md "a small stack picture before the word Group and a filled light button while grouped" and pm:answers.md "the Group menu is a plain list with the current choice marked and its ×". Hitansh Chandra on Atlas LB-851, 2026-11-15
```

```question
id: q.legal-repository-document-collapse-all-icon
blocks: [legal-repository-document.r.the-group-button-shows-it-is-on]
ask: Should Collapse all use the design's two V marks pointing in to the middle, with no filled square until the pointer is on it, and Expand all two V marks pointing out? The prototype draws two up pointing V marks on a filled square. (Atlas LB-852)
options: [yes to both, only the look changes; no, keep the prototype's look]
recommended: yes to both, only the look changes
default_if_no_answer: yes to both, only the look changes
door: two-way
level: edge
who: [product]
status: answered
answer: yes to both — pm:answers.md "Collapse all is two V marks pointing in to the middle" and pm:answers.md "Expand all is two V marks pointing out". Hitansh Chandra on Atlas LB-852, 2026-11-15
```

```question
id: q.legal-repository-document-group-header-look
blocks: [legal-repository-document.r.a-group-header-says-its-name-and-count]
ask: Should group lines get the design's pictures, a building before a counterparty group and layers before a type group, and a heavier name? The book and the prototype had no picture and a normal name. (Atlas LB-853)
options: [yes, the book rule and the prototype change to match; no, keep no picture and a normal name]
recommended: yes, the book rule and the prototype change to match
default_if_no_answer: yes, the book rule and the prototype change to match
door: two-way
level: edge
who: [product]
status: answered
answer: yes — pm:answers.md "a building before each counterparty group and layers before each type group" and pm:answers.md "the group name in a heavier (semibold) weight". Hitansh Chandra on Atlas LB-853, 2026-11-15
```

### screens/part-6-vault.md

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.group | a stack picture, then Group, Group: Counterparty or Group: Type; a filled light button while grouped | ours: the toolbar, on the right | no action: opens the Group menu | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "A button on the right of the toolbar." · pm:answers.md "a small stack picture before the word Group and a filled light button while grouped" |
| screen.repository-list.group-counterparty | Counterparty, marked while it is the current choice; a plain list item, no check box | ours: the Group menu, first item | no action: groups the table by counterparty (legal-repository-document.r.one-level-of-grouping) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one groups the table" · pm:answers.md "the Group menu is a plain list with the current choice marked and its ×" |
| screen.repository-list.group-type | Type, marked while it is the current choice; a plain list item, no check box | ours: the Group menu, second item | no action: groups the table by type (legal-repository-document.r.one-level-of-grouping) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one groups the table" · pm:answers.md "the Group menu is a plain list with the current choice marked and its ×" |
| screen.repository-list.collapse-all | Collapse all (two V marks pointing in to the middle) or Expand all (two V marks pointing out), an icon button with no filled square until the pointer is on it | ours: the toolbar, next to Group, only while the table is grouped | no action: closes every group, or opens them all if any is closed | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "An icon button shown next to Group only while the table is grouped." · pm:answers.md "Collapse all is two V marks pointing in to the middle" |
| screen.repository-list.group-header | a chevron, a building (by Counterparty) or layers (by Type), the group's name in semibold and its number of documents; screen readers hear the name and count, for example Birch Labs, 1 document | ours: a header row over each group, while grouped | no action: closes or opens the group | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "collapses or opens the group." · pm:request-2026-11-12-repository.md "Screen readers hear the name and count, for example" · pm:answers.md "a building before each counterparty group and layers before each type group" |

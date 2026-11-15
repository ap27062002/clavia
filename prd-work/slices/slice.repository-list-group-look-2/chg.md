---
id: chg.2026-11-15.repository-group-look-2
kind: change
title: The Group button draws the design's two boxes, and Collapse all names itself in the app's tooltip
slice: slice.repository-list-group-look-2
status: open
skill_version: git:629e0ae1 files:a44bee62
---

# The Group button draws the design's two boxes, and Collapse all names itself in the app's tooltip

## 1. Why
QA sent LB-851 and LB-852 back after the first fix (slice.repository-list-group-look). LB-851: the stack picture was a pile of three sheets, not the design's two rounded boxes one over the other (pm:answers.md "two rounded boxes of one size, one over the other, before the word Group"). LB-852: the V marks were right, but the hover text came late and looked like the browser's own title, not the app's tooltip (pm:answers.md "name themselves in the app's own tooltip, the dark bubble the other icon buttons use"). The book said only "a small stack picture" and nothing of the hover text, so the first fix drew a pile and kept a title attribute. The book is sharpened first (t.01, t.02, d.01, d.02). Only the look changes. The fix touches app/src and the prototype only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-group-button-shows-it-is-on | changed | part-6-vault/legal-repository-document/00-about.md | the stack picture is two rounded boxes one over the other; Collapse all and Expand all name themselves in the app's tooltip, not a browser title; why: rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.group-picture-two-boxes, rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.fold-tooltip, t.01, t.02, d.01, d.02 |
| legal-repository-document.x.the-group-button-while-grouped | changed | part-6-vault/legal-repository-document/00-about.md | its example names the two boxes and the tooltip; why: t.01, t.02 |
| screen.repository-list.group | changed | screens/part-6-vault.md | text shown: two rounded boxes, one over the other; why: t.01 |
| screen.repository-list.collapse-all | changed | screens/part-6-vault.md | text shown: its name in the app's tooltip; why: t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-group-look-2
why: QA re-opened LB-851 (the stack picture is not the design's two boxes) and LB-852 (the hover text is slow and not the app's tooltip); Hitansh Chandra's words are in pm:answers.md
decisions: []
added: []
changed: [legal-repository-document.r.the-group-button-shows-it-is-on, legal-repository-document.x.the-group-button-while-grouped, screen.repository-list.group, screen.repository-list.collapse-all]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.the-group-button-shows-it-is-on · The Group button and Collapse all show their state by their look
**The system shall** show the Group button with a small stack picture before its word, two rounded boxes of one size, one over the other, as a filled light button while the list is grouped; show the Group menu as a plain list of Counterparty and Type with the current choice marked and its × beside it, and no check boxes; and show the Collapse all button as two V marks pointing in to the middle, or Expand all as two V marks pointing out, with no filled square until the pointer is on it, its name shown in the app's own tooltip a moment after the pointer rests on it, never the browser's slow plain title.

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
  - pm:answers.md "two rounded boxes of one size, one over the other, before the word Group"
  - pm:answers.md "name themselves in the app's own tooltip, the dark bubble the other icon buttons use"
```

Only the look; what Group, ×, Collapse all and Expand all do is in
legal-repository-document.r.one-level-of-grouping (Atlas LB-851, LB-852). The stack picture is
not the three-layer pile a type group's header shows; QA sent that back on LB-851.

```example
id: legal-repository-document.x.the-group-button-while-grouped
rules: [legal-repository-document.r.the-group-button-shows-it-is-on]
case: figures
states: []
given:
  - the list is grouped by Counterparty and every group is open
when: a Legal user looks at the toolbar and opens the Group menu
then:
  - the button shows the stack picture, two rounded boxes one over the other, and "Group: Counterparty" on a filled light background
  - beside it, Collapse all shows two V marks pointing in, with no square behind them until the pointer is on it
  - resting the pointer on Collapse all shows "Collapse all" in the app's dark tooltip bubble above it within a moment, with no browser title
  - the menu lists Counterparty, marked, with its ×, and Type, with no check boxes
proof: none
```

### screens/part-6-vault.md

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.group | a stack picture (two rounded boxes, one over the other), then Group, Group: Counterparty or Group: Type; a filled light button while grouped | ours: the toolbar, on the right | no action: opens the Group menu | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "A button on the right of the toolbar." · pm:answers.md "a small stack picture before the word Group and a filled light button while grouped" · pm:answers.md "two rounded boxes of one size, one over the other, before the word Group" |
| screen.repository-list.collapse-all | Collapse all (two V marks pointing in to the middle) or Expand all (two V marks pointing out), an icon button with no filled square until the pointer is on it; its name shows in the app's dark tooltip a moment after the pointer rests, not a browser title | ours: the toolbar, next to Group, only while the table is grouped | no action: closes every group, or opens them all if any is closed | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "An icon button shown next to Group only while the table is grouped." · pm:answers.md "Collapse all is two V marks pointing in to the middle" · pm:answers.md "name themselves in the app's own tooltip, the dark bubble the other icon buttons use" |

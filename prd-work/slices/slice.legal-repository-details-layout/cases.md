---
id: cases.legal-repository-details-layout
kind: cases
slice: slice.legal-repository-details-layout
change: chg.2026-11-14.legal-repository-details-layout
status: done
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.legal-repository-details-layout

## 1. What changes
target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.back, missing-screen-control:screen.repository-details.divider, missing-screen-control:screen.repository-details.close, missing-screen-control:screen.repository-details.escape)

0 required rows (`list_rows.py`: "actions touched: 0 ()", "required rows: 0 by kind: {}"). chg.md's `changed` list names only screen
controls (screen.repository-details.back, .divider, .close, .escape), not an action, a thing rule, a field, a link, a
part-way state, a kind or a history rule — the only things `list_rows.py` builds required rows from (see SKILL.md "Which
actions a change touches"). The one book row this change reads, `legal-repository-document.r.the-details-page-opens-in-place`,
is a rule the action `legal-repository-document.add` and its siblings do not call to change a link, a field or a kind; it is
the screen-navigation rule the four controls carry out. So section 2 stays empty and sections 3-7 stay "None": there is no
grid row kind this change touches.

o.03 (from today.md §8): `screen.repository-details.where-actions-sit` was not left unresolved and is not a duplicate of
another confirmed row. `prd-work/gaps/gaps.md` says it plainly: "dropped in review round 1: with no screen file yet, where
each control sits is covered by this screen missing-control rows, as for its 3 sibling rows" — the same reason drops the
matching `where-actions-sit` row on every other Repository screen (repository-list, repository-retention-warning,
repository-toast) that also had no screen file yet. Two-way: no question needed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.

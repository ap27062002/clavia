---
slice: slice.lb-2020-remove-the-placeholder-tip
round: 1
reviewer: case-reviewer-lb-2020
status: done
checked: [other.4]
---

# Case review: slice.lb-2020-remove-the-placeholder-tip, round 1

Counts: 1 row checked (0 one-way; the round 1 sample row other.4, numbered 5 among the six rows that are
not one-way); 0 new findings; 0 blocking findings open.

Notes on the row that holds: other.4 is the only row whose answer differs between before and after the
change in a way a person could see on a page they already have. The code quote is the reader the change
deletes (fe:clavia/templates/page/editor/editorUi.ts "localStorage.getItem(hintKey(userId)) === '1'"): after
the change nothing reads `clavia.templates.hintOff.<user>`, so a person who pressed × before sees no tip and
the leftover key sits unread in their browser. The answer is `old-for-started` because that is exactly what
happens to people who started before the change: their old stored choice simply never comes up again, and
no record of theirs is touched. The door is two-way: a browser key in the person's own browser is not a
stored record, and the change deletes nothing from anyone's account. The other six rows were checked by the
decider before the review and carry code quotes that the checker found again (C10, R02: 0 faults). No row
of this slice is one-way, so the review had no door to re-test.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | other.4 | holds | fe:clavia/templates/page/editor/editorUi.ts "localStorage.getItem(hintKey(userId)) === '1'" is the only reader of the key, and the change removes it with the tip; no record of the person holds the choice, so nothing is lost or moved | no | holds |
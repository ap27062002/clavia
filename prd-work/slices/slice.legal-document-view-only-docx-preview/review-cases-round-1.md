---
slice: slice.legal-document-view-only-docx-preview
round: 1
status: done
checked: []
---

# Review of cases, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no rows to sample.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.apply-suggestion (section 2, no row) | unclear | fe:clavia/intake/DocAsk.tsx "locked: writeLock(editBlockedBy(" ; slice:hard-parts.md "with the switch off, Apply in the Playbook tab is refused with the view-only reason" | no | open |

Notes. The empty section 2 holds. chg.md lists only open questions and screen rows as changed, and no rule
changes status: the book's apply-suggestion, undo-suggestion and run-playbook rules still say Apply works,
and the view-only refusal is built as the recommended option of an open question
(q.legal-document-view-only-ask-and-playbook-on-the-file), not as a decided rule. So list_rows.py has no
touched action to name, and no ripple, part-way, step-kind or history row is owed: nothing is written, deleted
or sent, and the backend and stored data do not change. The code does reach legal-document.apply-suggestion
(and undo, accept) behind the switch; hp.tabs-write-while-view-only already carries that as a proof, so I
find no wrong or missing row. r1.01 is advice only: if the PM answers that the tabs stay view only, that
answer must change those action pages and then add them to section 2.

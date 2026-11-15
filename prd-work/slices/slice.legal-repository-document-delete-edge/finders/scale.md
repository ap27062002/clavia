---
finder: scale
slice: slice.legal-repository-document-delete-edge
status: done
---
<!-- limits.md (find_limits.py) found no read limit in the files cited on this action's pages
     ("no limit found in the cited files"), so this finder went to the delete automation's own
     code (the file today.md already names as read) and looked at the numbers it hard-codes
     for the hold/undo/now path this slice must wire the frontend side of. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The delete automation hard-codes its own Undo-hold length — `int secs = (int) (num(p.holdSeconds) ?: 10); secs = Math.max(3, Math.min(60, secs))`, erase scheduled at `now + (secs + 2) * 1000` — with no parameter the frontend actually sends today, while the frontend's own toast duration for the same "<name> deleted." message is a separate hard-coded constant 10 seconds away (`duration: 10000` on an unrelated Intake comment toast, per book.3/findings.2), with no shared constant between the two. | This slice must make "leaving the page sends it" fire its "now" call before the backend's own fixed 12-second clock (hold's 10-second default plus the 2-second grace) erases the document anyway; because the two numbers are not wired together, a later change to either one alone (the frontend's copied-from-Intake duration, or the backend's `holdSeconds` default) opens a window where the toast visually still offers Undo for longer than the backend will actually honour it, or the backend outlives the toast and finishes the job before a slower frontend "now" call would have. | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "int secs = (int) (num(p.holdSeconds) ?: 10); secs = Math.max(3, Math.min(60, secs))" · be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "at: now + (secs + 2) * 1000L" |

limits.md found 0 candidate rows ("no limit found in the cited files"), so only one number-driven hard part was found, by reading the automation code directly rather than from a reads-limit row.

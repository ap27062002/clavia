# task-planner-lb953 notes

## For decide-cases or write-proofs
- legal-request.delete~legal-activity.f.msg has no proof row. Its task (task:delete-request-handles-what-went-out) waits on q.legal-activity-send-reply-erase-what-went-out; once answered, write-proofs owes a row so P05 passes.
- Rows that wait on the open o.01 question (q.legal-request-channel-a-reply-from-legal-that-did-not-go-out) have no proof of their own (R01, R04). Their tasks name the nearest proof that runs the same send, and say so in the task cell; a proof row per rule is owed after the answer.
- chg.md lists legal-activity.send-reply-to-channel.r.a-comment-carries-no-document as changed, while the book marks it Removed in favour of r.its-files-go-with-it. The plan follows the book.

## Built today, so in section 4
- The room line and confirm on the request page, the server's hold in Send Reply To Channel (n_room, n_roomOk, n_hold), Add Note's legal-only hand-off (goesOut), the composer's words and toasts, and who counts as inside.

## Not run
- sync_items.py: from a worktree it writes the main checkout's backend copy, so section 2 quotes the worktree's backend copy (inventory.json of 2026-11-29).

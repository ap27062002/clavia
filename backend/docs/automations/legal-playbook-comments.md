---
nebula: 3
slug: "legal-playbook-comments"
name: "Legal Playbook Comments (LB-267)"
summary: "Comments and threaded replies on a playbook or one of its clauses, stored in legal_comment and gated by who can see the playbook."
entities: [{"kind":"automation","name":"Legal Playbook | Comments"},{"kind":"object","name":"legal_comment"}]
planIds: []
updatedAt: "2026-11-02T09:42:57.017Z"
---
## What it does
People who can see a playbook comment on it, or on one of its clauses, reply, edit or delete their own comments and replies, and resolve or reopen a thread. Book: dec.2026-11-02.playbook-comments-follow-chargepoint, dec.2026-11-02.playbook-comments-are-legal-comments.

## Storage
legal_comment rows with two optional lookups added for this: playbookId (OBJ_lb_playbook) and playbookClauseId (OBJ_lb_playbook_clause). version is the playbook's version when the comment was written, set by the server.

## Automation: Legal Playbook | Comments (6ae85901f6f76639f80ab5ec)
Callable. Inputs (strings): op (list | add | reply | edit | edit_reply | delete | delete_reply | resolve | reopen), playbook_id, comment_id, reply_id, clause_id, quote, text. Output: {success, rows (list), current_version, is_owner, comment (changes)}.

Identity comes only from RUN.userId; anonymous and 0 / -1 callers are refused. Every refusal fails the run with a plain sentence.

Gate on every op: the caller owns the playbook, or it is live and (not restricted, or shared_with holds the caller). Otherwise: "This playbook was not found, or you cannot see it."

- list: rows for the playbook, removed != true, newest first, limit 200.
- add: text trimmed, 1 to 10000 characters. An optional clause must belong to this playbook ("That clause is not on this playbook.").
- reply: appended to replies[] with id r-<uuid>; does not change status.
- edit, edit_reply, delete (removed = true), delete_reply (removes the reply): the author only ("Only the person who wrote a comment can change it.").
- resolve: anyone past the gate; sets status resolved.
- reopen (LB-498): anyone past the gate; sets status back to open, the value add gives a new thread. Needs comment_id; a missing, removed or other-playbook comment gets "This comment was not found." Reopening an open thread succeeds and leaves it open, as resolve does on a resolved one. Resolve sets no resolved-by or resolved-at field, so reopen clears nothing else.
- Unknown op: "Unknown op".

## App data source
Clavia Legal App (app-7d0745e1e831): "Legal Playbook | Comments", id e_6ae85a34afe7fc590a247380, export LEGAL_PLAYBOOK_COMMENTS, synchronous, every input overridable.

## Not yet proven
Another person editing someone else's comment, and a non-owner on a restricted or shared playbook: only user 109625 could be tested.
---
nebula: 3
slug: "legal-intake-change-comment-edit-mentions"
name: "Legal Intake | Change Comment: a name added by an edit is a mention"
summary: "Change Comment v16: op edit adds the mentions it is sent to the comment and takes none out, so a person named in an edit can read the comment like a first mention. LB-434."
entities: [{"kind":"automation","name":"Legal Intake | Change Comment"}]
planIds: []
updatedAt: "2026-11-06T00:00:00.000Z"
---
Automation id `6add009cf14ba609d4f88640`, draft version 16, deployed as version 11 on orbit (2026-11-06).
Export: `backend/entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json` (version 18 adds LB-523's mentions on reply, see `legal-intake-lb-523-reply-and-assign-reach.md`). Already linked to the Legal Brain
solution.

## What changed in v16
- Step `n_3mpky`, `case 'edit'`: after the author check and the new words, every entry of `mentions` the comment does
  not already have is added, matched by `userId`, or by `name` when there is no id. Entries are kept as sent
  (`{userId, name}`), like `op add` keeps them. Nothing is removed: a name the new words leave out stays mentioned.
- The start's `mentions` description now says "op edit: names to add (nobody is taken out)".
- Nothing else changed. An edit still writes no activity row, and no mention sends a notice, on an edit or a new
  comment.

## Why this is enough for access
`Legal Intake | List Comments (gated)` shows somebody outside legal the threads whose `mentions` hold their user id
(`properties_mentions_userId`). So a mention saved by an edit gives the same sight as one saved by `op add`.

## For the screen (not built yet)
The comments pane's edit box gets the same @ list as the new-comment box, and sends
`{op: 'edit', commentId, text, mentions: [{userId, name}]}`. Sending the names already on the comment is harmless.

## Proof (orbit, 2026-11-06)
- The `n_3mpky` step, run on its own with literal inputs, passed 7 cases: it adds a new name; leaves a name already
  there alone; keeps a name the edit leaves out; changes nothing when no mentions are sent; refuses someone who is not
  the author; adds duplicates and a name-only mention once each; adds a second person to one already there.
- Live, through the deployed automation, on thread `e_6ae749c7b4f0d14b27e78b2b` ("Mutual NDA - PRD-TEST"):
  - Before: no mentions, and the gated list's query for the non-legal tester (116762) on that request returned nothing.
  - An edit with the same words naming the tester returned ok, and the tester was in `mentions`.
  - The same query then returned the thread.
  - A second edit sent with no mentions left the tester in place.

## Open
Whether a name an edit takes out loses sight of the comment is with the PM
(`q.legal-comment-a-name-an-edit-takes-out`). Until then it keeps it, which loses nothing if the answer is no.

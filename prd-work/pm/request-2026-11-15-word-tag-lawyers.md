---
who: Vinay Khatri
date: 2026-11-15
kind: request
part: part-4-requests
source: said in chat (Claude Code session), 2026-11-15; Vinay Khatri is the intake owner (part-4-requests in product-book.json)
---

# Request: a Word tag of a lawyer off the deal team is listed too

Vinay Khatri's words, as given:

"deal team ke addition pe legal non legal ka check kyu hai
deal team can have a lawyer apart from assignee
koi bhi tagged that is not a part of the deal team pop over should come can we do this
dont focus on small bugs first build this and tell me the backend prompt"

## What this says, read plainly

1. "Why is there a legal / non-legal check on adding to the deal team?" The deal team can hold a lawyer other
   than the assignee, so a lawyer is not "already on it" just because legal reads every thread.
2. Anyone a Word comment tags who is not on the deal team (not the person who asked, not the assignee, not a
   stakeholder) gets the "Tagged in Word … Add to deal team" prompt, whatever their role, lawyers included.
3. This answers q.legal-comment-word-tag-other-lawyers-count: yes, list them like anyone else. The
   `LIST_TAGS_OF_LEGAL = false` assumption in Legal Document | Word Comments goes.

## Where the book carries it

legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them,
q.legal-comment-word-tag-other-lawyers-count, and its proof row in `prd/part-4-requests/proofs.md`.
